# 保号提醒（SIM keep-number / keep-alive reminder）GitHub 参考代码调研

- 调研日期：2026-11-26（America/Los_Angeles）
- 方法：GitHub 仓库页逐个打开核实（stars / license / commits / README），辅以 F-Droid、论坛帖、搜索结果交叉核对。
- 重要诚实声明：**没有找到任何仓库内置「中国三大运营商保号套餐预设」（如移动 8 元自由选、联通 8 元流量王、电信 5 元无忧卡）的现成代码/数据**。搜到的保号套餐内容只是媒体/论坛文章（什么值得买等），不是代码。下面的预设只能自己建表，参考文章口径见文末附录。也**没有找到专门做 ClubSIM 保号的仓库**；海外卡里只有 giffgaff 被多个仓库真实覆盖。
- 直接对题的仓库确实存在，而且不止一个（见 A 组），不需要只靠通用倒数日仓库凑数。B 组是「自动发短信真保号」路线，C 组是通用续费/到期提醒（可借提醒引擎）。

---

## A 组：直接对题 —— 号码/SIM 管理 + 到期/保号提醒

### A1. SimJiang（⚠️ 仓库当前打不开，只能作产品参考，不能作代码参考）
- 论坛宣传的 GitHub 地址：https://github.com/yanglh1/simjiang
- **核实结果：2026-11-26 打开该地址返回 GitHub 404**，无法核实 stars、license、源码与技术栈（可能已删库/改名/转私有）。不要把它当可 clone 的代码依赖。
- 仅据论坛帖（奶昔论坛 forum.naixi.net、NodeSeek post-770201-1，均非源码）描述的功能：
  - 完全免费的 Android SIM/eSIM 号码资产管理：记录号码、国家/地区、区号、运营商、套餐余额、备注；可记录 EID、SM-DP+、激活码等 eSIM 信息。
  - 到期日期 + 保号周期 + 剩余天数显示，避免号码过期失效。
  - **云端 Telegram / 邮件提醒**：App 被系统杀后台后，服务器按已同步数据继续发到期提醒；每台设备独立 API Key 做多用户隔离 —— 这是它最值得借的设计：提醒不能只靠手机本地闹钟。
  - JSON / CSV 导入导出备份；多语言（简中/繁中/英/日/阿拉伯语）；真实下载流量测试（检测流量卡可用性）。
  - NodeSeek 更新帖提到 `MainActivity.kt` 和约 140+ 国家/地区清单（国旗 emoji + 中文名 + 区号 + ISO 码）——只能间接推断是 Kotlin Android 原生，国家清单数据模型值得照着建一份。
- 许可证：未知（仓库不可见）。

### A2. SIMnook — hyrchen/halo-plugin-simnook（网站路线最贴合的一个）
- URL：https://github.com/hyrchen/halo-plugin-simnook
- 核实数据（2026-11-26）：Stars 0、Forks 0、63 commits、1 release；创建于 2026-11-07，很新、无人气，但代码完整且已上架 Halo 应用市场（v1.0.0）。
- License：**GPL-3.0**（注意：公开号卡墙 frontend 派生自 SIMerald / Komari Emerald 主题，那部分沿用 MIT，见其 frontend/LICENSE）。
- 做什么：在 Halo 博客系统里管理号卡与消费记录，并提供公开的 SIM/eSIM 收藏展示墙。
- 值得借的功能/数据模型：
  - 号卡字段：运营商、号码（自动整理为「+区号 号码」）、续费周期、续费价格、续费日期、余额、每一笔消费记录、快捷续费、多条件筛选（卡类型/国家地区/紧急度/状态）。
  - 字段级公开控制：每张卡单独勾选对访客公开的字段；默认公开字段名、运营商、末四位、国家地区、卡类型、**保号方式**、续费周期、价格、日期；完整号码、设备、余额、账号、绑定服务默认不公开 —— 做公开「保号页」时直接抄这套脱敏默认值。
  - 续费提醒逻辑：通过 Halo 通知渠道发**每日汇总**；可配置接收用户、号卡、提醒事件、多个发送时间、自定义提前天数；「即将到期」只在所选提前天数当天提醒，「续费窗口开放 / 已逾期」按事件每天提醒；同一时间点每接收人只提交一次、失败者下一轮重试（去重+重试值得抄）。
  - 有效期计算：有效期取「交易日期最新且填写了延长日期」的那笔消费记录；首次购买日期取最早消费日期；填了停用日期的卡自动标记已注销，不再参与提醒和紧急度排序。
  - 时区固定 Asia/Shanghai 计算「今天」与发送时间（简单粗暴，适合国内自用站）。
  - 备份恢复：完整 JSON 备份 / 两类 CSV 清单，恢复前逐张预览，可选新增/跳过/覆盖/仅追加缺失消费记录，JSON 上限 32 MiB。
  - 内置 94 个运营商图标按名称自动匹配，可上传自定义图标。
  - 公开墙 `/simnook/`：续费倒计时、花费统计、地球分布图；名片/表盘/横条三种样式，中英文。
