"""Připraví odevzdání: ZIP portfolio-zarsky.zip v kořeni projektu.

Spuštění z kořene projektu:
  python tools/make-zip.py            → vytvoří portfolio-zarsky.zip
  python tools/make-zip.py --slozka   → místo ZIPu nakopíruje stejný obsah do odevzdani/portfolio/ (náhled)
"""
import shutil
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_ZIP = ROOT / "portfolio-zarsky.zip"
OUT_DIR = ROOT / "odevzdani" / "portfolio"

EXCLUDE_DIRS = {".git", ".claude", "_originals", "__pycache__", ".vs", ".vscode", "odevzdani", "tools"}
EXCLUDE_FILES = {"CLAUDE.md", "POZNAMKY-PREZENTACE.md", "NAVOD.md", "homepage-wireframe-mobile.html", "homepage-wireframe-description.md"}


def files():
    for path in sorted(ROOT.rglob("*")):
        rel = path.relative_to(ROOT)
        if any(part in EXCLUDE_DIRS for part in rel.parts) or path.name in EXCLUDE_FILES or path.suffix == ".zip":
            continue
        if path.is_file():
            yield path, rel


if "--slozka" in sys.argv:
    if OUT_DIR.exists():
        shutil.rmtree(OUT_DIR)
    count = size = 0
    for path, rel in files():
        dest = OUT_DIR / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, dest)
        count += 1
        size += path.stat().st_size
    print(f"Hotovo: {OUT_DIR.relative_to(ROOT)} ({count} souborů, {size / 1024 / 1024:.1f} MB)")
else:
    count = 0
    with zipfile.ZipFile(OUT_ZIP, "w", zipfile.ZIP_DEFLATED) as zf:
        for path, rel in files():
            zf.write(path, Path("portfolio") / rel)
            count += 1
    print(f"Hotovo: {OUT_ZIP.name} ({count} souborů, {OUT_ZIP.stat().st_size / 1024 / 1024:.1f} MB)")
