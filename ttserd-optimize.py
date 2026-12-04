#!/usr/bin/env python3
import base64
from datetime import datetime, timezone
import hashlib
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile


SITE = Path('/etc/nginx/sites-available/ttserd.duckdns.org')
HEADERS = Path('/etc/nginx/snippets/ttserd-security-headers.conf')
HOME_PAGE = Path('/var/www/html/index.html')
NGINX = '/usr/sbin/nginx'
SYSTEMCTL = '/usr/bin/systemctl'


def replace_once(text, old, new):
    if text.count(old) != 1:
        raise SystemExit(f'Expected one match for {old!r}. No files changed.')
    return text.replace(old, new, 1)


def install_file(path, contents, reference):
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as stream:
        candidate = Path(stream.name)
        try:
            stream.write(contents)
            stream.flush()
            os.fsync(stream.fileno())
            metadata = reference.stat()
            os.chown(candidate, metadata.st_uid, metadata.st_gid)
            shutil.copymode(reference, candidate)
            candidate.replace(path)
        finally:
            candidate.unlink(missing_ok=True)


def main():
    if sys.argv[1:] not in ([], ['--check']):
        raise SystemExit('Usage: ttserd-optimize.py [--check]')

    original = {path: path.read_bytes() for path in (SITE, HEADERS)}
    theme_script = re.search(r'<script>(.*?)</script>', HOME_PAGE.read_text(encoding='utf-8'), re.S)
    if theme_script is None or 'ttserd-theme' not in theme_script[1]:
        raise SystemExit('The reviewed theme initialization script is missing. No files changed.')
    digest = base64.b64encode(hashlib.sha256(theme_script[1].encode()).digest()).decode()
    if digest != '9PXbR8i6db8gAYqajza/GuccND/4k3G3liJiQpery0M=':
        raise SystemExit('The theme script differs from the reviewed script. No files changed.')

    current = {path: hashlib.sha256(data).hexdigest() for path, data in original.items()}
    deployed = {
        SITE: '921432eabd796c618c08b3109cbb6dd89771e4bff51fef8bf5d8fb13493ea129',
        HEADERS: '11a3d6967c576dabb0a8c417ecf8515f214f7b8e6a71baaea04908acca55ca68',
    }
    if current == deployed:
        print('TTSERD Nginx changes are already applied.')
        return

    expected = {
        SITE: 'a9818cbec93e06dea1b30ab3c69d65f438cc551a343042955f733f6e0677020a',
        HEADERS: '6ba9266d31baf80644aedbf002fb2460f7179849a3c4967d6fb3d10c4c1a79bf',
    }
    for path, digest_value in current.items():
        if digest_value != expected[path]:
            raise SystemExit(f'{path} differs from the reviewed configuration. No files changed.')

    site = original[SITE].decode()
    site = '''# Cache only the selected public assets with a numeric version in the URL.
map $arg_v $ttserd_asset_expires {
    default -1;
    ~^[0-9]+$ 7d;
}

''' + site
    site = replace_once(site, '\tautoindex off;\n', '''\tautoindex off;

\tgzip on;
\tgzip_vary on;
\tgzip_types text/css application/javascript text/javascript image/svg+xml;
''')
    site = replace_once(site, '\tlocation = /downloads/acnzls.apk {', r'''\tlocation ~ ^/(styles\.css|script\.js|auth-modal\.js)$ {
\t\texpires $ttserd_asset_expires;
\t\tlimit_req zone=ttserd_req burst=40 nodelay;
\t\ttry_files $uri =404;
\t}

\tlocation ~ ^/downloads/(sealnotes|ynpye)\.apk$ {
\t\ttypes { application/vnd.android.package-archive apk; }
\t\tlimit_req zone=ttserd_req burst=40 nodelay;
\t\ttry_files $uri =404;
\t}

\tlocation = /downloads/acnzls.apk {'''.replace(r'\t', '\t'))
    site = replace_once(site, 'listen [::]:443 ssl ipv6only=on;', 'listen [::]:443 ssl http2 ipv6only=on;')
    site = replace_once(site, 'listen 443 ssl;', 'listen 443 ssl http2;')
    headers = replace_once(original[HEADERS].decode(), 'script-src \'self\';', f"script-src 'self' 'sha256-{digest}';")
    headers = replace_once(headers, '# CSP：本站无内联 script；JS 会写 element.style，故 style 需 unsafe-inline；字体来自 Google Fonts',
                           '# CSP：仅允许带指定 SHA-256 的首屏主题脚本；style 与字体策略保持原配置')

    if sys.argv[1:] == ['--check']:
        print('Reviewed configuration and theme script match. Candidate changes prepared.')
        return
    if os.geteuid() != 0:
        raise SystemExit('Run with sudo.')

    subprocess.run([NGINX, '-t'], check=True)
    stamp = datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')
    backup = Path(tempfile.mkdtemp(prefix=f'ttserd-nginx-{stamp}-', dir='/var/backups'))
    for path in original:
        shutil.copy2(path, backup / path.name)
    print(f'Backup: {backup}', flush=True)

    reload_started = False
    try:
        for path, candidate in ((SITE, site), (HEADERS, headers)):
            install_file(path, candidate.encode(), backup / path.name)
        subprocess.run([NGINX, '-t'], check=True)
        reload_started = True
        subprocess.run([SYSTEMCTL, 'reload', 'nginx'], check=True)
        subprocess.run([SYSTEMCTL, 'is-active', '--quiet', 'nginx'], check=True)
    except BaseException:
        for path, data in original.items():
            install_file(path, data, backup / path.name)
        subprocess.run([NGINX, '-t'], check=True)
        if reload_started:
            subprocess.run([SYSTEMCTL, 'reload', 'nginx'], check=True)
        raise
    print('TTSERD Nginx changes applied.', flush=True)


if __name__ == '__main__':
    main()
