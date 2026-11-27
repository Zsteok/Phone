(function () {
  "use strict";
  var I18N = {
    en: {
      title: "Account", tabLogin: "Sign in", tabSignup: "Sign up",
      modePw: "Password", modeCode: "Code",
      email: "Email", password: "Password", code: "Verification code",
      sendCode: "Send code", resendIn: "Resend in {s}s",
      login: "Sign in", signup: "Sign up",
      username: "Username (optional)", usernamePh: "Leave blank for a random one",
      passwordPh: "At least 8 characters", codePh: "6-digit code",
      hint: "Email providers operated in mainland China (QQ, 163, 126, Sina, Aliyun, etc.) are not supported. Please use another email.",
      signedIn: "Signed in: ", ownerLine: "You are the site owner — you can use the web keep-number page.",
      goKeep: "Go to keep-number page", logout: "Sign out", close: "Close",
      fillEmail: "Please enter your email first",
      codeSent: "Code sent — check your inbox (valid for 10 minutes)",
      loginOk: "Signed in", signupOk: "Account created — you are signed in",
      "err.format": "Invalid email format",
      "err.pwShort": "Password must be at least 8 characters",
      "err.blocked": "This email provider is not supported, please use another email",
      "err.registered": "This email is already registered, please sign in",
      "err.notRegistered": "This email is not registered yet, please sign up first",
      "err.badLogin": "Incorrect email or password",
      "err.codeWrong": "Incorrect code",
      "err.codeExpired": "Code expired, please request a new one",
      "err.codeFirst": "Please request a code first",
      "err.codeAttempts": "Too many code attempts, please request a new one",
      "err.sendFail": "Could not send the code email, please retry later or use another email",
      "err.rate": "Too many codes sent in an hour, please try later",
      "err.nameTaken": "That username is taken, please choose another",
      "err.nameRule": "Username must be 2–20 characters: Chinese, letters, digits or underscore"
    },
    "zh-Hant": {
      title: "賬戶", tabLogin: "登錄", tabSignup: "註冊",
      modePw: "密碼登錄", modeCode: "驗證碼登錄",
      email: "郵箱", password: "密碼", code: "驗證碼",
      sendCode: "發送驗證碼", resendIn: "{s} 秒後重發",
      login: "登錄", signup: "註冊",
      username: "用戶名（選填）", usernamePh: "不填則隨機生成",
      passwordPh: "至少 8 位", codePh: "6 位數字",
      hint: "暫不支持中國大陸公司運營的郵箱（如 QQ、163、126、新浪、阿里雲等），請使用其他郵箱註冊。",
      signedIn: "已登錄：", ownerLine: "你是站長，可以使用網頁版保號。",
      goKeep: "前往保號頁面", logout: "登出", close: "關閉",
      fillEmail: "請先填郵箱",
      codeSent: "驗證碼已發送，請查收郵箱（10 分鐘內有效）",
      loginOk: "登錄成功", signupOk: "註冊成功，已自動登錄",
      "err.format": "郵箱格式不正確",
      "err.pwShort": "密碼至少 8 位",
      "err.blocked": "暫不支持該郵箱服務商，請換用其他郵箱",
      "err.registered": "該郵箱已註冊，請直接登錄",
      "err.notRegistered": "該郵箱尚未註冊，請先註冊",
      "err.badLogin": "郵箱或密碼不正確",
      "err.codeWrong": "驗證碼不正確",
      "err.codeExpired": "驗證碼已過期，請重新獲取",
      "err.codeFirst": "請先獲取驗證碼",
      "err.codeAttempts": "驗證碼嘗試次數過多，請重新獲取",
      "err.sendFail": "驗證碼郵件發送失敗，請稍後再試或換個郵箱",
      "err.rate": "一小時內發送次數過多，請稍後再試",
      "err.nameTaken": "該用戶名已被占用，請換一個",
      "err.nameRule": "用戶名需 2–20 個字符，可用中文、字母、數字和下劃線"
    },
    ja: {
      title: "アカウント", tabLogin: "ログイン", tabSignup: "新規登録",
      modePw: "パスワード", modeCode: "コード",
      email: "メールアドレス", password: "パスワード", code: "認証コード",
      sendCode: "コードを送信", resendIn: "{s} 秒後に再送信",
      login: "ログイン", signup: "登録",
      username: "ユーザー名（任意）", usernamePh: "空欄なら自動生成",
      passwordPh: "8 文字以上", codePh: "6 桁のコード",
      hint: "中国本土のメールサービス（QQ、163、126、Sina、Aliyun など）はご利用いただけません。他のメールアドレスをお使いください。",
      signedIn: "ログイン中：", ownerLine: "サイト管理者です。ウェブ版の番号維持ページを利用できます。",
      goKeep: "番号維持ページへ", logout: "ログアウト", close: "閉じる",
      fillEmail: "まずメールアドレスを入力してください",
      codeSent: "コードを送信しました。メールをご確認ください（10 分間有効）",
      loginOk: "ログインしました", signupOk: "登録が完了し、ログインしました",
      "err.format": "メールアドレスの形式が正しくありません",
      "err.pwShort": "パスワードは 8 文字以上にしてください",
      "err.blocked": "このメールサービスはご利用いただけません。他のメールアドレスをお使いください",
      "err.registered": "このメールアドレスは登録済みです。ログインしてください",
      "err.notRegistered": "このメールアドレスは未登録です。まず登録してください",
      "err.badLogin": "メールアドレスまたはパスワードが正しくありません",
      "err.codeWrong": "コードが正しくありません",
      "err.codeExpired": "コードの有効期限が切れました。再取得してください",
      "err.codeFirst": "まずコードを取得してください",
      "err.codeAttempts": "試行回数が多すぎます。コードを再取得してください",
      "err.sendFail": "コードメールを送信できませんでした。後で再試行するか、別のメールアドレスをお使いください",
      "err.rate": "1 時間の送信回数が多すぎます。後でお試しください",
      "err.nameTaken": "そのユーザー名は使われています。別の名前をお試しください",
      "err.nameRule": "ユーザー名は 2–20 文字で、中国語・英字・数字・アンダースコアが使えます"
    },
    es: {
      title: "Cuenta", tabLogin: "Iniciar sesión", tabSignup: "Registrarse",
      modePw: "Contraseña", modeCode: "Código",
      email: "Correo electrónico", password: "Contraseña", code: "Código de verificación",
      sendCode: "Enviar código", resendIn: "Reenviar en {s} s",
      login: "Iniciar sesión", signup: "Registrarse",
      username: "Nombre de usuario (opcional)", usernamePh: "Déjalo vacío y se generará uno",
      passwordPh: "Al menos 8 caracteres", codePh: "Código de 6 dígitos",
      hint: "No se admiten proveedores de correo de China continental (QQ, 163, 126, Sina, Aliyun, etc.). Usa otro correo.",
      signedIn: "Sesión iniciada: ", ownerLine: "Eres el propietario del sitio: puedes usar la página web de mantener número.",
      goKeep: "Ir a mantener número", logout: "Cerrar sesión", close: "Cerrar",
      fillEmail: "Introduce primero tu correo",
      codeSent: "Código enviado: revisa tu correo (válido 10 minutos)",
      loginOk: "Sesión iniciada", signupOk: "Cuenta creada: sesión iniciada",
      "err.format": "Formato de correo no válido",
      "err.pwShort": "La contraseña debe tener al menos 8 caracteres",
      "err.blocked": "Este proveedor de correo no está admitido, usa otro correo",
      "err.registered": "Este correo ya está registrado, inicia sesión",
      "err.notRegistered": "Este correo aún no está registrado, regístrate primero",
      "err.badLogin": "Correo o contraseña incorrectos",
      "err.codeWrong": "Código incorrecto",
      "err.codeExpired": "El código caducó, solicita uno nuevo",
      "err.codeFirst": "Solicita primero un código",
      "err.codeAttempts": "Demasiados intentos, solicita un código nuevo",
      "err.sendFail": "No se pudo enviar el correo con el código, inténtalo más tarde u usa otro correo",
      "err.rate": "Demasiados códigos en una hora, inténtalo más tarde",
      "err.nameTaken": "Ese nombre de usuario está ocupado, elige otro",
      "err.nameRule": "El nombre de usuario debe tener 2–20 caracteres: chino, letras, dígitos o guion bajo"
    },
    fr: {
      title: "Compte", tabLogin: "Se connecter", tabSignup: "S'inscrire",
      modePw: "Mot de passe", modeCode: "Code",
      email: "Adresse e-mail", password: "Mot de passe", code: "Code de vérification",
      sendCode: "Envoyer le code", resendIn: "Renvoyer dans {s} s",
      login: "Se connecter", signup: "S'inscrire",
      username: "Nom d'utilisateur (facultatif)", usernamePh: "Laissez vide pour en générer un",
      passwordPh: "8 caractères minimum", codePh: "Code à 6 chiffres",
      hint: "Les fournisseurs d'e-mail de Chine continentale (QQ, 163, 126, Sina, Aliyun, etc.) ne sont pas acceptés. Veuillez utiliser un autre e-mail.",
      signedIn: "Connecté : ", ownerLine: "Vous êtes le propriétaire du site : vous pouvez utiliser la page web de conservation du numéro.",
      goKeep: "Aller à la page de conservation", logout: "Se déconnecter", close: "Fermer",
      fillEmail: "Saisissez d'abord votre e-mail",
      codeSent: "Code envoyé : vérifiez votre boîte mail (valable 10 minutes)",
      loginOk: "Connexion réussie", signupOk: "Compte créé : vous êtes connecté",
      "err.format": "Format d'e-mail invalide",
      "err.pwShort": "Le mot de passe doit comporter au moins 8 caractères",
      "err.blocked": "Ce fournisseur d'e-mail n'est pas accepté, veuillez utiliser un autre e-mail",
      "err.registered": "Cet e-mail est déjà enregistré, connectez-vous",
      "err.notRegistered": "Cet e-mail n'est pas encore enregistré, inscrivez-vous d'abord",
      "err.badLogin": "E-mail ou mot de passe incorrect",
      "err.codeWrong": "Code incorrect",
      "err.codeExpired": "Code expiré, veuillez en demander un nouveau",
      "err.codeFirst": "Veuillez d'abord demander un code",
      "err.codeAttempts": "Trop de tentatives, veuillez demander un nouveau code",
      "err.sendFail": "Impossible d'envoyer l'e-mail du code, réessayez plus tard ou utilisez un autre e-mail",
      "err.rate": "Trop de codes envoyés en une heure, réessayez plus tard",
      "err.nameTaken": "Ce nom d'utilisateur est déjà pris, choisissez-en un autre",
      "err.nameRule": "Le nom d'utilisateur doit comporter 2 à 20 caractères : chinois, lettres, chiffres ou tiret bas"
    },
    de: {
      title: "Konto", tabLogin: "Anmelden", tabSignup: "Registrieren",
      modePw: "Passwort", modeCode: "Code",
      email: "E-Mail", password: "Passwort", code: "Bestätigungscode",
      sendCode: "Code senden", resendIn: "In {s} s erneut senden",
      login: "Anmelden", signup: "Registrieren",
      username: "Benutzername (optional)", usernamePh: "Leer lassen für einen zufälligen Namen",
      passwordPh: "Mindestens 8 Zeichen", codePh: "6-stelliger Code",
      hint: "E-Mail-Anbieter aus Festlandchina (QQ, 163, 126, Sina, Aliyun usw.) werden nicht unterstützt. Bitte eine andere E-Mail verwenden.",
      signedIn: "Angemeldet: ", ownerLine: "Du bist der Website-Betreiber und kannst die Web-Version der Nummer-Erinnerung nutzen.",
      goKeep: "Zur Nummer-Erinnerung", logout: "Abmelden", close: "Schließen",
      fillEmail: "Bitte zuerst die E-Mail eingeben",
      codeSent: "Code gesendet – Postfach prüfen (10 Minuten gültig)",
      loginOk: "Angemeldet", signupOk: "Konto erstellt – du bist angemeldet",
      "err.format": "Ungültiges E-Mail-Format",
      "err.pwShort": "Das Passwort muss mindestens 8 Zeichen lang sein",
      "err.blocked": "Dieser E-Mail-Anbieter wird nicht unterstützt, bitte eine andere E-Mail verwenden",
      "err.registered": "Diese E-Mail ist bereits registriert, bitte anmelden",
      "err.notRegistered": "Diese E-Mail ist noch nicht registriert, bitte zuerst registrieren",
      "err.badLogin": "E-Mail oder Passwort falsch",
      "err.codeWrong": "Falscher Code",
      "err.codeExpired": "Code abgelaufen, bitte einen neuen anfordern",
      "err.codeFirst": "Bitte zuerst einen Code anfordern",
      "err.codeAttempts": "Zu viele Versuche, bitte einen neuen Code anfordern",
      "err.sendFail": "Die Code-E-Mail konnte nicht gesendet werden, bitte später erneut versuchen oder eine andere E-Mail verwenden",
      "err.rate": "Zu viele Codes in einer Stunde, bitte später erneut versuchen",
      "err.nameTaken": "Dieser Benutzername ist vergeben, bitte einen anderen wählen",
      "err.nameRule": "Benutzername: 2–20 Zeichen, Chinesisch, Buchstaben, Ziffern oder Unterstrich"
    }
  };

  var ERRMAP = {
    "邮箱格式不正确": "err.format",
    "密码至少 8 位": "err.pwShort",
    "暂不支持该邮箱服务商，请换用其他邮箱": "err.blocked",
    "该邮箱已注册，请直接登录": "err.registered",
    "该邮箱尚未注册，请先注册": "err.notRegistered",
    "邮箱或密码不正确": "err.badLogin",
    "验证码不正确": "err.codeWrong",
    "验证码已过期，请重新获取": "err.codeExpired",
    "请先获取验证码": "err.codeFirst",
    "验证码尝试次数过多，请重新获取": "err.codeAttempts",
    "验证码邮件发送失败，请稍后再试或换个邮箱": "err.sendFail",
    "一小时内发送次数过多，请稍后再试": "err.rate",
    "该用户名已被占用，请换一个": "err.nameTaken",
    "用户名需 2–20 个字符，可用中文、字母、数字和下划线": "err.nameRule"
  };

  var EXTRA = {
    en: { home: "\u2190 TTSERD Home", emailLine: "Email: " },
    "zh-Hant": { home: "\u2190 TTSERD \u9996\u9801", emailLine: "\u90f5\u7bb1\uff1a" },
    ja: { home: "\u2190 TTSERD \u30db\u30fc\u30e0", emailLine: "\u30e1\u30fc\u30eb\uff1a" },
    es: { home: "\u2190 Inicio TTSERD", emailLine: "Correo: " },
    fr: { home: "\u2190 Accueil TTSERD", emailLine: "E-mail : " },
    de: { home: "\u2190 TTSERD Startseite", emailLine: "E-Mail: " }
  };
  for (var L in EXTRA) { for (var k in EXTRA[L]) { I18N[L][k] = EXTRA[L][k]; } }

  var SUPPORTED = ["en", "zh-Hant", "ja", "es", "fr", "de"];
  function detectLang() {
    try {
      var saved = localStorage.getItem("ttserd-lang");
      if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    return "en";
  }
  var lang = detectLang();
  function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
  function translateErr(text) {
    var key = ERRMAP[text];
    return key ? t(key) : text;
  }

  var $ = function (id) { return document.getElementById(id); };
  var msg = $("msg");

  function applyLang() {
    lang = detectLang();
    document.querySelectorAll("[data-t]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-t"));
    });
    $("liPassword").placeholder = t("passwordPh");
    $("suPassword").placeholder = t("passwordPh");
    $("liCode").placeholder = t("codePh");
    $("suCode").placeholder = t("codePh");
    $("suUsername").placeholder = t("usernamePh");
    document.documentElement.lang = lang === "zh-Hant" ? "zh-Hant" : lang;
  }

  function showMsg(text, ok, el) {
    var target = el || msg;
    target.textContent = text ? translateErr(text) : "";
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
      if (!email) { showMsg(t("fillEmail")); return; }
      btn.disabled = true;
      api("/api/auth/request-code", { email: email, purpose: purpose }).then(function () {
        showMsg(t("codeSent"), true);
        var left = 60;
        btn.textContent = t("resendIn").replace("{s}", left);
        var timer = setInterval(function () {
          left -= 1;
          if (left <= 0) {
            clearInterval(timer);
            btn.disabled = false;
            btn.textContent = t("sendCode");
          } else {
            btn.textContent = t("resendIn").replace("{s}", left);
          }
        }, 1000);
      }).catch(function (e) {
        btn.disabled = false;
        btn.textContent = t("sendCode");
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
      showMsg(t("loginOk"), true);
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
      showMsg(t("signupOk"), true);
      refreshMe();
    }).catch(function (e) { showMsg(e.message); });
  });

  $("logoutBtn").addEventListener("click", function () {
    api("/api/auth/logout", {}).then(function () {
      window.location.reload();
    }).catch(function (e) { showMsg(e.message, false, $("msg2")); });
  });

  applyLang();
  refreshMe();
})();
