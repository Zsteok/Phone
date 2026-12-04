# Ynpye 保號提醒 (Keep-Number Reminder)

安卓 App 顯示名：Ynpye

手機卡保號到期提醒：記錄每張 SIM 卡的保號週期與上次保號日期，到期前提醒你主動發短信 / 打電話 / 充值，避免號碼被運營商回收。

- 線上網頁：https://ttserd.duckdns.org/keepnumber/
- 安卓 App：網站 App 區下載 ynpye.apk（Android 8+，約 87 KB，零權限）

## 功能
- 預設：giffgaff 英國（180 天 / 提前 30 天）、Vodafone 德國 CallYa（90 天）、ClubSIM 香港（180 天）、One NZ 紐西蘭預付（360 天）、Google Voice（90 天）、Talkatone（30 天）
- 自定義運營商：預設裡沒有的運營商可自行添加（名稱 / 週期 / 提前提醒 / 保號動作，只存本地）
- 初始日期由使用者自己設定；提前提醒天數每張卡可自定義
- 截止日 / 剩餘天數 / 已逾期計算，狀態徽標與進度條
- 「已保號」兩步確認，一鍵把上次日期更新為今天並滾動到下一週期
- 每張卡導出 .ics 日曆提醒；全部數據 JSON 導出 / 導入備份
- 數據只存本地（瀏覽器 localStorage / App 本地存儲），不上傳
- UI 與 ttserd 主站完全一致：頂部橫幅、語言切換與白天 / 黑夜 / 自動主題下拉均與主站同款，並共用同一份語言與主題設定；六種語言（English、繁體中文、日本語、Español、Français、Deutsch），無簡體中文

## 目錄
- `app-web/` — 網頁與 App 共用的同一套前端（index.html / baohao.css / core.js / app.js）。core.js 是核心邏輯（預設表 + 日期計算），最初由 Pi 免費模型生成後經人工核對與修訂。
- `homepage/` — TTSERD 首頁的 HTML 與 CSS。App 和頁尾分隔線與導覽列同寬；新增首頁模組請放在 `index.html` 的 `<main>` 裡，也就是頁尾分隔線的上方。
- `manual/` — Android WebView 殼與手動構建腳本（無 Gradle，aapt2/javac/d8/apksigner）。
- `deploy.sh` — VPS 部署腳本（先備份 /var/www/html 再替換）。
- `ttserd-optimize.py` — TTSERD 的 Nginx 效能與首屏主題更新。
- `research-github.md` — GitHub 同類項目調研（數據模型與提醒規則參考，未複製任何 GPL/AGPL 代碼）。

## TTSERD 網站效能部署

部署腳本啟用 HTTP/2 與靜態資源 gzip，為首頁帶數字版本參數的 CSS 和 JavaScript 設定 7 天快取。更新這三個資源時，請同步更新首頁連結的 `?v=`。CSP 以 SHA-256 允許首屏主題腳本，修改該內嵌腳本時也要更新 CSP 雜湊。三個 APK 統一回傳 `application/vnd.android.package-archive`。

在 VPS 上可先執行 `python3 ttserd-optimize.py --check`。若仍是原始設定，再執行 `sudo python3 ttserd-optimize.py`。腳本只接受已核對的設定版本，備份會存到 `/var/backups/ttserd-nginx-*`。新設定通過 `nginx -t` 才會重載，失敗時會還原設定。

## 構建 App
需要 JDK 17 + Android SDK build-tools 35：
```bash
cp -r app-web/* manual/www/
# 簽名密鑰 baohao-release.jks 與 KEYSTORE.txt 只保存在本地，不入庫（見 .gitignore）
bash manual/build.sh   # 產出 ../Ynpye.apk
```

## 注意
- 預設週期是一般參考，運營商政策會變，以官方最新條款為準；ClubSIM 未核實到統一官方週期，預設 180 天為可編輯佔位值。
- 修改預設請改 `app-web/core.js` 的 PRESETS 陣列，網頁與 App 會同步生效（App 需重新構建）。

> 注：`app-web/fonts/inter.woff2`（Inter 可變字體，Google Fonts latin 子集，約 48 KB）為二進制文件，未隨快照推送進本倉庫；構建/部署時它位於 app-web/fonts/ 與 manual/www/fonts/。

## 網站賬戶（2026-11-27）
- 註冊：郵箱 + 驗證碼 + 密碼；登錄：郵箱+密碼 或 郵箱+驗證碼；暫不支持中國大陸公司運營的郵箱
- 賬戶數據存放在服務器獨立目錄，上限 1 GB；後端在 auth/，登錄頁在 account-web/
- 網頁版保號僅站長本人登錄後可用，其他用戶請用 App（被攔時顯示 app-only 頁）
- App 版本 1.1.0（versionCode 2）
