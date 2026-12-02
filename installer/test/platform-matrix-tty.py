#!/usr/bin/env python3
"""Exercise the compiled FRIDAY menu through disposable Docker PTYs."""

from __future__ import annotations

import argparse
import errno
import fcntl
import json
import os
from pathlib import Path
import pty
import re
import select
import struct
import subprocess
import tempfile
import termios
import time


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--package", type=Path, required=True)
    parser.add_argument("--image", required=True)
    parser.add_argument("--platform", choices=["linux/arm64", "linux/amd64"], required=True)
    parser.add_argument("--manifest-digest", required=True)
    args = parser.parse_args()
    evidence = {"target": args.platform, "image": args.image,
                "selected_manifest_digest": args.manifest_digest, "sessions": []}
    with tempfile.TemporaryDirectory(prefix="friday018-tty-") as scratch:
        root = Path(scratch)
        (root / "home").mkdir()
        (root / "project").mkdir()

        def session(language: str, action: str) -> None:
            master, slave = pty.openpty()
            fcntl.ioctl(slave, termios.TIOCSWINSZ, struct.pack("HHHH", 24, 80, 0, 0))
            command = ["docker", "run", "--rm", "-it", "--network", "none", "--read-only",
                       "--tmpfs", "/tmp:rw,nosuid,nodev,size=16m", "--platform", args.platform,
                       "--user", f"{os.getuid()}:{os.getgid()}",
                       "--mount", f"type=bind,src={args.package.resolve()},dst=/pkg,readonly",
                       "--mount", f"type=bind,src={root},dst=/work", "--env", "HOME=/work/home",
                       "--env", "NO_COLOR=1", "--workdir", "/work/project", args.image,
                       "node", "/pkg/dist/cli.js"]
            child = subprocess.Popen(command, stdin=slave, stdout=slave, stderr=slave, start_new_session=True)
            os.close(slave)
            transcript = b""
            pending = b""

            def read_until(marker: bytes) -> None:
                nonlocal transcript, pending
                deadline = time.monotonic() + 30
                while marker not in pending:
                    if time.monotonic() >= deadline:
                        raise AssertionError(f"missing prompt {marker!r}: {pending[-500:]!r}")
                    ready, _, _ = select.select([master], [], [], 0.2)
                    if ready:
                        try:
                            chunk = os.read(master, 65536)
                        except OSError as error:
                            if error.errno != errno.EIO:
                                raise
                            break
                        if not chunk:
                            break
                        transcript += chunk
                        pending += chunk
                assert marker in pending, marker
                pending = pending.split(marker, 1)[1]

            prompt = (b"Option number (q to quit): " if language == "en"
                      else "Número da opção (q para sair): ".encode())
            answers = [(b"Language / Idioma [", b"1\n" if language == "en" else b"2\n"),
                       (prompt, b"4\n" if action == "list" else b"q\n")]
            if action == "list":
                answers.extend([(prompt, b"1\n"),
                                (b"Comma-separated numbers (q to quit): " if language == "en"
                                 else "Números separados por vírgula (q para sair): ".encode(), b"1\n")])
            try:
                for marker, answer in answers:
                    read_until(marker)
                    os.write(master, answer)
                deadline = time.monotonic() + 30
                while child.poll() is None and time.monotonic() < deadline:
                    ready, _, _ = select.select([master], [], [], 0.2)
                    if ready:
                        try:
                            chunk = os.read(master, 65536)
                        except OSError as error:
                            if error.errno != errno.EIO:
                                raise
                            break
                        if chunk:
                            transcript += chunk
                code = child.wait(timeout=5)
                decoded = transcript.decode(errors="replace").replace(str(root), "<TEMP_ROOT>")
                assert not re.search(r"\x1b\[[0-9;]*m", decoded), "NO_COLOR emitted color codes"
                if action == "list":
                    assert code == 0 and "friday-triage" in decoded, decoded[-500:]
                    assert ("SKILL CATALOG" if language == "en" else "CATÁLOGO DE SKILLS") in decoded
                else:
                    assert code == 130 and ("Cancelled" if language == "en" else "Cancelado") in decoded, decoded[-500:]
                assert not (root / "project/.friday").exists()
                evidence["sessions"].append({"language": language, "action": action, "exit": code,
                                             "argv": [item.replace(str(root), "<TEMP_ROOT>")
                                                      .replace(str(args.package.resolve()), "<PACKAGE>") for item in command],
                                             "transcript": decoded, "writes": "none", "no_color": "passed"})
            finally:
                if child.poll() is None:
                    child.terminate()
                    child.wait(timeout=5)
                os.close(master)

        for language in ("en", "pt-BR"):
            for action in ("list", "cancel"):
                session(language, action)
    print(json.dumps(evidence, ensure_ascii=False, sort_keys=True))


if __name__ == "__main__":
    main()
