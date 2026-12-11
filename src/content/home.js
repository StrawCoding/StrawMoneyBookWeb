/**
 * 首頁內容資料（文案、數據、功能卡片）。
 * 版面元件只負責呈現，文案調整集中在這裡。
 */

export const heroEntries = [
  { type: 'expense', title: '午餐 250', meta: '信用卡 · AI 解析完成', amount: '-NT$ 250' },
  { type: 'expense', title: '超商咖啡 65', meta: '手機條碼載具同步', amount: '-NT$ 65' },
  { type: 'expense', title: '專案代墊材料', meta: '標記待報銷', amount: '-NT$ 1,800' },
  { type: 'income', title: '報銷回款', meta: '代收抵扣後入帳', amount: '+NT$ 1,800' },
  { type: 'income', title: '副業請款完成', meta: '請款單自動結案', amount: '+NT$ 12,000' },
]

export const heroMetrics = [
  { label: '管理範圍', value: '10+ 金流場景', detail: '記帳、載具、共同帳本、預算、借貸、報銷、請款、存錢與備份整合' },
  { label: '輸入速度', value: '一句話入帳', detail: 'AI 解析金額、帳戶、分類與備註' },
  { label: '資料延續', value: '備份可還原', detail: '支援匯出、修復、WebDAV 與 Google Drive' },
]

export const productTracks = [
  {
    title: '更快完成輸入',
    description: '快速新增、AI 解析與發票載具一起處理，降低每天補帳的摩擦。',
  },
  {
    title: '分流並共同協作',
    description: '多帳本與共同帳本把個人、家庭、工作場景拆清楚，協作不混亂。',
  },
  {
    title: '長期追蹤與留存',
    description: '預算、借貸、報銷、請款與備份還原接成同一條可追蹤的管理路徑。',
  },
]

