"""Render the AZ-104 study plan (Markdown) and lab guide (JSON) to Word files.

Usage: python make_docs.py [--out-dir FOLDER]

Both outputs are overwritten on every run and are byte-for-byte repeatable.
"""
import argparse
import io
import json
import re
import zipfile
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List

from docx import Document
from docx.document import Document as DocumentObject
from docx.enum.section import WD_ORIENT
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt

FIXED_TIME = datetime(2026, 11, 25, 0, 0, 0)
ZIP_TIME = (2026, 11, 25, 0, 0, 0)
PORTAL_LABEL_PATTERN = re.compile(r"Portal:|No portal route:?")
LINK_PATTERN = re.compile(r"\[([^\]]+)\]\((https://[^)\s]+)\)|(https://[^\s<>\"']+)")
TABLE_DIVIDER = re.compile(r"^:?-{3,}:?$")
NUMBERED = re.compile(r"^\d+\.\s")
DOMAIN_NAMES = {
    1: "1 Manage Azure identities and governance",
    2: "2 Implement and manage storage",
    3: "3 Deploy and manage Azure compute resources",
    4: "4 Implement and manage virtual networking",
    5: "5 Monitor and maintain Azure resources",
}
LAB_FRONT_MATTER = [
    ("Cost warning", [
        "Azure bills by the hour for anything that exists. Each lab shows an approximate East US retail cost dated 2026-11-25; check the pricing calculator before you start.",
        "Budgets only notify. They do not stop spending, and they are checked about every 24 hours, so an alert can arrive about a day late. Auto-shutdown on every VM and deleting the resource group at the end of each lab are the real guards.",
    ]),
    ("How to use this guide", [
        "1. Do Lab 0 first. It sets up a budget alert and auto-shutdown.",
        "2. For each lab, do the Pre-flight part first. It checks which subscription you are in (Is this your lab subscription?) and creates the resource group.",
        "3. Build with the portal first. The command line and PowerShell alternatives are shown in monospace. If a command's flag is rejected, run it with -h and read the help.",
        "4. Verify, then break the lab on purpose (Break it), diagnose and repair it (Fix it), and finally Clean up.",
        "5. Read What the exam asks at the end of each lab.",
    ]),
    ("Naming rule and region", [
        "Every lab uses one resource group named rg-az104-labNN, where NN is the two-digit lab number (for example rg-az104-lab07). Lab 12 also uses rg-az104-lab12-vault.",
        "Every lab uses the region East US 2. Bastion Developer, used in some labs, is not offered in East US.",
    ]),
    ("Tear down all labs", [
        "At the end of the course (or any time you are unsure), open Resource groups in the portal, search for rg-az104-lab and delete each group: open it, choose Delete resource group, and type the group name to confirm.",
        "Remove locks and policy assignments first, because a lock blocks a group delete. Recovery Services vaults must have their backup data deleted first, and their soft-deleted items can take 14 days to expire. Entra users, groups and custom roles are not in a resource group, so delete them by hand.",
        "Keep the subscription budget from Lab 0.",
    ]),
    ("Least privilege and MFA", [
        "Use the Owner role only on your lab subscription, never on a work or client subscription. Turn on multi-factor authentication (MFA) for your account. If you create a practice service principal, delete its secrets when you finish, and never put passwords, keys or SAS links in notes you share.",
    ]),
]


def new_document(landscape: bool = False) -> DocumentObject:
    """Create an empty document with fixed core properties.

    Args:
        landscape: Use landscape pages (wide tables).

    Returns:
        The new python-docx document.
    """
    document = Document()
    properties = document.core_properties
    properties.author = "Silicon Scripted"
    properties.last_modified_by = "Silicon Scripted"
    properties.created = FIXED_TIME
    properties.modified = FIXED_TIME
    properties.revision = 1
    if landscape:
        section = document.sections[0]
        section.orientation = WD_ORIENT.LANDSCAPE
        section.page_width, section.page_height = section.page_height, section.page_width
    return document


