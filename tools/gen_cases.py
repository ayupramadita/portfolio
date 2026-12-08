# One-off generator for the thin case study pages.
import io
import os

pages = [
    ("space-apps", "Space Apps", "Employee productivity platform - Salt Indonesia"),
    ("glabs", "GLabs", "QA management platform - Salt Indonesia"),
    ("jiwara", "Jiwara.ai", "AI agent marketplace"),
    ("simpul", "Simpul.ai", "Enterprise AI infrastructure platform"),
    ("galaxy", "Galaxy System", "Centralized employee portal - Salt Indonesia"),
    ("salt-group", "Salt Indonesia Group Website", "Company profile for the SALT.ID ecosystem"),
    ("hse", "HSE Management System", "Health, safety and environment platform - PT Riung Mitra Lestari"),
    ("recruitment", "Recruitment System", "Candidate portal and HR dashboard - Sinarmas Mining"),
    ("expense", "Expense Management System", "Reimbursement and financial approval - PT Geo Dipa Energi"),
    ("booking", "Office Booking System", "Hybrid-work booking with QR check-in - FWD Insurance"),
    ("ims", "Integrated Management System", "Audit and document management - PT Riung Mitra Lestari"),
]

# Favicon: the transparent PNG network mark, in a dark and a light copy - the browser picks the
# copy that matches the visitor's system appearance (assets/favicon-*.png) - plus a touch icon.
FAVICONS = (
    '  <link rel="icon" href="assets/favicon-16-dark.png" sizes="16x16" type="image/png" media="(prefers-color-scheme: dark)" />\n'
    '  <link rel="icon" href="assets/favicon-32-dark.png" sizes="32x32" type="image/png" media="(prefers-color-scheme: dark)" />\n'
    '  <link rel="icon" href="assets/favicon-16.png" sizes="16x16" type="image/png" media="(prefers-color-scheme: light)" />\n'
    '  <link rel="icon" href="assets/favicon-32.png" sizes="32x32" type="image/png" media="(prefers-color-scheme: light)" />\n'
    '  <link rel="apple-touch-icon" href="assets/apple-touch-icon.png" />'
)

TMPL = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>{title} · Ayu Pramadita Dewi</title>
  <meta name="description" content="Case study: {desc}. QA case study by Ayu Pramadita Dewi." />
  <meta name="theme-color" content="#0e7c66" />
  <link rel="icon" href="assets/favicon-16-dark.png" sizes="16x16" type="image/png" media="(prefers-color-scheme: dark)" />
  <link rel="icon" href="assets/favicon-32-dark.png" sizes="32x32" type="image/png" media="(prefers-color-scheme: dark)" />
  <link rel="icon" href="assets/favicon-16.png" sizes="16x16" type="image/png" media="(prefers-color-scheme: light)" />
  <link rel="icon" href="assets/favicon-32.png" sizes="32x32" type="image/png" media="(prefers-color-scheme: light)" />
  <link rel="apple-touch-icon" href="assets/apple-touch-icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Poppins:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="assets/styles.css" />
</head>
<body>
  <a class="skip" href="#caseRoot">Skip to content</a>

  <header class="nav">
    <div class="wrap nav__inner">
      <a href="index.html" class="nav__logo" aria-label="Ayu Pramadita, back to home">Ayu<span aria-hidden="true">.</span></a>
      <nav class="nav__links" id="navLinks" aria-label="Sections">
        <a href="index.html#about">About</a>
        <a href="index.html#services">Services</a>
        <a href="index.html#skills">Skills</a>
        <a href="index.html#work">Work</a>
        <a href="index.html#experience">Experience</a>
        <a href="index.html#contact">Contact</a>
      </nav>
      <a class="nav__cv" data-cv target="_blank" rel="noopener">CV (PDF)</a>
      <button class="nav__menu" id="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12" /><path d="M2 8h12" /><path d="M2 12h12" /></svg>
      </button>
    </div>
  </header>

  <div class="app-error" id="appError" role="alert" hidden>
    <div class="wrap">
      <strong>This page couldn't load its content.</strong>
      Refresh the page. If it keeps happening, email
      <a href="mailto:ayupramaditadewi@gmail.com">ayupramaditadewi@gmail.com</a>.
    </div>
  </div>

  <main id="caseRoot" aria-label="Case study"></main>

  <footer class="footer">
    <div class="wrap">
      <p>© <span id="year"></span> Ayu Pramadita Dewi</p>
    </div>
  </footer>

  <script src="assets/data.js" defer></script>
  <script>window.CASE_PAGE = "{id}";</script>
  <script src="assets/case.js" defer></script>
</body>
</html>
"""

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # repo root, not tools/

for pid, title, desc in pages:
    path = os.path.join(BASE, pid + ".html")
    with io.open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(TMPL.format(id=pid, title=title, desc=desc, favicons=FAVICONS))
    print("wrote", pid + ".html")
