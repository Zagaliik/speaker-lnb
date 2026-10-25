#!/usr/bin/env python3
"""Extrait le script de index.html pour le faire tourner sous jsc."""
import re, pathlib, sys
base = pathlib.Path(__file__).resolve().parent.parent
html = (base / "index.html").read_text(encoding="utf-8")
js = re.findall(r"<script>(.*?)</script>", html, re.S)[-1]
dest = base / "test" / "app.js"
dest.write_text(js, encoding="utf-8")
print(f"{dest} — {len(js)} caracteres")