def add_hyperlink(paragraph: Any, text: str, url: str) -> None:
    """Append a clickable, underlined link to a paragraph."""
    relationship_id = paragraph.part.relate_to(url, RT.HYPERLINK, is_external=True)
    link = OxmlElement("w:hyperlink")
    link.set(qn("r:id"), relationship_id)
    run = OxmlElement("w:r")
    properties = OxmlElement("w:rPr")
    color = OxmlElement("w:color")
    color.set(qn("w:val"), "0563C1")
    underline = OxmlElement("w:u")
    underline.set(qn("w:val"), "single")
    properties.append(color)
    properties.append(underline)
    run.append(properties)
    text_element = OxmlElement("w:t")
    text_element.text = text
    text_element.set(qn("xml:space"), "preserve")
    run.append(text_element)
    link.append(run)
    paragraph._p.append(link)


def add_inline(paragraph: Any, text: str, size: Any = None) -> None:
    """Write text into a paragraph, turning links and bare https URLs into hyperlinks."""
    position = 0
    for match in LINK_PATTERN.finditer(text):
        paragraph.add_run(text[position:match.start()])
        if match.group(1):
            add_hyperlink(paragraph, match.group(1), match.group(2))
            position = match.end()
        else:
            url = match.group(3).rstrip(".,;:)")
            add_hyperlink(paragraph, url, url)
            position = match.start() + len(url)
    paragraph.add_run(text[position:])
    if size is not None:
        for run in paragraph.runs:
            run.font.size = size


def add_code(container: Any, text: str) -> None:
    """Add a monospace paragraph (a command or a code block line)."""
    paragraph = container.add_paragraph()
    run = paragraph.add_run(text)
    run.font.name = "Consolas"
    run.font.size = Pt(9)
    run._element.rPr.rFonts.set(qn("w:eastAsia"), "Consolas")
    paragraph.paragraph_format.left_indent = Pt(14)
    paragraph.paragraph_format.space_after = Pt(4)


def add_text(document: DocumentObject, text: str, style: str = "Normal") -> None:
    """Add one paragraph of text (links become hyperlinks) in the given style."""
    add_inline(document.add_paragraph(style=style), text)


def add_table(document: DocumentObject, rows: List[List[str]]) -> None:
    """Add a bordered table whose first row is a bold header."""
    table = document.add_table(rows=len(rows), cols=len(rows[0]))
    table.style = "Table Grid"
    for row_index, cells in enumerate(rows):
        for column_index, cell_text in enumerate(cells[:len(rows[0])]):
            paragraph = table.cell(row_index, column_index).paragraphs[0]
            add_inline(paragraph, cell_text, Pt(10))
            if row_index == 0:
                for run in paragraph.runs:
                    run.bold = True
    document.add_paragraph()


def split_row(line: str) -> List[str]:
    """Split a Markdown table line into trimmed cell strings."""
    return [cell.strip() for cell in line.strip().strip("|").split("|")]


def save_deterministic(document: DocumentObject, output_path: Path) -> None:
    """Save a document with fixed zip timestamps so reruns give identical bytes."""
    buffer = io.BytesIO()
    document.save(buffer)
    with zipfile.ZipFile(buffer) as source, zipfile.ZipFile(output_path, "w", zipfile.ZIP_DEFLATED) as target:
        for info in source.infolist():
            entry = zipfile.ZipInfo(info.filename, date_time=ZIP_TIME)
            entry.compress_type = zipfile.ZIP_DEFLATED
            entry.create_system = 0
            target.writestr(entry, source.read(info.filename))


def render_markdown(document: DocumentObject, lines: List[str]) -> None:
    """Render the supported Markdown subset into a document."""
    in_code = False
    cover_open = False
    table_rows: List[List[str]] = []
    for line in lines + [""]:
        if table_rows and not line.startswith("|"):
            add_table(document, table_rows)
            table_rows = []
        if line.startswith("```"):
            in_code = not in_code
        elif in_code:
            add_code(document, line)
        elif line.startswith("|"):
            cells = split_row(line)
            if not all(TABLE_DIVIDER.match(cell) for cell in cells):
                table_rows.append(cells)
        elif line.startswith("# "):
            document.add_heading(line[2:].strip(), 0)
            cover_open = True
        elif line.startswith("## ") or line.startswith("### "):
            if cover_open:
                document.add_page_break()
                cover_open = False
            level = 1 if line.startswith("## ") else 2
            document.add_heading(line.lstrip("#").strip(), level)
        elif line.startswith("- "):
            add_text(document, line[2:], "List Bullet")
        elif NUMBERED.match(line):
            add_text(document, line)
        elif line.strip():
            add_text(document, line.strip())


