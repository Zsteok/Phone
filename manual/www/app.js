// BaoHao reminder app — local-only storage, uses BaoHaoCore (core.js).
(function () {
  "use strict";
  var LS_KEY = "baohao-cards-v1";
  var LS_LANG = "baohao-lang";
  var C = window.BaoHaoCore;

  var I18N = {
    zh: {
      "nav.app": "App", "nav.baohao": "保号", "nav.contact": "联系",
      "title": "保号提醒",
      "lede": "手机卡别被回收：记录每张卡的保号周期，到期前提醒你发短信、打电话或充值。",
      "downloadApp": "下载安卓 App", "enableNotify": "开启浏览器通知",
      "statTotal": "保号卡", "statSoon": "即将到期", "statOverdue": "已逾期", "statNext": "最近截止",
      "addTitle": "添加一张卡", "editTitle": "编辑这张卡",
      "fName": "卡名称 *", "fNamePh": "例如：移动保号卡",
      "fPreset": "保号套餐预设", "fCarrier": "运营商",
      "fPhone": "手机号码（可选，只存本地）",
      "fCycle": "保号周期（天）*", "fLast": "上次保号日期 *",
      "fRemind": "提前提醒（天）", "fAction": "保号动作", "fActionPh": "发短信 / 打电话 / 充值",
      "fNote": "备注", "save": "保存", "cancel": "取消编辑",
      "listTitle": "我的保号卡", "export": "导出备份", "import": "导入备份",
      "empty": "还没有卡，先在上面添加一张吧。",
      "aboutTitle": "说明",
      "about1": "数据只保存在这台设备 / 这个浏览器里，不上传任何服务器。换设备前请先导出备份。",
      "about2": "预设周期是常见保号规则的一般参考，各运营商政策会变，请以运营商最新规定为准。每张卡可以导出 .ics 日历提醒，导入手机日历后即使不开这个页面也能收到提醒。",
      "footerNote": "保号提醒",
      "customPreset": "自定义（手动填周期）",
      "daysLeft": "天后到期", "daysOverdue": "天已逾期", "dueToday": "今天到期",
      "deadline": "截止", "lastDone": "上次保号", "cycle": "周期", "remindAt": "提醒日",
      "stateOk": "安全", "stateSoon": "即将到期", "stateOverdue": "已逾期",
      "btnDone": "✓ 已保号", "btnEdit": "编辑", "btnDelete": "删除", "btnIcs": "日历提醒",
      "confirmDelete": "确定删除这张卡吗？",
      "confirmDone": "确认今天已经为这张卡保号了吗？上次保号日期会更新为今天。",
      "alertPrefix": "⚠ 需要保号：",
      "importOk": "导入成功", "importBad": "导入失败：文件格式不对",
      "notifyOn": "通知已开启", "notifyDenied": "通知被浏览器拒绝了",
      "notifyTitle": "保号提醒",
      "icsSummary": "保号提醒：",
      "customOpTitle": "自定义运营商",
      "customOpHint": "预设里没有你的运营商？自己加一个，之后添加卡片时就能直接选它。自定义运营商只保存在这台设备上。",
      "copName": "运营商名称 *", "copCycle": "保号周期（天）*", "copRemind": "提前提醒（天）",
      "copAction": "保号动作", "copAdd": "添加运营商", "copDelete": "删除",
      "copNeedName": "先填运营商名称和周期",
      "confirmBtn": "再点一次确认",
      "pageTitle": "保号提醒 · TTSERD"
    },
    en: {
      "nav.app": "App", "nav.baohao": "Keep Number", "nav.contact": "Contact",
      "title": "Keep-Number Reminder",
      "lede": "Don't lose your number: track each SIM's keep-alive cycle and get reminded to text, call or top up before the deadline.",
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
      "confirmDelete": "Delete this card?",
      "confirmDone": "Confirm you kept this number alive today? The last-action date will be set to today.",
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
      "pageTitle": "Keep-Number Reminder · TTSERD"
    }
  };

  var lang = "zh";
  try { lang = localStorage.getItem(LS_LANG) || "zh"; } catch (e) {}
  if (lang !== "en") lang = "zh";
  function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.zh[k] || k; }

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

  function applyI18n() {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    document.title = t("pageTitle");
    // If the action field still holds a preset's action text in the other
    // language, swap it to the current language's variant.
    var curPreset = presetById(f.fPreset.value);
    if (curPreset && f.fAction.value) {
      var other = lang === "en" ? curPreset.action_zh : curPreset.action_en;
      var mine = lang === "en" ? curPreset.action_en : curPreset.action_zh;
      if (f.fAction.value === other) f.fAction.value = mine;
    }
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
    });
    document.getElementById("langBtn").textContent = lang === "en" ? "中文" : "EN";
    fillPresets(f.fPreset.value);
    renderCustomOps();
    render();
  }

  function fillPresets(keep) {
    var cur = keep || f.fPreset.value || "custom";
    f.fPreset.innerHTML = "";
    allPresets().forEach(function (p) {
      var o = document.createElement("option");
      o.value = p.id;
      o.textContent = lang === "en" ? p.name_en : p.name_zh;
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
        "<span class='op-meta'>" + esc(p.cycle_days) + (lang === "en" ? "d" : " 天") + "</span>" +
        "<button type='button' class='btn small danger' data-del-op='" + p.id + "'>" + t("copDelete") + "</button></div>";
    }).join("");
  }
  function showPresetNote() {
    var p = presetById(f.fPreset.value);
    els.presetNote.textContent = p ? (lang === "en" ? p.note_en : p.note_zh) : "";
  }
  f.fPreset.addEventListener("change", function () {
    var p = presetById(f.fPreset.value);
    if (p) {
      f.fCarrier.value = p.carrier || f.fCarrier.value;
      f.fCycle.value = p.cycle_days;
      if (p.remind_days) f.fRemind.value = p.remind_days;
      f.fAction.value = lang === "en" ? p.action_en : p.action_zh;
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
        return r.card.name + "（" + r.st.deadline + "）";
      }).join("、");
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
        "<p class='sim-detail'>" + t("deadline") + "：" + esc(st.deadline || "—") +
        " · " + t("lastDone") + "：" + esc(card.last_action_date) +
        " · " + t("cycle") + "：" + esc(card.cycle_days) + (lang === "en" ? "d" : " 天") +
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
    f.fLast.value = todayStr();
    els.formTitle.textContent = t("addTitle");
    els.cancelEdit.hidden = true;
    fillPresets("custom");
  }

  els.cardForm.addEventListener("submit", function (ev) {
    ev.preventDefault();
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
    var btn = ev.target.closest("button[data-act]");
    if (!btn) return;
    var id = btn.getAttribute("data-id");
    var card = null;
    cards.forEach(function (c) { if (c.id === id) card = c; });
    if (!card) return;
    var act = btn.getAttribute("data-act");
    if (act === "del" || act === "done") {
      // Two-step inline confirmation instead of window.confirm():
      // native confirm dialogs are blocked/suppressed in some browsers
      // and WebViews, which made the button look dead. First tap arms
      // the button, second tap within 3s executes.
      if (btn.getAttribute("data-armed") !== "1") {
        btn.setAttribute("data-armed", "1");
        btn.textContent = t("confirmBtn");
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
    var btn = ev.target.closest("button[data-del-op]");
    if (!btn) return;
    var id = btn.getAttribute("data-del-op");
    customOps = customOps.filter(function (p) { return p.id !== id; });
    saveOps(); fillPresets(f.fPreset.value); renderCustomOps();
  });

  // Theme toggle: cycle auto -> light -> dark, shared with the main site.
  document.getElementById("themeBtn").addEventListener("click", function () {
    var cur = "auto";
    try { cur = localStorage.getItem("ttserd-theme") || "auto"; } catch (e) {}
    var next = cur === "auto" ? "light" : cur === "light" ? "dark" : "auto";
    try { localStorage.setItem("ttserd-theme", next); } catch (e) {}
    var dark = next === "dark" || (next === "auto" && window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme-mode", next);
  });
  document.getElementById("langBtn").addEventListener("click", function () {
    lang = lang === "en" ? "zh" : "en";
    try { localStorage.setItem(LS_LANG, lang); } catch (e) {}
    applyI18n();
  });

  // Inside the Android app shell (https://localhost served from APK assets):
  // site navigation and the APK download button make no sense, hide/neutralize.
  if (window.location.hostname === "localhost") {
    var dl = document.querySelector('a[href="/downloads/baohao.apk"]');
    if (dl) dl.style.display = "none";
    document.querySelectorAll(".nav-links a").forEach(function (a) { a.style.display = "none"; });
    var brand = document.querySelector(".brand");
    if (brand) brand.removeAttribute("href");
  }

  document.getElementById("y").textContent = new Date().getFullYear();
  f.fLast.value = todayStr();
  applyI18n();
  maybeNotify();
})();