export const coreFeatures = [
  {
    key: 'quick-add',
    title: '快速新增',
    description: '金額、帳戶、分類、時間、備註、可報銷與附加金額一次完成。',
    previewTag: 'Quick Add',
    previewTitle: '一次完成「記帳 + 補充資訊」',
    previewDescription: '當下就把交易情境記完整，減少事後回補與漏記。',
    pills: ['備註', '可報銷', '附加金額'],
    rows: [
      { label: '交易型態', value: '支出 / 收入 / 轉帳 / 調整' },
      { label: '填寫節奏', value: '單一表單完成' },
      { label: '適用場景', value: '日常消費與臨時代墊' },
      { label: '目的', value: '降低漏記與誤記' },
    ],
  },
  {
    key: 'ai-input',
    title: '稻草 AI 記帳',
    description: '像輸入一句話一樣記帳，稻草 AI 會自動拆解成可入帳資料。',
    previewTag: 'AI Parsing',
    previewTitle: '稻草 AI 記帳可把自然語句直接解析成交易',
    previewDescription: '例如「午餐250信用卡牛肉麵」，可自動判斷金額、帳戶、分類與備註。',
    pills: ['多語輸入', '分類判斷', '減少重複備註'],
    rows: [
      { label: '輸入內容', value: '午餐250信用卡牛肉麵' },
      { label: '解析金額', value: 'NT$ 250' },
      { label: '解析帳戶', value: '信用卡' },
      { label: '解析分類', value: '餐飲支出' },
    ],
  },
  {
    key: 'invoice-carrier',
    title: '發票載具',
    description: '把手機條碼載具收進 App，讓消費與發票紀錄更容易接回帳務脈絡。',
    previewTag: 'Invoice Carrier',
    previewTitle: '載具不是獨立存在，而是回到記帳流程裡',
    previewDescription: '新增手機條碼或其他發票載具後，對帳時更容易回看消費來源，減少手動補資訊的成本。',
    pills: ['手機條碼', '消費回查', '發票脈絡'],
    rows: [
      { label: '支援用途', value: '新增與管理常用載具' },
      { label: '主要價值', value: '對帳與消費回查更完整' },
      { label: '搭配功能', value: '快速記帳 / 搜尋 / 分析' },
      { label: '適用情境', value: '日常發票整理與個人對帳' },
    ],
  },
  {
    key: 'ledgers',
    title: '多帳本設計',
    description: '生活、家庭、工作帳分開，資料不混雜。',
    previewTag: 'Ledger Context',
    previewTitle: '同一套功能，跟著帳本上下文一起切換',
    previewDescription: '不只首頁，連分析、借貸、報銷與備份都會使用同一帳本脈絡。',
    pills: ['個人', '家庭', '副業'],
    rows: [
      { label: '帳本切換', value: '個人 / 家庭 / 工作' },
      { label: '資料範圍', value: '互不混用' },
      { label: '報表分析', value: '各自獨立統計' },
      { label: '適合對象', value: '多身分、多用途使用者' },
    ],
  },
  {
    key: 'shared-ledger',
    title: '共同帳本',
    description: '和伴侶、家人、室友或夥伴一起記，同步掌握同一本帳。',
    previewTag: 'Shared Ledger',
    previewTitle: '共同生活或共同專案，不用再靠訊息對帳',
    previewDescription: '共用同一本帳後，每個人都能即時補上支出與收入，月底不必再回頭拼記憶。',
    pills: ['伴侶', '家庭', '室友', '專案夥伴'],
    rows: [
      { label: '協作方式', value: '邀請成員加入帳本' },
      { label: '可見範圍', value: '同帳本內同步更新' },
      { label: '搭配功能', value: '搜尋 / 分析 / 預算 / 流程追蹤' },
      { label: '適用場景', value: '家庭共用與多人分帳' },
    ],
  },
  {
    key: 'search',
    title: '高效率搜尋',
    description: '關鍵字搭配日期區間，快速回查任一筆交易。',
    previewTag: 'Search & Audit',
    previewTitle: '對帳、追蹤、回溯都更快',
    previewDescription: '可搜尋分類、帳戶、備註、金額與日期文字，適合回查異常支出。',
    pills: ['關鍵字', '日期區間', '多欄位命中'],
    rows: [
      { label: '查詢條件', value: '聚餐 + 2026/01/01 - 2026/01/31' },
      { label: '可搜欄位', value: '分類 / 帳戶 / 備註 / 金額 / 日期' },
      { label: '使用情境', value: '對帳與異常追蹤' },
      { label: '結果整理', value: '可接續報表匯出' },
    ],
  },
  {
    key: 'money-box',
    title: '存錢罐',
    description: '把先存起來的錢獨立管理，不混進日常可花餘額。',
    previewTag: 'Savings Space',
    previewTitle: '儲蓄有自己的空間，而不是塞進一般帳戶',
    previewDescription: '可設定目標金額、追蹤進度，並決定是否納入資產統計。',
    pills: ['目標進度', '可排除資產', '不限用途'],
    rows: [
      { label: '免費版', value: '1 個存錢罐' },
      { label: '會員版', value: '不限數量' },
      { label: '可執行', value: '存入 / 提取' },
      { label: '預設行為', value: '不計入資產' },
    ],
  },
]

export const insightItems = [
  {
    title: '按月份管理預算',
    description: '每月預算獨立檢視，知道這個月真正該控制的消費重點。',
  },
  {
    title: '分類層級執行狀況',
    description: '不只看總額，還能掌握哪些分類超支、哪些仍有空間。',
  },
  {
    title: '日均規則更貼近日常',
    description: '支援固定月額、平日 / 假日 / 自訂星期與指定日期的分類預算規則。',
  },
  {
    title: '收入 / 支出視角切換',
    description: '分析頁可切換區間與收支視角，搭配圓餅圖、占比與筆數快速讀懂金流。',
  },
]

export const sharedLedgerHighlights = ['成員邀請', '同步記錄', '共同檢視', '分工更清楚']

export const sharedLedgerRows = [
  { label: '建立方式', value: '新增共同帳本後邀請成員' },
  { label: '同步內容', value: '交易、分類脈絡與查詢結果' },
  { label: '適用對象', value: '伴侶 / 家庭 / 室友 / 專案夥伴' },
  { label: '協作價值', value: '減少重複回報與月底補帳' },
]

