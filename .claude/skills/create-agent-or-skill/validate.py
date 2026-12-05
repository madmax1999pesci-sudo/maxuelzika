"""Check every agent and skill file: frontmatter on line 1, required fields, skills that exist."""
import pathlib, re, sys

root = pathlib.Path(__file__).resolve().parents[3]
agents = sorted((root / ".claude/agents").glob("*.md"))
skills = {p.parent.name for p in (root / ".claude/skills").glob("*/SKILL.md")}
problems = []

def frontmatter(path):
    text = path.read_text()
    if not text.startswith("---\n"):
        problems.append(f"{path}: frontmatter must start on line 1")
        return {}, []
    block = text.split("---\n", 2)[1]
    try:
        import yaml  # optional: catches values like "a: b" that need quotes
        yaml.safe_load(block)
    except ImportError:
        pass
    except Exception as e:
        problems.append(f"{path}: frontmatter is not valid YAML ({e.__class__.__name__}); quote values that contain ': '")
    fields, listed, current = {}, [], None
    for line in block.splitlines():
        m = re.match(r"^([A-Za-z_-]+):\s*(.*)$", line)
        if m:
            current = m.group(1)
            fields[current] = m.group(2)
        elif line.strip().startswith("- ") and current == "skills":
            listed.append(line.strip()[2:])
    return fields, listed

for path in agents:
    fields, listed = frontmatter(path)
    for key in ("name", "description", "model"):
        if not fields.get(key):
            problems.append(f"{path.name}: missing {key}")
    if fields.get("name") and fields["name"] != path.stem:
        problems.append(f"{path.name}: name '{fields['name']}' does not match file name")
    if fields.get("model") not in ("opus", "sonnet", "haiku", "inherit", None):
        problems.append(f"{path.name}: unexpected model {fields.get('model')}")
    for s in listed:
        if s not in skills:
            problems.append(f"{path.name}: skill '{s}' does not exist")
    if not (root / "knowledge" / path.stem / "README.md").exists():
        problems.append(f"{path.name}: no knowledge/{path.stem}/README.md")

for s in sorted(skills):
    fields, _ = frontmatter(root / ".claude/skills" / s / "SKILL.md")
    if not fields.get("description"):
        problems.append(f"skill {s}: missing description")

print(f"{len(agents)} agents, {len(skills)} skills checked")
for p in problems:
    print("PROBLEM:", p)
sys.exit(1 if problems else 0)
