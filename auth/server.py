#!/usr/bin/env python3
"""TTSERD account service: email signup/signin with verification codes.

Stdlib + dnspython (for MX lookups when sending mail direct-to-MX).
Data lives in DATA_DIR (SQLite). Total data-dir size is hard-capped at
1 GiB: writes are refused once the cap is reached.
"""
import hashlib
import hmac
import json
import os
import re
import secrets
import smtplib
import sqlite3
import string
import time
from email.message import EmailMessage
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from http.cookies import SimpleCookie

DATA_DIR = os.environ.get("DATA_DIR", "/var/lib/ttserd-accounts")
OWNER_EMAIL = os.environ.get("OWNER_EMAIL", "").strip().lower()
OWNER_IP = os.environ.get("OWNER_IP", "").strip()
PORT = int(os.environ.get("PORT", "8791"))
BREVO_SMTP_LOGIN = os.environ.get("BREVO_SMTP_LOGIN", "").strip()
BREVO_SMTP_KEY = os.environ.get("BREVO_SMTP_KEY", "").strip()
BREVO_FROM = os.environ.get("BREVO_FROM", "").strip()
CAP_BYTES = 1 * 1024 * 1024 * 1024  # 1 GiB reserved for account data
CODE_TTL = 600          # 10 minutes
CODE_RESEND_SECONDS = 60
CODE_MAX_PER_EMAIL_HOUR = 5
CODE_MAX_PER_IP_HOUR = 20
CODE_MAX_ATTEMPTS = 5
SESSION_TTL = 30 * 24 * 3600
MAIL_FROM = "noreply@ttserd.duckdns.org"
HELO_NAME = "ttserd.duckdns.org"

# Email providers operated by mainland-China companies: not supported.
BLOCKED_DOMAINS = {
    "qq.com", "foxmail.com", "vip.qq.com", "163.com", "126.com",
    "yeah.net", "188.com", "sina.com", "sina.cn", "sohu.com",
    "139.com", "189.cn", "wo.cn", "aliyun.com", "aliyun.cn",
    "21cn.com", "263.net", "tom.com", "china.com", "2980.com",
    "sogou.com", "189.com", "chinamobile.com", "10086.cn",
}

EMAIL_RE = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")

DB_PATH = os.path.join(DATA_DIR, "accounts.db")


def db():
    conn = sqlite3.connect(DB_PATH)
    conn.execute("PRAGMA journal_mode=WAL")
    return conn


def init_db():
    os.makedirs(DATA_DIR, exist_ok=True)
    conn = db()
    conn.executescript(
        """
        CREATE TABLE IF NOT EXISTS users (
            email TEXT PRIMARY KEY,
            pw_salt BLOB NOT NULL,
            pw_hash BLOB NOT NULL,
            created_at INTEGER NOT NULL
        );
        CREATE TABLE IF NOT EXISTS codes (
            email TEXT NOT NULL,
            purpose TEXT NOT NULL,
            code_hash TEXT NOT NULL,
            expires_at INTEGER NOT NULL,
            attempts INTEGER NOT NULL DEFAULT 0,
            PRIMARY KEY (email, purpose)
        );
        CREATE TABLE IF NOT EXISTS code_log (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL,
            ip TEXT NOT NULL,
            sent_at INTEGER NOT NULL
        );
        CREATE TABLE IF NOT EXISTS sessions (
            token_hash TEXT PRIMARY KEY,
            email TEXT NOT NULL,
            expires_at INTEGER NOT NULL
        );
        """
    )
    # Migration: users.username (display name shown next to the avatar).
    cols = [r[1] for r in conn.execute("PRAGMA table_info(users)")]
    if "username" not in cols:
        conn.execute("ALTER TABLE users ADD COLUMN username TEXT")
    conn.execute(
        "CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username "
        "ON users(username)")
    for (email,) in conn.execute(
            "SELECT email FROM users WHERE username IS NULL OR username=''"):
        conn.execute(
            "UPDATE users SET username=? WHERE email=?",
            (gen_username(conn), email))
    conn.commit()
    conn.close()


USERNAME_RE = re.compile(r"^\w{2,20}$", re.UNICODE)