- 技术栈：Java 21 + Spring Boot / Halo 2.27 插件框架（后端、扩展模型、定时任务），Vue 3 + TypeScript + Vite（控制台 UI 与公开墙两个前端工程），Gradle 9 构建。产物是单个 JAR 插件。
- 局限：强绑定 Halo，本项目若不打算装 Halo，只能借数据模型与提醒规则，不能直接套壳。

### A3. Kalends — Lynthar/Kalends（提醒/周期引擎设计最值得抄的一个）
- URL：https://github.com/Lynthar/Kalends
- 核实数据：Stars 1、Forks 0、115 commits、9 releases；创建于 2026-07-25。人气低但完成度高，有在线只读 demo。
- License：**AGPL-3.0 only**（注意：AGPL 对联网服务有源码开放义务，借代码前先想清楚；借“设计”不受此限）。
- 做什么：自托管续费追踪器 —— 订阅、**SIM 保号**、VPS、域名、保险、证件，凡是「有下一个日期」的东西放一条时间线。一个 Rust 二进制 + 一个 SQLite 文件，无账号、不回连。
- 值得借的功能/数据模型（本组最强）：
  - 七种库模板：订阅、SIM 卡、VPS、域名、保险、证件、空白；列是类型化的，类型驱动排序/筛选/渲染。
  - **周期模型**：每条目只有一个 next due date；「上次续费日」和「剩余天数」由它反推。周期从每周到每三年，外加 lifetime 和**任意天数** —— 原话：181 天的 SIM 保号就是普通设置，不是特例。
  - **月末不漂移**：计费日 29–31 号时，短月 clamp 到月末，下个月自动回到原日。
  - **续费起算点可按库配置**：按计费日程（VPS 每月 15 号恒定）或按实际付款日（**SIM 保号窗口从充值那天重新起算**）—— 这正是保号场景的核心区别，务必抄。
  - 一键续费：标记已续费即把日期前移并写一条 ledger 流水；补记可填实际付款日。自动续费条目在到期次日自动记账并滚动到下一期；开启时已逾期的仍需手动续一次；自动续费条目进每日摘要、不单独发提醒。
  - 状态值带语义：每个状态声明「是否计入支出 / 是否提醒 / 是否上时间线」。
  - 提醒：Telegram Bot + SMTP 邮件，N 天提前阈值 + 每日摘要；**跨重启去重、停机后补发（catch-up）**；提供 ICS 日历订阅 `/calendar.ics`。
  - 金额按原币种记录、按币种汇总，汇率换算只是可开关的视图。
  - 备份：每晚 03:30 后自动 SQLite 快照滚动保留 14 份 + 全表 JSONL 导出（无 Kalends 也能读）。
- 技术栈：Rust（1.91+）单二进制 + SQLite；Linux 预编译包（x86_64/aarch64，glibc 与 musl）或 Docker Compose 部署；Web 界面可加到手机主屏当 App 用；界面目前只有中文。配置仅 4 个环境变量（地址、数据目录、TZ、日志），其余都在设置页（可选 PIN、Telegram/SMTP、提醒阈值、摘要时间）。

### A4. Lumina eUICC — Syngnat/lumina-euicc（只借它的本地提醒实现细节）
- URL：https://github.com/Syngnat/lumina-euicc
- 核实数据：Stars 13、Forks 0、35 commits、11 releases；创建于 2026-08-07。
- License：**GPL-3.0**。
- 做什么：Flutter 的可插拔 eUICC/eSIM profile 管理器（EasyEUICC 对齐），主体不是保号应用；保号只是其中一个已实现模块。
- 值得借的点（Android 本地提醒的工程细节很扎实）：
  - **按 profile 的本地保号提醒**：日期/时间闹钟，Android AlarmClock 调度 + 闹钟声/震动专用通知通道，重启/App 更新后恢复调度，拿不到精确闹钟权限时降级为 inexact alarm；提醒元数据只存 App 私有存储、不存明文 ICCID、不写 eUICC，profile 删除时自动清掉其提醒；Android 13+ 申请通知权限、12+ 需用户开「闹钟和提醒」。
  - 「微流量保活」动作：临时切到目标 profile、对该蜂窝订阅发一个无正文 HTTPS 请求再切回 —— README 明确声明这**不能证明**运营商认可保活（这种诚实边界值得学：提醒类 App 不要假装能替用户完成保号动作）。
  - 首页铃铛 = 本地保号提醒中心列表。
