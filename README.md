# BaoHao 保号提醒 (Keep-Number Reminder)

安卓 App 显示名：Ynpye（仓库：Zsteok/Phone）

手机卡保号到期提醒：记录每张 SIM 卡的保号周期与上次保号日期，到期前提醒你主动发短信 / 打电话 / 充值，避免号码被运营商回收。

- 线上网页：https://ttserd.duckdns.org/baohao/
- 安卓 App：网站 App 区下载 ynpye.apk（Android 8+，约 29 KB，零权限）

## 功能
- 预设套餐：移动 8 元保号、国内号码 90 天主动使用、联通、电信、giffgaff（180 天 / 提前 30 天）、Google Voice（90 天）、ClubSIM、csl、美国 PayGo、自定义
- 截止日 / 剩余天数 / 已逾期计算，状态徽标与进度条
- 「已保号」一键把上次日期更新为今天并滚动到下一周期
- 每张卡导出 .ics 日历提醒；全部数据 JSON 导出 / 导入备份
- 数据只存本地（浏览器 localStorage / App 本地存储），不上传
- UI 与 ttserd 主站一致：液态玻璃 + 白天 / 黑夜 / 自动主题，中英双语

## 目录
- `app-web/` — 网页与 App 共用的同一套前端（index.html / baohao.css / core.js / app.js）。core.js 是核心逻辑（预设表 + 日期计算），最初由 Pi 免费模型生成后经人工核对与修订。
- `manual/` — Android WebView 壳与手动构建脚本（无 Gradle，aapt2/javac/d8/apksigner）。
- `deploy.sh` — VPS 部署脚本（先备份 /var/www/html 再替换）。
- `research-github.md` — GitHub 同类项目调研（数据模型与提醒规则参考，未复制任何 GPL/AGPL 代码）。

## 构建 App
需要 JDK 17 + Android SDK build-tools 35：
```bash
cp app-web/* manual/www/
# 签名密钥 baohao-release.jks 与 KEYSTORE.txt 只保存在本地，不入库（见 .gitignore）
bash manual/build.sh   # 产出 ../Ynpye.apk
```

## 注意
- 预设周期是一般参考，运营商政策会变，以官方最新条款为准；ClubSIM / csl 未核实到统一官方周期，预设为可编辑占位值。
- 修改预设请改 `app-web/core.js` 的 PRESETS 数组，网页与 App 会同步生效（App 需重新构建）。

> 注：`app-web/fonts/inter.woff2`（Inter 可变字体，Google Fonts latin 子集，约 48 KB）为二进制文件，未随快照推送进本仓库；构建/部署时它位于 app-web/fonts/ 与 manual/www/fonts/。
