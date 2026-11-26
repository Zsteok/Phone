// BaoHaoCore - SIM keep-number (保号) reminder core logic
// Plain browser JS, no dependencies. Defines global BaoHaoCore.

var BaoHaoCore = (function () {
  // ========== PRESETS ==========
  // Common keep-number plans. cycle_days = max days between actions.
  // Notes are general guidance only; verify with carrier.
  var PRESETS = [
    {
      id: 'cmcc_8yuan',
      name_zh: '中国移动 8元保号套餐',
      name_en: 'China Mobile 8-yuan Keep-Number Plan',
      carrier: 'China Mobile',
      cycle_days: 30,
      action_zh: '发送短信/拨打电话/使用流量',
      action_en: 'Send SMS / make call / use data',
      note_zh: '8元自由选为月付套餐（月租8元）。号码回收规则另算：国内号码连续6个月无通信记录可能被回收，建议每90天主动发短信/打电话一次，不要只等月租扣费。',
      note_en: 'The 8-yuan plan is billed monthly. Number reclamation is separate: a mainland number unused for 6 straight months may be reclaimed — actively send an SMS or make a call at least every 90 days.'
    },
    {
      id: 'cn_longterm_90',
      name_zh: '国内号码长期保号 (90天主动使用)',
      name_en: 'Mainland China Number Long-Term Keep (use every 90 days)',
      carrier: 'China (any carrier)',
      cycle_days: 90,
      remind_days: 14,
      action_zh: '主动发一条短信或拨打一次电话（只接收不算）',
      action_en: 'Actively send an SMS or make a call (receiving does not count)',
      note_zh: '国内号码连续6个月无通信记录（无通话/无短信/无流量）运营商有权回收；每90天主动使用一次留有安全边际。',
      note_en: 'Mainland numbers with no communication record for 6 straight months may be reclaimed; using the number every 90 days leaves a safety margin.'
    },
    {
      id: 'cucc_keep',
      name_zh: '中国联通 保号套餐',
      name_en: 'China Unicom Keep-Number Plan',
      carrier: 'China Unicom',
      cycle_days: 30,
      action_zh: '发送短信/拨打电话/使用流量',
      action_en: 'Send SMS / make call / use data',
      note_zh: '如8元流量王为月付套餐。号码回收规则另算：连续6个月无通信记录可能被回收，建议每90天主动使用一次。',
      note_en: 'Plans like the 8-yuan plan are billed monthly. Reclamation is separate: 6 straight months with no communication record may trigger reclaim — use the number actively every 90 days.'
    },
    {
      id: 'ctcc_keep',
      name_zh: '中国电信 保号套餐',
      name_en: 'China Telecom Keep-Number Plan',
      carrier: 'China Telecom',
      cycle_days: 30,
      action_zh: '发送短信/拨打电话/使用流量',
      action_en: 'Send SMS / make call / use data',
      note_zh: '如5元无忧卡为月付套餐（部分地区可半年付30元，半年付可把周期改成180天）。号码连续6个月无通信记录可能被回收，建议每90天主动使用一次。',
      note_en: 'Plans like the 5-yuan Worry-Free card are monthly (some regions allow 30 yuan per half-year — then set the cycle to 180 days). Six months with no record may trigger reclaim; use it every 90 days.'
    },
    {
      id: 'giffgaff_uk',
      name_zh: 'giffgaff 英国 (180天)',
      name_en: 'giffgaff UK (180 days)',
      carrier: 'giffgaff',
      cycle_days: 180,
      remind_days: 30,
      action_zh: '发短信/打电话/用流量/充值',
      action_en: 'Send text / make call / use data / top up',
      note_zh: '官方规则：连续约6个月无有效使用即停用且不可重新激活；有效动作=打电话/发短信/用流量/充值，只接收不算。默认提前30天提醒，即约第150天就该动手。',
      note_en: 'Official rule: about 6 months with no qualifying use deactivates the number permanently. Qualifying use = call, text, data or top-up; receiving does not count. Default reminder is 30 days ahead, i.e. act around day 150.'
    },
    {
      id: 'google_voice',
      name_zh: 'Google Voice (90天)',
      name_en: 'Google Voice (90 days)',
      carrier: 'Google Voice',
      cycle_days: 90,
      remind_days: 14,
      action_zh: '主动拨打一次美国电话或发短信',
      action_en: 'Make an outbound US call or send a text',
      note_zh: '长期不主动使用可能被回收；每3个月主动使用一次可顺延。',
      note_en: 'Numbers unused for a long period may be reclaimed; using it actively every 3 months extends it.'
    },
    {
      id: 'clubsIM_hk',
      name_zh: 'ClubSIM 香港 (Club)',
      name_en: 'ClubSIM Hong Kong',
      carrier: 'ClubSIM',
      cycle_days: 180,
      action_zh: '发短信/打电话/用流量',
      action_en: 'Send SMS / make call / use data',
      note_zh: '未核实到统一的官方保号周期：180天为可编辑占位值，请按你的卡包装说明或 ClubSIM 官方条款确认后修改周期。',
      note_en: 'No single official keep-alive cycle could be verified: 180 days is an editable placeholder — check your SIM pack terms or ClubSIM official rules and adjust.'
    },
    {
      id: 'csl_hk',
      name_zh: 'csl 香港',
      name_en: 'csl Hong Kong',
      carrier: 'csl',
      cycle_days: 180,
      action_zh: '发短信/打电话/用流量/充值',
      action_en: 'Send SMS / make call / use data / top up',
      note_zh: '未核实到统一的官方保号周期：180天为可编辑占位值，csl 预付卡有效期一般跟充值金额挂钩，请按官方条款确认后修改周期。',
      note_en: 'No single official keep-alive cycle could be verified: 180 days is an editable placeholder — csl prepaid validity usually depends on top-up amount; check official terms and adjust.'
    },
    {
      id: 'vodafone_de',
      name_zh: 'Vodafone 德国 CallYa (90天)',
      name_en: 'Vodafone DE CallYa (90 days)',
      carrier: 'Vodafone DE',
      cycle_days: 90,
      remind_days: 14,
      action_zh: '打电话/发短信/充值（产生一次付费使用）',
      action_en: 'Make a chargeable call / send SMS / top up',
      note_zh: 'Vodafone 官方帮助口径：CallYa 超过90天未使用，Vodafone 可终止合同，会先发短信并给4周异议期，之后锁卡。按90天周期提醒最稳妥。',
      note_en: 'Per Vodafone help: if a CallYa SIM is unused for over 90 days Vodafone may terminate it, sending an SMS with a 4-week objection window before locking the card. A 90-day cycle is the safe setting.'
    },
    {
      id: 'one_nz',
      name_zh: 'One NZ 新西兰预付 (360天充值)',
      name_en: 'One NZ Prepaid (top up every 360 days)',
      carrier: 'One NZ',
      cycle_days: 360,
      remind_days: 30,
      action_zh: '充值一次（App/网页最低 NZ$10）',
      action_en: 'Top up once (min NZ$10 via app/website)',
      note_zh: 'One NZ 官方条款：预付余额自充值起360天有效；距上次充值满360天未再充值，账户变 inactive，号码与余额一并失去且无法恢复。',
      note_en: 'One NZ official terms: prepay credit expires 360 days after top-up; 360 days with no top-up makes the account inactive and the number and credit are lost permanently.'
    },
    {
      id: 'talkatone',
      name_zh: 'Talkatone (30天)',
      name_en: 'Talkatone (30 days)',
      carrier: 'Talkatone',
      cycle_days: 30,
      remind_days: 7,
      action_zh: '用 Talkatone 打一次外呼电话或发一条短信',
      action_en: 'Place an outbound call or send a text in Talkatone',
      note_zh: 'Talkatone 官方帮助：30天未打电话/发短信，会扣30积分保号；积分不足30则号码被停用回收（会先邮件通知）。订 Talkatone Plus 的号码不过期。',
      note_en: 'Talkatone official help: after 30 days without a call or text, 30 credits are debited to keep the number; with fewer than 30 credits the number is deactivated and returned (email notice first). Talkatone Plus numbers do not expire.'
    },
    {
      id: 'us_paygo',
      name_zh: '美式 PayGo (90天)',
      name_en: 'US PayGo Style (90 days)',
      carrier: 'Generic US MVNO',
      cycle_days: 90,
      action_zh: '充值/发短信/打电话/用流量',
      action_en: 'Top up / send SMS / make call / use data',
      note_zh: '多数美国预付费/运营商要求 90 天内有付费活动，否则账户余额清零且号码回收。',
      note_en: 'Most US prepaid/MVNOs require a chargeable event every 90 days; otherwise balance forfeited and number recycled.'
    },
    {
      id: 'custom',
      name_zh: '自定义 (30天)',
      name_en: 'Custom (30 days)',
      carrier: 'Custom',
      cycle_days: 30,
      action_zh: '按需设定',
      action_en: 'As needed',
      note_zh: '通用占位预设，请根据实际套餐规则修改周期天数与动作要求。',
      note_en: 'Generic placeholder; adjust cycle_days and action to match your actual plan rules.'
    }
  ];

  // ========== UTILITY FUNCTIONS ==========

  // Parse 'YYYY-MM-DD' to Date at local midnight. Returns null if invalid.
  function parseDate(str) {
    if (!str || typeof str !== 'string') return null;
    var m = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return null;
    var y = parseInt(m[1], 10), mo = parseInt(m[2], 10) - 1, d = parseInt(m[3], 10);
    var dt = new Date(y, mo, d);
    // Validate no rollover (e.g., 2023-02-30 -> 2023-03-02)
    if (dt.getFullYear() !== y || dt.getMonth() !== mo || dt.getDate() !== d) return null;
    return dt;
  }

  // Format Date as 'YYYY-MM-DD' (local).
  function fmtDate(date) {
    if (!(date instanceof Date) || isNaN(date.getTime())) return '';
    var y = date.getFullYear();
    var m = ('0' + (date.getMonth() + 1)).slice(-2);
    var d = ('0' + date.getDate()).slice(-2);
    return y + '-' + m + '-' + d;
  }

  // Add n days to a Date (mutates and returns same Date).
  function addDays(date, n) {
    date.setDate(date.getDate() + n);
    return date;
  }

  // ========== CORE LOGIC ==========

  // card: { last_action_date: 'YYYY-MM-DD', cycle_days: int, remind_days: int }
  // todayStr: 'YYYY-MM-DD'
  // Returns { deadline, days_left, state, remind_date }
  function computeStatus(card, todayStr) {
    var today = parseDate(todayStr);
    var last = parseDate(card.last_action_date);
    var cycle = parseInt(card.cycle_days, 10);
    var remind = parseInt(card.remind_days, 10);

    if (!today || !last || isNaN(cycle) || cycle <= 0 || isNaN(remind) || remind < 0) {
      return {
        deadline: '',
        days_left: 0,
        state: 'invalid',
        remind_date: ''
      };
    }

    var deadline = new Date(last.getTime());
    addDays(deadline, cycle);
    var deadlineStr = fmtDate(deadline);

    var remindDate = new Date(deadline.getTime());
    addDays(remindDate, -remind);
    var remindDateStr = fmtDate(remindDate);

    // days_left = deadline - today (in days)
    var diffMs = deadline.getTime() - today.getTime();
    var daysLeft = Math.floor(diffMs / 86400000);

    var state;
    if (daysLeft < 0) state = 'overdue';
    else if (daysLeft <= remind) state = 'soon';
    else state = 'ok';

    return {
      deadline: deadlineStr,
      days_left: daysLeft,
      state: state,
      remind_date: remindDateStr
    };
  }

  // Compute new deadline after a keep-alive action done on doneDateStr.
  // Returns 'YYYY-MM-DD' or '' if invalid.
  function nextDeadlineAfterDone(card, doneDateStr) {
    var done = parseDate(doneDateStr);
    var cycle = parseInt(card.cycle_days, 10);
    if (!done || isNaN(cycle) || cycle <= 0) return '';
    var next = new Date(done.getTime());
    addDays(next, cycle);
    return fmtDate(next);
  }

  // ========== PUBLIC API ==========
  return {
    PRESETS: PRESETS,
    parseDate: parseDate,
    fmtDate: fmtDate,
    addDays: addDays,
    computeStatus: computeStatus,
    nextDeadlineAfterDone: nextDeadlineAfterDone
  };
})();

// Export for Node/CommonJS if needed (no-op in browser)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = BaoHaoCore;
}