- 技术栈：Flutter（Material 3）UI + Kotlin（Android，OpenEUICC app-common / lpac-jni → OMAPI/USB CCID）+ Swift（iOS，CryptoTokenKit USB CCID）；要求 Flutter 3.44.9 / JDK 17。

---

## B 组：自动发短信「真保号」路线（与提醒不同，是替用户产生有效使用记录）

### B1. Keep SIM Alive — kotowski-app/keepsimalive（Android 定时短信，结构最干净）
- URL：https://github.com/kotowski-app/keepsimalive ；F-Droid：https://f-droid.org/packages/app.kotowski.keepsimalive.vanilla/
- 核实数据：Stars 11、Forks 2、仅 2 commits、2 releases；创建于 2026-09-20；F-Droid 上架版本 1.0.0。
- License：**GPL-3.0**。
- 做什么：按你设定的计划自动发一条短信，让预付费/漫游/备用 SIM 不因长期不活动被运营商停号。
- 值得借的功能/数据模型：
  - 每张 SIM 一套计划：收件号码 + 短信内容 + 发送时间；**计划绑 SIM 本身而不是卡槽**，换槽不丢计划。
  - 固定时间或**随机时间窗口**发送（避免每次整点像机器）；计划外手动补发；发送历史含每条结果；网络不可用/SIM 被拔时自动重试；实时 SIM 状态辨认卡片；保号开启时可选常驻通知；重启和 App 更新后计划存活。
  - 权限模型可直接抄：SEND_SMS、READ_PHONE_STATE、通知、BOOT_COMPLETED、忽略电池优化、精确闹钟（Android 12+，README 细致写了 12–14 与 15+ 的授予差异）。
  - 隐私卖点：**无 INTERNET 权限**、无网络调用、无广告/统计，数据只在本机。
  - 构建细节：debug 构建模拟发送（真短信不发出），release 才真发 —— 做同类功能时这个安全开关值得抄。
- 技术栈：Kotlin + Jetpack Compose (Material 3) + Hilt + Room + WorkManager + Navigation Compose，minSdk 24 (Android 7.0)，Gradle Kotlin DSL。
- 注意：它只解决「卡插在这台手机里」的保号；用户把卡放在抽屉里时帮不上，且自动发短信在部分运营商/地区有费用与合规问题。本项目定位是「提醒」，此仓适合作为 App 端可选增强的参考，不要喧宾夺主。

### B2. MDD Sim Gateway — MddIdd/mdd-sim-gateway（本组人气最高，硬件网关路线）
- URL：https://github.com/MddIdd/mdd-sim-gateway
- 核实数据：Stars 703、Forks 302、746 commits、44 releases；创建于 2026-08-10 —— 本次调研中人气和活跃度最高的仓库。
- License：**GPL-3.0-only**（含多个上游组件，各自许可证见其 THIRD_PARTY_LICENSES.md；VoWiFi 引擎上游 pagecat/vowifi_gateway 为 MIT）。
- 做什么：自托管多 SIM/eSIM 通信网关（蜂窝模块/USB 读卡器 + IMS/EAP-AKA + ModemManager + sing-box），把物理 SIM 变成 VoWiFi 通话/短信/独立国家出口网关，带中英文 Web 控制台。保号是其一个页面功能，不是整个项目。
- 值得借的保号逻辑（其「余额与保号」页，及 commit `feat(keepalive): keep a number alive, and say which ones are dying`）：
  - 一页看全：每条线路是否还在网、余额是否够、套餐到期时间、是否有什么在「保持它被使用」。
  - **按线路类型分策略**：预付费线路 = 定时发一条**真实计费短信**产生有效使用；套餐线路 = 不发短信，改为**监测余额是否够付下一周期费用**，不足时提醒。原话要点：免费查余额不算使用，不能替代两者 —— 这个「什么动作才算保号」的区分是核心 know-how。
  - 不在网关里的 SIM 单独列出：它们不能被自动保号，但恰恰是最容易闲置过期的，页面就展示它们的到期倒计时（旧版的激活后 3/2/1 天提醒因此被移除，统一并入保号页倒计时）。
  - 通知通道齐全：Webhook、Telegram、PushPlus、飞书/Lark，可按 SIM 线路路由、按事件自定义标题/正文模板。
