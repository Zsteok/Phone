/* TTSERD global auth modal: login/signup as a liquid-glass popup on any page.
   Include with <script src="/auth-modal.js?v=3" defer></script>.
   Clicks on links to /account/ (incl. #accountLink) open the modal instead.
   After login/signup/logout the modal closes and the page's account
   state (header indicator + username) refreshes in place.
   Language follows the site's ttserd-lang (en/zh-Hant/ja/es/fr/de). */
(function () {
  "use strict";
  if (window.__ttserdAuthModal) return;
  window.__ttserdAuthModal = true;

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
    '<div class="ta-modal" role="dialog" aria-modal="true">' +
    '<button type="button" class="ta-close" id="taClose" aria-label="Close">×</button>' +
    '<div id="taAuth">' +
    '<h2 data-t="title"></h2>' +
    '<div class="ta-tabs">' +
    '<button type="button" class="ta-tab active" id="taTabLogin" data-t="tabLogin"></button>' +
    '<button type="button" class="ta-tab" id="taTabSignup" data-t="tabSignup"></button></div>' +
    '<form id="taLoginForm" autocomplete="on">' +
    '<div class="ta-modes">' +
    '<button type="button" class="ta-mode active" id="taModePw" data-t="modePw"></button>' +
    '<button type="button" class="ta-mode" id="taModeCode" data-t="modeCode"></button></div>' +
    '<label><span data-t="email"></span><input type="email" id="taLiEmail" required autocomplete="email" placeholder="you@example.com"></label>' +
    '<label id="taLiPwWrap"><span data-t="password"></span><input type="password" id="taLiPassword" autocomplete="current-password"></label>' +
    '<label id="taLiCodeWrap" hidden><span data-t="code"></span><span class="ta-code-row">' +
    '<input type="text" id="taLiCode" inputmode="numeric" maxlength="6">' +
    '<button type="button" class="ta-send" id="taLiSend" data-t="sendCode"></button></span></label>' +
    '<button type="submit" class="ta-primary" data-t="login"></button></form>' +
    '<form id="taSignupForm" autocomplete="on" hidden>' +
    '<label><span data-t="email"></span><input type="email" id="taSuEmail" autocomplete="email" placeholder="you@example.com"></label>' +
    '<label><span data-t="username"></span><input type="text" id="taSuUsername" maxlength="20" autocomplete="nickname"></label>' +
    '<label><span data-t="code"></span><span class="ta-code-row">' +
    '<input type="text" id="taSuCode" inputmode="numeric" maxlength="6">' +
    '<button type="button" class="ta-send" id="taSuSend" data-t="sendCode"></button></span></label>' +
    '<label><span data-t="password"></span><input type="password" id="taSuPassword" autocomplete="new-password"></label>' +
    '<button type="submit" class="ta-primary" data-t="signup"></button>' +
    '<p class="ta-hint" data-t="hint"></p></form>' +
    '<p class="ta-msg" id="taMsg" role="status"></p></div>' +
    '<div id="taMe" hidden><h2 data-t="title"></h2>' +
    '<p class="ta-me-line"><span data-t="signedIn"></span><strong id="taMeName"></strong></p>' +
    '<p class="ta-me-line" style="font-size:13px;opacity:.75" id="taMeEmail"></p>' +
    '<p class="ta-me-line" id="taMeOwner" hidden data-t="ownerLine"></p>' +
    '<a class="ta-primary" id="taMeKeep" href="/keepnumber/" hidden data-t="goKeep"></a>' +
    '<button type="button" class="ta-ghost" id="taLogout" data-t="logout"></button>' +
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

  function applyLang() {
    lang = detectLang();
    backdrop.querySelectorAll("[data-t]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-t"));
    });
    $("taLiPassword").placeholder = t("passwordPh");
    $("taSuPassword").placeholder = t("passwordPh");
    $("taLiCode").placeholder = t("codePh");
    $("taSuCode").placeholder = t("codePh");
    $("taSuUsername").placeholder = t("usernamePh");
    $("taClose").setAttribute("aria-label", t("close"));
  }

  function applyTheme() {
    var dark = false;
    try {
      var th = localStorage.getItem("ttserd-theme") || "auto";
      dark = th === "dark" ||
        (th === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      var attr = document.documentElement.getAttribute("data-theme");
      if (attr === "dark") dark = true;
      if (attr === "light") dark = false;
    } catch (e) {}
    modal.setAttribute("data-theme", dark ? "dark" : "light");
  }

  function showMsg(text, ok, el) {
    var target = el || msg;
    target.textContent = text ? translateErr(text) : "";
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
    applyLang();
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
      showMsg(t("loginOk"), true);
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
      showMsg(t("signupOk"), true);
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
  applyLang();
  refreshState();
})();
