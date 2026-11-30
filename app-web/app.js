// BaoHao reminder app — local-only storage, uses BaoHaoCore (core.js).
// Header language switcher (6 languages, ttserd-lang) and theme switcher
// (light/dark/auto dropdown, ttserd-theme) are ported unchanged from the
// main TTSERD site script.js, so both pages share language + theme state.
(function () {
  "use strict";
  var LS_KEY = "baohao-cards-v1";
  var C = window.BaoHaoCore;

  var I18N = {
    en: {
      "nav.app": "App", "nav.baohao": "Keep Number", "nav.contact": "Contact",
      "lang.label": "Language",
      "theme.label": "Theme", "theme.light": "Light", "theme.dark": "Dark", "theme.auto": "Auto (follow system)",
      "title": "Keep-Number Reminder",
      "downloadApp": "Download Android App", "enableNotify": "Enable browser notifications",
      "statTotal": "SIM cards", "statSoon": "Due soon", "statOverdue": "Overdue", "statNext": "Next deadline",
      "addTitle": "Add a SIM card", "editTitle": "Edit this card",
      "fName": "Card name *", "fNamePh": "e.g. giffgaff spare SIM",
      "fPreset": "Keep-number plan preset", "fCarrier": "Carrier",
      "fPhone": "Phone number (optional, local only)",
      "fCycle": "Keep-alive cycle (days) *", "fLast": "Last keep-alive date *",
      "fRemind": "Remind me (days before)", "fAction": "Keep-alive action", "fActionPh": "Send SMS / make call / top up",
      "fNote": "Note", "save": "Save", "cancel": "Cancel editing",
      "listTitle": "My SIM cards", "export": "Export backup", "import": "Import backup",
      "empty": "No cards yet — add your first one above.",
      "aboutTitle": "About",
      "about1": "Data is stored only on this device / in this browser and is never uploaded. Export a backup before switching devices.",
      "about2": "Preset cycles are general guidance for common keep-number rules; carrier policies change, so always verify with your carrier. Each card can export an .ics calendar reminder so your phone calendar can remind you even if you never open this page.",
      "footerNote": "Keep-Number Reminder",
      "customPreset": "Custom (enter cycle manually)",
      "daysLeft": "days left", "daysOverdue": "days overdue", "dueToday": "Due today",
      "deadline": "Deadline", "lastDone": "Last done", "cycle": "Cycle", "remindAt": "Remind on",
      "stateOk": "Safe", "stateSoon": "Due soon", "stateOverdue": "Overdue",
      "btnDone": "✓ Done today", "btnEdit": "Edit", "btnDelete": "Delete", "btnIcs": "Calendar",
      "alertPrefix": "⚠ Keep-alive needed: ",
      "importOk": "Import complete", "importBad": "Import failed: invalid file",
      "notifyOn": "Notifications enabled", "notifyDenied": "Notifications were blocked by the browser",
      "notifyTitle": "Keep-Number Reminder",
      "icsSummary": "Keep-alive reminder: ",
      "customOpTitle": "Custom operators",
      "customOpHint": "Your operator is not in the presets? Add your own and it will appear in the preset list when you add a card. Custom operators are stored only on this device.",
      "copName": "Operator name *", "copCycle": "Keep-alive cycle (days) *", "copRemind": "Remind me (days before)",
      "copAction": "Keep-alive action", "copAdd": "Add operator", "copDelete": "Delete",
      "copNeedName": "Enter an operator name and cycle first",
      "confirmBtn": "Tap again to confirm",
      "needLogin": "Please sign in or sign up to add and edit",
      "pageTitle": "Keep-Number Reminder · TTSERD",
      "dayUnit": "d", "joiner": ", "
    },
    "zh-Hant": {
      "nav.app": "App", "nav.baohao": "保號", "nav.contact": "聯絡",
      "lang.label": "語言",
      "theme.label": "外觀", "theme.light": "白天", "theme.dark": "黑夜", "theme.auto": "自動（跟隨系統）",
      "title": "保號提醒",
      "downloadApp": "下載安卓 App", "enableNotify": "開啟瀏覽器通知",
      "statTotal": "保號卡", "statSoon": "即將到期", "statOverdue": "已逾期", "statNext": "最近截止",
      "addTitle": "添加一張卡", "editTitle": "編輯這張卡",
      "fName": "卡名稱 *", "fNamePh": "例如：giffgaff 備用卡",
      "fPreset": "保號套餐預設", "fCarrier": "運營商",
      "fPhone": "手機號碼（可選，只存本地）",
      "fCycle": "保號週期（天）*", "fLast": "上次保號日期 *",
      "fRemind": "提前提醒（天）", "fAction": "保號動作", "fActionPh": "發短信 / 打電話 / 充值",
      "fNote": "備註", "save": "保存", "cancel": "取消編輯",
      "listTitle": "我的保號卡", "export": "導出備份", "import": "導入備份",
      "empty": "還沒有卡，先在上面添加一張吧。",
      "aboutTitle": "說明",
      "about1": "資料只保存在這台設備 / 這個瀏覽器裡，不上傳任何伺服器。換設備前請先導出備份。",
      "about2": "預設週期是常見保號規則的一般參考，各運營商政策會變，請以運營商最新規定為準。每張卡可以導出 .ics 日曆提醒，導入手機日曆後即使不開這個頁面也能收到提醒。",
      "footerNote": "保號提醒",
      "customPreset": "自定義（手動填週期）",
      "daysLeft": "天後到期", "daysOverdue": "天已逾期", "dueToday": "今天到期",
      "deadline": "截止", "lastDone": "上次保號", "cycle": "週期", "remindAt": "提醒日",
      "stateOk": "安全", "stateSoon": "即將到期", "stateOverdue": "已逾期",
      "btnDone": "✓ 已保號", "btnEdit": "編輯", "btnDelete": "刪除", "btnIcs": "日曆提醒",
      "alertPrefix": "⚠ 需要保號：",
      "importOk": "導入成功", "importBad": "導入失敗：文件格式不對",
      "notifyOn": "通知已開啟", "notifyDenied": "通知被瀏覽器拒絕了",
      "notifyTitle": "保號提醒",
      "icsSummary": "保號提醒：",
      "customOpTitle": "自定義運營商",
      "customOpHint": "預設裡沒有你的運營商？自己加一個，之後添加卡片時就能直接選它。自定義運營商只保存在這台設備上。",
      "copName": "運營商名稱 *", "copCycle": "保號週期（天）*", "copRemind": "提前提醒（天）",
      "copAction": "保號動作", "copAdd": "添加運營商", "copDelete": "刪除",
      "copNeedName": "先填運營商名稱和週期",
      "confirmBtn": "再點一次確認",
      "needLogin": "請先登錄或註冊後再添加",
      "pageTitle": "保號提醒 · TTSERD",
      "dayUnit": " 天", "joiner": "、"
    },
    ja: {
      "nav.app": "App", "nav.baohao": "番号キープ", "nav.contact": "連絡先",
      "lang.label": "言語",
      "theme.label": "外観", "theme.light": "ライト", "theme.dark": "ダーク", "theme.auto": "自動（システムに従う）",
      "title": "番号キープリマインダー",
      "downloadApp": "Androidアプリをダウンロード", "enableNotify": "ブラウザ通知を有効にする",
      "statTotal": "カード", "statSoon": "まもなく期限", "statOverdue": "期限切れ", "statNext": "次の期限",
      "addTitle": "カードを追加", "editTitle": "カードを編集",
      "fName": "カード名 *", "fNamePh": "例：予備のgiffgaff",
      "fPreset": "キーププランのプリセット", "fCarrier": "通信事業者",
      "fPhone": "電話番号（任意・ローカルのみ保存）",
      "fCycle": "キープ周期（日）*", "fLast": "最終キープ日 *",
      "fRemind": "事前リマインド（日）", "fAction": "キープ方法", "fActionPh": "SMS送信 / 電話 / チャージ",
      "fNote": "メモ", "save": "保存", "cancel": "編集をキャンセル",
      "listTitle": "マイSIMカード", "export": "バックアップを書き出し", "import": "バックアップを読み込み",
      "empty": "まだカードがありません。上のフォームから追加してください。",
      "aboutTitle": "説明",
      "about1": "データはこの端末／ブラウザ内にのみ保存され、サーバーへ送信されることはありません。端末を替える前にバックアップを書き出してください。",
      "about2": "プリセット周期は一般的な目安です。通信事業者のポリシーは変わるため、最新情報をご確認ください。各カードは .ics カレンダーリマインドを書き出せます。",
      "footerNote": "番号キープリマインダー",
      "customPreset": "カスタム（周期を手入力）",
      "daysLeft": "日後に期限", "daysOverdue": "日超過", "dueToday": "今日が期限",
      "deadline": "期限", "lastDone": "最終キープ", "cycle": "周期", "remindAt": "リマインド日",
      "stateOk": "安全", "stateSoon": "まもなく期限", "stateOverdue": "期限切れ",
      "btnDone": "✓ キープ済み", "btnEdit": "編集", "btnDelete": "削除", "btnIcs": "カレンダー",
      "alertPrefix": "⚠ キープが必要です：",
      "importOk": "読み込み完了", "importBad": "読み込み失敗：ファイル形式が正しくありません",
      "notifyOn": "通知が有効になりました", "notifyDenied": "通知がブラウザに拒否されました",
      "notifyTitle": "番号キープリマインダー",
      "icsSummary": "キープリマインド：",
      "customOpTitle": "カスタム事業者",
      "customOpHint": "プリセットにない事業者は自分で追加できます。追加した事業者はカード追加時に選べます。カスタム事業者はこの端末にのみ保存されます。",
      "copName": "事業者名 *", "copCycle": "キープ周期（日）*", "copRemind": "事前リマインド（日）",
      "copAction": "キープ方法", "copAdd": "事業者を追加", "copDelete": "削除",
      "copNeedName": "事業者名と周期を入力してください",
      "confirmBtn": "もう一度タップで確定",
      "needLogin": "追加・編集にはログインまたは登録が必要です",
      "pageTitle": "番号キープリマインダー · TTSERD",
      "dayUnit": "日", "joiner": "、"
    },
    es: {
      "nav.app": "App", "nav.baohao": "Conservar número", "nav.contact": "Contacto",
      "lang.label": "Idioma",
      "theme.label": "Tema", "theme.light": "Claro", "theme.dark": "Oscuro", "theme.auto": "Automático (seguir el sistema)",
      "title": "Recordatorio para conservar tu número",
      "downloadApp": "Descargar la app Android", "enableNotify": "Activar notificaciones del navegador",
      "statTotal": "Tarjetas SIM", "statSoon": "Por vencer", "statOverdue": "Vencidas", "statNext": "Próximo vencimiento",
      "addTitle": "Añadir una tarjeta", "editTitle": "Editar esta tarjeta",
      "fName": "Nombre de la tarjeta *", "fNamePh": "p. ej. SIM de repuesto giffgaff",
      "fPreset": "Preajuste de plan", "fCarrier": "Operador",
      "fPhone": "Número de teléfono (opcional, solo local)",
      "fCycle": "Ciclo de conservación (días) *", "fLast": "Última fecha de actividad *",
      "fRemind": "Avisar (días antes)", "fAction": "Acción de conservación", "fActionPh": "Enviar SMS / llamar / recargar",
      "fNote": "Nota", "save": "Guardar", "cancel": "Cancelar edición",
      "listTitle": "Mis tarjetas SIM", "export": "Exportar copia", "import": "Importar copia",
      "empty": "Aún no hay tarjetas: añade la primera arriba.",
      "aboutTitle": "Acerca de",
      "about1": "Los datos se guardan solo en este dispositivo / navegador y nunca se suben a ningún servidor. Exporta una copia antes de cambiar de dispositivo.",
      "about2": "Los ciclos preajustados son una guía general; las políticas de los operadores cambian, verifícalas siempre. Cada tarjeta puede exportar un recordatorio .ics para tu calendario.",
      "footerNote": "Recordatorio de número",
      "customPreset": "Personalizado (introducir el ciclo)",
      "daysLeft": "días restantes", "daysOverdue": "días de retraso", "dueToday": "Vence hoy",
      "deadline": "Vencimiento", "lastDone": "Última actividad", "cycle": "Ciclo", "remindAt": "Aviso el",
      "stateOk": "Seguro", "stateSoon": "Por vencer", "stateOverdue": "Vencido",
      "btnDone": "✓ Hecho hoy", "btnEdit": "Editar", "btnDelete": "Eliminar", "btnIcs": "Calendario",
      "alertPrefix": "⚠ Necesita actividad: ",
      "importOk": "Importación completada", "importBad": "Error de importación: archivo no válido",
      "notifyOn": "Notificaciones activadas", "notifyDenied": "El navegador bloqueó las notificaciones",
      "notifyTitle": "Recordatorio de número",
      "icsSummary": "Recordatorio de conservación: ",
      "customOpTitle": "Operadores personalizados",
      "customOpHint": "¿Tu operador no está en los preajustes? Añádelo y aparecerá al crear una tarjeta. Los operadores personalizados se guardan solo en este dispositivo.",
      "copName": "Nombre del operador *", "copCycle": "Ciclo (días) *", "copRemind": "Aviso (días antes)",
      "copAction": "Acción", "copAdd": "Añadir operador", "copDelete": "Eliminar",
      "copNeedName": "Introduce primero el nombre y el ciclo",
      "confirmBtn": "Toca de nuevo para confirmar",
      "needLogin": "Inicia sesión o regístrate para añadir y editar",
      "pageTitle": "Recordatorio de número · TTSERD",
      "dayUnit": "d", "joiner": ", "
    },
    fr: {
      "nav.app": "App", "nav.baohao": "Garder le numéro", "nav.contact": "Contact",
      "lang.label": "Langue",
      "theme.label": "Thème", "theme.light": "Clair", "theme.dark": "Sombre", "theme.auto": "Auto (suivre le système)",
      "title": "Rappel pour garder votre numéro",
      "downloadApp": "Télécharger l'app Android", "enableNotify": "Activer les notifications du navigateur",
      "statTotal": "Cartes SIM", "statSoon": "Bientôt dues", "statOverdue": "En retard", "statNext": "Prochaine échéance",
      "addTitle": "Ajouter une carte", "editTitle": "Modifier cette carte",
      "fName": "Nom de la carte *", "fNamePh": "ex. SIM giffgaff de secours",
      "fPreset": "Préréglage du forfait", "fCarrier": "Opérateur",
      "fPhone": "Numéro (optionnel, local uniquement)",
      "fCycle": "Cycle de conservation (jours) *", "fLast": "Dernière action *",
      "fRemind": "Rappel (jours avant)", "fAction": "Action de conservation", "fActionPh": "Envoyer un SMS / appeler / recharger",
      "fNote": "Note", "save": "Enregistrer", "cancel": "Annuler la modification",
      "listTitle": "Mes cartes SIM", "export": "Exporter une sauvegarde", "import": "Importer une sauvegarde",
      "empty": "Aucune carte pour l'instant — ajoutez-en une ci-dessus.",
      "aboutTitle": "À propos",
      "about1": "Les données restent sur cet appareil / ce navigateur et ne sont jamais envoyées à un serveur. Exportez une sauvegarde avant de changer d'appareil.",
      "about2": "Les cycles préréglés sont indicatifs ; les règles des opérateurs changent, vérifiez toujours auprès de votre opérateur. Chaque carte peut exporter un rappel .ics pour votre calendrier.",
      "footerNote": "Rappel de numéro",
      "customPreset": "Personnalisé (saisir le cycle)",
      "daysLeft": "jours restants", "daysOverdue": "jours de retard", "dueToday": "Échéance aujourd'hui",
      "deadline": "Échéance", "lastDone": "Dernière action", "cycle": "Cycle", "remindAt": "Rappel le",
      "stateOk": "Sûr", "stateSoon": "Bientôt dû", "stateOverdue": "En retard",
      "btnDone": "✓ Fait aujourd'hui", "btnEdit": "Modifier", "btnDelete": "Supprimer", "btnIcs": "Calendrier",
      "alertPrefix": "⚠ Action requise : ",
      "importOk": "Import terminé", "importBad": "Échec de l'import : fichier invalide",
      "notifyOn": "Notifications activées", "notifyDenied": "Notifications bloquées par le navigateur",
      "notifyTitle": "Rappel de numéro",
      "icsSummary": "Rappel de conservation : ",
      "customOpTitle": "Opérateurs personnalisés",
      "customOpHint": "Votre opérateur n'est pas dans les préréglages ? Ajoutez-le et il apparaîtra lors de l'ajout d'une carte. Les opérateurs personnalisés restent sur cet appareil.",
      "copName": "Nom de l'opérateur *", "copCycle": "Cycle (jours) *", "copRemind": "Rappel (jours avant)",
      "copAction": "Action", "copAdd": "Ajouter l'opérateur", "copDelete": "Supprimer",
      "copNeedName": "Saisissez d'abord un nom et un cycle",
      "confirmBtn": "Touchez à nouveau pour confirmer",
      "needLogin": "Connectez-vous ou inscrivez-vous pour ajouter et modifier",
      "pageTitle": "Rappel de numéro · TTSERD",
      "dayUnit": "j", "joiner": ", "
    },
    de: {
      "nav.app": "App", "nav.baohao": "Nummer behalten", "nav.contact": "Kontakt",
      "lang.label": "Sprache",
      "theme.label": "Design", "theme.light": "Hell", "theme.dark": "Dunkel", "theme.auto": "Auto (System folgen)",
      "title": "Erinnerung: Nummer behalten",
      "downloadApp": "Android-App herunterladen", "enableNotify": "Browser-Benachrichtigungen aktivieren",
      "statTotal": "SIM-Karten", "statSoon": "Bald fällig", "statOverdue": "Überfällig", "statNext": "Nächste Frist",
      "addTitle": "Karte hinzufügen", "editTitle": "Diese Karte bearbeiten",
      "fName": "Kartenname *", "fNamePh": "z. B. giffgaff Ersatz-SIM",
      "fPreset": "Tarif-Preset", "fCarrier": "Anbieter",
      "fPhone": "Telefonnummer (optional, nur lokal)",
      "fCycle": "Aktivitätszyklus (Tage) *", "fLast": "Letzte Aktivität *",
      "fRemind": "Erinnerung (Tage vorher)", "fAction": "Aktivitätsaktion", "fActionPh": "SMS senden / anrufen / aufladen",
      "fNote": "Notiz", "save": "Speichern", "cancel": "Bearbeitung abbrechen",
      "listTitle": "Meine SIM-Karten", "export": "Backup exportieren", "import": "Backup importieren",
      "empty": "Noch keine Karten — füge oben deine erste hinzu.",
      "aboutTitle": "Hinweise",
      "about1": "Daten bleiben nur auf diesem Gerät / in diesem Browser und werden nie hochgeladen. Exportiere ein Backup, bevor du das Gerät wechselst.",
      "about2": "Die Preset-Zyklen sind allgemeine Richtwerte; Anbieterregeln ändern sich, prüfe sie bitte beim Anbieter. Jede Karte kann eine .ics-Kalendererinnerung exportieren.",
      "footerNote": "Nummer-Erinnerung",
      "customPreset": "Benutzerdefiniert (Zyklus eingeben)",
      "daysLeft": "Tage übrig", "daysOverdue": "Tage überfällig", "dueToday": "Heute fällig",
      "deadline": "Frist", "lastDone": "Zuletzt aktiv", "cycle": "Zyklus", "remindAt": "Erinnerung am",
      "stateOk": "Sicher", "stateSoon": "Bald fällig", "stateOverdue": "Überfällig",
      "btnDone": "✓ Heute erledigt", "btnEdit": "Bearbeiten", "btnDelete": "Löschen", "btnIcs": "Kalender",
      "alertPrefix": "⚠ Aktivität nötig: ",
      "importOk": "Import abgeschlossen", "importBad": "Import fehlgeschlagen: ungültige Datei",
      "notifyOn": "Benachrichtigungen aktiviert", "notifyDenied": "Benachrichtigungen wurden vom Browser blockiert",
      "notifyTitle": "Nummer-Erinnerung",
      "icsSummary": "Aktivitätserinnerung: ",
      "customOpTitle": "Eigene Anbieter",
      "customOpHint": "Dein Anbieter fehlt in den Presets? Füge ihn hinzu, dann erscheint er beim Anlegen einer Karte. Eigene Anbieter bleiben nur auf diesem Gerät.",
      "copName": "Anbietername *", "copCycle": "Zyklus (Tage) *", "copRemind": "Erinnerung (Tage vorher)",
      "copAction": "Aktion", "copAdd": "Anbieter hinzufügen", "copDelete": "Löschen",
      "copNeedName": "Bitte zuerst Name und Zyklus eingeben",
      "confirmBtn": "Zum Bestätigen erneut tippen",
      "needLogin": "Zum Hinzufügen und Bearbeiten bitte anmelden oder registrieren",
      "pageTitle": "Nummer-Erinnerung · TTSERD",
      "dayUnit": "T", "joiner": ", "
    }
  };

  // ---- Language (ported from main site script.js) ----
  var STORAGE_KEY = "ttserd-lang";
  var supported = ["en", "zh-Hant", "ja", "es", "fr", "de"];
  var btn = document.getElementById("langBtn");
  var menu = document.getElementById("langMenu");
  var wrap = document.getElementById("lang");

  function detectLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && supported.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    // First visit: always English (ignore browser language) — same as main site.
    return "en";
  }

  var lang = "en";
  function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
  // Preset text fields exist in zh/en; zh-Hant uses the zh variant, all
  // other languages fall back to English.
  function pz(p, kind) { return lang === "zh-Hant" ? p[kind + "_zh"] : p[kind + "_en"]; }

  function todayStr() { return C.fmtDate(new Date()); }
  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function save(cards) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(cards)); } catch (e) {}
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function maskPhone(p) {
    if (!p) return "";
    var s = String(p).replace(/\s+/g, "");
    if (s.length <= 7) return s;
    return s.slice(0, 3) + "****" + s.slice(-4);
  }

  var LS_OPS = "baohao-custom-ops-v1";
  function loadOps() {
    try {
      var arr = JSON.parse(localStorage.getItem(LS_OPS) || "[]");
      return Array.isArray(arr) ? arr.filter(function (p) { return p && p.id && p.name_zh; }) : [];
    } catch (e) { return []; }
  }
  function saveOps() {
    try { localStorage.setItem(LS_OPS, JSON.stringify(customOps)); } catch (e) {}
  }
  var customOps = loadOps();
  function allPresets() { return C.PRESETS.concat(customOps); }

  var cards = load();
  var els = {};
  ["statTotal", "statSoon", "statOverdue", "statNext", "cardList", "emptyHint",
   "alertBanner", "cardForm", "formTitle", "cancelEdit", "presetNote"].forEach(function (id) {
    els[id] = document.getElementById(id);
  });
  var f = {};
  ["fId", "fName", "fPreset", "fCarrier", "fPhone", "fCycle", "fLast", "fRemind", "fAction", "fNote"]
    .forEach(function (id) { f[id] = document.getElementById(id); });

  function applyLang(code) {
    if (supported.indexOf(code) === -1) code = "en";
    var dict = I18N[code] || I18N.en;
    lang = code;
    document.documentElement.lang = code === "zh-Hant" ? "zh-Hant" : (code === "ja" ? "ja" : code);
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      if (key && dict[key] != null) el.textContent = dict[key];
    }
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (dict[k] != null) el.setAttribute("placeholder", dict[k]);
    });
    if (dict["pageTitle"]) document.title = dict["pageTitle"];
    // If the action field still holds a preset's action text in the other
    // variant language, swap it to the current one.
    var curPreset = presetById(f.fPreset.value);
    if (curPreset && f.fAction.value) {
      var other = lang === "zh-Hant" ? curPreset.action_en : curPreset.action_zh;
      if (f.fAction.value === other) f.fAction.value = pz(curPreset, "action");
    }
    var opts = document.querySelectorAll("#langMenu [data-lang]");
    for (var j = 0; j < opts.length; j++) {
      var opt = opts[j];
      var on = opt.getAttribute("data-lang") === code;
      opt.setAttribute("aria-selected", on ? "true" : "false");
    }
    if (btn && dict["lang.label"]) btn.setAttribute("aria-label", dict["lang.label"]);
    try { localStorage.setItem(STORAGE_KEY, code); } catch (e) {}
    updateThemeBtn();
    fillPresets(f.fPreset.value);
    renderCustomOps();
    render();
  }

  // Language dropdown open/close — ported from main site script.js.
  var open = false;
  function placeMenu() {
    if (!menu || !btn) return;
    var r = btn.getBoundingClientRect();
    var mw = Math.max(220, menu.offsetWidth || 220);
    var left = Math.min(Math.max(8, r.right - mw), window.innerWidth - mw - 8);
    var top = Math.min(r.bottom + 8, window.innerHeight - 8);
    menu.style.left = left + "px";
    menu.style.top = top + "px";
    menu.style.right = "auto";
  }
  function setOpen(next) {
    open = !!next;
    if (!menu || !btn) return;
    if (open) {
      menu.hidden = false;
      menu.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
      placeMenu();
    } else {
      menu.hidden = true;
      menu.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }
  }
  function onPick(code) {
    applyLang(code);
    setOpen(false);
  }
  if (btn && menu) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      setOpen(!open);
    });
    menu.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var tg = e.target;
      while (tg && tg !== menu && !(tg.getAttribute && tg.getAttribute("data-lang"))) {
        tg = tg.parentNode;
      }
      if (!tg || tg === menu) return;
      onPick(tg.getAttribute("data-lang"));
    });
    document.addEventListener("pointerdown", function (e) {
      if (!open) return;
      var tg = e.target;
      if (btn.contains(tg) || menu.contains(tg) || (wrap && wrap.contains(tg))) return;
      setOpen(false);
    }, true);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    window.addEventListener("resize", function () {
      if (open) placeMenu();
    });
    window.addEventListener("scroll", function () {
      if (open) placeMenu();
    }, true);
  }

  function fillPresets(keep) {
    var cur = keep || f.fPreset.value || "custom";
    f.fPreset.innerHTML = "";
    allPresets().forEach(function (p) {
      var o = document.createElement("option");
      o.value = p.id;
      o.textContent = pz(p, "name");
      f.fPreset.appendChild(o);
    });
    var o = document.createElement("option");
    o.value = "custom"; o.textContent = t("customPreset");
    f.fPreset.appendChild(o);
    f.fPreset.value = Array.prototype.some.call(f.fPreset.options, function (x) { return x.value === cur; }) ? cur : "custom";
    showPresetNote();
  }
  function presetById(id) {
    var all = allPresets();
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  function renderCustomOps() {
    var box = document.getElementById("customOpList");
    if (!box) return;
    box.innerHTML = customOps.map(function (p) {
      return "<div class='custom-op-item'><span class='op-name'>" + esc(p.name_zh) + "</span>" +
        "<span class='op-meta'>" + esc(p.cycle_days) + t("dayUnit") + "</span>" +
        "<button type='button' class='btn small danger' data-del-op='" + p.id + "'>" + t("copDelete") + "</button></div>";
    }).join("");
  }
  function showPresetNote() {
    var p = presetById(f.fPreset.value);
    els.presetNote.textContent = p ? pz(p, "note") : "";
  }
  f.fPreset.addEventListener("change", function () {
    var p = presetById(f.fPreset.value);
    if (p) {
      f.fCarrier.value = p.carrier || f.fCarrier.value;
      f.fCycle.value = p.cycle_days;
      if (p.remind_days) f.fRemind.value = p.remind_days;
      f.fAction.value = pz(p, "action");
    }
    showPresetNote();
  });

  function render() {
    var today = todayStr();
    var rows = cards.map(function (card) {
      return { card: card, st: C.computeStatus(card, today) };
    });
    rows.sort(function (a, b) { return a.st.days_left - b.st.days_left; });

    var soon = 0, overdue = 0, next = null;
    rows.forEach(function (r) {
      if (r.st.state === "soon") soon++;
      if (r.st.state === "overdue") overdue++;
      if (r.st.deadline && (next === null || r.st.deadline < next)) next = r.st.deadline;
    });
    els.statTotal.textContent = cards.length;
    els.statSoon.textContent = soon;
    els.statOverdue.textContent = overdue;
    els.statNext.textContent = next || "—";

    var alerts = rows.filter(function (r) { return r.st.state === "soon" || r.st.state === "overdue"; });
    if (alerts.length) {
      els.alertBanner.hidden = false;
      els.alertBanner.textContent = t("alertPrefix") + alerts.map(function (r) {
        return r.card.name + " (" + r.st.deadline + ")";
      }).join(t("joiner"));
    } else {
      els.alertBanner.hidden = true;
      els.alertBanner.textContent = "";
    }

    els.emptyHint.style.display = cards.length ? "none" : "";
    els.cardList.innerHTML = rows.map(function (r) {
      var card = r.card, st = r.st;
      var pct = 0;
      if (st.state !== "invalid" && card.cycle_days > 0) {
        pct = Math.max(0, Math.min(100, Math.round((1 - st.days_left / card.cycle_days) * 100)));
        if (st.state === "overdue") pct = 100;
      }
      var daysHtml;
      if (st.state === "invalid") daysHtml = "<span class='days-left'>—</span>";
      else if (st.days_left > 0) daysHtml = "<span class='days-left " + st.state + "'>" + st.days_left + "</span> <span class='days-unit'>" + t("daysLeft") + "</span>";
      else if (st.days_left === 0) daysHtml = "<span class='days-left soon'>0</span> <span class='days-unit'>" + t("dueToday") + "</span>";
      else daysHtml = "<span class='days-left overdue'>" + Math.abs(st.days_left) + "</span> <span class='days-unit'>" + t("daysOverdue") + "</span>";
      var badge = st.state === "ok" ? t("stateOk") : st.state === "soon" ? t("stateSoon") : st.state === "overdue" ? t("stateOverdue") : "—";
      return "<article class='sim-card'>" +
        "<div class='sim-head'><span class='sim-name'>" + esc(card.name) + "</span>" +
        "<span class='sim-meta'>" + esc(card.carrier || "") + (card.phone ? " · " + esc(maskPhone(card.phone)) : "") + "</span>" +
        "<span class='badge " + st.state + "'>" + badge + "</span></div>" +
        "<div class='sim-body'>" + daysHtml +
        "<div class='progress'><div class='" + st.state + "' style='width:" + pct + "%'></div></div></div>" +
        "<p class='sim-detail'>" + t("deadline") + ": " + esc(st.deadline || "—") +
        " · " + t("lastDone") + ": " + esc(card.last_action_date) +
        " · " + t("cycle") + ": " + esc(card.cycle_days) + t("dayUnit") +
        (card.action ? "<br>" + esc(card.action) : "") +
        (card.note ? "<br>" + esc(card.note) : "") + "</p>" +
        "<div class='sim-actions'>" +
        "<button type='button' class='btn small primary' data-act='done' data-id='" + card.id + "'>" + t("btnDone") + "</button>" +
        "<button type='button' class='btn small' data-act='ics' data-id='" + card.id + "'>" + t("btnIcs") + "</button>" +
        "<button type='button' class='btn small' data-act='edit' data-id='" + card.id + "'>" + t("btnEdit") + "</button>" +
        "<button type='button' class='btn small danger' data-act='del' data-id='" + card.id + "'>" + t("btnDelete") + "</button>" +
        "</div></article>";
    }).join("");
  }

  function resetForm() {
    els.cardForm.reset();
    f.fId.value = "";
    f.fCycle.value = 30; f.fRemind.value = 7;
    // The start (last keep-alive) date is intentionally left empty:
    // the user sets their own initial date.
    f.fLast.value = "";
    els.formTitle.textContent = t("addTitle");
    els.cancelEdit.hidden = true;
    fillPresets("custom");
  }

  // ---- Access gate ----------------------------------------------------
  // Viewing is open to everyone. Adding/editing needs a signed-in
  // account — except from the owner's own IP (server-reported) and
  // inside the Android app (hostname localhost, fully local).
  var access = { signed_in: false, ip_exempt: false };
  var inApp = window.location.hostname === "localhost";
  function canUse() { return inApp || access.signed_in || access.ip_exempt; }
  function fetchAccess() {
    if (inApp) return Promise.resolve(access);
    return fetch("/api/access", { credentials: "same-origin" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j) access = j; return access; })
      .catch(function () { return access; });
  }
  var gateToast = null, gateTimer = null, authWatch = null;
  function showGateToast() {
    if (!gateToast) {
      gateToast = document.createElement("div");
      gateToast.style.cssText = "position:fixed;left:50%;bottom:26px;transform:translateX(-50%);" +
        "z-index:9999;background:rgba(16,24,40,.92);color:#fff;padding:11px 18px;border-radius:12px;" +
        "font-size:14px;box-shadow:0 10px 30px rgba(0,0,0,.35);max-width:88vw;text-align:center";
      document.body.appendChild(gateToast);
    }
    gateToast.textContent = t("needLogin");
    gateToast.style.display = "block";
    clearTimeout(gateTimer);
    gateTimer = setTimeout(function () { gateToast.style.display = "none"; }, 3600);
  }
  function watchAuth() {
    if (authWatch) return;
    var tries = 0;
    authWatch = setInterval(function () {
      tries += 1;
      fetchAccess().then(function () {
        if (canUse() || tries > 80) {
          clearInterval(authWatch); authWatch = null;
        }
      });
    }, 1500);
  }
  function requireAuth() {
    if (canUse()) return true;
    showGateToast();
    if (window.TTSERDAuth) window.TTSERDAuth.open();
    watchAuth();
    return false;
  }
  fetchAccess();

  els.cardForm.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (!requireAuth()) return;
    var card = {
      id: f.fId.value || ("c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7)),
      name: f.fName.value.trim(),
      preset: f.fPreset.value,
      carrier: f.fCarrier.value.trim(),
      phone: f.fPhone.value.trim(),
      cycle_days: Math.max(1, parseInt(f.fCycle.value, 10) || 30),
      last_action_date: f.fLast.value,
      remind_days: Math.max(0, parseInt(f.fRemind.value, 10) || 0),
      action: f.fAction.value.trim(),
      note: f.fNote.value.trim()
    };
    if (!card.name || !card.last_action_date) return;
    var idx = -1;
    cards.forEach(function (c, i) { if (c.id === card.id) idx = i; });
    if (idx >= 0) cards[idx] = card; else cards.push(card);
    save(cards); resetForm(); render();
  });
  els.cancelEdit.addEventListener("click", resetForm);

  els.cardList.addEventListener("click", function (ev) {
    var b = ev.target.closest("button[data-act]");
    if (!b) return;
    var id = b.getAttribute("data-id");
    var card = null;
    cards.forEach(function (c) { if (c.id === id) card = c; });
    if (!card) return;
    var act = b.getAttribute("data-act");
    if (act === "del" || act === "done") {
      if (!requireAuth()) return;
      // Two-step inline confirmation instead of window.confirm():
      // native confirm dialogs are blocked/suppressed in some browsers
      // and WebViews, which made the button look dead. First tap arms
      // the button, second tap within 3s executes.
      if (b.getAttribute("data-armed") !== "1") {
        b.setAttribute("data-armed", "1");
        b.textContent = t("confirmBtn");
        setTimeout(function () { render(); }, 3000);
        return;
      }
      if (act === "del") {
        cards = cards.filter(function (c) { return c.id !== id; });
      } else {
        card.last_action_date = todayStr();
      }
      save(cards); render();
    } else if (act === "edit") {
      f.fId.value = card.id; f.fName.value = card.name || "";
      fillPresets(card.preset || "custom");
      f.fCarrier.value = card.carrier || ""; f.fPhone.value = card.phone || "";
      f.fCycle.value = card.cycle_days; f.fLast.value = card.last_action_date;
      f.fRemind.value = card.remind_days; f.fAction.value = card.action || "";
      f.fNote.value = card.note || "";
      els.formTitle.textContent = t("editTitle");
      els.cancelEdit.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (act === "ics") {
      downloadIcs(card);
    }
  });

  function downloadIcs(card) {
    var st = C.computeStatus(card, todayStr());
    if (!st.remind_date) return;
    var d = st.remind_date.replace(/-/g, "");
    var ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TTSERD//BaoHao//EN",
      "BEGIN:VEVENT", "UID:" + card.id + "-" + d + "@ttserd",
      "DTSTART;VALUE=DATE:" + d, "DTEND;VALUE=DATE:" + d,
      "SUMMARY:" + t("icsSummary") + card.name,
      "DESCRIPTION:" + (card.action || "") + " | deadline " + st.deadline,
      "BEGIN:VALARM", "TRIGGER:-PT9H", "ACTION:DISPLAY", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    download("baohao-" + card.id + ".ics", ics, "text/calendar");
  }
  function download(name, content, mime) {
    try {
      var blob = new Blob([content], { type: mime });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
    } catch (e) {}
  }

  document.getElementById("exportBtn").addEventListener("click", function () {
    download("baohao-backup.json", JSON.stringify({ app: "baohao", version: 1, cards: cards }, null, 2), "application/json");
  });
  document.getElementById("importFile").addEventListener("change", function (ev) {
    if (!requireAuth()) { ev.target.value = ""; return; }
    var file = ev.target.files && ev.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result));
        var arr = Array.isArray(data) ? data : data.cards;
        if (!Array.isArray(arr)) throw new Error("bad");
        cards = arr.filter(function (c) { return c && c.name && c.last_action_date; }).map(function (c) {
          c.id = c.id || ("c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7));
          c.cycle_days = Math.max(1, parseInt(c.cycle_days, 10) || 30);
          c.remind_days = Math.max(0, parseInt(c.remind_days, 10) || 0);
          return c;
        });
        save(cards); render(); window.alert(t("importOk"));
      } catch (e) { window.alert(t("importBad")); }
      ev.target.value = "";
    };
    reader.readAsText(file);
  });

  document.getElementById("notifyBtn").addEventListener("click", function () {
    if (!("Notification" in window)) { window.alert(t("notifyDenied")); return; }
    Notification.requestPermission().then(function (p) {
      window.alert(p === "granted" ? t("notifyOn") : t("notifyDenied"));
      if (p === "granted") maybeNotify();
    });
  });
  function maybeNotify() {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    var today = todayStr();
    cards.forEach(function (card) {
      var st = C.computeStatus(card, today);
      if (st.state === "soon" || st.state === "overdue") {
        try { new Notification(t("notifyTitle"), { body: card.name + " · " + st.deadline }); } catch (e) {}
      }
    });
  }

  // Custom operators: add / delete, stored locally, merged into the preset list.
  document.getElementById("copAdd").addEventListener("click", function () {
    if (!requireAuth()) return;
    var name = document.getElementById("copName").value.trim();
    var cycle = parseInt(document.getElementById("copCycle").value, 10);
    if (!name || !cycle || cycle < 1) { window.alert(t("copNeedName")); return; }
    var action = document.getElementById("copAction").value.trim();
    customOps.push({
      id: "custom-" + Date.now().toString(36),
      name_zh: name, name_en: name,
      carrier: name,
      cycle_days: cycle,
      remind_days: Math.max(0, parseInt(document.getElementById("copRemind").value, 10) || 0),
      action_zh: action, action_en: action,
      note_zh: "", note_en: ""
    });
    saveOps();
    document.getElementById("copName").value = "";
    document.getElementById("copAction").value = "";
    fillPresets(f.fPreset.value);
    renderCustomOps();
  });
  document.getElementById("customOpList").addEventListener("click", function (ev) {
    var b = ev.target.closest("button[data-del-op]");
    if (!b) return;
    if (!requireAuth()) return;
    var id = b.getAttribute("data-del-op");
    customOps = customOps.filter(function (p) { return p.id !== id; });
    saveOps(); fillPresets(f.fPreset.value); renderCustomOps();
  });

  // ---- Theme (ported from main site script.js) ----
  // Day / night theme: the nav button opens a dropdown (same pattern as
  // the language menu) with three modes — light (sun), dark (moon) and
  // auto (follow system). The mode is persisted; "auto" tracks
  // prefers-color-scheme live.
  var THEME_KEY = "ttserd-theme";
  var themeBtn = document.getElementById("themeBtn");
  var themeMenu = document.getElementById("themeMenu");
  var themeMode = "auto";
  try {
    var savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "auto") {
      themeMode = savedTheme;
    }
  } catch (e) {}

  function systemDark() {
    try {
      return !!(window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    } catch (e) { return false; }
  }

  function effectiveTheme() {
    if (themeMode === "auto") return systemDark() ? "dark" : "light";
    return themeMode;
  }

  function setThemeMenuSelected() {
    if (!themeMenu) return;
    var opts = themeMenu.querySelectorAll("[data-theme-pick]");
    for (var i = 0; i < opts.length; i++) {
      var sel = opts[i].getAttribute("data-theme-pick") === themeMode;
      opts[i].setAttribute("aria-selected", sel ? "true" : "false");
    }
  }

  function updateThemeBtn() {
    if (!themeBtn) return;
    var dict = I18N[lang] || I18N.en;
    var names = {
      light: dict["theme.light"],
      dark: dict["theme.dark"],
      auto: dict["theme.auto"]
    };
    var label = (dict["theme.label"] || "Theme") + ": " + (names[themeMode] || names.auto);
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
    if (themeMenu) themeMenu.setAttribute("aria-label", dict["theme.label"] || "Theme");
  }

  function applyTheme() {
    var eff = effectiveTheme();
    document.documentElement.setAttribute("data-theme", eff);
    document.documentElement.setAttribute("data-theme-mode", themeMode);
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute("content", eff === "dark" ? "#0b1020" : "#002FA7");
    updateThemeBtn();
    setThemeMenuSelected();
  }

  // Theme dropdown open/close — mirrors the language menu above.
  var themeOpen = false;

  function placeThemeMenu() {
    if (!themeMenu || !themeBtn) return;
    var r = themeBtn.getBoundingClientRect();
    var mw = Math.max(210, themeMenu.offsetWidth || 210);
    var left = Math.min(Math.max(8, r.right - mw), window.innerWidth - mw - 8);
    var top = Math.min(r.bottom + 8, window.innerHeight - 8);
    themeMenu.style.left = left + "px";
    themeMenu.style.top = top + "px";
    themeMenu.style.right = "auto";
  }

  function setThemeOpen(next) {
    themeOpen = !!next;
    if (!themeMenu || !themeBtn) return;
    if (themeOpen) {
      themeMenu.hidden = false;
      themeMenu.classList.add("is-open");
      themeBtn.setAttribute("aria-expanded", "true");
      placeThemeMenu();
    } else {
      themeMenu.hidden = true;
      themeMenu.classList.remove("is-open");
      themeBtn.setAttribute("aria-expanded", "false");
    }
  }

  function onThemePick(mode) {
    if (mode !== "light" && mode !== "dark" && mode !== "auto") return;
    themeMode = mode;
    try { localStorage.setItem(THEME_KEY, themeMode); } catch (e) {}
    applyTheme();
    setThemeOpen(false);
  }

  if (themeBtn && themeMenu) {
    themeBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      setThemeOpen(!themeOpen);
    });

    themeMenu.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var tg = e.target;
      while (tg && tg !== themeMenu && !(tg.getAttribute && tg.getAttribute("data-theme-pick"))) {
        tg = tg.parentNode;
      }
      if (!tg || tg === themeMenu) return;
      onThemePick(tg.getAttribute("data-theme-pick"));
    });

    document.addEventListener("pointerdown", function (e) {
      if (!themeOpen) return;
      var tg = e.target;
      if (themeBtn.contains(tg) || themeMenu.contains(tg)) return;
      setThemeOpen(false);
    }, true);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setThemeOpen(false);
    });

    window.addEventListener("resize", function () {
      if (themeOpen) placeThemeMenu();
    });
    window.addEventListener("scroll", function () {
      if (themeOpen) placeThemeMenu();
    }, true);
  }

  try {
    var schemeMq = window.matchMedia("(prefers-color-scheme: dark)");
    if (schemeMq) {
      var onSchemeChange = function () { if (themeMode === "auto") applyTheme(); };
      if (typeof schemeMq.addEventListener === "function") {
        schemeMq.addEventListener("change", onSchemeChange);
      } else if (typeof schemeMq.addListener === "function") {
        schemeMq.addListener(onSchemeChange);
      }
    }
  } catch (e) {}

  // Inside the Android app shell (https://localhost served from APK assets):
  // site navigation and the APK download button make no sense, hide/neutralize.
  if (window.location.hostname === "localhost") {
    var dl = document.querySelector('a[href="/downloads/ynpye.apk"]');
    if (dl) dl.style.display = "none";
    document.querySelectorAll(".nav-links a").forEach(function (a) { a.style.display = "none"; });
    var acc = document.getElementById("accountLink");
    if (acc) acc.style.display = "none";
    var brand = document.querySelector(".brand");
    if (brand) brand.removeAttribute("href");
  }

  document.getElementById("y").textContent = new Date().getFullYear();
  // Start date stays empty on purpose — the user sets their own initial date.
  f.fLast.value = "";
  applyTheme();
  applyLang(detectLang());
  maybeNotify();
})();
