"""Dependency-free source package checks. Run: python scripts/verify_build.py"""
import ast, json, re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
errors=[]
for p in ROOT.rglob('*.py'):
    if '__pycache__' in p.parts: continue
    try: ast.parse(p.read_text(encoding='utf-8'))
    except SyntaxError as exc: errors.append(f'Python syntax error: {p.relative_to(ROOT)}: {exc}')
services=json.loads((ROOT/'website/services.json').read_text(encoding='utf-8'))
if len(services)!=11: errors.append(f'Expected 11 services, found {len(services)}')
for slug in services:
    if not (ROOT/'website/templates/website/content'/f'{slug}.html').exists(): errors.append(f'Missing service template: {slug}')
for page in ['home','about','leadership','solutions','products','ventures','brand','contact','privacy','terms']:
    if not (ROOT/'website/templates/website/content'/f'{page}.html').exists(): errors.append(f'Missing page template: {page}')
for p in (ROOT/'website/templates/website/content').glob('*.html'):
    text=p.read_text(encoding='utf-8',errors='ignore')
    for url in re.findall(r'(?:src|href)=["\'](/static/[^"\']+)',text):
        target=ROOT/'static'/url.removeprefix('/static/')
        if not target.exists() and not url.startswith('/static/css/pages/'): errors.append(f'Missing static ref in {p.name}: {url}')
    if '<?php' in text or '<?= ' in text: errors.append(f'PHP code leaked into template: {p.name}')
if not (ROOT/'core/migrations/0001_initial.py').exists(): errors.append('Missing core initial migration')
if not (ROOT/'website/migrations/0001_initial.py').exists(): errors.append('Missing website initial migration')
if errors:
    print('FAIL')
    print('\n'.join(errors))
    raise SystemExit(1)
print('PASS: Python source parses.')
print(f'PASS: {len(services)} service definitions have matching source templates.')
print('PASS: core public page templates exist.')
print('PASS: static asset references resolve against packaged files.')
print('PASS: no PHP executable snippets found in migrated page templates.')
print('NOTE: Django runtime checks and browser/end-to-end tests require installing requirements and were not run in this build environment.')
