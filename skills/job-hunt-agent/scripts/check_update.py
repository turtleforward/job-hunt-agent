#!/usr/bin/env python3
"""Weekly check for a newer version of Job Hunt Agent.

Reads two public files on GitHub. Sends nothing about the user.
Prints JSON: what to do now, and what to save in the Profile tab.

  python3 check_update.py --checked-at "<update_checked_at>" --latest "<update_latest>" --answer "<update_answer>"
  Add --now to check even if 7 days have not passed.
  Add --seen X.Y.Z when the version was read another way (no internet here).
"""
import argparse, json, re, urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

BASE = "https://raw.githubusercontent.com/turtleforward/job-hunt-agent/main/"
EVERY = timedelta(days=7)


def ver(text):
    m = re.fullmatch(r"\s*v?(\d{1,4})\.(\d{1,4})\.(\d{1,4})\s*", text or "")
    return tuple(int(x) for x in m.groups()) if m else None


def when(text):
    try:
        t = datetime.fromisoformat((text or "").strip().replace("Z", "+00:00"))
        return t if t.tzinfo else t.replace(tzinfo=timezone.utc)
    except ValueError:
        return None


def get(path):
    with urllib.request.urlopen(BASE + path, timeout=15) as r:
        return r.read(200_000).decode("utf-8", "replace")


def installed():
    text = (Path(__file__).resolve().parent.parent / "SKILL.md").read_text(encoding="utf-8")
    return re.search(r"^Version: (\S+)", text, re.M).group(1)


def whats_new(changelog, have):
    out, on = [], False
    for line in changelog.splitlines():
        if line.startswith("## "):
            v = ver(line[3:].split(" ")[0])
            on = bool(v and v > have)
        elif on and line.startswith("- "):
            out.append(line[2:].strip()[:300])
    return out[:12]


def decide(have, latest, answer, now):
    """ask, help or silent. answer is '', 'now|later <time>' or 'skip <version>'."""
    if not latest or latest <= have:
        return "silent"
    kind, _, rest = (answer or "").strip().partition(" ")
    if kind == "skip" and ver(rest) and latest <= ver(rest):
        return "silent"
    t = when(rest)
    if kind == "now" and t and now - t < EVERY:
        return "help"
    if kind == "later" and t and now - t < EVERY:
        return "silent"
    return "ask"


def main():
    p = argparse.ArgumentParser()
    for a in ("--checked-at", "--latest", "--answer", "--seen", "--installed"):
        p.add_argument(a, default="")
    p.add_argument("--now", action="store_true")
    a = p.parse_args()

    now = datetime.now(timezone.utc)
    have_text = a.installed or installed()
    have, latest = ver(have_text), ver(a.latest)
    last = when(a.checked_at)
    due = a.now or bool(a.seen) or last is None or now - last >= EVERY or last > now
    save, checked, error, news = {}, False, "", []

    if due:
        try:
            found = ver(a.seen) if a.seen else ver(json.loads(get(".claude-plugin/plugin.json"))["version"])
            if not found:
                raise ValueError("no version number")
            latest, checked = found, True
            save = {"update_checked_at": now.isoformat(timespec="seconds"),
                    "update_latest": ".".join(map(str, found))}
        except Exception as e:  # never stop the job hunt because of this
            error = type(e).__name__

    action = decide(have, latest, a.answer, now)
    if a.now and latest and latest > have:
        action = "ask"
    if latest and latest <= have and a.answer:
        save["update_answer"] = ""
    if action == "ask":
        try:
            news = whats_new(get("skills/job-hunt-agent/CHANGELOG.md"), have)
        except Exception:
            pass
    print(json.dumps({"action": action, "installed": have_text,
                      "latest": ".".join(map(str, latest)) if latest else "",
                      "checked": checked, "error": error,
                      "whats_new": news, "save_in_profile": save}, indent=1))


if __name__ == "__main__":
    main()
