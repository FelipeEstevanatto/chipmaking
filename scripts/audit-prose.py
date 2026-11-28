#!/usr/bin/env python3
"""Audit the prose against the writing rules in AGENTS.md ("How it reads").

The rules come from the no-ai-slop skill. Most of them need a reader; three do not, and they are the
three that drifted:

  em-dash         an em dash in a repository path or text file, including encoded forms.
  prose-banned    a word from the banned list (delve, robust, leverage, ...).
  prose-empty     an often-empty phrase ("it is worth noting", "in order to", "vale notar", ...).

The em-dash check covers Git-tracked and unignored files. The banned-word and empty-phrase checks
apply to chapter prose and frontmatter descriptions.

Usage:
    python scripts/audit-prose.py            # check, exit 1 on a violation
    python scripts/audit-prose.py --list     # per-file findings
"""
from __future__ import annotations

import glob
import os
import re
import subprocess
import sys
from pathlib import Path

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Prose lives in the chapter pairs only; the theme's own strings are not audited here.
PAGES = sorted(
    glob.glob(os.path.join(REPO, "docs", "*.md"))
    + glob.glob(os.path.join(REPO, "docs", "en", "*.md"))
)

# The bibliography is checked for em dashes with the rest of the repository.
SKIP_FILES = {"referencias.md"}

EM_DASH_CODE = 0x2014
EM_DASH_HEX = f"{EM_DASH_CODE:x}"
EM_DASH_RE = re.compile(
    chr(EM_DASH_CODE)
    + rf"|&[m]dash\b;?|&#0*{EM_DASH_CODE}(?!\d);?|&#x0*{EM_DASH_HEX}(?![0-9a-f]);?"
    + rf"|\\u{EM_DASH_HEX}|\\u\{{{EM_DASH_HEX}\}}|\\U{EM_DASH_CODE:08x}"
    + "|"
    + "".join(f"%{byte:02x}" for byte in chr(EM_DASH_CODE).encode("utf-8")),
    re.IGNORECASE,
)

BANNED = [
    "delve", "foster", "leverage", "utilize", "facilitate", "empower", "streamline", "robust",
    "cutting-edge", "paradigm shift", "game changer", "tapestry", "realm", "beacon", "multifaceted",
    "meticulous", "intricate", "paramount", "transformative", "elevate", "embark", "supercharge",
    "harness", "ever-evolving",
]

EMPTY = [
    "it's worth noting", "it is worth noting", "at the end of the day", "when it comes to",
    "at its core", "in today's world", "in the age of", "the reality is", "the truth is",
    "with regard to", "going forward",
    # Portuguese mirrors of the same phrases.
    "vale notar", "vale a pena notar", "é importante notar", "no final do dia",
    "no mundo de hoje", "a realidade é", "a verdade é", "com relação a", "daqui para frente",
]

BANNED_RE = re.compile(r"\b(" + "|".join(re.escape(w) for w in BANNED) + r")\b", re.IGNORECASE)
EMPTY_RE = re.compile("|".join(re.escape(p) for p in EMPTY), re.IGNORECASE)


def prose_lines(path: str):
    """Yield (line number, text) for the lines of a page that count as running prose."""
    lines = open(path, encoding="utf-8").read().splitlines()

    start = 0
    if lines and lines[0].strip() == "---":
        end = 1
        while end < len(lines) and lines[end].strip() != "---":
            end += 1
        # Frontmatter is metadata, with one exception: `description` ships as the page's own summary,
        # in search results and in link previews, so it is prose the reader sees. `title` is a page
        # title and is exempt; the other fields carry no sentences.
        for n in range(1, end):
            if not lines[n].lstrip().startswith("title:"):
                yield n + 1, lines[n]
        start = end + 1

    fence = False
    for n in range(start, len(lines)):
        stripped = lines[n].strip()
        if stripped.startswith("```"):
            fence = not fence
            continue
        if fence or stripped.startswith("|") or stripped.startswith("<!--"):
            continue
        # Standalone markup does not count as prose for the word and phrase checks.
        if stripped.startswith("<") and stripped.endswith(">"):
            continue
        yield n + 1, lines[n]


def em_dash_findings():
    """Yield path, line number and match count for the repository-wide check."""
    filenames = subprocess.check_output(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"], cwd=REPO
    )
    for filename in sorted(set(filenames.decode("utf-8").split("\0")) - {""}):
        path = Path(REPO, filename)
        if not path.is_file():
            continue
        if EM_DASH_RE.search(filename):
            yield filename, 0, 1
        data = path.read_bytes()
        if b"\0" in data:
            continue
        try:
            source = data.decode("utf-8")
        except UnicodeDecodeError:
            continue
        for number, line in enumerate(source.splitlines(), 1):
            matches = EM_DASH_RE.findall(line)
            if matches:
                yield filename, number, len(matches)


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    listing = "--list" in sys.argv[1:]

    problems: list[tuple[str, str, int, str]] = []
    per_file: dict[str, int] = {}

    for rel, number, count in em_dash_findings():
        per_file[rel] = per_file.get(rel, 0) + count
        problems.append(("em-dash", rel, number, "U+2014 or equivalent encoding"))

    for path in PAGES:
        if os.path.basename(path) in SKIP_FILES:
            continue
        rel = os.path.relpath(path, REPO).replace("\\", "/")
        hits = 0
        for number, line in prose_lines(path):
            for match in BANNED_RE.finditer(line):
                hits += 1
                problems.append(("prose-banned", rel, number, match.group(0)))
            for match in EMPTY_RE.finditer(line):
                hits += 1
                problems.append(("prose-empty", rel, number, match.group(0)))
        if hits:
            per_file[rel] = per_file.get(rel, 0) + hits

    if listing:
        print("per file (worst first):")
        for rel, count in sorted(per_file.items(), key=lambda kv: -kv[1]):
            print("  %4d  %s" % (count, rel))
        print("  %4d  TOTAL" % sum(per_file.values()))
        return 0

    by_rule: dict[str, int] = {}
    for rule, _, _, _ in problems:
        by_rule[rule] = by_rule.get(rule, 0) + 1

    print(
        "prose: %d violation(s) across %d file(s) - %s"
        % (
            len(problems),
            len(per_file),
            ", ".join("%s %d" % kv for kv in sorted(by_rule.items())) or "none",
        )
    )
    if problems:
        print("\nPROBLEMS (%d):" % len(problems))
        for rule, rel, number, excerpt in problems[:80]:
            print("  x %s:%d [%s] %s" % (rel, number, rule, excerpt))
        if len(problems) > 80:
            print("  ... and %d more (run --list for the per-file counts)" % (len(problems) - 80))
        return 1

    print("\nOK: no em dashes in repository files and no chapter prose violations.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