- 技术栈（只写核实到的）：多组件自托管系统 —— Control 控制面 + 每 SIM 一个 Engine 容器 + WebUI（React/JSX，源码在 webui/src，含 Keepalive.jsx 视图）+ Asterisk/IMS、sing-box、lpac；宿主安装（systemd，ARM64 Debian/Ubuntu/Armbian）或 Docker Compose 全容器部署；管理端 HTTPS :8443 / :10443。
- 局限：重型硬件方案（要蜂窝模块常驻在线），与「网站 + 手机 App 提醒」的轻量定位不符；借它的保号策略分类即可，不要引入整套网关。

### B3. esp32-esim — liaopen123/esp32-esim（giffgaff 专用，最小硬件实现，周期算法可借）
- URL：https://github.com/liaopen123/esp32-esim
- 核实数据：Stars 6、Forks 3、仅 1 commit、0 releases；创建于 2026-06-30。代码量小、个人项目。
- License：**仓库根目录未见 LICENSE 文件，GitHub 仓库页也未标注许可证** —— 默认保留所有权利，只能看思路、不能直接抄代码。
- 做什么：ESP32-C3 + ML307C 一体板做的 giffgaff SIM 网关：收短信转发到 Bark + 邮箱，并自动保号。
- 值得借的算法/状态机（本次调研里对「周期怎么算」写得最细的）：
  - **保号周期 = 运营商规则留安全边际**：giffgaff 规则是约 6 个月内至少一次主动有效使用（仅收短信不算）；项目默认 `KEEP_ALIVE_INTERVAL_DAYS = 150` 天，从**激活日**起算，留约 1 个月人工处理余量；每次成功后从成功时间重新起算 150 天。字段：激活年月日、间隔天数，都在 config.h 可调。
  - **防重复发送的持久化状态机**：`IDLE -> SENDING -> IDLE(success) / UNKNOWN(ambiguous)`。发送前先把 SENDING 写进 NVS；只有同时收到 `+CMGS` 和 `OK` 才记成功；明确失败最多重试 3 次（间隔 6/24/72 小时）；回执超时或发送中途断电/重启进入 UNKNOWN，**UNKNOWN 禁止自动重发**并 Bark/邮件报警，须人工确认后用串口命令 `CLEAR_UNKNOWN` 解锁。通知失败只重试通知，绝不因此重发付费短信。
  - 管理页故意**不提供「立即发送保号短信」按钮**，防误触产生费用。
  - README 诚实声明：giffgaff 官方没保证「给自己发短信」一定算有效活动，设备只能确认模组发送成功，仍需人工核对账户活动记录。
- 技术栈：Arduino / ESP32-C3（Espressif Arduino Core 3.x）+ ML307C 蜂窝模组 AT 指令，NVS 持久化，Bark JSON POST + SMTPS 邮件（默认 QQ 邮箱 smtp.qq.com:465）通知，NTP 校时，局域网状态页（mDNS `giffgaff.local`）。

---

## C 组：通用续费/到期提醒（非 SIM 专用，借提醒通道与多规则设计时可看）

> A3 Kalends 本身就是这一类里最贴 SIM 的，已列在 A 组，不重复。以下两条只做补充参考，本次仅核实到目录/二手页面，未逐个打开 GitHub 仓库页核实 stars/license，引用前需再验：

- **SubsTracker — wangwangit/SubsTracker**：https://github.com/wangwangit/SubsTracker （据 CF Directory 二手页 https://cf.ubitools.com/repositories/substracker 描述）轻量订阅/续费追踪，跑在 Cloudflare Workers + KV；每订阅多条提醒规则（如提前 7/3/1 天 + 当天）、月/季/半年/年及农历、月末周期；通知通道多达 11 种（Telegram、Bark、ntfy、Gotify、企业微信、Resend 邮件、Server酱、PushPlus、NotifyX、WPUSH、自定义 Webhook），可限定发送时段。借鉴价值：**多提前量规则 + 多通道**的组合方式，正好补 Kalends 只有单一阈值的短板。许可证未核实。
- **wallos — ellite/Wallos**：订阅追踪品类里人气最高的自托管项目之一（PHP + SQLite，单容器，续费通知、多币种），但功能泛订阅、无 SIM 概念，本项目借鉴价值低于 Kalends/SubsTracker，此处仅作「品类存在大牌通用方案」的记录，不展开。

