#!/usr/bin/env python3
"""
Import hasil export Notion (Markdown & CSV) menjadi content collection Astro.

Contoh pakai:
    # 1. Export dari Notion: "..." > Export > Markdown & CSV, include subpages
    # 2. Taruh ZIP / folder hasil extract di mana saja, lalu:
    python scripts/import_notion.py "C:/Users/DELL/Downloads/Export-abc123"
    python scripts/import_notion.py "C:/Users/DELL/Downloads/Export-abc123.zip" --remove-demo
    python scripts/import_notion.py ./Export --dry-run
    python scripts/import_notion.py ./Export --root "Portfolio" --featured 3

Yang dilakukan script ini:
  - Membuang suffix UUID dari nama halaman Notion (mis. "Project A 1a2b3c....md")
  - Mengganti nama file menjadi slug yang rapi (project-a.md)
  - Menyalin gambar ke public/images/<slug>/ dan memperbaiki path-nya
  - Memperbaiki link antar halaman Notion menjadi /projects/<slug>
  - Menggabungkan subpage menjadi satu halaman (bisa dimatikan)
  - Membuat front matter (title, description) yang dipakai situs Astro

Tanpa dependency eksternal: cukup Python 3.9+.
"""

from __future__ import annotations

import argparse
import json
import re
import shutil
import sys
import zipfile
from pathlib import Path
from urllib.parse import unquote

# --------------------------------------------------------------------------- #
# Pola regex
# --------------------------------------------------------------------------- #

UUID_SUFFIX_RE = re.compile(r"[\s_-]*[0-9a-fA-F]{32}$")
MD_LINK_RE = re.compile(r"(!?)\[([^\]]*)\]\(\s*([^)\s]+?)(?:\s+\"[^\"]*\")?\s*\)")
HTML_IMG_RE = re.compile(r"(<img\b[^>]*?\bsrc=)([\"'])(.*?)\2", re.IGNORECASE)
HTML_A_RE = re.compile(r"(<a\b[^>]*?\bhref=)([\"'])(.*?)\2", re.IGNORECASE)
H1_RE = re.compile(r"^\s*#\s+(.+?)\s*$", re.MULTILINE)
IMAGE_EXT = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".avif", ".bmp"}
HEADING_LINE_RE = re.compile(r"^\s{0,3}#{1,6}\s")


# --------------------------------------------------------------------------- #
# Helper
# --------------------------------------------------------------------------- #

def eprint(*args) -> None:
    print(*args, file=sys.stderr)


def slugify(text: str, fallback: str = "untitled") -> str:
    text = text.strip().lower()
    text = re.sub(r"[\u2018\u2019\u201c\u201d]", "", text)
    text = re.sub(r"[^a-z0-9]+", "-", text)
    text = re.sub(r"-{2,}", "-", text).strip("-")
    return text or fallback


def display_name(stem: str) -> str:
    """Nama halaman tanpa suffix UUID."""
    name = UUID_SUFFIX_RE.sub("", stem).strip()
    return name or "Untitled"


def clean_front_matter(text: str) -> tuple[dict[str, str], str]:
    """Pisahkan front matter sederhana (kalau ada) dari body."""
    text = text.lstrip("\ufeff")
    if not text.startswith("---"):
        return {}, text

    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return {}, text

    try:
        end = next(i for i in range(1, len(lines)) if lines[i].strip() == "---")
    except StopIteration:
        return {}, text

    meta: dict[str, str] = {}
    for line in lines[1:end]:
        if ":" in line:
            key, value = line.split(":", 1)
            meta[key.strip()] = value.strip().strip('"\'')

    return meta, "\n".join(lines[end + 1 :])


