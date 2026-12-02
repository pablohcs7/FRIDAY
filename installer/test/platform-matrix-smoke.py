#!/usr/bin/env python3
"""Run the compiled FRIDAY package in disposable macOS or Docker roots."""

from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path
import platform
import shutil
import subprocess
import tempfile


def payload_inventory(package: Path) -> dict:
    catalog_file = package / "dist/catalog.json"
    catalog = json.loads(catalog_file.read_text())
    entries = []
    notice_count = 0
    for skill_id, skill in sorted(catalog["skills"].items()):
        for agent, files in sorted(skill["files"].items()):
            for entry in files:
                source = package / "dist/payload" / agent / skill_id / entry["path"]
                actual = digest(source)
                assert actual == entry["sha256"] and source.stat().st_size == entry["size"], source
                if entry["path"] in skill["notices"]:
                    notice_count += 1
                entries.append(f"{agent}/{skill_id}/{entry['path']} {actual}")
            assert all(any(item["path"] == notice for item in files) for notice in skill["notices"])
    package_entries = [f"{path.relative_to(package).as_posix()} {digest(path)}"
                       for path in sorted(package.rglob("*")) if path.is_file()]
    return {"catalog_sha256": digest(catalog_file), "payload_file_count": len(entries),
            "notice_file_count": notice_count,
            "payload_manifest_sha256": hashlib.sha256("\n".join(entries).encode()).hexdigest(),
            "package_file_count": len(package_entries),
            "package_manifest_sha256": hashlib.sha256("\n".join(package_entries).encode()).hexdigest(),
            "engine_js_sha256": digest(package / "dist/engine.js"),
            "cli_js_sha256": digest(package / "dist/cli.js")}


