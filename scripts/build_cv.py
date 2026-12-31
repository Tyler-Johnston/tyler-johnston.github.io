# /// script
# dependencies = ["reportlab==4.2.5"]
# ///
"""Builds the one-page CV. Run: uv run scripts/build_cv.py [output.pdf]

The public copy has no phone number. For a private copy, set CV_PHONE and write it outside this repo:
CV_PHONE="..." uv run scripts/build_cv.py ~/Documents/cv-private.pdf
"""
import os
import sys

from reportlab.lib.pagesizes import letter
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen import canvas

LEFT, RIGHT, TOP, BOTTOM = 36, 576, 749, 32
SIZE, LINE = 9.2, 10.8
REGULAR, BOLD = "Helvetica", "Helvetica-Bold"

CONTACT = [
    ("Portugal", None),
    *([(os.environ["CV_PHONE"], None)] if os.environ.get("CV_PHONE") else []),
    ("contact.tylerjohnston@proton.me", "mailto:contact.tylerjohnston@proton.me"),
    ("tyler-johnston.github.io", "https://tyler-johnston.github.io"),
    ("linkedin.com/in/tylerjohnstonn", "https://linkedin.com/in/tylerjohnstonn"),
]

SUMMARY = (
    "Associate Back-end Engineer at WPP Enterprise Solutions, working mostly with Shopify for an e-commerce client. "
    "MSc Information Management candidate at NOVA IMS, specializing in Business Intelligence. Experience across "
    "production application development, REST APIs, databases, computer vision research, analytics, QA, and production "
    "support."
)

SKILLS = [
    ("Programming:", "C#, TypeScript, JavaScript, Python, Java, C++"),
    ("Frameworks:", ".NET, React.js, Angular, REST APIs, Shopify (Liquid)"),
    ("Cloud & DevOps:", "AWS, Docker, Supabase, Firebase, Git, CI/CD, Agile/Scrum, QA"),
    ("Data & BI:", "Oracle SQL, PostgreSQL, Power BI, Microsoft Fabric, Pandas"),
    ("Certifications:", "AWS Certified Cloud Practitioner (Nov 2026)"),
    ("Languages:", "English (Native), Portuguese (B1, certified by LanguageCraft)"),
]

# (heading, right-aligned text, plain lines, bullets)
EDUCATION = [
    ("NOVA IMS, Lisbon, Portugal", "Sep 2025 - Jul 2027",
     ["Master’s in Information Management | Business Intelligence Specialization | Currently Enrolled"], []),
    ("Utah State University, Logan, Utah (USA)", "Aug 2020 - May 2024",
     ["B.S. in Computer Science, Minor in Mathematics | Magna Cum Laude | GPA: 3.92 / 4.00 | Presidential Scholarship"], []),
]

EXPERIENCE = [
    ("Associate Back-end Engineer, WPP Enterprise Solutions | Porto, Portugal", "Sep 2026 - Present", [], [
        "Audited 2,100+ custom code entries in an e-commerce client’s multi-market Shopify theme using AI coding tools, "
        "scoring each for risk and finding that more than half had exact copies elsewhere in the theme.",
    ]),
    ("Full Stack Developer, Footprints, Inc. (aerospace/steel-manufacturing software) | Logan, UT", "Mar 2024 - Aug 2025", [], [
        "Built and maintained production workflow applications for engineering teams using REST APIs, Oracle SQL, and Visual Basic.",
        "Helped modernize engineering software for a long-standing aerospace client, replacing a legacy 4D system of many "
        "separate parts with a single C#/.NET back end and a JavaScript (Ext JS, jQuery) front end.",
        "Completed 240+ full-stack tasks across Agile sprints, turning stakeholder requirements into working features.",
        "Served as a dedicated QA owner for releases, testing changes across the stack and tracing defects to their root cause.",
        "Optimized SQL queries, service-layer logic, and data retrieval across production systems.",
    ]),
    ("Computer Vision Research Assistant, Utah State University | Logan, UT", "Jan 2024 - May 2024", [], [
        "Built computer vision pipelines using YOLOv8 and Roboflow to detect curb ramps, pedestrian signage, and traffic "
        "lights in Google Street View imagery, to help assess street accessibility under the Americans with Disabilities Act (ADA).",
        "Automated image retrieval and GPS metadata extraction to build geospatial datasets and accessibility heatmaps for "
        "cities including Salt Lake City and Logan, Utah.",
    ]),
    ("Modern C++ Teaching Assistant, Utah State University | Logan, UT", "Aug 2023 - Dec 2023", [], [
        "Prototyped new homework assignments for future semesters, including a templated C++20 vector class that stores its "
        "elements in a linked list of fixed-size buckets and splits each bucket as it fills.",
        "Wrote custom bidirectional iterators for the vector and tested its insert, remove, and splitting logic with GoogleTest.",
        "Graded assignments and held weekly office hours, helping students debug templates, iterators, and STL containers.",
    ]),
    ("Web Developer, Space Dynamics Laboratory | Remote", "Mar 2023 - Jun 2023", [], [
        "Developed a full-stack visual workflow editor that replaced manual XML editing, letting users build pipelines by "
        "dragging, dropping, and connecting nodes with editable parameters, with JSON and XML import and export.",
        "Built it with React, React Flow, C#/.NET, and Docker microservices.",
    ]),
]

