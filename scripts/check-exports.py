"""Validate deliverables from the print build before publishing them."""
import argparse
from pathlib import Path
import re
import subprocess
from xml.etree import ElementTree as ET
from zipfile import ZipFile

OUT = Path("exports")


def check_pdf(path, solutions=None):
    subprocess.run(["qpdf", "--check", path], check=True, stdout=subprocess.DEVNULL)
    text = subprocess.check_output(["pdftotext", path, "-"], text=True)
    pages = text.removesuffix("\f").split("\f")
    for number, page in enumerate(pages, 1):
        if not page.strip() or "??" in page or "\ufffd" in page:
            raise ValueError(f"{path} page {number} blank or unresolved")
    if solutions is not None and bool(re.search(r"^Solution\b", text, re.M)) != solutions:
        raise ValueError(f"{path} has incorrect solution visibility")
    for log in path.parent.glob(f"{path.stem.removesuffix('-student')}_logs/*.log"):
        for line in log.read_text(errors="replace").splitlines():
            if re.search(r"Missing character:|undefined references|LaTeX Error:|^! ", line):
                raise ValueError(f"{log} {line}")


def check_word():
    with ZipFile(OUT / "modern-physics.docx") as archive:
        if archive.testzip():
            raise ValueError("Corrupt Word archive")
        doc = ET.fromstring(archive.read("word/document.xml"))
        for element in ("oMath", "drawing"):
            if doc.find(f".//{{*}}{element}") is None:
                raise ValueError(f"Missing Word {element}")
        if not any(name.startswith("word/media/") for name in archive.namelist()):
            raise ValueError("Missing embedded Word media")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("target", choices=["full", "student", "chapters", "docx", "all", "offprints"])
    parser.add_argument("files", nargs="*", type=Path)
    args = parser.parse_args()
    target = args.target
    if target == "offprints":
        if not args.files:
            parser.error("Specify the chapter sources")
        for source in args.files:
            check_pdf(OUT / source.with_suffix(".pdf").name)
    if target in ("full", "all"):
        check_pdf(OUT / "modern-physics.pdf", True)
    if target in ("student", "all"):
        check_pdf(OUT / "modern-physics-student.pdf", False)
    if target in ("chapters", "all"):
        chapters = sorted(Path("chapters").glob("ch-*.md"))
        if len(chapters) != 14:
            raise ValueError("Expected 14 chapter sources")
        for chapter in chapters:
            check_pdf(OUT / chapter.with_suffix(".pdf").name)
    if target in ("docx", "all"):
        check_word()