def digest(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--package", type=Path, required=True)
    target = parser.add_mutually_exclusive_group(required=True)
    target.add_argument("--node-bin", type=Path)
    target.add_argument("--image")
    parser.add_argument("--platform", choices=["linux/arm64", "linux/amd64"])
    parser.add_argument("--manifest-digest")
    args = parser.parse_args()
    if bool(args.image) != bool(args.platform):
        parser.error("--image and --platform must be used together")
    if bool(args.image) != bool(args.manifest_digest):
        parser.error("--manifest-digest is required with --image")
    package = args.package.resolve()
    assert (package / "dist/cli.js").is_file()
    assert (package / "dist/catalog.json").is_file()
    evidence: dict = {"target": args.platform or f"{platform.system().lower()}/{platform.machine()}",
                      "checks": [], "commands": [], "package": payload_inventory(package),
                      "selected_manifest_digest": args.manifest_digest}

    with tempfile.TemporaryDirectory(prefix="friday018-smoke-") as scratch:
        root = Path(scratch)
        home = root / "home"
        project = root / "projeto café"
        home.mkdir()
        project.mkdir()
        settings = project / ".claude/settings.json"
        settings.parent.mkdir()
        settings.write_bytes(b'{"manual":true}\n')
        original_settings = digest(settings)

        def execute(argv: list[str], *, raw: bool = False, program: str = "node",
                    hostname: str | None = None) -> tuple[int, dict | str]:
            if args.image:
                command = ["docker", "run", "--rm", "--network", "none", "--read-only",
                           "--tmpfs", "/tmp:rw,nosuid,nodev,size=16m", "--platform", args.platform,
                           "--user", f"{os.getuid()}:{os.getgid()}",
                           "--mount", f"type=bind,src={package},dst=/pkg,readonly",
                           "--mount", f"type=bind,src={root},dst=/work",
                           "--env", "HOME=/work/home", "--workdir", "/work/projeto café", args.image, program, *argv]
                if hostname:
                    command[command.index(args.image):command.index(args.image)] = ["--hostname", hostname]
            else:
                command = [str(args.node_bin), *argv]
            env = {**os.environ, "HOME": str(home)}
            result = subprocess.run(command, cwd=project, env=env, capture_output=True, text=True, timeout=90)
            def clean(value: str) -> str:
                value = value.replace(str(root), "<TEMP_ROOT>").replace(str(package), "<PACKAGE>")
                value = value.replace(str(Path.home()), "<HOST_HOME>")
                if args.node_bin:
                    value = value.replace(str(args.node_bin), "<NODE_BIN>")
                return value
            evidence["commands"].append({"argv": [clean(item) for item in command],
                                         "exit": result.returncode, "stdout": clean(result.stdout),
                                         "stderr": clean(result.stderr)})
            output = result.stdout.strip()
            if raw:
                return result.returncode, output
            if not output:
                raise AssertionError(f"no JSON: exit={result.returncode}; stderr={result.stderr[-500:]}")
            try:
                return result.returncode, json.loads(output)
            except json.JSONDecodeError as error:
                raise AssertionError(f"invalid JSON: {output[-500:]} stderr={result.stderr[-500:]}") from error

        cli = "/pkg/dist/cli.js" if args.image else str(package / "dist/cli.js")
        cwd = "/work/projeto café" if args.image else str(project)
        runtime_script = ("const os=require('node:os'),fs=require('node:fs'),cp=require('node:child_process');"
                          "console.log(JSON.stringify({platform:process.platform,arch:process.arch,"
                          "node:process.version,uname:cp.execFileSync('uname',['-m'],{encoding:'utf8'}).trim(),"
                          "filesystemType:fs.statfsSync(process.cwd()).type,"
                          "filesystemName:process.platform==='darwin'?null:"
                          "cp.execFileSync('stat',['-f','-c','%T','.'],{encoding:'utf8'}).trim()}))")
        code, runtime = execute(["-e", runtime_script])
        assert code == 0 and isinstance(runtime, dict), runtime
        if args.image:
            assert runtime["platform"] == "linux" and runtime["arch"] == ("x64" if args.platform == "linux/amd64" else "arm64"), runtime
        evidence["runtime"] = runtime
        evidence["image"] = args.image

        def call(label: str, command: str, *, agents: tuple[str, ...] = ("codex", "claude-code"),
                 scope: str = "project", skills: tuple[str, ...] = (), extras: tuple[str, ...] = (),
                 expected: int = 0) -> dict:
            parts = [cli, command, "--scope", scope]
            if scope == "project":
                parts.extend(["--cwd", cwd])
            for agent in agents:
                parts.extend(["--agent", agent])
            for skill in skills:
                parts.extend(["--skill", skill])
            parts.extend([*extras, "--json"])
            code, result = execute(parts)
            assert code == expected, f"{label}: {code} {result}"
            assert isinstance(result, dict), label
            evidence["checks"].append({"name": label, "exit": code, "status": result.get("status"),
                                       "changes": len(result.get("changes", []))})
            return result

        for command, extras in (("list", ()), ("doctor", ()), ("install", ("--dry-run",))):
            for agent in ("codex", "claude-code"):
                base = [cli, command, "--agent", agent, "--scope", "project", "--cwd", cwd]
                if command == "install":
                    base.extend(["--skill", "friday-triage"])
                left_code, left = execute([*base, *extras, "--lang", "en", "--json"])
                right_code, right = execute([*base, *extras, "--lang", "pt-BR", "--json"])
                assert left_code == right_code == 0 and left == right, (command, agent)
                evidence["checks"].append({"name": f"{command} {agent} EN/PT JSON parity", "exit": 0,
                                           "status": left.get("status")})
        assert not (project / ".friday").exists(), "read-only commands wrote state"

        manual = project / ".agents/skills/friday-triage/SKILL.md"
        manual.parent.mkdir(parents=True)
        manual.write_bytes(b"MANUAL\r\n")
        manual_before = digest(manual)
        call("manual conflict", "install", skills=("friday-triage",), extras=("--yes",), expected=3)
        manual_after = digest(manual)
        assert manual_before == manual_after and manual.read_bytes() == b"MANUAL\r\n" and not (project / ".friday").exists()
        evidence["manual_sha256"] = {"before": manual_before, "after": manual_after}
        manual.unlink()
        manual.parent.rmdir()

        call("install project", "install", skills=("friday-triage",), extras=("--yes",))
        assert (project / ".agents/skills/friday-triage/SKILL.md").is_file()
        assert (project / ".claude/skills/friday-triage/SKILL.md").is_file()
        state = project / ".friday/installer/state.json"
        first_state = digest(state)
        repeated = call("idempotent install", "install", skills=("friday-triage",), extras=("--yes",))
        assert all(x["action"] == "unchanged" for x in repeated["changes"])
        assert digest(state) == first_state
        updated_package = root / "updated-package"
        shutil.copytree(package, updated_package)
        updated_catalog_file = updated_package / "dist/catalog.json"
        updated_catalog = json.loads(updated_catalog_file.read_text())
        revised_hashes = {}
        for agent in ("codex", "claude-code"):
            source = updated_package / "dist/payload" / agent / "friday-triage/SKILL.md"
            revised = source.read_bytes() + b"\n<!-- matrix update -->\n"
            source.write_bytes(revised)
            entry = next(item for item in updated_catalog["skills"]["friday-triage"]["files"][agent]
                         if item["path"] == "SKILL.md")
            entry["sha256"] = digest(source)
            entry["size"] = len(revised)
            revised_hashes[agent] = entry["sha256"]
        updated_catalog_file.write_text(json.dumps(updated_catalog, indent=2) + "\n")
        evidence["updated_package"] = payload_inventory(updated_package)
        cli = "/work/updated-package/dist/cli.js" if args.image else str(updated_package / "dist/cli.js")
        changed = call("update changed project", "update", extras=("--yes",))
        assert len(changed["changes"]) == 2 and all(x["action"] == "replace" for x in changed["changes"]), changed
        for agent, destination in (("codex", ".agents"), ("claude-code", ".claude")):
            assert digest(project / destination / "skills/friday-triage/SKILL.md") == revised_hashes[agent]
        call("update unchanged project", "update", extras=("--yes",))
        call("list managed", "list")
        modified = project / ".agents/skills/friday-triage/SKILL.md"
        original_skill = modified.read_bytes()
        modified.write_bytes(b"modified by consumer\r\n")
        modified_before = digest(modified)
        state_before_conflict = digest(state)
        call("modified conflict", "remove", agents=("codex",), skills=("friday-triage",),
             extras=("--yes",), expected=3)
        assert digest(modified) == modified_before and digest(state) == state_before_conflict
        evidence["modified_sha256"] = {"before": modified_before, "after": digest(modified)}
        modified.write_bytes(original_skill)
        extra = project / ".claude/skills/friday-triage/extra.txt"
        extra.write_bytes(b"extra by consumer\n")
        extra_before = digest(extra)
        call("extra conflict", "update", agents=("claude-code",), skills=("friday-triage",),
             extras=("--yes",), expected=3)
        assert digest(extra) == extra_before and digest(state) == state_before_conflict
        evidence["extra_sha256"] = {"before": extra_before, "after": digest(extra)}
        extra.unlink()
        call("remove project", "remove", skills=("friday-triage",), extras=("--yes",))
        assert not (project / ".agents/skills/friday-triage").exists()
        assert not (project / ".claude/skills/friday-triage").exists()
        assert digest(settings) == original_settings

        call("install user", "install", scope="user", skills=("friday-triage",), extras=("--yes",))
        assert (home / ".agents/skills/friday-triage/SKILL.md").is_file()
        assert (home / ".claude/skills/friday-triage/SKILL.md").is_file()
        call("remove user", "remove", scope="user", skills=("friday-triage",), extras=("--yes",))
        assert not (home / ".agents/skills/friday-triage").exists()
        assert not (home / ".claude/skills/friday-triage").exists()

        outside = root / "outside"
        outside.mkdir()
        linked = root / "linked"
        linked.mkdir()
        (linked / ".agents").symlink_to(outside, target_is_directory=True)
        linked_cwd = "/work/linked" if args.image else str(linked)
        code, result = execute([cli, "install", "--agent", "codex", "--scope", "project",
                                "--cwd", linked_cwd, "--skill", "friday-triage", "--yes", "--json"])
        assert code == 3 and not list(outside.iterdir()), result
        evidence["checks"].append({"name": "symlink parent rejected", "exit": code, "status": result.get("status")})

        recovery = root / "recovery"
        recovery.mkdir()
        recovery_cwd = "/work/recovery" if args.image else str(recovery)
        engine = "file:///pkg/dist/engine.js" if args.image else (package / "dist/engine.js").as_uri()
        fault_script = (f"import {{prepare,apply}} from {json.dumps(engine)};"
                        f"const o={{command:'install',scope:'project',cwd:{json.dumps(recovery_cwd)},"
                        "agents:['codex'],skills:['friday-triage'],bundles:[],dryRun:false,yes:true,"
                        "recover:false,testFault:p=>{if(p==='destination')process.exit(77)}};"
                        "await apply(o,await prepare(o));")
        journal = recovery / ".friday/installer/journal.json"
        if args.image:
            shell = ('node --input-type=module -e "$1"; '
                     'test "$?" -eq 77 || exit 90; '
                     'test -f "$3/.friday/installer/journal.json" || exit 91; '
                     'node "$2" install --agent codex --scope project --cwd "$3" --recover --yes --json')
            code, recovered = execute(["-c", shell, "friday018", fault_script, cli, recovery_cwd], program="sh")
        else:
            code, _ = execute(["--input-type=module", "-e", fault_script], raw=True)
            assert code == 77, f"fault injection exit {code}"
            assert journal.is_file(), "crash did not leave recovery journal"
            code, recovered = execute([cli, "install", "--agent", "codex", "--scope", "project",
                                       "--cwd", recovery_cwd, "--recover", "--yes", "--json"])
        assert code == 0 and recovered.get("status") == "recovered" and not journal.exists(), recovered
        evidence["checks"].append({"name": "crash and explicit recovery", "exit": code,
                                   "status": recovered["status"]})
        code, installed = execute([cli, "install", "--agent", "codex", "--scope", "project",
                                   "--cwd", recovery_cwd, "--skill", "friday-triage", "--yes", "--json"])
        assert code == 0 and installed.get("status") == "applied", installed
        evidence["checks"].append({"name": "install after recovery", "exit": code,
                                   "status": installed["status"]})

        if args.image:
            moved = root / "moved-after-crash"
            moved.mkdir()
            moved_cwd = "/work/moved-after-crash"
            moved_script = fault_script.replace(recovery_cwd, moved_cwd)
            code, _ = execute(["--input-type=module", "-e", moved_script],
                              raw=True, hostname="friday018-crash")
            assert code == 77
            moved_lock = moved / ".friday/installer/lock.json"
            moved_journal = moved / ".friday/installer/journal.json"
            lock_before, journal_before = digest(moved_lock), digest(moved_journal)
            code, refusal = execute([cli, "install", "--agent", "codex", "--scope", "project",
                                     "--cwd", moved_cwd, "--recover", "--yes", "--json"],
                                    hostname="friday018-recover")
            assert code == 5 and refusal.get("status") == "error", refusal
            assert "lock/journal mismatch; manual review required" in refusal.get("diagnostics", [])
            assert digest(moved_lock) == lock_before and digest(moved_journal) == journal_before
            evidence["checks"].append({"name": "cross-host recovery safely refused", "exit": code,
                                       "status": refusal["status"]})
            evidence["cross_host_sha256"] = {"lock_before": lock_before, "lock_after": digest(moved_lock),
                                             "journal_before": journal_before, "journal_after": digest(moved_journal)}

        code, invalid = execute([cli, "install", "--lang", "es", "--json"])
        assert code == 2 and invalid.get("status") == "error"
        evidence["checks"].append({"name": "invalid language", "exit": code, "status": invalid["status"]})
        evidence["settings_sha256"] = {"before": original_settings, "after": digest(settings)}
        evidence["settings_sha256_unchanged"] = digest(settings) == original_settings
        evidence["manual_bytes_unchanged"] = True
        evidence["temporary_roots_only"] = True
    print(json.dumps(evidence, ensure_ascii=False, sort_keys=True))


if __name__ == "__main__":
    main()