PROJECTS = [
    ("Flashcard Dungeon | Full-Stack Study App (flashcarddungeon.com)", "Angular / TypeScript / Supabase", [], [
        "Built a study app that pairs FSRS-6 spaced repetition with RPG combat, unlockable characters, and multiple study modes.",
        "Secured user data with row-level security and server-side purchase functions, with app and database tests running in CI.",
        "Built a research platform into the app for my MSc thesis, prepared for a pilot of randomized extra practice on cards not yet due.",
        "Designed a research log that works offline in IndexedDB and syncs to Supabase/PostgreSQL without duplicating records, "
        "keeping extra practice separate from the review schedule.",
    ]),
    ("Parallax Poker | Character-Driven Poker Roguelite", "C# / Godot 4 / Python", [], [
        "Built a Texas Hold’em roguelite with a rules-correct engine covering all-ins, raise reopening, uncalled chip refunds, "
        "and O(1) hand evaluation.",
        "Developed AI opponents with 15+ behavior parameters, weighing equity, draws, board texture, stack depth, and tilt to "
        "give each one a distinct playing style.",
        "Built a Monte Carlo pipeline with headless Godot, Python, and Pandas that tested 9 AI opponents over 288,000 simulated "
        "hands to find win-rate outliers.",
    ]),
    ("Absentee Analysis | Employee Segmentation Tool", "Python / scikit-learn / Flask", [], [
        "Grouped 700 employee records into three K-Means profiles, finding that the longest commuters had the lowest average absence.",
        "Built a Flask app that uses a Random Forest model to match a new employee to a profile and show its typical absence.",
    ]),
]


def render(path, gap):
    """Draws the CV with `gap` points between entries; returns the last baseline."""
    pdf = canvas.Canvas(path, pagesize=letter)
    pdf.setTitle("Tyler Johnston - CV")
    pdf.setAuthor("Tyler Johnston")

    def text(x, y, value, font=REGULAR, size=SIZE):
        pdf.setFont(font, size)
        pdf.drawString(x, y, value)
        return x + pdf.stringWidth(value, font, size)

    def section(y, title):
        y -= 2 * gap
        text(LEFT, y, title, BOLD, 10.5)
        pdf.setLineWidth(0.6)
        pdf.line(LEFT, y - 4, RIGHT, y - 4)
        return y - 16.5

    def entries(y, items):
        for i, (heading, right, lines, bullets) in enumerate(items):
            if i:
                y -= gap
            text(LEFT, y, heading, BOLD)
            text(RIGHT - pdf.stringWidth(right, BOLD, SIZE), y, right, BOLD)
            y -= LINE
            for line in lines:
                text(LEFT, y, line)
                y -= LINE
            for bullet in bullets:
                text(41, y, "•")
                for line in simpleSplit(bullet, REGULAR, SIZE, RIGHT - 50):
                    text(50, y, line)
                    y -= LINE
        return y

    pdf.setFont(BOLD, 18)
    pdf.drawCentredString((LEFT + RIGHT) / 2, TOP, "Tyler Johnston")
    y = TOP - 16
    x = (LEFT + RIGHT - pdf.stringWidth(" | ".join(label for label, _ in CONTACT), REGULAR, 8.5)) / 2
    for i, (label, url) in enumerate(CONTACT):
        if i:
            x = text(x, y, " | ", size=8.5)
        end = text(x, y, label, size=8.5)
        if url:
            pdf.linkURL(url, (x, y - 2, end, y + 8))
        x = end

    y = section(y - 17, "PROFESSIONAL SUMMARY")
    for line in simpleSplit(SUMMARY, REGULAR, SIZE, RIGHT - LEFT):
        text(LEFT, y, line)
        y -= LINE
    y = entries(section(y, "EDUCATION"), EDUCATION)
    y = section(y, "SKILLS & CERTIFICATIONS")
    for label, value in SKILLS:
        text(text(LEFT, y, label + " ", BOLD), y, value)
        y -= LINE
    y = entries(section(y, "EXPERIENCE"), EXPERIENCE)
    y = entries(section(y, "PROJECTS"), PROJECTS)
    pdf.save()
    return y + LINE


if __name__ == "__main__":
    path = sys.argv[1] if len(sys.argv) > 1 else "public/cv.pdf"
    # Spread whatever space is left evenly: five section gaps count double.
    units = 2 * 5 + sum(len(items) - 1 for items in (EDUCATION, EXPERIENCE, PROJECTS))
    gap = (render(path, 0) - BOTTOM) / units
    if gap < 1.5:
        sys.exit(f"CV text is too long for one page (gap {gap:.2f}pt); shorten it.")
    render(path, gap)
    print(f"Wrote {path} (gap {gap:.2f}pt)")
