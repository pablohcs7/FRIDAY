#!/usr/bin/env python3
"""Exercise the interactive wizard in an isolated macOS/Linux pseudo-terminal."""

from __future__ import annotations

import errno
import fcntl
import json
import os
import pty
import re
import select
import subprocess
import struct
import sys
import tempfile
import termios
import time
from pathlib import Path
from typing import Callable


ROOT = Path(__file__).resolve().parents[1]
CLI = ROOT / "dist" / "cli.js"


def session(cwd: Path, home: Path, answers: list[tuple[str, str | Callable[[], str]]], label: str, language: str = "pt-BR", columns: int = 80) -> tuple[int, str]:
    master, slave = pty.openpty()
    fcntl.ioctl(slave, termios.TIOCSWINSZ, struct.pack("HHHH", 24, columns, 0, 0))
    env = os.environ.copy()
    env["HOME"] = str(home)
    child = subprocess.Popen(
        ["node", str(CLI)],
        cwd=cwd,
        env=env,
        stdin=slave,
        stdout=slave,
        stderr=slave,
        start_new_session=True,
    )
    os.close(slave)
    chunks: list[bytes] = []
    pending = b""

    def read_until(marker: str, timeout: float = 12.0) -> None:
        nonlocal pending
        wanted = marker.encode()
        deadline = time.monotonic() + timeout
        while wanted not in pending:
            if time.monotonic() >= deadline:
                raise AssertionError(f"{label}: prompt absent: {marker}; output={pending[-500:]!r}")
            ready, _, _ = select.select([master], [], [], min(0.2, deadline - time.monotonic()))
            if ready:
                try:
                    data = os.read(master, 65536)
                except OSError as error:
                    if error.errno == errno.EIO:
                        break
                    raise
                if not data:
                    break
                chunks.append(data)
                pending += data
        if wanted not in pending:
            raise AssertionError(f"{label}: process ended before {marker}")
        pending = pending.split(wanted, 1)[1]

    try:
        for marker, answer in [("Language / Idioma [", "2" if language == "pt-BR" else "1"), *answers]:
            read_until(marker)
            value = answer() if callable(answer) else answer
            os.write(master, (value if value == "\x03" else f"{value}\n").encode())
        deadline = time.monotonic() + 12
        while child.poll() is None and time.monotonic() < deadline:
            ready, _, _ = select.select([master], [], [], 0.2)
            if ready:
                try:
                    data = os.read(master, 65536)
                except OSError as error:
                    if error.errno == errno.EIO:
                        break
                    raise
                if data:
                    chunks.append(data)
        if child.poll() is None:
            child.terminate()
            raise AssertionError(f"{label}: timeout")
        return child.returncode, b"".join(chunks).decode(errors="replace")
    finally:
        if child.poll() is None:
            child.terminate()
            child.wait(timeout=5)
        os.close(master)


def clean(text: str, target: Path, home: Path) -> str:
    text = re.sub(r"\x1b\[[0-9;?]*[ -/]*[@-~]", "", text)
    for path, label in ((home, "<TEMP_HOME>"), (target, "<TEMP_PROJECT>")):
        text = text.replace(str(path.resolve()), label).replace(str(path), label)
    return text.replace("\r", "")


