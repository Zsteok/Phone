(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var msg = $("msg");

  function showMsg(text, ok, el) {
    var target = el || msg;
    target.textContent = text || "";
    target.className = "msg " + (text ? (ok ? "ok" : "err") : "");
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

  function nextUrl() {
    var p = new URLSearchParams(window.location.search).get("next");
    return p && p.charAt(0) === "/" ? p : null;
  }

  function refreshMe() {
    return fetch("/api/me", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("anon");
      return r.json();
    }).then(function (me) {
      $("authBox").hidden = true;
      $("meBox").hidden = false;
      $("meName").textContent = me.username || me.email;
      $("meEmail").textContent = me.email;
      $("meOwner").hidden = !me.is_owner;
      $("meKeep").hidden = !me.is_owner;
      return me;
    }).catch(function () {
      $("authBox").hidden = false;
      $("meBox").hidden = true;
      return null;
    });
  }

  // Tabs
  var loginForm = $("loginForm"), signupForm = $("signupForm");
  function setTab(signup) {
    $("tabLogin").classList.toggle("active", !signup);
    $("tabSignup").classList.toggle("active", signup);
    loginForm.hidden = signup;
    signupForm.hidden = !signup;
    showMsg("");
  }
  $("tabLogin").addEventListener("click", function () { setTab(false); });
  $("tabSignup").addEventListener("click", function () { setTab(true); });

  // Login mode toggle
  var mode = "password";
  function setMode(m) {
    mode = m;
    $("modePw").classList.toggle("active", m === "password");
    $("modeCode").classList.toggle("active", m === "code");
    $("liPwWrap").hidden = m !== "password";
    $("liCodeWrap").hidden = m !== "code";
    $("liPassword").disabled = m !== "password";
    $("liCode").disabled = m !== "code";
    if (m === "password") { $("liCode").value = ""; }
    else { $("liPassword").value = ""; }
    showMsg("");
  }
  $("modePw").addEventListener("click", function () { setMode("password"); });
  $("modeCode").addEventListener("click", function () { setMode("code"); });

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
  wireSend($("liSend"), $("liEmail"), "login");
  wireSend($("suSend"), $("suEmail"), "signup");

  // Submits
  loginForm.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var email = $("liEmail").value.trim();
    var p = mode === "password"
      ? api("/api/auth/login-password", { email: email, password: $("liPassword").value })
      : api("/api/auth/login-code", { email: email, code: $("liCode").value.trim() });
    p.then(function () {
      var n = nextUrl();
      if (n) { window.location.href = n; return; }
      showMsg("登錄成功", true);
      refreshMe();
    }).catch(function (e) { showMsg(e.message); });
  });

  signupForm.addEventListener("submit", function (ev) {
    ev.preventDefault();
    api("/api/auth/signup", {
      email: $("suEmail").value.trim(),
      username: $("suUsername").value.trim(),
      code: $("suCode").value.trim(),
      password: $("suPassword").value,
    }).then(function () {
      var n = nextUrl();
      if (n) { window.location.href = n; return; }
      showMsg("註冊成功，已自動登錄", true);
      refreshMe();
    }).catch(function (e) { showMsg(e.message); });
  });

  $("logoutBtn").addEventListener("click", function () {
    api("/api/auth/logout", {}).then(function () {
      window.location.reload();
    }).catch(function (e) { showMsg(e.message, false, $("msg2")); });
  });

  refreshMe();
})();
