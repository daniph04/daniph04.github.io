"""Rebuild assets/projects.json: what each public project is and its latest changes, for DANI, /work and /terminal.

Runs every morning from .github/workflows/projects.yml. Standard library only.
To follow a new project, add its repository to REPOS (and a display name to NAMES if the repo name is not one).
"""
import datetime, json, os, re, sys, urllib.request

OWNER = "daniph04"
REPOS = [  # public repositories DANI follows, in this order
    "title-odds",
    "tenerife-next-academy-case-study",
    "investcircles-case-study",
    "imc-prosperity-4-case-study",
    "prosperity-fidelity",
    "cisco-campus-network-case-study",
]
NAMES = {
    "title-odds": "Title Odds",
    "tenerife-next-academy-case-study": "Tenerife Next Academy",
    "investcircles-case-study": "InvestCircles",
    "imc-prosperity-4-case-study": "IMC Prosperity 4",
    "prosperity-fidelity": "prosperity-fidelity",
    "cisco-campus-network-case-study": "Campus network",
}
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "assets", "projects.json")

# Nothing personal may reach the site. The general patterns live here; the names and IDs that must never
# appear are kept in the PRIVATE_TERMS secret (one per line), so this public file does not list them.
PATTERNS = [
    r"[A-Za-z0-9._%+-]+@(?!users\.noreply\.github\.com)(?!noreply\.)[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}",
    r"/Users\/", r"espn_s2", r"\bSWID\b", r"leagueId\s*=", r"\b\d{9,}\b",
]
PRIVATE = [t.strip() for t in os.environ.get("PRIVATE_TERMS", "").splitlines() if t.strip()]


def get(path, raw=False):
    req = urllib.request.Request("https://api.github.com/" + path, headers={
        "Accept": "application/vnd.github.raw" if raw else "application/vnd.github+json",
        "User-Agent": "dani-projects", "X-GitHub-Api-Version": "2022-11-28"})
    token = os.environ.get("GH_TOKEN")
    if token:
        req.add_header("Authorization", "Bearer " + token)
    with urllib.request.urlopen(req, timeout=30) as r:
        body = r.read().decode("utf-8", "replace")
    return body if raw else json.loads(body)


def summary(readme):
    """The first plain paragraph of a README: no headings, images, tables, lists or HTML."""
    text = re.sub(r"<!--.*?-->", "", readme, flags=re.S)
    text = re.sub(r"```.*?```", "", text, flags=re.S)
    for para in re.split(r"\n\s*\n", text):
        lines = [l.strip() for l in para.strip().splitlines()]
        if not lines or lines[0][:1] in "#<!|>-*`[" or re.match(r"\d+\.\s", lines[0]):
            continue
        s = " ".join(lines)
        s = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", s)
        s = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", s)
        s = re.sub(r"<[^>]+>", "", s).replace("**", "").replace("__", "").replace("`", "")
        s = re.sub(r"\s+", " ", s).strip()
        if len(s) < 60:
            continue
        if len(s) > 420:
            cut = s[:420].rsplit(". ", 1)[0]
            s = cut + "." if len(cut) > 120 else s[:417].rsplit(" ", 1)[0] + "…"
        return s
    return ""


def commits(repo, branch):
    out = []
    for c in get(f"repos/{OWNER}/{repo}/commits?sha={branch}&per_page=20"):
        title = c["commit"]["message"].splitlines()[0].strip()
        login = (c.get("author") or {}).get("login") or ""
        if len(c.get("parents", [])) > 1 or login.endswith("[bot]") or title.lower().startswith(("merge ", "revert \"")):
            continue
        out.append({"date": c["commit"]["committer"]["date"][:10], "title": title[:160]})
        if len(out) == 3:
            break
    return out


def build():
    projects = []
    for repo in REPOS:
        info = get(f"repos/{OWNER}/{repo}")
        if info.get("private") or info.get("visibility") != "public":
            continue  # never publish anything about a private repository
        try:
            about = summary(get(f"repos/{OWNER}/{repo}/readme", raw=True))
        except Exception:
            about = ""
        projects.append({
            "repo": repo,
            "name": NAMES.get(repo, repo),
            "url": info["html_url"],
            "homepage": info.get("homepage") or "",
            "description": info.get("description") or "",
            "summary": about,
            "archived": bool(info.get("archived")),
            "commits": commits(repo, info["default_branch"]),
        })
    return projects


def leaks(projects):
    found = []
    for p in projects:
        for field, value in p.items():
            text = json.dumps(value, ensure_ascii=False)
            if any(re.search(rx, text) for rx in PATTERNS):
                found.append(f"{p['repo']}.{field}: general pattern")
            if any(re.search(r"(?<![A-Za-z0-9])" + re.escape(t) + r"(?![A-Za-z0-9])", text, re.I) for t in PRIVATE):
                found.append(f"{p['repo']}.{field}: private term")  # never print the term: Action logs are public
    return found


def main():
    projects = build()
    bad = leaks(projects)
    if bad:
        print("Not published, personal data found in:\n  " + "\n  ".join(bad))
        sys.exit(1)
    try:
        old = json.load(open(OUT, encoding="utf-8"))
    except Exception:
        old = {}
    if old.get("projects") == projects:
        print("No changes.")
        return
    data = {"generated": datetime.date.today().isoformat(),
            "note": "Built every morning by .github/workflows/projects.yml from public repositories. Read by DANI, /work and /terminal.",
            "projects": projects}
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"Updated {len(projects)} projects.")


if __name__ == "__main__":
    main()