def strip_markdown(text: str) -> str:
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", text)
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"<[^>]+>", "", text)
    text = re.sub(r"[*_`~>#]+", "", text)
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def first_paragraph(body: str, fallback: str = "") -> str:
    """Ambil paragraf pertama yang layak jadi meta description."""
    in_code = False
    for raw in body.splitlines():
        line = raw.strip()
        if line.startswith("```"):
            in_code = not in_code
            continue
        if in_code or not line:
            continue
        if line.startswith(("<", "|", "---", "!", ">")):
            continue
        if HEADING_LINE_RE.match(line):
            continue
        if re.match(r"^([-*+]|\d+\.)\s", line):
            continue
        prose = strip_markdown(line)
        if len(prose) >= 30:
            if len(prose) > 200:
                prose = prose[:197].rsplit(" ", 1)[0] + "..."
            return prose
    return fallback


def yaml_str(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


# --------------------------------------------------------------------------- #
# Model
# --------------------------------------------------------------------------- #

class Project:
    def __init__(self, slug: str, source: Path) -> None:
        self.slug = slug
        self.source = source
        self.nested: list[Path] = []
        self.title = ""
        self.body = ""
        self.cover: str | None = None
        self.warnings: list[str] = []


# --------------------------------------------------------------------------- #
# Import
# --------------------------------------------------------------------------- #

class Importer:
    def __init__(self, args: argparse.Namespace) -> None:
        self.args = args
        self.repo_root = Path.cwd()
        self.source: Path | None = None
        self.md_map: dict[Path, str] = {}
        self.projects: list[Project] = []
        self.copied: list[tuple[Path, Path]] = []
        self.warnings: list[str] = []
        self.skipped: list[str] = []

    # -- source resolution -------------------------------------------------- #

    def resolve_source(self) -> Path:
        raw = Path(self.args.source).expanduser().resolve()

        if not raw.exists():
            raise SystemExit(f"Sumber tidak ditemukan: {raw}")

        if raw.is_file() and raw.suffix.lower() == ".zip":
            target = (self.repo_root / "notion-export" / raw.stem).resolve()
            marker = target / ".extracted"
            if self.args.keep_extracted and marker.exists():
                print(f"-> Memakai hasil extract sebelumnya: {target}")
                return target

            target.mkdir(parents=True, exist_ok=True)
            print(f"-> Mengekstrak {raw.name} -> {target}")
            with zipfile.ZipFile(raw) as zf:
                zf.extractall(target)
            marker.touch(exist_ok=True)
            return self.find_export_root(target)

        return self.find_export_root(raw)

    def find_export_root(self, folder: Path) -> Path:
        """Kalau folder berisi satu subfolder 'Export-...', masuk ke dalamnya."""
        if list(folder.glob("*.md")):
            return folder
        subdirs = [d for d in folder.iterdir() if d.is_dir() and not d.name.startswith(".")]
        if len(subdirs) == 1 and list(subdirs[0].glob("*.md")):
            return subdirs[0]
        return folder

    # -- discovery ---------------------------------------------------------- #

    def discover(self) -> None:
        assert self.source is not None
        root_md = sorted(d for d in self.source.glob("*.md") if d.is_file())

        if not root_md:
            raise SystemExit(
                f"Tidak ada file .md di {self.source}. "
                "Pastikan export memakai format 'Markdown & CSV'."
            )

        if self.args.root:
            wanted = self.args.root.lower()
            matches = [
                p for p in root_md
                if wanted in display_name(p.stem).lower()
                or wanted == slugify(display_name(p.stem))
            ]
            if not matches:
                names = ", ".join(display_name(p.stem) for p in root_md)
                raise SystemExit(
                    f"--root '{self.args.root}' tidak cocok. Halaman level atas: {names}"
                )
            root_page = matches[0]
        else:
            root_page = root_md[0]
            if len(root_md) > 1:
                eprint(
                    "! Ada beberapa halaman level atas. Dipakai: "
                    f"'{display_name(root_page.stem)}'. Pakai --root untuk memilih."
                )

        root_name = display_name(root_page.stem)
        print(f"-> Halaman utama: {root_name}")

        candidates: list[tuple[str, Path]] = []

        for folder in sorted(self.source.iterdir()):
            if not folder.is_dir() or folder.name.startswith("."):
                continue
            if display_name(folder.name) == root_name:
                continue

            md_files = sorted(folder.rglob("*.md"))
            if not md_files:
                continue

            main = next(
                (f for f in md_files if display_name(f.stem) == display_name(folder.name)),
                md_files[0],
            )
            candidates.append((display_name(folder.name), main))

        for md in root_md:
            if md == root_page:
                continue
            candidates.append((display_name(md.stem), md))

        if not candidates:
            raise SystemExit(
                "Tidak ditemukan subpage di export. Pastikan opsi "
                "'Include subpages' dicentang saat export."
            )

        used: dict[str, int] = {}
        for name, source in candidates:
            slug = slugify(name)
            if slug in used:
                used[slug] += 1
                slug = f"{slug}-{used[slug]}"
            else:
                used[slug] = 1
            project = Project(slug, source)
            self.projects.append(project)

            folder = source.parent
            if folder == self.source:
                folder = None
            if folder:
                project.nested = [f for f in sorted(folder.rglob("*.md")) if f != source]

        if self.args.limit:
            self.projects = self.projects[: self.args.limit]

        for project in self.projects:
            self.md_map[project.source.resolve()] = project.slug
            for nested in project.nested:
                self.md_map[nested.resolve()] = project.slug

        print(f"-> {len(self.projects)} project ditemukan")
        for project in self.projects:
            print(f"   - {project.slug}  (dari {project.source.name})")

    # -- assets ------------------------------------------------------------- #

    def resolve_file(self, base: Path, target: str) -> Path | None:
        cleaned = unquote(target.strip()).replace("\\", "/")
        for candidate in (base / cleaned, self.source / cleaned):  # type: ignore[operator]
            try:
                resolved = candidate.resolve()
            except OSError:
                continue
            if resolved.is_file():
                return resolved
        return None

    def copy_asset(self, src: Path, project: Project) -> str:
        """Salin ke public/ dan return path root-relative untuk Markdown."""
        assert self.source is not None

        if src.suffix.lower() in IMAGE_EXT:
            dest_dir = self.args.images / project.slug
            public_prefix = f"/images/{project.slug}"
        else:
            dest_dir = self.repo_root / "public" / "files" / project.slug
            public_prefix = f"/files/{project.slug}"

        dest_dir.mkdir(parents=True, exist_ok=True)
        filename = slugify(src.stem, "file") + src.suffix.lower()
        dest = dest_dir / filename

        counter = 1
        while dest.exists() and dest.stat().st_size != src.stat().st_size:
            counter += 1
            dest = dest_dir / f"{slugify(src.stem, 'file')}-{counter}{src.suffix.lower()}"

        if not dest.exists():
            shutil.copy2(src, dest)
            self.copied.append((src, dest))

        return f"{public_prefix}/{dest.name}"

    # -- content rewriting -------------------------------------------------- #

    def rewrite(self, md_file: Path, project: Project) -> str:
        text = md_file.read_text(encoding="utf-8", errors="replace").replace("\ufeff", "")
        _, text = clean_front_matter(text)
        base = md_file.parent

        def repl_link(match: re.Match[str]) -> str:
            bang, label, target = match.group(1), match.group(2), match.group(3)

            if re.match(r"^(https?:|mailto:|tel:|#|data:)", target, re.IGNORECASE):
                return match.group(0)

            if "://" in target:
                return match.group(0)

            resolved = self.resolve_file(base, target.split("#")[0])

            if resolved is None:
                if target.lower().endswith(".md"):
                    self.warnings.append(
                        f"{project.slug}: link tidak ditemukan -> {target} (diubah jadi teks)"
                    )
                    return label or ""
                self.warnings.append(f"{project.slug}: file tidak ditemukan -> {target}")
                return match.group(0)

            if resolved.suffix.lower() == ".md":
                slug = self.md_map.get(resolved)
                if slug is None:
                    return label or ""
                anchor = target.split("#", 1)[1] if "#" in target else ""
                suffix = f"#{anchor}" if anchor else ""
                return f"[{label or slug}](/projects/{slug}{suffix})"

            if self.args.no_assets:
                return match.group(0)

            public_path = self.copy_asset(resolved, project)

            if bang == "!":
                return f"![{label}]({public_path})"

            return f"[{label or resolved.stem}]({public_path})"

        text = MD_LINK_RE.sub(repl_link, text)

        def repl_img(match: re.Match[str]) -> str:
            prefix, quote, target = match.group(1), match.group(2), match.group(3)
            if re.match(r"^(https?:|data:)", target, re.IGNORECASE) or self.args.no_assets:
                return match.group(0)
            resolved = self.resolve_file(base, target)
            if resolved is None:
                self.warnings.append(f"{project.slug}: gambar hilang -> {target}")
                return match.group(0)
            public_path = self.copy_asset(resolved, project)
            return f"{prefix}{quote}{public_path}{quote}"

        text = HTML_IMG_RE.sub(repl_img, text)

        def repl_a(match: re.Match[str]) -> str:
            prefix, quote, target = match.group(1), match.group(2), match.group(3)
            if re.match(r"^(https?:|mailto:|#)", target, re.IGNORECASE):
                return match.group(0)
            resolved = self.resolve_file(base, target)
            if resolved is None or resolved.suffix.lower() != ".md":
                return match.group(0)
            slug = self.md_map.get(resolved)
            if slug is None:
                return match.group(0)
            return f"{prefix}{quote}{'/projects/' + slug}{quote}"

        text = HTML_A_RE.sub(repl_a, text)

        # Rapikan sisa export Notion
        text = re.sub(r"\n{4,}", "\n\n\n", text)
        return text.strip()

    def build_project(self, project: Project) -> None:
        body = self.rewrite(project.source, project)

        heading = H1_RE.search(body)
        title = display_name(project.source.stem)
        if heading:
            title = heading.group(1).strip()
            body = (body[: heading.start()] + body[heading.end() :]).lstrip("\n")

        sections = [body]
        if self.args.flatten_subpages:
            for nested in project.nested:
                nested_body = self.rewrite(nested, project)
                nested_heading = H1_RE.search(nested_body)
                nested_title = display_name(nested.stem)
                if nested_heading:
                    nested_title = nested_heading.group(1).strip()
                    nested_body = (
                        nested_body[: nested_heading.start()] + nested_body[nested_heading.end() :]
                    ).lstrip("\n")
                sections.append(f"---\n\n## {nested_title}\n\n{nested_body}")

        project.title = title
        project.body = "\n\n".join(s.strip() for s in sections if s.strip())

        cover_match = MD_LINK_RE.search(project.body)
        if cover_match and cover_match.group(1) == "!":
            project.cover = cover_match.group(3)

    # -- output ------------------------------------------------------------- #

    def write_project(self, project: Project) -> Path:
        meta = {
            "title": project.title,
            "description": first_paragraph(project.body, project.title),
        }

        lines = ["---"]
        lines.append(f"title: {yaml_str(meta['title'])}")
        lines.append(f"description: {yaml_str(meta['description'])}")

        if self.args.date:
            lines.append(f"date: {self.args.date}")

        tags = [t.strip() for t in (self.args.tags or "").split(",") if t.strip()]
        if tags:
            lines.append("tags: " + json.dumps(tags, ensure_ascii=False))

        if self.args.draft:
            lines.append("draft: true")

        featured = self.args.featured and (
            self.args.featured >= 999 or self.projects.index(project) < self.args.featured
        )
        if featured:
            lines.append("featured: true")

        if project.cover:
            lines.append(f"cover: {yaml_str(project.cover.lstrip('/'))}")

        lines.append("---")
        lines.append("")

        content = "\n".join(lines) + project.body + "\n"
        dest = self.args.out / f"{project.slug}.md"
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(content, encoding="utf-8")
        return dest

    def remove_demo(self) -> None:
        removed = 0
        for pattern in ("contoh-*.md", "sample-*.md", "demo-*.md"):
            for path in self.args.out.glob(pattern):
                path.unlink()
                removed += 1
        images_root = self.repo_root / "public" / "images"
        if images_root.exists():
            for folder in images_root.iterdir():
                if folder.is_dir() and folder.name.startswith(("contoh-", "sample-", "demo-")):
                    shutil.rmtree(folder)
                    removed += 1
        if removed:
            print(f"-> {removed} item contoh dihapus")

    # -- run ---------------------------------------------------------------- #

    def run(self) -> int:
        self.source = self.resolve_source()
        print(f"-> Sumber: {self.source}")

        self.discover()

        if self.args.dry_run:
            print("-> Dry run: tidak ada file yang ditulis")
            return 0

        if self.args.remove_demo:
            self.remove_demo()

        for project in self.projects:
            self.build_project(project)

        written = 0
        for project in self.projects:
            dest = self.write_project(project)
            written += 1
            print(f"   [ok] {dest.relative_to(self.repo_root)}")

        csvs = list(self.source.rglob("*.csv"))
        if csvs:
            self.warnings.append(
                f"{len(csvs)} file CSV (database Notion) tidak diimpor otomatis. "
                "Petakan manual kalau perlu."
            )

        print()
        print(f"Selesai: {written} project ditulis, {len(self.copied)} file disalin.")
        if self.warnings:
            print(f"{len(self.warnings)} peringatan:")
            for warning in self.warnings[:20]:
                print(f"  ! {warning}")
            if len(self.warnings) > 20:
                print(f"  ... dan {len(self.warnings) - 20} lainnya")

        print("\nLangkah berikutnya:")
        print("  npm run dev      # cek hasilnya di http://localhost:4321")
        print("  npm run build    # build produksi")
        return 0


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Import export Notion (Markdown & CSV) ke content Astro.",
    )
    parser.add_argument("source", help="Folder hasil export atau file .zip")
    parser.add_argument(
        "--out",
        type=Path,
        default=Path("src/content/projects"),
        help="Folder output content (default: src/content/projects)",
    )
    parser.add_argument(
        "--images",
        type=Path,
        default=Path("public/images"),
        help="Folder output gambar (default: public/images)",
    )
    parser.add_argument("--root", help="Nama halaman utama portofolio di Notion")
    parser.add_argument("--date", help="Tanggal default untuk semua project (YYYY-MM-DD)")
    parser.add_argument("--tags", help="Tag default, dipisah koma: 'QA,Playwright'")
    parser.add_argument(
        "--featured",
        type=int,
        nargs="?",
        const=999,
        default=0,
        help="Tandai N project pertama sebagai featured (tanpa nilai = semua)",
    )
    parser.add_argument("--draft", action="store_true", help="Tandai semua project sebagai draft")
    parser.add_argument("--limit", type=int, help="Batasi jumlah project yang diimpor")
    parser.add_argument("--dry-run", action="store_true", help="Hanya tampilkan rencana")
    parser.add_argument(
        "--remove-demo", action="store_true", help="Hapus project contoh bawaan template"
    )
    parser.add_argument(
        "--no-assets",
        action="store_true",
        help="Jangan salin gambar/file, biarkan path aslinya",
    )
    parser.add_argument(
        "--no-flatten",
        dest="flatten_subpages",
        action="store_false",
        help="Jangan gabungkan subpage ke halaman project",
    )
    parser.add_argument(
        "--keep-extracted",
        action="store_true",
        help="Pakai ulang hasil extract ZIP sebelumnya di notion-export/",
    )
    parser.set_defaults(flatten_subpages=True)
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding="utf-8", errors="replace")  # type: ignore[attr-defined]
        except Exception:
            pass

    args = parse_args(argv if argv is not None else sys.argv[1:])
    args.out = (Path.cwd() / args.out).resolve()
    args.images = (Path.cwd() / args.images).resolve()
    try:
        return Importer(args).run()
    except KeyboardInterrupt:
        return 130


if __name__ == "__main__":
    raise SystemExit(main())
