/* TTSERD global auth modal: login/signup as a liquid-glass popup on any page.
   Include with <script src="/auth-modal.js?v=1" defer></script>.
   Clicks on links to /account/ (incl. #accountLink) open the modal instead.
   After login/signup/logout the modal closes and the page's account
   state (header indicator) refreshes in place — no navigation. */
(function () {
  "use strict";
  if (window.__ttserdAuthModal) return;
  window.__ttserdAuthModal = true;

  var CSS = [
    ".ta-modal [hidden]{display:none!important}",
    ".ta-backdrop{position:fixed;inset:0;z-index:9998;background:rgba(10,14,28,.32);",
    "backdrop-filter:blur(6px) saturate(140%);-webkit-backdrop-filter:blur(6px) saturate(140%);",
    "display:flex;align-items:center;justify-content:center;padding:16px;",
    "opacity:1;transition:opacity .18s ease}",
    ".ta-backdrop[hidden]{display:none!important}",
    ".ta-modal{position:relative;width:100%;max-width:400px;border-radius:24px;padding:26px 24px 20px;",
    "color:#101828;background:linear-gradient(135deg,rgba(255,255,255,.55),rgba(255,255,255,.38) 55%,rgba(255,255,255,.5));",
    "border:1px solid rgba(255,255,255,.65);",
    "box-shadow:0 24px 70px rgba(10,25,70,.35),inset 0 1px 0 rgba(255,255,255,.8);",
    "backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);",
    "font-family:Inter,-apple-system,'PingFang TC','Microsoft JhengHei',sans-serif;",
    "transform:translateY(0);transition:transform .18s ease}",
    ".ta-backdrop.ta-closing{opacity:0}",
    ".ta-backdrop.ta-closing .ta-modal{transform:translateY(8px)}",
    ".ta-modal[data-theme='dark']{color:#e8eaed;",
    "background:linear-gradient(135deg,rgba(17,24,46,.58),rgba(13,18,36,.45) 55%,rgba(17,24,46,.55));",
    "border-color:rgba(255,255,255,.22);box-shadow:0 24px 70px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.18)}",
    ".ta-close{position:absolute;top:10px;right:12px;width:34px;height:34px;border-radius:50%;",
    "border:1px solid rgba(120,135,170,.35);background:rgba(255,255,255,.25);color:inherit;",
    "font-size:18px;line-height:1;cursor:pointer}",
    ".ta-modal h2{margin:2px 0 16px;font-size:21px}",
    ".ta-tabs{display:flex;gap:8px;margin-bottom:16px}",
    ".ta-tab{flex:1;padding:9px;border-radius:12px;border:1px solid transparent;background:transparent;",
    "color:#5b6b84;font-size:15px;font-weight:600;cursor:pointer;font-family:inherit}",
    ".ta-tab.active{background:rgba(255,255,255,.55);color:#002fa7;border-color:rgba(255,255,255,.7)}",
    ".ta-modal[data-theme='dark'] .ta-tab{color:#a7b0bd}",
    ".ta-modal[data-theme='dark'] .ta-tab.active{background:rgba(255,255,255,.12);color:#8ab4ff;border-color:rgba(255,255,255,.2)}",
    ".ta-modes{display:flex;gap:8px;margin-bottom:12px}",
    ".ta-mode{padding:6px 13px;border-radius:999px;border:1px solid rgba(120,135,170,.4);",
    "background:transparent;color:#5b6b84;font-size:13px;cursor:pointer;font-family:inherit}",
    ".ta-mode.active{background:#2f5fe8;border-color:#2f5fe8;color:#fff;font-weight:600}",
    ".ta-modal[data-theme='dark'] .ta-mode{color:#a7b0bd}",
    ".ta-modal label{display:block;font-size:13px;color:#5b6b84;margin-bottom:12px}",
    ".ta-modal[data-theme='dark'] label{color:#a7b0bd}",
    ".ta-modal input{display:block;width:100%;margin-top:5px;padding:11px 13px;font-size:16px;",
    "border-radius:12px;border:1px solid rgba(120,135,170,.4);background:rgba(255,255,255,.55);",
    "color:inherit;font-family:inherit;box-sizing:border-box}",
    ".ta-modal[data-theme='dark'] input{background:rgba(10,14,28,.5)}",
    ".ta-code-row{display:flex;gap:8px}",
    ".ta-code-row input{flex:1}",
    ".ta-send{margin-top:5px;white-space:nowrap;padding:0 13px;border-radius:12px;",
    "border:1px solid #2f5fe8;background:transparent;color:#2f5fe8;font-size:13px;",
    "font-weight:600;cursor:pointer;font-family:inherit}",
    ".ta-send:disabled{opacity:.45;cursor:default}",
    ".ta-primary{width:100%;padding:12px;border:0;border-radius:12px;margin-top:2px;",
    "background:#2f5fe8;color:#fff;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit;",
    "display:block;text-align:center;text-decoration:none;box-sizing:border-box}",
    ".ta-ghost{width:100%;padding:11px;border-radius:12px;margin-top:10px;cursor:pointer;",
    "border:1px solid rgba(120,135,170,.45);background:transparent;color:inherit;",
    "font-size:15px;font-family:inherit}",
    ".ta-hint{font-size:12px;color:#5b6b84;line-height:1.6;margin:12px 0 0}",
    ".ta-modal[data-theme='dark'] .ta-hint{color:#a7b0bd}",
    ".ta-msg{min-height:1.4em;font-size:14px;margin:12px 0 0}",
    ".ta-msg.err{color:#d92d20}",
    ".ta-msg.ok{color:#0d7a55}",
    ".ta-modal[data-theme='dark'] .ta-msg.ok{color:#3ecf8e}",
    ".ta-me-line{margin:6px 0;font-size:15px;word-break:break-all}",
    "#accountLink.ta-on::after{content:'';position:absolute;top:2px;right:2px;width:9px;height:9px;",
    "border-radius:50%;background:#22c55e;border:2px solid rgba(255,255,255,.9)}",
    "#accountLink{position:relative}",
    ".ta-uname{margin-left:5px;font-size:13px;font-weight:600;vertical-align:middle;",
    "max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-block}"
  ].join("");

  var HTML =
    '<div class="ta-modal" role="dialog" aria-modal="true" aria-label="賬戶">' +
    '<button type="button" class="ta-close" id="taClose" aria-label="關閉">×</button>' +
    '<div id="taAuth">' +
    "<h2>賬戶</h2>" +
    '<div class="ta-tabs">' +
    '<button type="button" class="ta-tab active" id="taTabLogin">登錄</button>' +
    '<button type="button" class="ta-tab" id="taTabSignup">註冊</button></div>' +
    '<form id="taLoginForm" autocomplete="on">' +
    '<div class="ta-modes">' +
    '<button type="button" class="ta-mode active" id="taModePw">密碼登錄</button>' +
    '<button type="button" class="ta-mode" id="taModeCode">驗證碼登錄</button></div>' +
    '<label>郵箱<input type="email" id="taLiEmail" required autocomplete="email" placeholder="you@example.com"></label>' +
    '<label id="taLiPwWrap">密碼<input type="password" id="taLiPassword" autocomplete="current-password" placeholder="至少 8 位"></label>' +
    '<label id="taLiCodeWrap" hidden>驗證碼<span class="ta-code-row">' +
    '<input type="text" id="taLiCode" inputmode="numeric" maxlength="6" placeholder="6 位數字">' +
    '<button type="button" class="ta-send" id="taLiSend">發送驗證碼</button></span></label>' +
    '<button type="submit" class="ta-primary">登錄</button></form>' +
    '<form id="taSignupForm" autocomplete="on" hidden>' +
    '<label>郵箱<input type="email" id="taSuEmail" autocomplete="email" placeholder="you@example.com"></label>' +
    '<label>用戶名（選填）<input type="text" id="taSuUsername" maxlength="20" autocomplete="nickname" placeholder="不填則隨機生成"></label>' +
    '<label>郵箱驗證碼<span class="ta-code-row">' +
    '<input type="text" id="taSuCode" inputmode="numeric" maxlength="6" placeholder="6 位數字">' +
    '<button type="button" class="ta-send" id="taSuSend">發送驗證碼</button></span></label>' +
    '<label>設置密碼<input type="password" id="taSuPassword" autocomplete="new-password" placeholder="至少 8 位"></label>' +
    '<button type="submit" class="ta-primary">註冊</button>' +
    '<p class="ta-hint">暫不支持中國大陸公司運營的郵箱（如 QQ、163、126、新浪、阿里雲等），請使用其他郵箱註冊。</p></form>' +
    '<p class="ta-msg" id="taMsg" role="status"></p></div>' +
    '<div id="taMe" hidden><h2>賬戶</h2>' +
    '<p class="ta-me-line">已登錄：<strong id="taMeName"></strong></p>' +
    '<p class="ta-me-line" style="font-size:13px;opacity:.75" id="taMeEmail"></p>' +
    '<p class="ta-me-line" id="taMeOwner" hidden>你是站長，可以使用網頁版保號。</p>' +
    '<a class="ta-primary" id="taMeKeep" href="/keepnumber/" hidden>前往保號頁面</a>' +
    '<button type="button" class="ta-ghost" id="taLogout">登出</button>' +
    '<p class="ta-msg" id="taMsg2" role="status"></p></div>' +
    "</div>";

  var style = document.createElement("style");
  style.textContent = CSS;
  document.head.appendChild(style);

  var backdrop = document.createElement("div");
  backdrop.className = "ta-backdrop";
  backdrop.hidden = true;
  backdrop.innerHTML = HTML;
  document.body.appendChild(backdrop);
  var modal = backdrop.firstElementChild;

  function $(id) { return document.getElementById(id); }
  var msg = $("taMsg");

  function applyTheme() {
    var dark = false;
    try {
      var t = localStorage.getItem("ttserd-theme") || "auto";
      dark = t === "dark" ||
        (t === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      var attr = document.documentElement.getAttribute("data-theme");
      if (attr === "dark") dark = true;
      if (attr === "light") dark = false;
    } catch (e) {}
    modal.setAttribute("data-theme", dark ? "dark" : "light");
  }

  function showMsg(text, ok, el) {
    var target = el || msg;
    target.textContent = text || "";
    target.className = "ta-msg " + (text ? (ok ? "ok" : "err") : "");
  }

  function api(path, body) {
    return fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body || {}),
      credentials: "same-origin",
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) throw new Error(j.error || ("HTTP " + r.status));
        return j;
      });
    });
  }

  var me = null;
  function setHeaderUser(info) {
    document.querySelectorAll("#accountLink").forEach(function (a) {
      var sib = a.parentNode ? a.parentNode.querySelector(".ta-uname") : null;
      if (info && info.username) {
        a.classList.add("ta-on");
        a.title = info.email;
        if (!sib) {
          sib = document.createElement("span");
          sib.className = "ta-uname";
          a.parentNode.insertBefore(sib, a.nextSibling);
        }
        sib.textContent = info.username;
        sib.style.display = "";
      } else {
        a.classList.remove("ta-on");
        a.title = "";
        if (sib) sib.style.display = "none";
      }
    });
  }
  function refreshState() {
    return fetch("/api/me", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("anon");
      return r.json();
    }).then(function (info) {
      me = info;
      setHeaderUser(info);
      return me;
    }).catch(function () {
      me = null;
      setHeaderUser(null);
      return null;
    });
  }

  function renderMe() {
    if (me) {
      $("taAuth").hidden = true;
      $("taMe").hidden = false;
      $("taMeName").textContent = me.username || me.email;
      $("taMeEmail").textContent = me.username ? me.email : "";
      $("taMeOwner").hidden = !me.is_owner;
      $("taMeKeep").hidden = !me.is_owner;
    } else {
      $("taAuth").hidden = false;
      $("taMe").hidden = true;
    }
  }

  function openModal() {
    applyTheme();
    backdrop.hidden = false;
    backdrop.classList.remove("ta-closing");
    document.body.style.overflow = "hidden";
    refreshState().then(renderMe);
  }

  function closeModal() {
    backdrop.classList.add("ta-closing");
    setTimeout(function () {
      backdrop.hidden = true;
      backdrop.classList.remove("ta-closing");
      document.body.style.overflow = "";
    }, 180);
  }

  backdrop.addEventListener("click", function (ev) {
    if (ev.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !backdrop.hidden) closeModal();
  });
  $("taClose").addEventListener("click", closeModal);

  // Tabs
  var loginForm = $("taLoginForm"), signupForm = $("taSignupForm");
  function setTab(signup) {
    $("taTabLogin").classList.toggle("active", !signup);
    $("taTabSignup").classList.toggle("active", signup);
    loginForm.hidden = signup;
    signupForm.hidden = !signup;
    showMsg("");
  }
  $("taTabLogin").addEventListener("click", function () { setTab(false); });
  $("taTabSignup").addEventListener("click", function () { setTab(true); });

  // Login mode: password mode shows no code field and vice versa.
  var mode = "password";
  function setMode(m) {
    mode = m;
    $("taModePw").classList.toggle("active", m === "password");
    $("taModeCode").classList.toggle("active", m === "code");
    $("taLiPwWrap").hidden = m !== "password";
    $("taLiCodeWrap").hidden = m !== "code";
    $("taLiPassword").disabled = m !== "password";
    $("taLiCode").disabled = m !== "code";
    if (m === "password") { $("taLiCode").value = ""; }
    else { $("taLiPassword").value = ""; }
    showMsg("");
  }
  $("taModePw").addEventListener("click", function () { setMode("password"); });
  $("taModeCode").addEventListener("click", function () { setMode("code"); });
  setMode("password");

  // Send-code buttons with 60s countdown
  function wireSend(btn, emailInput, purpose) {
    btn.addEventListener("click", function () {
      var email = emailInput.value.trim();
      if (!email) { showMsg("請先填郵箱"); return; }
      btn.disabled = true;
      api("/api/auth/request-code", { email: email, purpose: purpose }).then(function () {
        showMsg("驗證碼已發送，請查收郵箱（10 分鐘內有效）", true);
        var left = 60;
        btn.textContent = left + " 秒後重發";
        var timer = setInterval(function () {
          left -= 1;
          if (left <= 0) {
            clearInterval(timer);
            btn.disabled = false;
            btn.textContent = "發送驗證碼";
          } else {
            btn.textContent = left + " 秒後重發";
          }
        }, 1000);
      }).catch(function (e) {
        btn.disabled = false;
        showMsg(e.message);
      });
    });
  }
  wireSend($("taLiSend"), $("taLiEmail"), "login");
  wireSend($("taSuSend"), $("taSuEmail"), "signup");

  function afterAuth() {
    var next = new URLSearchParams(window.location.search).get("next");
    refreshState().then(function (info) {
      if (next && next.charAt(0) === "/") { window.location.href = next; return; }
      if (info && info.is_owner &&
          window.location.pathname.indexOf("/app-only") === 0) {
        window.location.href = "/keepnumber/";
        return;
      }
      closeModal();
    });
  }

  loginForm.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var email = $("taLiEmail").value.trim();
    var p = mode === "password"
      ? api("/api/auth/login-password", { email: email, password: $("taLiPassword").value })
      : api("/api/auth/login-code", { email: email, code: $("taLiCode").value.trim() });
    p.then(function () {
      showMsg("登錄成功", true);
      setTimeout(afterAuth, 350);
    }).catch(function (e) { showMsg(e.message); });
  });

  signupForm.addEventListener("submit", function (ev) {
    ev.preventDefault();
    api("/api/auth/signup", {
      email: $("taSuEmail").value.trim(),
      username: $("taSuUsername").value.trim(),
      code: $("taSuCode").value.trim(),
      password: $("taSuPassword").value,
    }).then(function () {
      showMsg("註冊成功，已自動登錄", true);
      setTimeout(afterAuth, 350);
    }).catch(function (e) { showMsg(e.message); });
  });

  $("taLogout").addEventListener("click", function () {
    api("/api/auth/logout", {}).then(function () {
      return refreshState();
    }).then(function () {
      closeModal();
    }).catch(function (e) { showMsg(e.message, false, $("taMsg2")); });
  });

  // Open from any account entry: header icon (#accountLink) or any /account/ link.
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest ? ev.target.closest("a") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (a.id === "accountLink" || href === "/account/" || href.indexOf("/account/?") === 0) {
      ev.preventDefault();
      openModal();
    }
  });

  window.TTSERDAuth = { open: openModal, close: closeModal, refresh: refreshState };
  refreshState();
})();