def render_study_plan(markdown_path: Path, output_path: Path) -> None:
    """Render study-plan.md to a landscape Word document."""
    lines = Path(markdown_path).read_text(encoding="utf-8").splitlines()
    document = new_document(landscape=True)
    render_markdown(document, lines)
    save_deterministic(document, Path(output_path))


def add_portal(document: DocumentObject, text: str, style: str = "Normal") -> None:
    """Add a paragraph with a bold leading label, then the text.

    Text that already starts with "Portal:" or "No portal route" keeps that label (made
    bold); any other text gets "Portal: " added in front.
    """
    paragraph = document.add_paragraph(style=style)
    label = PORTAL_LABEL_PATTERN.match(text)
    if label:
        paragraph.add_run(label.group(0)).bold = True
        text = text[label.end():]
    else:
        paragraph.add_run("Portal: ").bold = True
    add_inline(paragraph, text)


def add_steps(document: DocumentObject, steps: List[Any]) -> None:
    """Add lab steps: prose as bullets, commands in monospace, portal routes as labelled paragraphs."""
    for step in steps:
        if isinstance(step, dict) and "portal" in step:
            add_portal(document, step["portal"])
        elif isinstance(step, dict):
            add_code(document, step["cmd"])
        else:
            add_text(document, step, "List Bullet")


def add_lab(document: DocumentObject, lab: Dict[str, Any]) -> None:
    """Render one lab: intro, cost, prerequisites, parts, verify, break, fix, clean up, exam."""
    document.add_heading(f"Lab {lab['id']}: {lab['title']}", 1)
    add_text(document, f"Goal: {lab['title']}. Do the Pre-flight part first, then build, break it, fix it and clean up.")
    domains = "; ".join(DOMAIN_NAMES[number] for number in lab["d"])
    region = lab.get("region", "East US 2")
    add_text(document, f"Domain: {domains}. Time: {lab['time']}. Region: {region}.")
    document.add_heading("Cost", 2)
    add_text(document, lab["cost"])
    document.add_heading("Prerequisites", 2)
    for item in lab["prereq"]:
        add_text(document, item, "List Bullet")
    for part in lab["parts"]:
        document.add_heading(part["t"], 2)
        add_steps(document, part["s"])
    document.add_heading("Verify", 2)
    for item in lab["verify"]:
        add_text(document, item, "List Bullet")
    document.add_heading("Break it", 2)
    for pair in lab["brk"]:
        add_text(document, "Symptom: " + pair["sym"], "List Bullet")
        add_text(document, "Cause: " + pair["cause"])
        if pair.get("portal"):
            add_portal(document, pair["portal"])
    document.add_heading("Fix it", 2)
    for pair in lab["brk"]:
        add_text(document, "For: " + pair["sym"], "List Bullet")
        add_text(document, "Fix: " + pair["fix"])
    document.add_heading("Clean up", 2)
    for number, item in enumerate(lab["cleanup"], 1):
        add_text(document, f"{number}. {item}")
    document.add_heading("What the exam asks", 2)
    for item in lab["exam"]:
        add_text(document, item, "List Bullet")
    if lab.get("fallback"):
        add_text(document, lab["fallback"])


def render_labs(json_path: Path, output_path: Path) -> None:
    """Render labs.json to the lab guide Word document."""
    labs = json.loads(Path(json_path).read_text(encoding="utf-8"))
    document = new_document()
    document.add_heading("AZ-104 Lab Guide", 0)
    add_text(document, "Thirteen build, break and fix labs for the Azure Administrator exam. Outline: Skills measured as of April 17, 2026, checked 2026-11-25; recheck before booking.")
    for heading, paragraphs in LAB_FRONT_MATTER:
        document.add_heading(heading, 1)
        for paragraph in paragraphs:
            add_text(document, paragraph)
    for lab in labs:
        document.add_page_break()
        add_lab(document, lab)
    save_deterministic(document, Path(output_path))


def main() -> int:
    """Create study-plan.docx and labs.docx from the sources next to this script."""
    here = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description="Make the AZ-104 Word documents.")
    parser.add_argument("--out-dir", type=Path, default=here, help="folder for the .docx files")
    arguments = parser.parse_args()
    arguments.out_dir.mkdir(parents=True, exist_ok=True)
    render_study_plan(here / "study-plan.md", arguments.out_dir / "study-plan.docx")
    render_labs(here / "labs.json", arguments.out_dir / "labs.docx")
    print("wrote study-plan.docx and labs.docx in " + str(arguments.out_dir))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
