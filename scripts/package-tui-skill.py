"""Build a deterministic standalone ZIP from tracked in-repo skill source and pinned assets."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parent.parent
NAME = "tui-design-engineering"
SKILL = ROOT / "skills" / NAME
PIN = "c2416440c53f5a04379ab902aaf76a020de50e20"
VENDOR = {
    "scripts/verify-source-design.mjs": "scripts/design-audit.mjs",
    **{
        "assets/baseline/" + path: path
        for path in (
            "CONCEPT.md",
            "design/DESIGN.md",
            "design/CONFORMANCE.md",
            "designtoken.md",
            "LICENSE",
            "packages/ui/src/design-tokens.json",
            "packages/ui/src/tokens.css",
            "packages/ui/src/contract.css",
        )
    },
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", required=True, type=Path)
    args = parser.parse_args()
    assert re.fullmatch(r"[0-9a-f]{40}", PIN)
    files = {
        path.relative_to(SKILL).as_posix(): path.read_bytes()
        for path in SKILL.rglob("*")
        if path.is_file() and not path.is_symlink() and not path.name.startswith(".")
    }
    assert "SKILL.md" in files and "agents/openai.yaml" in files
    for target, source in VENDOR.items():
        assert target not in files
        files[target] = subprocess.check_output(["git", "show", PIN + ":" + source], cwd=ROOT)
    files["assets/PROVENANCE.json"] = (json.dumps({
        "skill": NAME, "version": "3.1.0", "canonical_repository": "iwasraisedonedm/tui-components",
        "fallback_commit": PIN, "fallback_only": True,
        "inputs": {path: {"source": VENDOR.get(path, "skills/" + NAME + "/" + path),
                          "sha256": hashlib.sha256(data).hexdigest()}
                   for path, data in sorted(files.items())},
    }, indent=2) + "\n").encode()
    args.out.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(args.out, "w", ZIP_DEFLATED, compresslevel=9) as archive:
        for path, data in sorted(files.items()):
            entry = ZipInfo(NAME + "/" + path, date_time=(2026, 11, 27, 0, 0, 0))
            entry.compress_type = ZIP_DEFLATED
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, data)
    print(hashlib.sha256(args.out.read_bytes()).hexdigest(), args.out)


if __name__ == "__main__":
    main()