export const sharedLedgerChecklist = [
  '一起記錄共同支出，不用再把收據和轉帳紀錄散落在聊天室裡。',
  '同一本帳直接回看誰新增了什麼、什麼時候入帳，追蹤脈絡更完整。',
  '家庭採買、旅遊分攤、室友公共費用和共同專案支出都能用同一套邏輯管理。',
  '共同帳本和個人帳本分開並存，不會把自己的私人開銷混進共享資料。',
]

export const sharedLedgerBenefits = [
  {
    title: '共同生活更好對帳',
    highlight: '伴侶、家庭與室友不需要再等月底整理。',
    description: '誰先付款、誰補上紀錄、哪些費用屬於共同開銷，都能在同一本帳裡即時看見。',
  },
  {
    title: '共享資料但不混亂',
    highlight: '共同帳本與個人帳本並存，協作和隱私可以分開。',
    description: '私人收支留在自己的帳本，共同費用進共同帳本，分析與搜尋結果更乾淨。',
  },
  {
    title: '流程功能一起繼承',
    highlight: '不是只有共用記帳，連後續管理也能一起接上。',
    description: '共同帳本同樣能延伸到預算、搜尋、借貸與報銷等流程，不必為多人協作切到別的工具。',
  },
]

export const advancedFlows = [
  {
    chip: 'Lending Flow',
    title: '借貸管理',
    graphicTitle: '借出 / 借入 -> 還款 -> 狀態更新 -> 結束或作廢',
    description:
      '每筆借貸都能獨立追蹤借出、借入、還款與狀態，不再把欠款對象塞進備註裡硬記。',
    steps: ['建立借貸項目', '設定金額與對象', '記錄還款', '追蹤進行中 / 已結束 / 作廢'],
  },
  {
    chip: 'Reimbursement Flow',
    title: '報銷與請款',
    graphicTitle: '標記待報銷 -> 導入請款單 -> 完成請款 -> 自動同步狀態',
    description:
      '未報銷與已報銷分開管理，請款單可手動新增項目，也可導入報銷並在完成後同步更新。',
    steps: ['交易標記待報銷', '整理未報銷清單', '建立或導入請款單', '完成請款後同步結案'],
  },
  {
    chip: 'Offset Flow',
    title: '代收抵扣',
    graphicTitle: '先收到款項 -> 標記為代收 -> 報銷入帳時抵扣 -> 不計入可支配資產',
    description:
      '代收金額不計入預算、不進分析，也不算入可支配餘額，避免把暫收款誤判成真正收入。',
    steps: ['先收到但未核銷的款項', '標示為代收', '報銷入帳時自動抵扣', '帳戶額外顯示代收金額'],
  },
]

export const trustItems = [
  {
    title: '雲端備份',
    description: '支援 WebDAV 與 Google Drive appDataFolder，備份位置可控。',
  },
  {
    title: 'Google 自動恢復登入',
    description: '開啟 App 與回前景時可嘗試靜默恢復登入，優先沿用上次備份帳號。',
  },
  {
    title: '完整還原流程',
    description: '還原前可清空資料再匯入，還原後提供一致性檢查與修復提示。',
  },
  {
    title: 'CSV / PDF 匯出',
    description: '除了 CSV，也能直接輸出 PDF 報表，方便對帳、存檔與分享。',
  },
]

export const differentiationItems = ['多帳本', '共同帳本', '預算', '借貸', '報銷', '請款單', '發票載具', '存錢罐', 'AI 輸入', '備份還原']

export const audienceItems = [
  '想穩定維持每月記帳習慣的人',
  '想把家庭、個人與工作金流分開管理的人',
  '需要和伴侶、家人或室友共用一本帳的人',
  '常有代墊、報銷、請款情境的人',
  '想把發票載具和記帳流程整合的人',
  '有借貸往來、需要追蹤欠款對象的人',
  '想建立儲蓄目標、控制可支配資產的人',
  '需要定期對帳、匯出與備份的人',
]