def gen_username(conn):
    alphabet = string.ascii_lowercase + string.digits
    for _ in range(20):
        name = "user_" + "".join(secrets.choice(alphabet) for _ in range(6))
        if not conn.execute(
                "SELECT 1 FROM users WHERE username=?", (name,)).fetchone():
            return name
    return "user_" + secrets.token_hex(5)


def username_of(conn, email):
    row = conn.execute(
        "SELECT username FROM users WHERE email=?", (email,)).fetchone()
    return row[0] if row else None


def dir_size():
    total = 0
    for root, _dirs, files in os.walk(DATA_DIR):
        for f in files:
            try:
                total += os.path.getsize(os.path.join(root, f))
            except OSError:
                pass
    return total


def cap_ok():
    return dir_size() < CAP_BYTES


def hash_password(password, salt=None):
    if salt is None:
        salt = secrets.token_bytes(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 200_000)
    return salt, dk


def domain_blocked(email):
    domain = email.rsplit("@", 1)[-1].lower()
    parts = domain.split(".")
    for i in range(len(parts) - 1):
        if ".".join(parts[i:]) in BLOCKED_DOMAINS:
            return True
    return domain in BLOCKED_DOMAINS


SUPPORTED_LANGS = ("en", "zh-Hant", "ja", "es", "fr", "de")

# Verification-mail wording follows the language the visitor is currently
# using on the site; the frontend sends it with each request-code call.
MAIL_I18N = {
    "en": {
        "signup": "sign-up", "login": "sign-in",
        "subject": "Your TTSERD {action} code: {code}",
        "body": ("Your TTSERD {action} code is: {code}\n\n"
                 "The code is valid for 10 minutes. Do not share it with anyone.\n"
                 "If you did not request this, please ignore this email.\n"),
    },
    "zh-Hant": {
        "signup": "註冊", "login": "登入",
        "subject": "TTSERD {action}驗證碼：{code}",
        "body": ("你的 TTSERD {action}驗證碼是：{code}\n\n"
                 "驗證碼 10 分鐘內有效，請勿告訴他人。\n"
                 "如非本人操作，請忽略此郵件。\n"),
    },
    "ja": {
        "signup": "新規登録", "login": "ログイン",
        "subject": "TTSERD {action}認証コード：{code}",
        "body": ("TTSERD の{action}認証コードは {code} です。\n\n"
                 "コードの有効期限は10分です。他人に教えないでください。\n"
                 "心当たりがない場合は、このメールを無視してください。\n"),
    },
    "es": {
        "signup": "registro", "login": "inicio de sesión",
        "subject": "Tu código de {action} de TTSERD: {code}",
        "body": ("Tu código de {action} de TTSERD es: {code}\n\n"
                 "El código es válido durante 10 minutos. No lo compartas con nadie.\n"
                 "Si no lo solicitaste, ignora este correo.\n"),
    },
    "fr": {
        "signup": "inscription", "login": "connexion",
        "subject": "Votre code de {action} TTSERD : {code}",
        "body": ("Votre code de {action} TTSERD est : {code}\n\n"
                 "Le code est valable 10 minutes. Ne le communiquez à personne.\n"
                 "Si vous n'êtes pas à l'origine de cette demande, ignorez cet e-mail.\n"),
    },
    "de": {
        "signup": "Registrierung", "login": "Anmeldung",
        "subject": "Ihr TTSERD-Code zur {action}: {code}",
        "body": ("Ihr TTSERD-Code zur {action} lautet: {code}\n\n"
                 "Der Code ist 10 Minuten gültig. Geben Sie ihn nicht an Dritte weiter.\n"
                 "Wenn Sie dies nicht angefordert haben, ignorieren Sie diese E-Mail.\n"),
    },
}


def build_code_msg(to_email, code, purpose, from_addr, lang="en"):
    import email.utils
    msg = EmailMessage()
    msg["From"] = f"TTSERD <{from_addr}>"
    msg["To"] = to_email
    msg["Date"] = email.utils.formatdate(localtime=False)
    msg["Message-ID"] = email.utils.make_msgid(domain="ttserd.duckdns.org")
    strings = MAIL_I18N.get(lang) or MAIL_I18N["en"]
    action = strings["signup"] if purpose == "signup" else strings["login"]
    msg["Subject"] = strings["subject"].format(action=action, code=code)
    msg.set_content(strings["body"].format(action=action, code=code))
    return msg