未发现值得列的纯「倒数日」仓库比上面更贴题 —— 通用 countdown-day App 普遍没有周期滚动、续费流水和多通道提醒，不如 A/C 组。

---

## 附录：保号套餐/规则预设的数据来源（非代码，建预设表时用）

以下数字来自公开文章/运营商帮助页的二手整理，**不是任何仓库的数据**，上线前应以运营商官方口径复核，且各省内容有差异、套餐可能随时调整，预设表务必做成可编辑数据而不是写死代码：

| 预设 | 规则口径（来源） | 建议提醒周期 |
|---|---|---|
| 中国移动 8 元自由选 | 月租 8 元，30 分钟通话或 100 MB 流量二选一（含来电显示）——什么值得买 2026-03 实测对比文 | 月付，无长周期保号动作概念；重点提醒是账单/增值业务清理 |
| 中国联通 8 元流量王 | 月租 8 元，30 分钟通话 + 200 MB 流量（部分地区 300 MB / 另有 5 元极简版）——同上 | 同上 |
| 中国电信 5 元无忧卡 | 月租 5 元，200 MB 流量（部分地区 8 元档），部分地区预付半年 30 元、部分省份不支持——同上 | 若半年付，周期设 6 个月提醒充值 |
| 国内号长期不用 | 文章口径：连续 6 个月无通信记录（无通话/无短信/无流量）运营商有权回收，建议每季度开机拨打/发短信一次 | 预设「每 90 天做一次主动使用」提醒（留边际） |
| giffgaff（英国） | 官方帮助口径：连续 6 个月无有效使用即停用且不可重新激活；有效动作 = 打电话/发短信彩信/用流量/充值购套餐，**只接收不算**；停用前约 1 个月、约 5 天各提醒一次；停用后 30 天内可申请 PAC 转号或退余额，逾期号码回收；最低充值 £10 —— chinaabroadguide.com 整理文 + B3 仓库 README 互相印证 | 周期 180 天，提醒/动作日设在 150 天（B3 的做法），或至少第 4–5 个月内动作 |
| Google Voice | ssnhd/googlevoice 教程仓库口径：每 3 个月主动使用一次可顺延 3 个月（互拨、拨打美国电话接通等）——https://github.com/ssnhd/googlevoice（教程仓，非工具代码） | 周期 90 天，提前约 2–3 周提醒 |

ClubSIM 等其他海外卡：本次未找到对应仓库或可靠的周期代码/数据，未收录，不要凭印象编预设。

---

## 给本项目的选型小结（只基于上面核实到的事实）

1. **数据模型抄 Kalends + SIMnook 的并集**：Kalends 的「单 next-due-date + 任意天数周期 + 按付款日起算/按计费日起算两种滚动方式 + 续费流水 ledger + 月末不漂移」，加上 SIMnook 的「消费记录决定有效期、字段级脱敏公开、94 运营商图标思路」。
2. **提醒可靠性抄三家的共识**：云端/服务器端提醒为主（SimJiang 的云端 TG/邮件、Kalends 的去重+停机补发+每日摘要、SIMnook 的同时间点去重与失败重试），手机本地闹钟为辅（Lumina 的 AlarmClock + 重启恢复 + 精确闹钟降级）。
3. **预设表自己建**：用附录口径做成可编辑 JSON/数据表（giffgaff 180 天规则/150 天动作、GV 90 天、国内 6 个月无使用回收/90 天动作、电信无忧卡半年付等），没有任何现成仓库数据可抄。
4. **许可证红线**：A2/A4/B1/B2 均为 GPL-3.0、A3 为 AGPL-3.0、B3 无许可证。若新站/App 要闭源或商用，只能借设计与数据模型、不能直接复制这些仓库的代码；要直接复用代码，优先考虑把成品做成同样开源，或另找 MIT 许可的通用提醒底座（本次未找到 MIT 的 SIM 专用仓库）。
5. **「提醒」与「自动保号」是两件事**：B 组证明自动发短信保号可行，但依赖卡常驻在线设备/手机且有费用与合规边界；本项目按用户需求做提醒即可，最多把 B1 的计划模型做成 App 端可选功能。