def main() -> None:
    if sys.platform == "win32":
        raise SystemExit("PTY scenario requires macOS/Linux; Windows needs its own console test")
    with tempfile.TemporaryDirectory(prefix="friday017-menu-") as scratch:
        root = Path(scratch)
        target = root / "Instalar projeto"
        home = root / "home"
        target.mkdir()
        home.mkdir()
        install = [
            ("q para sair", "1"),
            ("q para sair", "1"),
            ("q para sair", "1,2"),
            ("q para sair", "1"),
            ("q para sair", "4"),
            ("Aplicar exatamente esta prévia? [s/N] ", "s"),
        ]
        code_install, transcript_install = session(target, home, install, "install")
        assert code_install == 0, transcript_install
        bundle_text = clean(transcript_install, target, home)
        assert "full (19 skills incluídas)" in bundle_text, bundle_text
        assert "workflow (12 skills incluídas)" in bundle_text, bundle_text
        assert "design (1 skill incluída)" in bundle_text, bundle_text
        assert "Número da opção (q para sair): " in clean(transcript_install, target, home)
        assert "Números separados por vírgula (q para sair): " in clean(transcript_install, target, home)
        if "NO_COLOR" in os.environ:
            assert "\x1b[31;1m(q para sair)\x1b[0m" not in transcript_install
            assert "\x1b[36;1mFRIDAY\x1b[0m" not in transcript_install
        else:
            assert "\x1b[31;1m(q para sair)\x1b[0m" in transcript_install
        assert (target / ".agents/skills/friday-review-design/SKILL.md").is_file()
        assert (target / ".claude/skills/friday-review-design/SKILL.md").is_file()
        assert (target / ".friday/installer/state.json").is_file()
        assert not (home / ".agents").exists() and not (home / ".claude").exists()

        gemini_install = [
            ("q para sair", "1"),
            ("q para sair", "1"),
            ("q para sair", "3"),
            ("q para sair", "1"),
            ("q para sair", "4"),
            ("Aplicar exatamente esta prévia? [s/N] ", "s"),
        ]
        code_gemini, transcript_gemini = session(target, home, gemini_install, "Gemini install")
        assert code_gemini == 0, transcript_gemini
        assert "Gemini CLI / friday-review-design" in clean(transcript_gemini, target, home)
        assert (target / ".gemini/skills/friday-gemini-review-design/SKILL.md").is_file()
        assert (target / ".agents/skills/friday-review-design/SKILL.md").is_file()
        assert (target / ".claude/skills/friday-review-design/SKILL.md").is_file()

        cancel = [
            ("q para sair", "1"),
            ("q para sair", "1"),
            ("q para sair", "1"),
            ("q para sair", "2"),
            ("Buscar por nome ou descrição (Enter mostra todas): ", "pedido novo de mudança"),
            ("q para sair", "1"),
            ("Aplicar exatamente esta prévia? [s/N] ", "n"),
        ]
        code_cancel, transcript_cancel = session(target, home, cancel, "cancel")
        assert code_cancel == 0, transcript_cancel
        assert "friday-triage" in transcript_cancel
        assert not (target / ".agents/skills/friday-triage").exists()

        details_answers = [
            ("q para sair", "1"),
            ("q para sair", "1"),
            ("q para sair", "1"),
            ("q para sair", "2"),
            ("Buscar por nome ou descrição (Enter mostra todas): ", "run-tasks"),
            ("q para sair", "q"),
        ]
        code_details, transcript_details = session(target, home, details_answers, "skill details")
        assert code_details == 130, transcript_details
        assert "Requer: friday-execute-task" in clean(transcript_details, target, home)
        assert "Pode usar no fluxo: friday-review, friday-checkpoint" in clean(transcript_details, target, home)
        assert "Neste destino:" not in clean(transcript_details, target, home)

        code_interrupt, transcript_interrupt = session(target, home, [("q para sair", "\x03")], "interrupt")
        assert code_interrupt == 130 and "Cancelado" in transcript_interrupt, transcript_interrupt

        race = root / "race"
        race.mkdir()
        installed = subprocess.run(["node", str(CLI), "install", "--agent", "codex", "--scope", "project", "--cwd", str(race), "--skill", "friday-triage", "--yes"], cwd=race, env={**os.environ, "HOME": str(home)}, capture_output=True, text=True)
        assert installed.returncode == 0, installed.stdout + installed.stderr

        def change_after_preview() -> str:
            removed = subprocess.run(["node", str(CLI), "remove", "--agent", "codex", "--scope", "project", "--cwd", str(race), "--skill", "friday-triage", "--yes"], cwd=race, env={**os.environ, "HOME": str(home)}, capture_output=True, text=True)
            assert removed.returncode == 0, removed.stdout + removed.stderr
            return "s"

        race_answers = [
            ("q para sair", "1"),
            ("q para sair", "1"),
            ("q para sair", "1"),
            ("q para sair", "2"),
            ("Buscar por nome ou descrição (Enter mostra todas): ", "triage"),
            ("q para sair", "1"),
            ("Aplicar exatamente esta prévia? [s/N] ", change_after_preview),
        ]
        code_race, transcript_race = session(race, home, race_answers, "changed preview")
        assert code_race == 3 and "a prévia mudou" in transcript_race, transcript_race
        assert not (race / ".agents/skills/friday-triage").exists()

        list_answers = [
            ("q para sair", "4"),
            ("q para sair", "1"),
            ("q para sair", "1"),
        ]
        code_list, transcript_list = session(target, home, list_answers, "list")
        assert code_list == 0 and "friday-review-design" in transcript_list, transcript_list
        list_text = clean(transcript_list, target, home)
        assert "CATÁLOGO DE SKILLS" in list_text
        assert "Requer: friday-execute-task" in list_text
        assert "Neste destino:" not in list_text

        update_answers = [
            ("q para sair", "2"),
            ("q para sair", "1"),
            ("q para sair", "1,2"),
            ("q para sair", "1"),
            ("Aplicar exatamente esta prévia? [s/N] ", "s"),
        ]
        code_update, transcript_update = session(target, home, update_answers, "update")
        assert code_update == 0 and "update: aplicado" in transcript_update, transcript_update

        doctor_answers = [
            ("q para sair", "5"),
            ("q para sair", "2"),
            ("q para sair", "1"),
        ]
        code_doctor, transcript_doctor = session(target, home, doctor_answers, "doctor")
        assert code_doctor == 0 and "node: encontrado" in transcript_doctor, transcript_doctor

        remove_answers = [
            ("q para sair", "3"),
            ("q para sair", "1"),
            ("q para sair", "1,2"),
            ("q para sair", "1"),
            ("Aplicar exatamente esta prévia? [s/N] ", "s"),
        ]
        code_remove, transcript_remove = session(target, home, remove_answers, "remove")
        assert code_remove == 0, transcript_remove
        assert not (target / ".agents/skills/friday-review-design").exists()
        assert not (target / ".claude/skills/friday-review-design").exists()

        english_answers = [
            ("Option number (q to quit): ", "4"),
            ("Option number (q to quit): ", "1"),
            ("Comma-separated numbers (q to quit): ", "1"),
        ]
        code_english, transcript_english = session(target, home, english_answers, "English list", language="en", columns=42)
        assert code_english == 0, transcript_english
        assert str(target) in transcript_english and "Install projeto" not in transcript_english
        english_text = clean(transcript_english, target, home)
        assert "SKILL INSTALLER" in english_text and "SKILL CATALOG" in english_text, english_text
        assert "INSTALADOR DE SKILLS" not in english_text, english_text
        assert "Pode usar" not in english_text, english_text
        assert re.search(r"May use 4 other skills depending on\s+workflow", english_text), english_text
        assert re.search(r"May use 17 other skills depending on\s+workflow", english_text), english_text
        assert not re.search(r"[áàâãéêíóôõúç]", english_text.split("SKILL INSTALLER", 1)[1], re.I), english_text
        assert all(len(line) <= 42 for line in english_text.splitlines() if line.startswith("     ")), [
            (len(line), line) for line in english_text.splitlines() if line.startswith("     ") and len(line) > 42
        ]

        english_root = root / "english"
        english_root.mkdir()
        english_install = [
            ("Option number (q to quit): ", "1"),
            ("Option number (q to quit): ", "1"),
            ("Comma-separated numbers (q to quit): ", "1"),
            ("Option number (q to quit): ", "1"),
            ("Comma-separated numbers (q to quit): ", "4"),
            ("Apply this exact preview? [y/N] ", "y"),
        ]
        code_en_install, transcript_en_install = session(english_root, home, english_install, "English install", language="en")
        assert code_en_install == 0, transcript_en_install
        english_bundle_text = clean(transcript_en_install, english_root, home)
        assert "full (19 included skills)" in english_bundle_text, english_bundle_text
        assert "workflow (12 included skills)" in english_bundle_text, english_bundle_text
        assert "design (1 included skill)" in english_bundle_text, english_bundle_text
        assert (english_root / ".agents/skills/friday-review-design/SKILL.md").is_file()
        assert "install: applied" in transcript_en_install

        non_tty = subprocess.run(["node", str(CLI)], cwd=target, env={**os.environ, "HOME": str(home)}, capture_output=True, text=True)
        assert non_tty.returncode == 2 and "requires a terminal" in non_tty.stdout
        flags = subprocess.run(["node", str(CLI), "list", "--agent", "codex", "--scope", "project", "--cwd", str(target), "--json"], cwd=target, env={**os.environ, "HOME": str(home)}, capture_output=True, text=True)
        assert flags.returncode == 0 and json.loads(flags.stdout)["status"] == "ok"
        assert not (home / ".agents").exists() and not (home / ".claude").exists()

        print("wizard PTY: install bundle design for both clients: PASS")
        print("wizard PTY: Gemini installation preserves Codex and Claude Code: PASS")
        print("wizard PTY: cancel individual skill before apply: PASS")
        print("wizard PTY: skill description and requirements: PASS")
        print("wizard PTY: Ctrl-C cancels with exit 130: PASS")
        print("wizard PTY: changed preview blocks apply: PASS")
        print("wizard PTY: list project skills: PASS")
        print("wizard PTY: update managed skill for both clients: PASS")
        print("wizard PTY: doctor user scope without write: PASS")
        print("wizard PTY: remove exact managed skill for both clients: PASS")
        print("wizard no TTY: actionable error without write: PASS")
        print("wizard flags: JSON output preserved: PASS")
        print("wizard PTY: English menu and catalog: PASS")
        print("wizard PTY: English preview, confirmation, and temporary-root install: PASS")
        if len(sys.argv) == 3 and sys.argv[1] == "--record":
            evidence = Path(sys.argv[2])
            evidence.mkdir(parents=True, exist_ok=True)
            (evidence / "terminal-install.txt").write_text(clean(transcript_install, target, home))
            (evidence / "terminal-cancel.txt").write_text(clean(transcript_cancel, target, home))
            (evidence / "terminal-skill-details.txt").write_text(clean(transcript_details, target, home))
            (evidence / "terminal-interrupt.txt").write_text(clean(transcript_interrupt, target, home))
            (evidence / "terminal-plan-changed.txt").write_text(clean(transcript_race, race, home))
            (evidence / "terminal-list.txt").write_text(clean(transcript_list, target, home))
            (evidence / "terminal-update.txt").write_text(clean(transcript_update, target, home))
            (evidence / "terminal-doctor.txt").write_text(clean(transcript_doctor, target, home))
            (evidence / "terminal-remove.txt").write_text(clean(transcript_remove, target, home))
            (evidence / "terminal-no-tty.txt").write_text(clean(non_tty.stdout + non_tty.stderr, target, home))


if __name__ == "__main__":
    main()