def send_code_mail(to_email, code, purpose, lang="en"):
    # Preferred path: Brevo relay. Gmail blocks this server's direct mail
    # (550 5.7.1, new-sender reputation; DKIM impossible on DuckDNS), so
    # verification mail goes out through Brevo's verified sender instead.
    if BREVO_SMTP_KEY and BREVO_SMTP_LOGIN and BREVO_FROM:
        try:
            msg = build_code_msg(to_email, code, purpose, BREVO_FROM, lang)
            with smtplib.SMTP("smtp-relay.brevo.com", 587, timeout=20) as s:
                s.ehlo(HELO_NAME)
                s.starttls()
                s.ehlo(HELO_NAME)
                s.login(BREVO_SMTP_LOGIN, BREVO_SMTP_KEY)
                s.send_message(msg)
                return True
        except Exception:
            pass  # fall back to direct delivery below
    import dns.resolver  # dnspython
    domain = to_email.rsplit("@", 1)[-1]
    answers = dns.resolver.resolve(domain, "MX", lifetime=10)
    mx_hosts = sorted(
        ((r.preference, str(r.exchange).rstrip(".")) for r in answers)
    )
    msg = build_code_msg(to_email, code, purpose, MAIL_FROM, lang)
    last_err = None
    for _pref, host in mx_hosts[:3]:
        # Prefer IPv4: this server's IPv6 PTR is unusable and Gmail/Outlook
        # apply much stricter policy to IPv6 senders.
        targets = []
        try:
            a_answers = dns.resolver.resolve(host, "A", lifetime=8)
            targets = [str(r) for r in a_answers]
        except Exception:
            pass
        targets.append(host)
        for target in targets[:2]:
            try:
                with smtplib.SMTP(target, 25, timeout=20) as s:
                    s.ehlo(HELO_NAME)
                    s.send_message(msg)
                    return True
            except Exception as e:  # try next target / MX
                last_err = e
    raise RuntimeError(f"mail delivery failed: {last_err}")


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt, *args):
        pass

    # ---------- helpers ----------
    def send_json(self, status, obj, extra_headers=None):
        body = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        if extra_headers:
            for k, v in extra_headers:
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def read_json(self):
        try:
            length = int(self.headers.get("Content-Length") or 0)
            raw = self.rfile.read(min(length, 65536))
            return json.loads(raw.decode() or "{}")
        except Exception:
            return {}

    def client_ip(self):
        return self.headers.get("X-Real-IP") or self.client_address[0]

    def session_email(self):
        cookie = SimpleCookie(self.headers.get("Cookie") or "")
        morsel = cookie.get("ttserd_session")
        if not morsel:
            return None
        token_hash = hashlib.sha256(morsel.value.encode()).hexdigest()
        conn = db()
        row = conn.execute(
            "SELECT email, expires_at FROM sessions WHERE token_hash=?",
            (token_hash,),
        ).fetchone()
        conn.close()
        if not row or row[1] < time.time():
            return None
        return row[0]

    def start_session(self, email):
        token = secrets.token_urlsafe(32)
        token_hash = hashlib.sha256(token.encode()).hexdigest()
        conn = db()
        conn.execute(
            "INSERT OR REPLACE INTO sessions VALUES (?,?,?)",
            (token_hash, email, int(time.time()) + SESSION_TTL),
        )
        conn.commit()
        conn.close()
        cookie = (
            f"ttserd_session={token}; Path=/; Max-Age={SESSION_TTL}; "
            "HttpOnly; Secure; SameSite=Lax"
        )
        return [("Set-Cookie", cookie)]

    # ---------- auth logic ----------
    def handle_request_code(self):
        data = self.read_json()
        email = (data.get("email") or "").strip().lower()
        purpose = data.get("purpose") or ""
        mail_lang = data.get("lang") if data.get("lang") in SUPPORTED_LANGS else "en"
        if purpose not in ("signup", "login"):
            return self.send_json(400, {"error": "purpose 无效"})
        if not EMAIL_RE.match(email):
            return self.send_json(400, {"error": "邮箱格式不正确"})
        if domain_blocked(email):
            return self.send_json(
                400, {"error": "暂不支持该邮箱服务商，请换用其他邮箱"})
        if not cap_ok():
            return self.send_json(507, {"error": "账户数据存储已满"})
        conn = db()
        user = conn.execute(
            "SELECT email FROM users WHERE email=?", (email,)).fetchone()
        if purpose == "signup" and user:
            conn.close()
            return self.send_json(400, {"error": "该邮箱已注册，请直接登录"})
        if purpose == "login" and not user:
            conn.close()
            return self.send_json(400, {"error": "该邮箱尚未注册，请先注册"})
        now = int(time.time())
        last = conn.execute(
            "SELECT MAX(sent_at) FROM code_log WHERE email=?",
            (email,)).fetchone()[0]
        if last and now - last < CODE_RESEND_SECONDS:
            conn.close()
            return self.send_json(
                429, {"error": f"发送太频繁，请 {CODE_RESEND_SECONDS - (now - last)} 秒后再试"})
        per_email = conn.execute(
            "SELECT COUNT(*) FROM code_log WHERE email=? AND sent_at>?",
            (email, now - 3600)).fetchone()[0]
        per_ip = conn.execute(
            "SELECT COUNT(*) FROM code_log WHERE ip=? AND sent_at>?",
            (self.client_ip(), now - 3600)).fetchone()[0]
        if per_email >= CODE_MAX_PER_EMAIL_HOUR or per_ip >= CODE_MAX_PER_IP_HOUR:
            conn.close()
            return self.send_json(429, {"error": "一小时内发送次数过多，请稍后再试"})
        code = "".join(secrets.choice(string.digits) for _ in range(6))
        code_hash = hashlib.sha256(f"{email}:{code}".encode()).hexdigest()
        conn.execute(
            "INSERT OR REPLACE INTO codes VALUES (?,?,?,?,0)",
            (email, purpose, code_hash, now + CODE_TTL),
        )
        conn.execute(
            "INSERT INTO code_log (email, ip, sent_at) VALUES (?,?,?)",
            (email, self.client_ip(), now),
        )
        conn.commit()
        conn.close()
        try:
            send_code_mail(email, code, purpose, mail_lang)
        except Exception:
            return self.send_json(
                502, {"error": "验证码邮件发送失败，请稍后再试或换个邮箱"})
        return self.send_json(200, {"ok": True})

    def verify_code(self, email, purpose, code):
        conn = db()
        row = conn.execute(
            "SELECT code_hash, expires_at, attempts FROM codes "
            "WHERE email=? AND purpose=?", (email, purpose)).fetchone()
        if not row:
            conn.close()
            return "请先获取验证码"
        code_hash, expires_at, attempts = row
        if expires_at < time.time():
            conn.close()
            return "验证码已过期，请重新获取"
        if attempts >= CODE_MAX_ATTEMPTS:
            conn.close()
            return "验证码尝试次数过多，请重新获取"
        candidate = hashlib.sha256(f"{email}:{code}".encode()).hexdigest()
        if not hmac.compare_digest(candidate, code_hash):
            conn.execute(
                "UPDATE codes SET attempts=attempts+1 WHERE email=? AND purpose=?",
                (email, purpose))
            conn.commit()
            conn.close()
            return "验证码不正确"
        conn.execute(
            "DELETE FROM codes WHERE email=? AND purpose=?", (email, purpose))
        conn.commit()
        conn.close()
        return None

    def handle_signup(self):
        data = self.read_json()
        email = (data.get("email") or "").strip().lower()
        code = (data.get("code") or "").strip()
        password = data.get("password") or ""
        username = (data.get("username") or "").strip()
        if not EMAIL_RE.match(email):
            return self.send_json(400, {"error": "邮箱格式不正确"})
        if domain_blocked(email):
            return self.send_json(
                400, {"error": "暂不支持该邮箱服务商，请换用其他邮箱"})
        if len(password) < 8:
            return self.send_json(400, {"error": "密码至少 8 位"})
        if username and not USERNAME_RE.match(username):
            return self.send_json(
                400, {"error": "用户名需 2–20 个字符，可用中文、字母、数字和下划线"})
        if not cap_ok():
            return self.send_json(507, {"error": "账户数据存储已满"})
        conn = db()
        exists = conn.execute(
            "SELECT email FROM users WHERE email=?", (email,)).fetchone()
        if not exists and username:
            taken = conn.execute(
                "SELECT 1 FROM users WHERE username=?",
                (username,)).fetchone()
            if taken:
                conn.close()
                return self.send_json(
                    400, {"error": "该用户名已被占用，请换一个"})
        conn.close()
        if exists:
            return self.send_json(400, {"error": "该邮箱已注册，请直接登录"})
        err = self.verify_code(email, "signup", code)
        if err:
            return self.send_json(400, {"error": err})
        salt, dk = hash_password(password)
        conn = db()
        if not username:
            username = gen_username(conn)
        conn.execute(
            "INSERT INTO users (email, pw_salt, pw_hash, created_at, username)"
            " VALUES (?,?,?,?,?)",
            (email, salt, dk, int(time.time()), username))
        conn.commit()
        conn.close()
        headers = self.start_session(email)
        return self.send_json(
            200, {"ok": True, "email": email, "username": username,
                  "is_owner": email == OWNER_EMAIL}, headers)

    def handle_login_password(self):
        data = self.read_json()
        email = (data.get("email") or "").strip().lower()
        password = data.get("password") or ""
        conn = db()
        row = conn.execute(
            "SELECT pw_salt, pw_hash, username FROM users WHERE email=?",
            (email,)).fetchone()
        conn.close()
        if not row:
            return self.send_json(400, {"error": "该邮箱尚未注册，请先注册"})
        _salt, dk = hash_password(password, row[0])
        if not hmac.compare_digest(dk, row[1]):
            return self.send_json(400, {"error": "邮箱或密码不正确"})
        headers = self.start_session(email)
        return self.send_json(
            200, {"ok": True, "email": email, "username": row[2],
                  "is_owner": email == OWNER_EMAIL}, headers)

    def handle_login_code(self):
        data = self.read_json()
        email = (data.get("email") or "").strip().lower()
        code = (data.get("code") or "").strip()
        conn = db()
        row = conn.execute(
            "SELECT username FROM users WHERE email=?", (email,)).fetchone()
        conn.close()
        if not row:
            return self.send_json(400, {"error": "该邮箱尚未注册，请先注册"})
        err = self.verify_code(email, "login", code)
        if err:
            return self.send_json(400, {"error": err})
        headers = self.start_session(email)
        return self.send_json(
            200, {"ok": True, "email": email, "username": row[0],
                  "is_owner": email == OWNER_EMAIL}, headers)

    def handle_logout(self):
        self.read_json()
        cookie = SimpleCookie(self.headers.get("Cookie") or "")
        morsel = cookie.get("ttserd_session")
        if morsel:
            token_hash = hashlib.sha256(morsel.value.encode()).hexdigest()
            conn = db()
            conn.execute(
                "DELETE FROM sessions WHERE token_hash=?", (token_hash,))
            conn.commit()
            conn.close()
        headers = [("Set-Cookie",
                    "ttserd_session=; Path=/; Max-Age=0; HttpOnly; Secure; "
                    "SameSite=Lax")]
        return self.send_json(200, {"ok": True}, headers)

    # ---------- admin (/101 webmaster page; no login by owner's design) ----------
    def handle_admin_overview(self):
        now = int(time.time())
        conn = db()
        users = conn.execute("SELECT COUNT(*) FROM users").fetchone()[0]
        codes = conn.execute(
            "SELECT COUNT(*) FROM codes WHERE expires_at > ?",
            (now,)).fetchone()[0]
        sessions = conn.execute(
            "SELECT COUNT(*) FROM sessions WHERE expires_at > ?",
            (now,)).fetchone()[0]
        conn.close()
        return self.send_json(200, {
            "users": users, "codes_active": codes, "sessions": sessions,
            "data_bytes": dir_size(), "cap_bytes": CAP_BYTES,
            "owner_email": OWNER_EMAIL, "server_time": now})

    def handle_admin_users(self):
        now = int(time.time())
        conn = db()
        rows = conn.execute(
            "SELECT u.email, u.username, u.created_at, "
            "EXISTS(SELECT 1 FROM sessions s WHERE s.email = u.email "
            "AND s.expires_at > ?) AS online FROM users u "
            "ORDER BY u.created_at", (now,)).fetchall()
        conn.close()
        return self.send_json(200, {"users": [
            {"email": e, "username": un, "created_at": c,
             "is_owner": e == OWNER_EMAIL,
             "online": bool(o)} for e, un, c, o in rows]})

    def handle_admin_codes(self):
        conn = db()
        rows = conn.execute(
            "SELECT email, purpose, expires_at, attempts FROM codes "
            "ORDER BY expires_at DESC").fetchall()
        conn.close()
        return self.send_json(200, {"codes": [
            {"email": e, "purpose": p, "expires_at": x, "attempts": a}
            for e, p, x, a in rows]})

    def handle_admin_delete_user(self):
        data = self.read_json()
        email = (data.get("email") or "").strip().lower()
        if not EMAIL_RE.match(email):
            return self.send_json(400, {"error": "邮箱格式不正确"})
        if email == OWNER_EMAIL:
            return self.send_json(400, {"error": "站长账户不能删除"})
        conn = db()
        cur = conn.execute("DELETE FROM users WHERE email = ?", (email,))
        conn.execute("DELETE FROM sessions WHERE email = ?", (email,))
        conn.execute("DELETE FROM codes WHERE email = ?", (email,))
        conn.commit()
        conn.close()
        if cur.rowcount == 0:
            return self.send_json(404, {"error": "该用户不存在"})
        return self.send_json(200, {"ok": True})

    def handle_admin_clear_codes(self):
        now = int(time.time())
        conn = db()
        cur = conn.execute(
            "DELETE FROM codes WHERE expires_at <= ?", (now,))
        conn.commit()
        conn.close()
        return self.send_json(200, {"ok": True, "cleared": cur.rowcount})

    # ---------- routing ----------
    def do_POST(self):
        routes = {
            "/api/auth/request-code": self.handle_request_code,
            "/api/auth/signup": self.handle_signup,
            "/api/auth/login-password": self.handle_login_password,
            "/api/auth/login-code": self.handle_login_code,
            "/api/auth/logout": self.handle_logout,
            "/api/admin/delete-user": self.handle_admin_delete_user,
            "/api/admin/clear-codes": self.handle_admin_clear_codes,
        }
        handler = routes.get(self.path.split("?")[0])
        if handler:
            handler()
        else:
            self.send_json(404, {"error": "not found"})

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/api/access":
            # Access state for the keep-number page: viewing is open to
            # everyone; editing needs a signed-in account, except from
            # the owner's own IP.
            email = self.session_email()
            uname = None
            if email:
                conn = db()
                uname = username_of(conn, email)
                conn.close()
            return self.send_json(200, {
                "signed_in": bool(email),
                "email": email,
                "username": uname,
                "is_owner": bool(email) and email == OWNER_EMAIL,
                "ip_exempt": bool(OWNER_IP) and self.client_ip() == OWNER_IP,
            })
        if path == "/api/me":
            email = self.session_email()
            if not email:
                return self.send_json(401, {"error": "not signed in"})
            conn = db()
            uname = username_of(conn, email)
            conn.close()
            return self.send_json(
                200, {"email": email, "username": uname,
                      "is_owner": email == OWNER_EMAIL})
        if path == "/auth-owner":
            email = self.session_email()
            if email and email == OWNER_EMAIL:
                body = b""
                self.send_response(204)
                self.send_header("Content-Length", "0")
                self.end_headers()
                return
            return self.send_json(403, {"error": "forbidden"})
        if path == "/healthz":
            return self.send_json(200, {"ok": True})
        if path == "/api/admin/overview":
            return self.handle_admin_overview()
        if path == "/api/admin/users":
            return self.handle_admin_users()
        if path == "/api/admin/codes":
            return self.handle_admin_codes()
        return self.send_json(404, {"error": "not found"})


if __name__ == "__main__":
    init_db()
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print(f"ttserd-auth listening on 127.0.0.1:{PORT}, data={DATA_DIR}")
    server.serve_forever()
