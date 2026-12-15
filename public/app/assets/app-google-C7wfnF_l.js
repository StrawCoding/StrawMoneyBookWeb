const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/wear-sync-epoch.service-CksO_YW_.js","assets/vendor-sqlite-DBXcMGql.js","assets/app-membership-JiNSvqcK.js","assets/app-i18n-C4OtvlG9.js","assets/vendor-C9w5J0Kb.js"])))=>i.map(i=>d[i]);
import{C as A,S as Zn,d as Sa,_ as Qn,a as er,r as en,D as Cn,F as Ra}from"./vendor-sqlite-DBXcMGql.js";import{a as ba,g as Un}from"./app-membership-JiNSvqcK.js";import{t as L}from"./app-i18n-C4OtvlG9.js";import{S as Ue}from"./vendor-C9w5J0Kb.js";const ya="straw.recovery_backup.v1",_e="backups",Da=1,hn=40,ae=Object.freeze({INDEXEDDB:"indexeddb",FILESYSTEM:"filesystem",TEST:"test"}),Ia=new Set(Object.values(ae));function Ca(){return typeof indexedDB>"u"||!indexedDB?null:new Promise((e,t)=>{const n=indexedDB.open(ya,Da);n.onerror=()=>t(n.error||new Error("indexedDB open failed")),n.onupgradeneeded=()=>{const a=n.result;a.objectStoreNames.contains(_e)||a.createObjectStore(_e,{keyPath:"backupId"})},n.onsuccess=()=>e(n.result)})}async function tn(e){const t=await Ca();if(!t)return null;try{return await e(t)}finally{try{t.close()}catch{}}}async function Ua(e){return await tn(async n=>(await new Promise((a,r)=>{const i=n.transaction(_e,"readwrite");i.oncomplete=()=>a(),i.onerror=()=>r(i.error||new Error("indexedDB put failed")),i.objectStore(_e).put(e)}),!0)).catch(()=>!1)===!0}async function tr(e){return tn(async t=>new Promise((n,a)=>{const r=t.transaction(_e,"readonly");r.onerror=()=>a(r.error||new Error("indexedDB get failed"));const i=r.objectStore(_e).get(e);i.onsuccess=()=>n(i.result||null),i.onerror=()=>a(i.error||new Error("indexedDB get failed"))})).catch(()=>null)}async function ha(){const e=await tn(async t=>new Promise((n,a)=>{const r=t.transaction(_e,"readonly");r.onerror=()=>a(r.error||new Error("indexedDB getAll failed"));const i=r.objectStore(_e).getAll();i.onsuccess=()=>n(Array.isArray(i.result)?i.result:[]),i.onerror=()=>a(i.error||new Error("indexedDB getAll failed"))})).catch(()=>null);return Array.isArray(e)?e:[]}function wa(e){return`recovery_${String(e).replace(/[^\w.-]+/g,"_").slice(0,40)||"wipe"}_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}function nr(e){return typeof TextEncoder<"u"?new TextEncoder().encode(e).byteLength:String(e||"").length}function va(e,t){if(!e||typeof e!="object")return null;const n=String(e.backupId||"").trim(),a=Number(e.byteLength)||0;return!n||!(a>0)?null:{backupId:n,purpose:String(e.purpose||"").trim(),at:String(e.at||"").trim(),byteLength:a,filename:String(e.filename||"").trim(),source:String(e.source||"").trim(),storage:String(t||e.storage||ae.INDEXEDDB).trim(),hasPayload:!!e.jsonText}}function rr(e){if(!e||typeof e!="object"||e.verified!==!0||!(Number(e.byteLength)>0)||!String(e.backupId||"").trim())return!1;const t=String(e.storage||"").trim();return!!Ia.has(t)}async function ka(e={}){const t=String(e.purpose||"wipe").trim()||"wipe",n=e.data;if(!n||typeof n!="object")throw new Error("recovery backup export payload missing");let a="";try{a=JSON.stringify(n)}catch(d){throw new Error(`recovery backup serialize failed: ${d?.message||d}`)}const r=nr(a);if(!(r>2))throw new Error("recovery backup payload empty");const i=wa(t),o=new Date().toISOString(),s={backupId:i,purpose:t,at:o,byteLength:r,jsonText:a,source:String(e.source||"").trim(),filename:String(e.filename||"").trim()};if(await Ua(s)){const d=await tr(i);if(d?.backupId===i&&Number(d.byteLength)>0&&d.jsonText)return{verified:!0,backupId:i,purpose:t,at:o,byteLength:r,storage:ae.INDEXEDDB,filename:s.filename}}if(typeof e.persistToFilesystem=="function")try{const d=await e.persistToFilesystem({backupId:i,purpose:t,at:o,byteLength:r,jsonText:a,filename:s.filename,data:n});if(d?.verified===!0&&String(d.backupId||i)===i&&Number(d.byteLength||r)>0&&String(d.storage||"")===ae.FILESYSTEM)return{verified:!0,backupId:i,purpose:t,at:o,byteLength:r,storage:ae.FILESYSTEM,filename:s.filename,location:String(d.location||"").trim()}}catch{}throw new Error("recovery backup durable persist failed (memory is not durable proof)")}async function Xa(e){const t=String(e||"").trim();return t?tr(t):null}async function rc(e={}){const t=Math.max(1,Math.min(hn,Number(e.limit)||hn));let n=[];return n=await ha(),(Array.isArray(n)?n:[]).map(r=>va(r,r?.storage||ae.INDEXEDDB)).filter(Boolean).sort((r,i)=>String(i.at).localeCompare(String(r.at))).slice(0,t)}async function ac(e){const t=await Xa(e),n=String(t?.jsonText||"");if(!t?.backupId||!(Number(t.byteLength)>0)||!n)throw new Error("recovery backup record missing or empty");return{backupId:t.backupId,purpose:String(t.purpose||""),at:String(t.at||""),byteLength:Number(t.byteLength)||nr(n),filename:String(t.filename||`${t.backupId}.json`),jsonText:n}}async function ic(e={}){const t=e.exportAllLedgersJson;if(typeof t!="function")throw new Error("recovery backup exporter missing");const n=String(e.purpose||"wipe").trim()||"wipe",a=String(e.filename||"").trim()||`strawmoneybook-recovery-before-${n}-${new Date().toISOString().replace(/[:.]/g,"-")}.json`,r=await t();let i=e.persistToFilesystem;!i&&typeof e.saveJsonFileToDevice=="function"&&(i=async({filename:s,data:c,backupId:d,byteLength:E})=>{const u=await e.saveJsonFileToDevice(s,c,{category:e.category||"recovery"});return u?.saved&&u.location?{verified:!0,backupId:d,byteLength:E,storage:ae.FILESYSTEM,location:u.location}:null});const o=await ka({purpose:n,data:r,source:e.source,filename:a,persistToFilesystem:i});if(typeof e.saveJsonFileToDevice=="function"&&o.storage!==ae.FILESYSTEM)try{const s=await e.saveJsonFileToDevice(a,r,{category:e.category||"recovery"});!(s?.saved&&s.location)&&typeof e.downloadJsonFile=="function"&&e.downloadJsonFile(a,r),s?.saved&&s.location&&typeof e.onDeviceSaved=="function"&&e.onDeviceSaved(s)}catch{if(typeof e.downloadJsonFile=="function")try{e.downloadJsonFile(a,r)}catch{}}else if(o.storage===ae.FILESYSTEM&&typeof e.onDeviceSaved=="function")e.onDeviceSaved({saved:!0,location:o.location});else if(typeof e.downloadJsonFile=="function")try{e.downloadJsonFile(a,r)}catch{}if(!rr(o))throw new Error("recovery backup proof invalid after persist");return o}const Fa=`PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS ledgers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  currency_code TEXT NOT NULL DEFAULT 'TWD',
  timezone TEXT NOT NULL DEFAULT 'Asia/Taipei',
  color TEXT,
  icon TEXT,
  is_archived INTEGER NOT NULL DEFAULT 0 CHECK (is_archived IN (0,1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT
);

CREATE TABLE IF NOT EXISTS account_groups (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('cash','bank','ewallet','credit_card','other')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_archived INTEGER NOT NULL DEFAULT 0 CHECK (is_archived IN (0,1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS accounts (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  group_id TEXT NOT NULL,
  name TEXT NOT NULL,
  account_type TEXT NOT NULL DEFAULT 'asset' CHECK (account_type IN ('asset','liability')),
  account_kind TEXT NOT NULL DEFAULT 'cash' CHECK (account_kind IN ('cash','credit')),
  allow_negative INTEGER NOT NULL DEFAULT 0 CHECK (allow_negative IN (0,1)),
  opening_balance_minor INTEGER NOT NULL DEFAULT 0,
  currency_code TEXT NOT NULL DEFAULT 'TWD',
  icon TEXT DEFAULT 'fa-solid fa-wallet',
  credit_limit_minor INTEGER NOT NULL DEFAULT 0,
  repayment_reminder_day INTEGER CHECK (repayment_reminder_day IS NULL OR (repayment_reminder_day >= 1 AND repayment_reminder_day <= 31)),
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_archived INTEGER NOT NULL DEFAULT 0 CHECK (is_archived IN (0,1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, group_id) REFERENCES account_groups(ledger_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS category_groups (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  name TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('expense','income','both')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_archived INTEGER NOT NULL DEFAULT 0 CHECK (is_archived IN (0,1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS categories (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  group_id TEXT NOT NULL,
  name TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('expense','income','both')),
  icon TEXT DEFAULT 'fa-solid fa-tag',
  is_budgetable INTEGER NOT NULL DEFAULT 1 CHECK (is_budgetable IN (0,1)),
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_archived INTEGER NOT NULL DEFAULT 0 CHECK (is_archived IN (0,1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, group_id) REFERENCES category_groups(ledger_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS transactions (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('expense','income','adjustment','transfer')),
  transfer_group_id TEXT,
  account_id TEXT NOT NULL,
  peer_account_id TEXT,
  category_id TEXT,
  amount_minor INTEGER NOT NULL,
  occurred_at TEXT NOT NULL,
  note TEXT,
  location TEXT,
  tags_json TEXT,
  origin_type TEXT NOT NULL DEFAULT 'manual' CHECK (origin_type IN ('manual','loan_payment','reimbursement','import','recurring','refund')),
  external_ref_id TEXT,
  idempotency_key TEXT,
  include_in_budget INTEGER NOT NULL DEFAULT 1 CHECK (include_in_budget IN (0,1)),
  include_in_analysis INTEGER NOT NULL DEFAULT 1 CHECK (include_in_analysis IN (0,1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, account_id) REFERENCES accounts(ledger_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (ledger_id, peer_account_id) REFERENCES accounts(ledger_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (ledger_id, category_id) REFERENCES categories(ledger_id, id) ON DELETE RESTRICT,
  CHECK (amount_minor IS NOT NULL)
);

CREATE TABLE IF NOT EXISTS transaction_attachments (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  transaction_id TEXT NOT NULL,
  file_uri TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  checksum TEXT,
  created_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, transaction_id) REFERENCES transactions(ledger_id, id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS counterparties (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  name TEXT NOT NULL,
  contact_json TEXT,
  note TEXT,
  is_archived INTEGER NOT NULL DEFAULT 0 CHECK (is_archived IN (0,1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS loans (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  counterparty_id TEXT NOT NULL,
  direction TEXT NOT NULL CHECK (direction IN ('lend','borrow')),
  principal_minor INTEGER NOT NULL CHECK (principal_minor > 0),
  interest_rule_json TEXT,
  start_date TEXT NOT NULL,
  due_date TEXT,
  status TEXT NOT NULL CHECK (status IN ('active','partial','settled','void')),
  settled_at TEXT,
  note TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, counterparty_id) REFERENCES counterparties(ledger_id, id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS loan_payments (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  loan_id TEXT NOT NULL,
  account_id TEXT NOT NULL,
  paid_at TEXT NOT NULL,
  amount_minor INTEGER NOT NULL CHECK (amount_minor > 0),
  principal_component_minor INTEGER,
  interest_component_minor INTEGER,
  generated_tx_id TEXT,
  generated_interest_tx_id TEXT,
  note TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, loan_id) REFERENCES loans(ledger_id, id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, account_id) REFERENCES accounts(ledger_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (ledger_id, generated_tx_id) REFERENCES transactions(ledger_id, id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS reimbursements (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  title TEXT NOT NULL,
  counterparty_id TEXT,
  status TEXT NOT NULL CHECK (status IN ('draft','submitted','in_review','approved','paid','rejected')),
  submitted_at TEXT,
  approved_at TEXT,
  paid_at TEXT,
  paid_tx_id TEXT,
  total_minor INTEGER NOT NULL DEFAULT 0,
  note TEXT,
  idempotency_key TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, counterparty_id) REFERENCES counterparties(ledger_id, id) ON DELETE SET NULL,
  FOREIGN KEY (ledger_id, paid_tx_id) REFERENCES transactions(ledger_id, id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS reimbursement_items (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  reimbursement_id TEXT NOT NULL,
  source_type TEXT NOT NULL CHECK (source_type IN ('transaction','manual','advance')),
  transaction_id TEXT,
  category_id TEXT,
  account_id TEXT,
  description TEXT,
  amount_minor INTEGER NOT NULL CHECK (amount_minor > 0),
  occurred_at TEXT NOT NULL,
  attachment_uri TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, reimbursement_id) REFERENCES reimbursements(ledger_id, id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, transaction_id) REFERENCES transactions(ledger_id, id) ON DELETE SET NULL,
  FOREIGN KEY (ledger_id, category_id) REFERENCES categories(ledger_id, id) ON DELETE SET NULL,
  FOREIGN KEY (ledger_id, account_id) REFERENCES accounts(ledger_id, id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS budgets (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  month_key TEXT NOT NULL,
  name TEXT,
  include_transfers INTEGER NOT NULL DEFAULT 0 CHECK (include_transfers IN (0,1)),
  include_loan_repayments INTEGER NOT NULL DEFAULT 0 CHECK (include_loan_repayments IN (0,1)),
  include_reimbursed_expenses INTEGER NOT NULL DEFAULT 0 CHECK (include_reimbursed_expenses IN (0,1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE,
  UNIQUE (ledger_id, month_key)
);

CREATE TABLE IF NOT EXISTS budget_items (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  budget_id TEXT NOT NULL,
  scope_type TEXT NOT NULL CHECK (scope_type IN ('category','group')),
  category_id TEXT,
  category_group_id TEXT,
  amount_minor INTEGER NOT NULL CHECK (amount_minor >= 0),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, budget_id) REFERENCES budgets(ledger_id, id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, category_id) REFERENCES categories(ledger_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (ledger_id, category_group_id) REFERENCES category_groups(ledger_id, id) ON DELETE RESTRICT,
  CHECK (
    (scope_type='category' AND category_id IS NOT NULL AND category_group_id IS NULL) OR
    (scope_type='group' AND category_id IS NULL AND category_group_id IS NOT NULL)
  )
);

CREATE TABLE IF NOT EXISTS app_settings (
  ledger_id TEXT NOT NULL,
  key TEXT NOT NULL,
  value_json TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, key),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS deleted_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ledger_id TEXT NOT NULL,
  table_name TEXT NOT NULL,
  row_pk TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  deleted_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_accounts_group ON accounts(ledger_id, group_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_accounts_archived ON accounts(ledger_id, is_archived);

CREATE INDEX IF NOT EXISTS idx_categories_group ON categories(ledger_id, group_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_categories_archived ON categories(ledger_id, is_archived);

CREATE INDEX IF NOT EXISTS idx_tx_date ON transactions(ledger_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_tx_account_date ON transactions(ledger_id, account_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_tx_category_date ON transactions(ledger_id, category_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_tx_transfer_group ON transactions(ledger_id, transfer_group_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_tx_idempotency ON transactions(ledger_id, idempotency_key) WHERE idempotency_key IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_loans_status ON loans(ledger_id, status, start_date DESC);
CREATE INDEX IF NOT EXISTS idx_loan_payments_loan_date ON loan_payments(ledger_id, loan_id, paid_at DESC);

CREATE INDEX IF NOT EXISTS idx_reimburse_status ON reimbursements(ledger_id, status, updated_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_reimburse_idempotency ON reimbursements(ledger_id, idempotency_key) WHERE idempotency_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_reimburse_items_claim ON reimbursement_items(ledger_id, reimbursement_id);

CREATE INDEX IF NOT EXISTS idx_budget_month ON budgets(ledger_id, month_key);
CREATE INDEX IF NOT EXISTS idx_budget_items_budget ON budget_items(ledger_id, budget_id, sort_order);
`,Ma=`ALTER TABLE transactions ADD COLUMN is_reimbursable INTEGER NOT NULL DEFAULT 0 CHECK (is_reimbursable IN (0,1));
ALTER TABLE transactions ADD COLUMN reimbursement_state TEXT NOT NULL DEFAULT 'none' CHECK (reimbursement_state IN ('none','pending','reimbursed'));
ALTER TABLE transactions ADD COLUMN reimbursed_at TEXT;

CREATE INDEX IF NOT EXISTS idx_tx_reimbursement_state ON transactions(ledger_id, is_reimbursable, reimbursement_state, occurred_at DESC);
`,Ba=`ALTER TABLE transactions ADD COLUMN include_in_budget INTEGER NOT NULL DEFAULT 1 CHECK (include_in_budget IN (0,1));
ALTER TABLE transactions ADD COLUMN include_in_analysis INTEGER NOT NULL DEFAULT 1 CHECK (include_in_analysis IN (0,1));

UPDATE transactions
SET include_in_budget = COALESCE(include_in_budget, 1),
    include_in_analysis = COALESCE(include_in_analysis, 1);

UPDATE transactions
SET include_in_budget = 0,
    include_in_analysis = 0
WHERE origin_type = 'reimbursement';
`,xa=`ALTER TABLE accounts ADD COLUMN icon TEXT DEFAULT 'fa-solid fa-wallet';

ALTER TABLE categories ADD COLUMN icon TEXT DEFAULT 'fa-solid fa-tag';
`,Ga=`UPDATE accounts
SET icon = 'fa-solid fa-wallet'
WHERE icon IS NULL OR TRIM(icon) = '';

UPDATE categories
SET icon = CASE
  WHEN name LIKE '%飲食%' THEN 'fa-solid fa-utensils'
  WHEN kind = 'income' THEN 'fa-solid fa-sack-dollar'
  ELSE 'fa-solid fa-tag'
END
WHERE icon IS NULL OR TRIM(icon) = '';
`,Pa=`ALTER TABLE ledgers ADD COLUMN sort_order INTEGER NOT NULL DEFAULT 0;

UPDATE ledgers AS l
SET sort_order = (
  SELECT COUNT(*)
  FROM ledgers AS l2
  WHERE COALESCE(l2.created_at, '') < COALESCE(l.created_at, '')
     OR (
       COALESCE(l2.created_at, '') = COALESCE(l.created_at, '')
       AND l2.id <= l.id
     )
) - 1
WHERE l.deleted_at IS NULL;
`,ja=`-- Remove legacy sample transaction "飲食 300" if it is the only transaction in the ledger.
-- This avoids deleting real user data that may also be food expenses.
WITH single_tx_ledger AS (
  SELECT ledger_id
  FROM transactions
  WHERE deleted_at IS NULL
  GROUP BY ledger_id
  HAVING COUNT(*) = 1
),
sample_tx AS (
  SELECT t.ledger_id, t.id
  FROM transactions t
  LEFT JOIN categories c
    ON c.ledger_id = t.ledger_id
   AND c.id = t.category_id
  LEFT JOIN accounts a
    ON a.ledger_id = t.ledger_id
   AND a.id = t.account_id
  WHERE t.deleted_at IS NULL
    AND t.type = 'expense'
    AND t.amount_minor = -30000
    AND t.ledger_id IN (SELECT ledger_id FROM single_tx_ledger)
    AND (
      c.name IN ('飲食', '早餐')
      OR a.name = '錢包'
    )
)
UPDATE transactions
SET deleted_at = strftime('%Y-%m-%dT%H:%M:%fZ','now'),
    updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now')
WHERE (ledger_id, id) IN (SELECT ledger_id, id FROM sample_tx);
`,Ha=`CREATE TABLE IF NOT EXISTS bank_connections (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  provider TEXT NOT NULL,
  provider_connection_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','revoked','error')),
  user_label TEXT,
  last_sync_at TEXT,
  sync_cursor TEXT,
  last_sync_status TEXT NOT NULL DEFAULT 'idle' CHECK (last_sync_status IN ('idle','ok','error')),
  last_error TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE,
  UNIQUE (ledger_id, provider, provider_connection_id)
);

CREATE TABLE IF NOT EXISTS bank_accounts (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  connection_id TEXT NOT NULL,
  provider_account_id TEXT NOT NULL,
  account_mask TEXT,
  account_name TEXT NOT NULL,
  account_type TEXT,
  currency TEXT NOT NULL DEFAULT 'TWD',
  enabled INTEGER NOT NULL DEFAULT 1 CHECK (enabled IN (0,1)),
  user_label TEXT,
  mapped_account_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, connection_id) REFERENCES bank_connections(ledger_id, id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, mapped_account_id) REFERENCES accounts(ledger_id, id) ON DELETE SET NULL,
  UNIQUE (ledger_id, connection_id, provider_account_id)
);

CREATE TABLE IF NOT EXISTS bank_transactions (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  connection_id TEXT NOT NULL,
  bank_account_id TEXT NOT NULL,
  provider_transaction_id TEXT NOT NULL,
  posted_at TEXT NOT NULL,
  amount_minor INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'TWD',
  description TEXT,
  merchant TEXT,
  status TEXT NOT NULL DEFAULT 'posted' CHECK (status IN ('pending','posted','reversed')),
  seen_in_app INTEGER NOT NULL DEFAULT 0 CHECK (seen_in_app IN (0,1)),
  imported INTEGER NOT NULL DEFAULT 0 CHECK (imported IN (0,1)),
  imported_txn_id TEXT,
  raw_json TEXT,
  first_seen_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, connection_id) REFERENCES bank_connections(ledger_id, id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, bank_account_id) REFERENCES bank_accounts(ledger_id, id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, imported_txn_id) REFERENCES transactions(ledger_id, id) ON DELETE SET NULL,
  UNIQUE (ledger_id, bank_account_id, provider_transaction_id)
);

CREATE TABLE IF NOT EXISTS bank_sync_rules (
  ledger_id TEXT NOT NULL,
  connection_id TEXT NOT NULL,
  direction TEXT NOT NULL DEFAULT 'all' CHECK (direction IN ('all','income','expense')),
  exclude_keywords_json TEXT NOT NULL DEFAULT '[]',
  min_amount_minor INTEGER NOT NULL DEFAULT 0 CHECK (min_amount_minor >= 0),
  include_pending INTEGER NOT NULL DEFAULT 0 CHECK (include_pending IN (0,1)),
  lookback_days INTEGER NOT NULL DEFAULT 3 CHECK (lookback_days >= 0 AND lookback_days <= 30),
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, connection_id),
  FOREIGN KEY (ledger_id, connection_id) REFERENCES bank_connections(ledger_id, id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_bank_connections_status
ON bank_connections(ledger_id, status, updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_bank_accounts_connection_enabled
ON bank_accounts(ledger_id, connection_id, enabled, updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_bank_tx_posted_at
ON bank_transactions(ledger_id, posted_at DESC);

CREATE INDEX IF NOT EXISTS idx_bank_tx_imported
ON bank_transactions(ledger_id, imported, posted_at DESC);

CREATE INDEX IF NOT EXISTS idx_bank_tx_seen
ON bank_transactions(ledger_id, seen_in_app, posted_at DESC);

CREATE INDEX IF NOT EXISTS idx_bank_tx_status
ON bank_transactions(ledger_id, status, posted_at DESC);
`,Ka=`-- smb296: rebuild transactions under PRAGMA foreign_keys=ON.
-- Composite child FKs use ON DELETE SET NULL / CASCADE; disabling foreign_keys is forbidden.
-- Detach nullable refs + backup/delete CASCADE children, rebuild parent, then restore.
PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS transactions_new;
DROP TABLE IF EXISTS _mig009_bak_tx_att;
DROP TABLE IF EXISTS _mig009_bak_loan_gen;
DROP TABLE IF EXISTS _mig009_bak_reimb_paid;
DROP TABLE IF EXISTS _mig009_bak_reimb_item_tx;
DROP TABLE IF EXISTS _mig009_bak_bank_imported;

CREATE TABLE _mig009_bak_tx_att AS SELECT * FROM transaction_attachments;
CREATE TABLE _mig009_bak_loan_gen AS
  SELECT ledger_id, id, generated_tx_id FROM loan_payments WHERE generated_tx_id IS NOT NULL;
CREATE TABLE _mig009_bak_reimb_paid AS
  SELECT ledger_id, id, paid_tx_id FROM reimbursements WHERE paid_tx_id IS NOT NULL;
CREATE TABLE _mig009_bak_reimb_item_tx AS
  SELECT ledger_id, id, transaction_id FROM reimbursement_items WHERE transaction_id IS NOT NULL;
CREATE TABLE _mig009_bak_bank_imported AS
  SELECT ledger_id, id, imported_txn_id FROM bank_transactions WHERE imported_txn_id IS NOT NULL;

UPDATE loan_payments SET generated_tx_id = NULL WHERE generated_tx_id IS NOT NULL;
UPDATE reimbursements SET paid_tx_id = NULL WHERE paid_tx_id IS NOT NULL;
UPDATE reimbursement_items SET transaction_id = NULL WHERE transaction_id IS NOT NULL;
UPDATE bank_transactions SET imported_txn_id = NULL WHERE imported_txn_id IS NOT NULL;
DELETE FROM transaction_attachments;

CREATE TABLE IF NOT EXISTS transactions_new (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('expense','income','adjustment','transfer')),
  transfer_group_id TEXT,
  account_id TEXT NOT NULL,
  peer_account_id TEXT,
  category_id TEXT,
  amount_minor INTEGER NOT NULL,
  occurred_at TEXT NOT NULL,
  note TEXT,
  location TEXT,
  tags_json TEXT,
  origin_type TEXT NOT NULL DEFAULT 'manual' CHECK (origin_type IN ('manual','loan_payment','reimbursement','import','recurring','refund')),
  external_ref_id TEXT,
  idempotency_key TEXT,
  include_in_budget INTEGER NOT NULL DEFAULT 1 CHECK (include_in_budget IN (0,1)),
  include_in_analysis INTEGER NOT NULL DEFAULT 1 CHECK (include_in_analysis IN (0,1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  is_reimbursable INTEGER NOT NULL DEFAULT 0 CHECK (is_reimbursable IN (0,1)),
  reimbursement_state TEXT NOT NULL DEFAULT 'none' CHECK (reimbursement_state IN ('none','pending','reimbursed')),
  reimbursed_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, account_id) REFERENCES accounts(ledger_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (ledger_id, peer_account_id) REFERENCES accounts(ledger_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (ledger_id, category_id) REFERENCES categories(ledger_id, id) ON DELETE RESTRICT
);

INSERT INTO transactions_new (
  ledger_id,
  id,
  type,
  transfer_group_id,
  account_id,
  peer_account_id,
  category_id,
  amount_minor,
  occurred_at,
  note,
  location,
  tags_json,
  origin_type,
  external_ref_id,
  idempotency_key,
  include_in_budget,
  include_in_analysis,
  created_at,
  updated_at,
  deleted_at,
  is_reimbursable,
  reimbursement_state,
  reimbursed_at
)
SELECT
  ledger_id,
  id,
  type,
  transfer_group_id,
  account_id,
  peer_account_id,
  category_id,
  amount_minor,
  occurred_at,
  note,
  location,
  tags_json,
  origin_type,
  external_ref_id,
  idempotency_key,
  include_in_budget,
  include_in_analysis,
  created_at,
  updated_at,
  deleted_at,
  COALESCE(is_reimbursable, 0),
  COALESCE(reimbursement_state, 'none'),
  reimbursed_at
FROM transactions;

DROP TABLE transactions;
ALTER TABLE transactions_new RENAME TO transactions;

CREATE INDEX IF NOT EXISTS idx_tx_date ON transactions(ledger_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_tx_account_date ON transactions(ledger_id, account_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_tx_category_date ON transactions(ledger_id, category_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_tx_transfer_group ON transactions(ledger_id, transfer_group_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_tx_idempotency ON transactions(ledger_id, idempotency_key) WHERE idempotency_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_tx_reimbursement_state ON transactions(ledger_id, is_reimbursable, reimbursement_state, occurred_at DESC);

INSERT INTO transaction_attachments SELECT * FROM _mig009_bak_tx_att;

UPDATE loan_payments
SET generated_tx_id = (
  SELECT b.generated_tx_id FROM _mig009_bak_loan_gen b
  WHERE b.ledger_id = loan_payments.ledger_id AND b.id = loan_payments.id
)
WHERE EXISTS (
  SELECT 1 FROM _mig009_bak_loan_gen b
  WHERE b.ledger_id = loan_payments.ledger_id AND b.id = loan_payments.id
);

UPDATE reimbursements
SET paid_tx_id = (
  SELECT b.paid_tx_id FROM _mig009_bak_reimb_paid b
  WHERE b.ledger_id = reimbursements.ledger_id AND b.id = reimbursements.id
)
WHERE EXISTS (
  SELECT 1 FROM _mig009_bak_reimb_paid b
  WHERE b.ledger_id = reimbursements.ledger_id AND b.id = reimbursements.id
);

UPDATE reimbursement_items
SET transaction_id = (
  SELECT b.transaction_id FROM _mig009_bak_reimb_item_tx b
  WHERE b.ledger_id = reimbursement_items.ledger_id AND b.id = reimbursement_items.id
)
WHERE EXISTS (
  SELECT 1 FROM _mig009_bak_reimb_item_tx b
  WHERE b.ledger_id = reimbursement_items.ledger_id AND b.id = reimbursement_items.id
);

UPDATE bank_transactions
SET imported_txn_id = (
  SELECT b.imported_txn_id FROM _mig009_bak_bank_imported b
  WHERE b.ledger_id = bank_transactions.ledger_id AND b.id = bank_transactions.id
)
WHERE EXISTS (
  SELECT 1 FROM _mig009_bak_bank_imported b
  WHERE b.ledger_id = bank_transactions.ledger_id AND b.id = bank_transactions.id
);

DROP TABLE IF EXISTS _mig009_bak_tx_att;
DROP TABLE IF EXISTS _mig009_bak_loan_gen;
DROP TABLE IF EXISTS _mig009_bak_reimb_paid;
DROP TABLE IF EXISTS _mig009_bak_reimb_item_tx;
DROP TABLE IF EXISTS _mig009_bak_bank_imported;

PRAGMA foreign_keys = ON;
`,Ya=`ALTER TABLE accounts ADD COLUMN include_in_assets INTEGER NOT NULL DEFAULT 1 CHECK (include_in_assets IN (0,1));

UPDATE accounts
SET include_in_assets = COALESCE(include_in_assets, 1);
`,Wa=`CREATE TABLE IF NOT EXISTS reimbursement_advances (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  account_id TEXT NOT NULL,
  source_tx_id TEXT,
  amount_minor INTEGER NOT NULL DEFAULT 0,
  used_minor INTEGER NOT NULL DEFAULT 0,
  note TEXT,
  received_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, account_id) REFERENCES accounts(ledger_id, id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, source_tx_id) REFERENCES transactions(ledger_id, id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS reimbursement_advance_usages (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  advance_id TEXT NOT NULL,
  expense_tx_id TEXT NOT NULL,
  amount_minor INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, advance_id) REFERENCES reimbursement_advances(ledger_id, id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, expense_tx_id) REFERENCES transactions(ledger_id, id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_reimbursement_advances_account
  ON reimbursement_advances(ledger_id, account_id, received_at DESC);

CREATE INDEX IF NOT EXISTS idx_reimbursement_advances_active
  ON reimbursement_advances(ledger_id, deleted_at, received_at DESC);

CREATE INDEX IF NOT EXISTS idx_reimbursement_advance_usages_expense
  ON reimbursement_advance_usages(ledger_id, expense_tx_id);

CREATE UNIQUE INDEX IF NOT EXISTS idx_reimbursement_advance_usages_unique
  ON reimbursement_advance_usages(ledger_id, advance_id, expense_tx_id);
`,$a=`ALTER TABLE reimbursement_items
  ADD COLUMN entry_type TEXT NOT NULL DEFAULT 'expense'
  CHECK (entry_type IN ('expense', 'income'));
`,qa=`ALTER TABLE budget_items
  ADD COLUMN amount_mode TEXT NOT NULL DEFAULT 'fixed'
  CHECK (amount_mode IN ('fixed', 'daily_average'));

ALTER TABLE budget_items
  ADD COLUMN day_rule_unit TEXT NOT NULL DEFAULT 'none'
  CHECK (day_rule_unit IN ('none', 'weekday', 'monthday'));

ALTER TABLE budget_items
  ADD COLUMN day_rule_values_json TEXT NOT NULL DEFAULT '[]';
`,za=`ALTER TABLE reimbursement_advances
  ADD COLUMN category_id TEXT;

CREATE INDEX IF NOT EXISTS idx_reimbursement_advances_category
  ON reimbursement_advances(ledger_id, category_id, received_at DESC);
`,Va=`CREATE TABLE IF NOT EXISTS savings_jars (
  ledger_id TEXT NOT NULL,
  account_id TEXT NOT NULL,
  goal_type TEXT NOT NULL DEFAULT 'open' CHECK (goal_type IN ('open','target')),
  target_amount_minor INTEGER,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, account_id),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, account_id) REFERENCES accounts(ledger_id, id) ON DELETE CASCADE,
  CHECK (
    (goal_type = 'open' AND target_amount_minor IS NULL) OR
    (goal_type = 'target' AND target_amount_minor IS NOT NULL AND target_amount_minor > 0)
  )
);

CREATE INDEX IF NOT EXISTS idx_savings_jars_ledger
  ON savings_jars(ledger_id, goal_type, updated_at DESC);
`,Ja=`ALTER TABLE loan_payments ADD COLUMN generated_interest_tx_id TEXT;
`,Za=`ALTER TABLE accounts ADD COLUMN account_kind TEXT NOT NULL DEFAULT 'cash';
ALTER TABLE accounts ADD COLUMN credit_limit_minor INTEGER NOT NULL DEFAULT 0;
ALTER TABLE accounts ADD COLUMN repayment_reminder_day INTEGER;
`,Qa=`CREATE INDEX IF NOT EXISTS idx_deleted_log_lookup
ON deleted_log(ledger_id, table_name, row_pk, deleted_at DESC);

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_account_groups
AFTER DELETE ON account_groups
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'account_groups',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_accounts
AFTER DELETE ON accounts
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'accounts',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_category_groups
AFTER DELETE ON category_groups
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'category_groups',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_categories
AFTER DELETE ON categories
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'categories',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_transactions
AFTER DELETE ON transactions
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'transactions',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.occurred_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_transaction_attachments
AFTER DELETE ON transaction_attachments
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'transaction_attachments',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_counterparties
AFTER DELETE ON counterparties
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'counterparties',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_loans
AFTER DELETE ON loans
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'loans',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.settled_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_loan_payments
AFTER DELETE ON loan_payments
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'loan_payments',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.updated_at, OLD.paid_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_reimbursement_advances
AFTER DELETE ON reimbursement_advances
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'reimbursement_advances',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.received_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_reimbursement_advance_usages
AFTER DELETE ON reimbursement_advance_usages
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'reimbursement_advance_usages',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_reimbursements
AFTER DELETE ON reimbursements
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'reimbursements',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.paid_at, OLD.approved_at, OLD.submitted_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_reimbursement_items
AFTER DELETE ON reimbursement_items
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'reimbursement_items',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.updated_at, OLD.occurred_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_budgets
AFTER DELETE ON budgets
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'budgets',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_budget_items
AFTER DELETE ON budget_items
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'budget_items',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_savings_jars
AFTER DELETE ON savings_jars
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'savings_jars',
    OLD.account_id,
    json_object('account_id', OLD.account_id),
    COALESCE(OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_bank_connections
AFTER DELETE ON bank_connections
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'bank_connections',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.last_sync_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_bank_accounts
AFTER DELETE ON bank_accounts
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'bank_accounts',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_bank_transactions
AFTER DELETE ON bank_transactions
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'bank_transactions',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.updated_at, OLD.last_seen_at, OLD.posted_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_bank_sync_rules
AFTER DELETE ON bank_sync_rules
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'bank_sync_rules',
    OLD.connection_id,
    json_object('connection_id', OLD.connection_id),
    COALESCE(OLD.updated_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_app_settings
AFTER DELETE ON app_settings
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'app_settings',
    OLD.key,
    json_object('key', OLD.key),
    COALESCE(OLD.updated_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;
`,ei=`ALTER TABLE bank_transactions ADD COLUMN transaction_type TEXT;
ALTER TABLE bank_transactions ADD COLUMN note TEXT;
ALTER TABLE bank_transactions ADD COLUMN summary TEXT;
ALTER TABLE bank_transactions ADD COLUMN balance_minor INTEGER;
`,ti=`ALTER TABLE reimbursement_items RENAME TO reimbursement_items__old_source_type;

CREATE TABLE reimbursement_items (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  reimbursement_id TEXT NOT NULL,
  source_type TEXT NOT NULL CHECK (source_type IN ('transaction','manual','advance')),
  transaction_id TEXT,
  entry_type TEXT NOT NULL DEFAULT 'expense' CHECK (entry_type IN ('expense', 'income')),
  category_id TEXT,
  account_id TEXT,
  description TEXT,
  amount_minor INTEGER NOT NULL CHECK (amount_minor > 0),
  occurred_at TEXT NOT NULL,
  attachment_uri TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, reimbursement_id) REFERENCES reimbursements(ledger_id, id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, transaction_id) REFERENCES transactions(ledger_id, id) ON DELETE SET NULL,
  FOREIGN KEY (ledger_id, category_id) REFERENCES categories(ledger_id, id) ON DELETE SET NULL,
  FOREIGN KEY (ledger_id, account_id) REFERENCES accounts(ledger_id, id) ON DELETE SET NULL
);

INSERT INTO reimbursement_items (
  ledger_id,
  id,
  reimbursement_id,
  source_type,
  transaction_id,
  entry_type,
  category_id,
  account_id,
  description,
  amount_minor,
  occurred_at,
  attachment_uri,
  created_at,
  updated_at
)
SELECT
  ledger_id,
  id,
  reimbursement_id,
  source_type,
  transaction_id,
  entry_type,
  category_id,
  account_id,
  description,
  amount_minor,
  occurred_at,
  attachment_uri,
  created_at,
  updated_at
FROM reimbursement_items__old_source_type;

DROP TABLE reimbursement_items__old_source_type;

CREATE INDEX IF NOT EXISTS idx_reimburse_items_claim ON reimbursement_items(ledger_id, reimbursement_id);
`,ni=`ALTER TABLE savings_jars ADD COLUMN auto_save_source_account_id TEXT;
ALTER TABLE savings_jars ADD COLUMN auto_save_amount_minor INTEGER;
ALTER TABLE savings_jars ADD COLUMN auto_save_interval_value INTEGER;
ALTER TABLE savings_jars ADD COLUMN auto_save_interval_unit TEXT;
ALTER TABLE savings_jars ADD COLUMN auto_save_start_date TEXT;
ALTER TABLE savings_jars ADD COLUMN auto_save_charge_day INTEGER;
ALTER TABLE savings_jars ADD COLUMN auto_save_paused INTEGER NOT NULL DEFAULT 0;

CREATE INDEX IF NOT EXISTS idx_savings_jars_auto_save
  ON savings_jars(ledger_id, auto_save_paused, updated_at DESC);
`,ri=`ALTER TABLE budgets ADD COLUMN budget_save_total_enabled INTEGER NOT NULL DEFAULT 0;
ALTER TABLE budgets ADD COLUMN budget_save_total_target_account_id TEXT;
ALTER TABLE budgets ADD COLUMN budget_save_total_source_account_id TEXT;

ALTER TABLE budget_items ADD COLUMN budget_save_enabled INTEGER NOT NULL DEFAULT 0;
ALTER TABLE budget_items ADD COLUMN budget_save_target_account_id TEXT;
ALTER TABLE budget_items ADD COLUMN budget_save_source_account_id TEXT;

CREATE TABLE IF NOT EXISTS budget_save_settlements (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  scope_type TEXT NOT NULL CHECK (scope_type IN ('budget_item_day', 'budget_item_month', 'budget_total_month')),
  scope_ref_id TEXT NOT NULL,
  period_key TEXT NOT NULL,
  source_account_id TEXT,
  target_account_id TEXT,
  settled_amount_minor INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL CHECK (status IN ('settled', 'skipped_no_surplus', 'invalid_config', 'conflict', 'failed')),
  transfer_group_id TEXT,
  last_error TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, id),
  UNIQUE (ledger_id, scope_type, scope_ref_id, period_key),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_budget_save_settlements_scope
  ON budget_save_settlements(ledger_id, scope_type, scope_ref_id, period_key);

CREATE INDEX IF NOT EXISTS idx_budget_save_settlements_updated
  ON budget_save_settlements(ledger_id, updated_at DESC);
`,ai=`-- smb296: rebuild transactions under PRAGMA foreign_keys=ON.
-- Composite child FKs use ON DELETE SET NULL / CASCADE; disabling foreign_keys is forbidden.
-- Detach nullable refs + backup/delete CASCADE children, rebuild parent, then restore.
PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS transactions_new;
DROP TABLE IF EXISTS _mig026_bak_tx_att;
DROP TABLE IF EXISTS _mig026_bak_adv_usage;
DROP TABLE IF EXISTS _mig026_bak_loan_gen;
DROP TABLE IF EXISTS _mig026_bak_reimb_paid;
DROP TABLE IF EXISTS _mig026_bak_reimb_item_tx;
DROP TABLE IF EXISTS _mig026_bak_bank_imported;
DROP TABLE IF EXISTS _mig026_bak_adv_source;

CREATE TABLE _mig026_bak_tx_att AS SELECT * FROM transaction_attachments;
CREATE TABLE _mig026_bak_adv_usage AS SELECT * FROM reimbursement_advance_usages;
CREATE TABLE _mig026_bak_loan_gen AS
  SELECT ledger_id, id, generated_tx_id FROM loan_payments WHERE generated_tx_id IS NOT NULL;
CREATE TABLE _mig026_bak_reimb_paid AS
  SELECT ledger_id, id, paid_tx_id FROM reimbursements WHERE paid_tx_id IS NOT NULL;
CREATE TABLE _mig026_bak_reimb_item_tx AS
  SELECT ledger_id, id, transaction_id FROM reimbursement_items WHERE transaction_id IS NOT NULL;
CREATE TABLE _mig026_bak_bank_imported AS
  SELECT ledger_id, id, imported_txn_id FROM bank_transactions WHERE imported_txn_id IS NOT NULL;
CREATE TABLE _mig026_bak_adv_source AS
  SELECT ledger_id, id, source_tx_id FROM reimbursement_advances WHERE source_tx_id IS NOT NULL;

UPDATE loan_payments SET generated_tx_id = NULL WHERE generated_tx_id IS NOT NULL;
UPDATE reimbursements SET paid_tx_id = NULL WHERE paid_tx_id IS NOT NULL;
UPDATE reimbursement_items SET transaction_id = NULL WHERE transaction_id IS NOT NULL;
UPDATE bank_transactions SET imported_txn_id = NULL WHERE imported_txn_id IS NOT NULL;
UPDATE reimbursement_advances SET source_tx_id = NULL WHERE source_tx_id IS NOT NULL;
DELETE FROM reimbursement_advance_usages;
DELETE FROM transaction_attachments;

CREATE TABLE IF NOT EXISTS transactions_new (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('expense','income','adjustment','transfer')),
  transfer_group_id TEXT,
  account_id TEXT NOT NULL,
  peer_account_id TEXT,
  category_id TEXT,
  amount_minor INTEGER NOT NULL,
  occurred_at TEXT NOT NULL,
  note TEXT,
  location TEXT,
  tags_json TEXT,
  origin_type TEXT NOT NULL DEFAULT 'manual' CHECK (origin_type IN ('manual','loan_payment','reimbursement','import','recurring','refund')),
  external_ref_id TEXT,
  idempotency_key TEXT,
  include_in_budget INTEGER NOT NULL DEFAULT 1 CHECK (include_in_budget IN (0,1)),
  include_in_analysis INTEGER NOT NULL DEFAULT 1 CHECK (include_in_analysis IN (0,1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  is_reimbursable INTEGER NOT NULL DEFAULT 0 CHECK (is_reimbursable IN (0,1)),
  reimbursement_state TEXT NOT NULL DEFAULT 'none' CHECK (reimbursement_state IN ('none','pending','reimbursed')),
  reimbursed_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, account_id) REFERENCES accounts(ledger_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (ledger_id, peer_account_id) REFERENCES accounts(ledger_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (ledger_id, category_id) REFERENCES categories(ledger_id, id) ON DELETE RESTRICT
);

INSERT INTO transactions_new (
  ledger_id,
  id,
  type,
  transfer_group_id,
  account_id,
  peer_account_id,
  category_id,
  amount_minor,
  occurred_at,
  note,
  location,
  tags_json,
  origin_type,
  external_ref_id,
  idempotency_key,
  include_in_budget,
  include_in_analysis,
  created_at,
  updated_at,
  deleted_at,
  is_reimbursable,
  reimbursement_state,
  reimbursed_at
)
SELECT
  ledger_id,
  id,
  type,
  transfer_group_id,
  account_id,
  peer_account_id,
  category_id,
  amount_minor,
  occurred_at,
  note,
  location,
  tags_json,
  origin_type,
  external_ref_id,
  idempotency_key,
  include_in_budget,
  include_in_analysis,
  created_at,
  updated_at,
  deleted_at,
  COALESCE(is_reimbursable, 0),
  COALESCE(reimbursement_state, 'none'),
  reimbursed_at
FROM transactions;

DROP TABLE transactions;
ALTER TABLE transactions_new RENAME TO transactions;

CREATE INDEX IF NOT EXISTS idx_tx_date ON transactions(ledger_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_tx_account_date ON transactions(ledger_id, account_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_tx_category_date ON transactions(ledger_id, category_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_tx_transfer_group ON transactions(ledger_id, transfer_group_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_tx_idempotency ON transactions(ledger_id, idempotency_key) WHERE idempotency_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_tx_reimbursement_state ON transactions(ledger_id, is_reimbursable, reimbursement_state, occurred_at DESC);

INSERT INTO transaction_attachments SELECT * FROM _mig026_bak_tx_att;
INSERT INTO reimbursement_advance_usages SELECT * FROM _mig026_bak_adv_usage;

UPDATE loan_payments
SET generated_tx_id = (
  SELECT b.generated_tx_id FROM _mig026_bak_loan_gen b
  WHERE b.ledger_id = loan_payments.ledger_id AND b.id = loan_payments.id
)
WHERE EXISTS (
  SELECT 1 FROM _mig026_bak_loan_gen b
  WHERE b.ledger_id = loan_payments.ledger_id AND b.id = loan_payments.id
);

UPDATE reimbursements
SET paid_tx_id = (
  SELECT b.paid_tx_id FROM _mig026_bak_reimb_paid b
  WHERE b.ledger_id = reimbursements.ledger_id AND b.id = reimbursements.id
)
WHERE EXISTS (
  SELECT 1 FROM _mig026_bak_reimb_paid b
  WHERE b.ledger_id = reimbursements.ledger_id AND b.id = reimbursements.id
);

UPDATE reimbursement_items
SET transaction_id = (
  SELECT b.transaction_id FROM _mig026_bak_reimb_item_tx b
  WHERE b.ledger_id = reimbursement_items.ledger_id AND b.id = reimbursement_items.id
)
WHERE EXISTS (
  SELECT 1 FROM _mig026_bak_reimb_item_tx b
  WHERE b.ledger_id = reimbursement_items.ledger_id AND b.id = reimbursement_items.id
);

UPDATE bank_transactions
SET imported_txn_id = (
  SELECT b.imported_txn_id FROM _mig026_bak_bank_imported b
  WHERE b.ledger_id = bank_transactions.ledger_id AND b.id = bank_transactions.id
)
WHERE EXISTS (
  SELECT 1 FROM _mig026_bak_bank_imported b
  WHERE b.ledger_id = bank_transactions.ledger_id AND b.id = bank_transactions.id
);

UPDATE reimbursement_advances
SET source_tx_id = (
  SELECT b.source_tx_id FROM _mig026_bak_adv_source b
  WHERE b.ledger_id = reimbursement_advances.ledger_id AND b.id = reimbursement_advances.id
)
WHERE EXISTS (
  SELECT 1 FROM _mig026_bak_adv_source b
  WHERE b.ledger_id = reimbursement_advances.ledger_id AND b.id = reimbursement_advances.id
);

DROP TABLE IF EXISTS _mig026_bak_tx_att;
DROP TABLE IF EXISTS _mig026_bak_adv_usage;
DROP TABLE IF EXISTS _mig026_bak_loan_gen;
DROP TABLE IF EXISTS _mig026_bak_reimb_paid;
DROP TABLE IF EXISTS _mig026_bak_reimb_item_tx;
DROP TABLE IF EXISTS _mig026_bak_bank_imported;
DROP TABLE IF EXISTS _mig026_bak_adv_source;

PRAGMA foreign_keys = ON;
`,ii=`ALTER TABLE reimbursement_advances ADD COLUMN return_amount_minor INTEGER;
`,oi=`ALTER TABLE accounts ADD COLUMN include_in_group_statistics INTEGER NOT NULL DEFAULT 1 CHECK (include_in_group_statistics IN (0,1));

UPDATE accounts
SET include_in_group_statistics = COALESCE(include_in_group_statistics, 1);
`,si=`DROP TABLE IF EXISTS invoice_carrier_invoices;

DROP TABLE IF EXISTS invoice_carrier_connections;

DELETE FROM app_settings
WHERE key LIKE 'invoice_carrier.%'
   OR key LIKE 'einvoice.%';
`,di=`CREATE TABLE IF NOT EXISTS einvoice_credentials (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  platform  TEXT    NOT NULL DEFAULT 'einvoice',
  encrypted_account  TEXT NOT NULL,
  encrypted_password TEXT NOT NULL,
  iv        TEXT    NOT NULL,
  password_iv TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS einvoice_invoice_imports (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  invoice_number TEXT    NOT NULL UNIQUE,
  amount         REAL    NOT NULL,
  invoice_date   INTEGER NOT NULL,
  merchant_name  TEXT,
  carrier_name   TEXT,
  transaction_id TEXT,
  imported_at    INTEGER NOT NULL
);
`,ci=`ALTER TABLE einvoice_credentials ADD COLUMN password_iv TEXT NOT NULL DEFAULT '';
`,_i=`CREATE TABLE IF NOT EXISTS budget_containers (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  budget_id TEXT NOT NULL,
  name TEXT NOT NULL,
  amount_minor INTEGER NOT NULL DEFAULT 0,
  budget_save_enabled INTEGER NOT NULL DEFAULT 0,
  budget_save_target_account_id TEXT,
  budget_save_source_account_id TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, budget_id) REFERENCES budgets(ledger_id, id) ON DELETE CASCADE
);

ALTER TABLE budget_items ADD COLUMN budget_container_id TEXT;

CREATE INDEX IF NOT EXISTS idx_budget_containers_budget
  ON budget_containers(ledger_id, budget_id, sort_order);

CREATE INDEX IF NOT EXISTS idx_budget_items_container
  ON budget_items(ledger_id, budget_container_id);
`,Ei=`ALTER TABLE categories ADD COLUMN default_include_in_analysis INTEGER NOT NULL DEFAULT 1 CHECK (default_include_in_analysis IN (0,1));
ALTER TABLE categories ADD COLUMN default_include_in_budget INTEGER NOT NULL DEFAULT 1 CHECK (default_include_in_budget IN (0,1));
ALTER TABLE categories ADD COLUMN default_is_reimbursable INTEGER NOT NULL DEFAULT 0 CHECK (default_is_reimbursable IN (0,1));
`,ui=`ALTER TABLE transactions ADD COLUMN reimburse_target_minor INTEGER;
`,li=`CREATE TABLE IF NOT EXISTS einvoice_sync_config (
  id TEXT PRIMARY KEY,
  ledger_id TEXT,
  auto_sync_enabled INTEGER NOT NULL DEFAULT 0,
  lookback_days INTEGER NOT NULL DEFAULT 7,
  default_account_id TEXT,
  default_category_id TEXT,
  last_sync_at INTEGER,
  last_sync_status TEXT NOT NULL DEFAULT 'idle',
  last_error TEXT,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS einvoice_pending_invoices (
  id TEXT PRIMARY KEY,
  invoice_number TEXT NOT NULL UNIQUE,
  amount REAL NOT NULL,
  invoice_date INTEGER NOT NULL,
  merchant_name TEXT,
  carrier_name TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  scraped_at INTEGER NOT NULL,
  source_sync_run_id TEXT
);

CREATE TABLE IF NOT EXISTS einvoice_sync_runs (
  id TEXT PRIMARY KEY,
  started_at INTEGER NOT NULL,
  finished_at INTEGER,
  status TEXT NOT NULL,
  fetched_count INTEGER NOT NULL DEFAULT 0,
  new_pending_count INTEGER NOT NULL DEFAULT 0,
  error_code TEXT,
  error_message TEXT
);
`,Ti=`ALTER TABLE budget_containers ADD COLUMN period_mode TEXT NOT NULL DEFAULT 'monthly';
`,mi=`ALTER TABLE ledgers ADD COLUMN budget_period_mode TEXT NOT NULL DEFAULT 'calendar_month';
ALTER TABLE ledgers ADD COLUMN budget_pay_day INTEGER NOT NULL DEFAULT 1;

ALTER TABLE budgets ADD COLUMN period_key TEXT;
ALTER TABLE budgets ADD COLUMN period_start_date TEXT;
ALTER TABLE budgets ADD COLUMN period_end_date TEXT;
ALTER TABLE budgets ADD COLUMN period_mode TEXT NOT NULL DEFAULT 'calendar_month';

UPDATE budgets
SET period_key = month_key,
    period_start_date = month_key || '-01',
    period_end_date = date(month_key || '-01', '+1 month', '-1 day'),
    period_mode = 'calendar_month'
WHERE period_key IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_budget_period_key
  ON budgets(ledger_id, period_key)
  WHERE deleted_at IS NULL AND period_key IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_budget_period_dates
  ON budgets(ledger_id, period_start_date, period_end_date);
`,gi=`-- SMB-277: per-transaction editor attribution for shared ledgers
ALTER TABLE transactions ADD COLUMN created_by_user_id TEXT;
ALTER TABLE transactions ADD COLUMN created_by_display_name TEXT;
ALTER TABLE transactions ADD COLUMN updated_by_user_id TEXT;
ALTER TABLE transactions ADD COLUMN updated_by_display_name TEXT;
`,Li=`CREATE TABLE IF NOT EXISTS securities (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  symbol TEXT NOT NULL,
  name TEXT NOT NULL,
  market TEXT NOT NULL DEFAULT 'TW',
  asset_class TEXT NOT NULL DEFAULT 'stock' CHECK (asset_class IN ('stock', 'etf')),
  currency_code TEXT NOT NULL DEFAULT 'TWD',
  include_in_assets INTEGER NOT NULL DEFAULT 1,
  manual_price_minor INTEGER NOT NULL DEFAULT 0,
  manual_price_at TEXT,
  price_source TEXT NOT NULL DEFAULT 'manual',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_archived INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_securities_ledger_active
  ON securities(ledger_id, is_archived, deleted_at, sort_order, updated_at DESC);

CREATE TABLE IF NOT EXISTS security_transactions (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  security_id TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('buy', 'sell')),
  occurred_at TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  price_minor INTEGER NOT NULL CHECK (price_minor >= 0),
  fee_minor INTEGER NOT NULL DEFAULT 0 CHECK (fee_minor >= 0),
  cash_account_id TEXT,
  note TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, security_id) REFERENCES securities(ledger_id, id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_security_transactions_security
  ON security_transactions(ledger_id, security_id, deleted_at, occurred_at DESC);
`,Ni=`-- smb300 securities v2 P1: settlement portfolio, settle_at / status, funds mode fields.
-- Migration strategy for legacy MVP rows (041):
--   - Existing buy/sell keep type/qty/price/fee; settlement_status='confirmed', settle_at=occurred_at
--   - record_mode='position'; principal/proceeds backfilled from notional±fee
--   - cash_*_tx_id NULL (MVP never wrote cash legs; new confirms create legs)
--   - securities.settlement_account_id NULL until user assigns; confirm requires it
PRAGMA foreign_keys = ON;

ALTER TABLE accounts ADD COLUMN is_settlement INTEGER NOT NULL DEFAULT 0 CHECK (is_settlement IN (0, 1));

ALTER TABLE securities ADD COLUMN settlement_account_id TEXT;

ALTER TABLE categories ADD COLUMN system_key TEXT;

DROP TABLE IF EXISTS security_transactions_new;

CREATE TABLE security_transactions_new (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  security_id TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('buy', 'sell')),
  occurred_at TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
  price_minor INTEGER NOT NULL DEFAULT 0 CHECK (price_minor >= 0),
  fee_minor INTEGER NOT NULL DEFAULT 0 CHECK (fee_minor >= 0),
  fee_mode TEXT NOT NULL DEFAULT 'into_cost' CHECK (fee_mode IN ('into_cost', 'from_proceeds')),
  record_mode TEXT NOT NULL DEFAULT 'position' CHECK (record_mode IN ('position', 'funds')),
  principal_minor INTEGER NOT NULL DEFAULT 0 CHECK (principal_minor >= 0),
  proceeds_minor INTEGER NOT NULL DEFAULT 0 CHECK (proceeds_minor >= 0),
  settle_at TEXT,
  settlement_status TEXT NOT NULL DEFAULT 'scheduled'
    CHECK (settlement_status IN ('scheduled', 'confirmed', 'cancelled')),
  confirmed_at TEXT,
  cash_account_id TEXT,
  cash_principal_tx_id TEXT,
  cash_pnl_tx_id TEXT,
  note TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, security_id) REFERENCES securities(ledger_id, id) ON DELETE CASCADE
);

INSERT INTO security_transactions_new (
  ledger_id, id, security_id, type, occurred_at, quantity, price_minor, fee_minor,
  fee_mode, record_mode, principal_minor, proceeds_minor, settle_at, settlement_status,
  confirmed_at, cash_account_id, cash_principal_tx_id, cash_pnl_tx_id, note,
  created_at, updated_at, deleted_at
)
SELECT
  ledger_id,
  id,
  security_id,
  type,
  occurred_at,
  quantity,
  price_minor,
  fee_minor,
  'into_cost',
  'position',
  CASE
    WHEN type = 'buy' THEN (quantity * price_minor) + fee_minor
    ELSE CASE
      WHEN (quantity * price_minor) > fee_minor THEN (quantity * price_minor) - fee_minor
      ELSE 0
    END
  END,
  CASE
    WHEN type = 'sell' THEN
      CASE
        WHEN (quantity * price_minor) > fee_minor THEN (quantity * price_minor) - fee_minor
        ELSE 0
      END
    ELSE 0
  END,
  occurred_at,
  'confirmed',
  occurred_at,
  cash_account_id,
  NULL,
  NULL,
  note,
  created_at,
  updated_at,
  deleted_at
FROM security_transactions;

DROP TABLE security_transactions;
ALTER TABLE security_transactions_new RENAME TO security_transactions;

CREATE INDEX IF NOT EXISTS idx_security_transactions_security
  ON security_transactions(ledger_id, security_id, deleted_at, occurred_at DESC);

CREATE INDEX IF NOT EXISTS idx_security_transactions_settle_due
  ON security_transactions(ledger_id, settlement_status, settle_at, deleted_at);

CREATE INDEX IF NOT EXISTS idx_securities_settlement_account
  ON securities(ledger_id, settlement_account_id, deleted_at);

CREATE INDEX IF NOT EXISTS idx_accounts_is_settlement
  ON accounts(ledger_id, is_settlement, deleted_at);

CREATE INDEX IF NOT EXISTS idx_categories_system_key
  ON categories(ledger_id, system_key, deleted_at);
`,pi=`-- smb301 credit card system P0 (v1.1 hard contracts)
PRAGMA foreign_keys = ON;

-- Credit profile on accounts
ALTER TABLE accounts ADD COLUMN statement_close_day INTEGER
  CHECK (statement_close_day IS NULL OR (statement_close_day >= 1 AND statement_close_day <= 31));
ALTER TABLE accounts ADD COLUMN payment_due_day INTEGER
  CHECK (payment_due_day IS NULL OR (payment_due_day >= 1 AND payment_due_day <= 31));
ALTER TABLE accounts ADD COLUMN card_last4 TEXT;
ALTER TABLE accounts ADD COLUMN issuer TEXT;

-- posted_at is the ONLY field used to assign statement_id (occurred_at = budget/calendar)
ALTER TABLE transactions ADD COLUMN posted_at TEXT;
UPDATE transactions SET posted_at = occurred_at WHERE posted_at IS NULL OR posted_at = '';

-- Auto-defaults for existing credit / credit_card accounts
UPDATE accounts
SET statement_close_day = COALESCE(
      statement_close_day,
      CASE
        WHEN repayment_reminder_day IS NOT NULL AND repayment_reminder_day BETWEEN 1 AND 31
          THEN repayment_reminder_day
        ELSE 25
      END
    ),
    payment_due_day = COALESCE(
      payment_due_day,
      CASE
        WHEN repayment_reminder_day IS NOT NULL AND repayment_reminder_day BETWEEN 1 AND 31
          THEN repayment_reminder_day
        ELSE 15
      END
    ),
    updated_at = COALESCE(updated_at, strftime('%Y-%m-%dT%H:%M:%f','now'))
WHERE deleted_at IS NULL
  AND (
    account_kind = 'credit'
    OR LOWER(COALESCE(name, '')) LIKE '%credit%'
    OR LOWER(COALESCE(name, '')) LIKE '%信用卡%'
  );

UPDATE accounts
SET account_kind = 'credit',
    account_type = CASE WHEN account_type = 'asset' THEN 'liability' ELSE account_type END,
    allow_negative = 1,
    updated_at = COALESCE(updated_at, strftime('%Y-%m-%dT%H:%M:%f','now'))
WHERE deleted_at IS NULL
  AND account_kind != 'credit'
  AND group_id IN (
    SELECT id FROM account_groups
    WHERE type = 'credit_card' AND deleted_at IS NULL
  );

UPDATE accounts
SET statement_close_day = COALESCE(statement_close_day, 25),
    payment_due_day = COALESCE(payment_due_day, COALESCE(repayment_reminder_day, 15)),
    updated_at = COALESCE(updated_at, strftime('%Y-%m-%dT%H:%M:%f','now'))
WHERE deleted_at IS NULL AND account_kind = 'credit';

CREATE TABLE IF NOT EXISTS credit_statements (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  account_id TEXT NOT NULL,
  period_start_inclusive TEXT NOT NULL,
  period_end_exclusive TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('open', 'closed')),
  closing_balance_minor INTEGER,
  due_on TEXT,
  closed_at TEXT,
  closing_hash TEXT,
  close_token TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  UNIQUE (ledger_id, account_id, period_start_inclusive),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, account_id) REFERENCES accounts(ledger_id, id) ON DELETE RESTRICT
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_credit_statements_one_open
  ON credit_statements(ledger_id, account_id)
  WHERE status = 'open' AND deleted_at IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_credit_statements_close_token
  ON credit_statements(ledger_id, id, close_token)
  WHERE close_token IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_credit_statements_account_period
  ON credit_statements(ledger_id, account_id, period_start_inclusive DESC);

CREATE TABLE IF NOT EXISTS credit_repayments (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  account_id TEXT NOT NULL,
  source_account_id TEXT NOT NULL,
  amount_minor INTEGER NOT NULL CHECK (amount_minor > 0),
  paid_at TEXT NOT NULL,
  transfer_group_id TEXT,
  idempotency_key TEXT NOT NULL,
  note TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  UNIQUE (ledger_id, idempotency_key),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, account_id) REFERENCES accounts(ledger_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (ledger_id, source_account_id) REFERENCES accounts(ledger_id, id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_credit_repayments_account
  ON credit_repayments(ledger_id, account_id, paid_at DESC);

CREATE TABLE IF NOT EXISTS credit_repayment_allocations (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  repayment_id TEXT NOT NULL,
  statement_id TEXT NOT NULL,
  amount_minor INTEGER NOT NULL CHECK (amount_minor > 0),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  UNIQUE (ledger_id, repayment_id, statement_id),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, repayment_id) REFERENCES credit_repayments(ledger_id, id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, statement_id) REFERENCES credit_statements(ledger_id, id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_credit_alloc_statement
  ON credit_repayment_allocations(ledger_id, statement_id);

CREATE TABLE IF NOT EXISTS transaction_postings (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  transaction_id TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN (
    'expense_accrual', 'card_liability', 'cash_transfer', 'fee', 'adjustment', 'reversal'
  )),
  account_id TEXT,
  category_id TEXT,
  amount_minor INTEGER NOT NULL,
  statement_id TEXT,
  include_in_budget INTEGER NOT NULL DEFAULT 0 CHECK (include_in_budget IN (0, 1)),
  include_in_analysis INTEGER NOT NULL DEFAULT 0 CHECK (include_in_analysis IN (0, 1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, transaction_id) REFERENCES transactions(ledger_id, id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_tx_postings_tx
  ON transaction_postings(ledger_id, transaction_id);
CREATE INDEX IF NOT EXISTS idx_tx_postings_statement
  ON transaction_postings(ledger_id, statement_id, role);
CREATE INDEX IF NOT EXISTS idx_tx_posted_at
  ON transactions(ledger_id, posted_at DESC);
`,fi=`-- Sell against a specific buy lot (1:1). Remaining qty/principal are derived.
PRAGMA foreign_keys = ON;

ALTER TABLE security_transactions ADD COLUMN source_buy_tx_id TEXT;

CREATE INDEX IF NOT EXISTS idx_security_transactions_source_buy
  ON security_transactions(ledger_id, source_buy_tx_id, deleted_at);
`,Ai=`-- Wear OS Stage A: origin_type=wear CHECK, durable wear_applied identity, syncEpoch.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS wear_sync_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  sync_epoch TEXT NOT NULL,
  snapshot_revision INTEGER NOT NULL DEFAULT 0,
  ledger_revision INTEGER NOT NULL DEFAULT 0,
  catalog_revision INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

INSERT OR IGNORE INTO wear_sync_state (id, sync_epoch, snapshot_revision, ledger_revision, catalog_revision, updated_at)
VALUES (1, lower(hex(randomblob(16))), 0, 0, 0, strftime('%Y-%m-%dT%H:%M:%f','now'));

CREATE TABLE IF NOT EXISTS wear_applied (
  idempotency_key TEXT PRIMARY KEY,
  ledger_id TEXT NOT NULL,
  tx_id TEXT NOT NULL,
  applied_at TEXT NOT NULL,
  FOREIGN KEY (ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_wear_applied_ledger_tx
  ON wear_applied(ledger_id, tx_id);

-- Rebuild transactions CHECK to allow origin_type='wear'. Child FKs detached then restored (smb296: keep FK ON).
DROP TABLE IF EXISTS transactions_new;
DROP TABLE IF EXISTS _mig045_bak_tx_att;
DROP TABLE IF EXISTS _mig045_bak_tx_post;
DROP TABLE IF EXISTS _mig045_bak_adv_usage;
DROP TABLE IF EXISTS _mig045_bak_loan_gen;
DROP TABLE IF EXISTS _mig045_bak_reimb_paid;
DROP TABLE IF EXISTS _mig045_bak_reimb_item_tx;
DROP TABLE IF EXISTS _mig045_bak_bank_imported;
DROP TABLE IF EXISTS _mig045_bak_adv_source;

CREATE TABLE _mig045_bak_tx_att AS SELECT * FROM transaction_attachments;
CREATE TABLE _mig045_bak_tx_post AS SELECT * FROM transaction_postings;
CREATE TABLE _mig045_bak_adv_usage AS SELECT * FROM reimbursement_advance_usages;
CREATE TABLE _mig045_bak_loan_gen AS
  SELECT ledger_id, id, generated_tx_id FROM loan_payments WHERE generated_tx_id IS NOT NULL;
CREATE TABLE _mig045_bak_reimb_paid AS
  SELECT ledger_id, id, paid_tx_id FROM reimbursements WHERE paid_tx_id IS NOT NULL;
CREATE TABLE _mig045_bak_reimb_item_tx AS
  SELECT ledger_id, id, transaction_id FROM reimbursement_items WHERE transaction_id IS NOT NULL;
CREATE TABLE _mig045_bak_bank_imported AS
  SELECT ledger_id, id, imported_txn_id FROM bank_transactions WHERE imported_txn_id IS NOT NULL;
CREATE TABLE _mig045_bak_adv_source AS
  SELECT ledger_id, id, source_tx_id FROM reimbursement_advances WHERE source_tx_id IS NOT NULL;

UPDATE loan_payments SET generated_tx_id = NULL WHERE generated_tx_id IS NOT NULL;
UPDATE reimbursements SET paid_tx_id = NULL WHERE paid_tx_id IS NOT NULL;
UPDATE reimbursement_items SET transaction_id = NULL WHERE transaction_id IS NOT NULL;
UPDATE bank_transactions SET imported_txn_id = NULL WHERE imported_txn_id IS NOT NULL;
UPDATE reimbursement_advances SET source_tx_id = NULL WHERE source_tx_id IS NOT NULL;
DELETE FROM reimbursement_advance_usages;
DELETE FROM transaction_attachments;
DELETE FROM transaction_postings;

CREATE TABLE transactions_new (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('expense','income','adjustment','transfer')),
  transfer_group_id TEXT,
  account_id TEXT NOT NULL,
  peer_account_id TEXT,
  category_id TEXT,
  amount_minor INTEGER NOT NULL,
  occurred_at TEXT NOT NULL,
  note TEXT,
  location TEXT,
  tags_json TEXT,
  origin_type TEXT NOT NULL DEFAULT 'manual' CHECK (origin_type IN ('manual','loan_payment','reimbursement','import','recurring','refund','wear')),
  external_ref_id TEXT,
  idempotency_key TEXT,
  include_in_budget INTEGER NOT NULL DEFAULT 1 CHECK (include_in_budget IN (0,1)),
  include_in_analysis INTEGER NOT NULL DEFAULT 1 CHECK (include_in_analysis IN (0,1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  is_reimbursable INTEGER NOT NULL DEFAULT 0 CHECK (is_reimbursable IN (0,1)),
  reimbursement_state TEXT NOT NULL DEFAULT 'none' CHECK (reimbursement_state IN ('none','pending','reimbursed')),
  reimbursed_at TEXT,
  reimburse_target_minor INTEGER,
  created_by_user_id TEXT,
  created_by_display_name TEXT,
  updated_by_user_id TEXT,
  updated_by_display_name TEXT,
  posted_at TEXT,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, account_id) REFERENCES accounts(ledger_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (ledger_id, peer_account_id) REFERENCES accounts(ledger_id, id) ON DELETE RESTRICT,
  FOREIGN KEY (ledger_id, category_id) REFERENCES categories(ledger_id, id) ON DELETE RESTRICT
);

INSERT INTO transactions_new (
  ledger_id, id, type, transfer_group_id, account_id, peer_account_id, category_id,
  amount_minor, occurred_at, note, location, tags_json, origin_type, external_ref_id,
  idempotency_key, include_in_budget, include_in_analysis, created_at, updated_at, deleted_at,
  is_reimbursable, reimbursement_state, reimbursed_at, reimburse_target_minor,
  created_by_user_id, created_by_display_name, updated_by_user_id, updated_by_display_name, posted_at
)
SELECT
  ledger_id, id, type, transfer_group_id, account_id, peer_account_id, category_id,
  amount_minor, occurred_at, note, location, tags_json, origin_type, external_ref_id,
  idempotency_key, include_in_budget, include_in_analysis, created_at, updated_at, deleted_at,
  is_reimbursable, reimbursement_state, reimbursed_at, reimburse_target_minor,
  created_by_user_id, created_by_display_name, updated_by_user_id, updated_by_display_name, posted_at
FROM transactions;

DROP TABLE transactions;
ALTER TABLE transactions_new RENAME TO transactions;

CREATE INDEX IF NOT EXISTS idx_tx_date ON transactions(ledger_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_tx_account_date ON transactions(ledger_id, account_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_tx_category_date ON transactions(ledger_id, category_id, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_tx_transfer_group ON transactions(ledger_id, transfer_group_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_tx_idempotency ON transactions(ledger_id, idempotency_key) WHERE idempotency_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_tx_reimbursement_state ON transactions(ledger_id, is_reimbursable, reimbursement_state, occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_tx_posted_at ON transactions(ledger_id, posted_at DESC);

INSERT INTO transaction_attachments SELECT * FROM _mig045_bak_tx_att;
INSERT INTO transaction_postings SELECT * FROM _mig045_bak_tx_post;
INSERT INTO reimbursement_advance_usages SELECT * FROM _mig045_bak_adv_usage;

UPDATE loan_payments
SET generated_tx_id = (
  SELECT b.generated_tx_id FROM _mig045_bak_loan_gen b
  WHERE b.ledger_id = loan_payments.ledger_id AND b.id = loan_payments.id
)
WHERE EXISTS (
  SELECT 1 FROM _mig045_bak_loan_gen b
  WHERE b.ledger_id = loan_payments.ledger_id AND b.id = loan_payments.id
);

UPDATE reimbursements
SET paid_tx_id = (
  SELECT b.paid_tx_id FROM _mig045_bak_reimb_paid b
  WHERE b.ledger_id = reimbursements.ledger_id AND b.id = reimbursements.id
)
WHERE EXISTS (
  SELECT 1 FROM _mig045_bak_reimb_paid b
  WHERE b.ledger_id = reimbursements.ledger_id AND b.id = reimbursements.id
);

UPDATE reimbursement_items
SET transaction_id = (
  SELECT b.transaction_id FROM _mig045_bak_reimb_item_tx b
  WHERE b.ledger_id = reimbursement_items.ledger_id AND b.id = reimbursement_items.id
)
WHERE EXISTS (
  SELECT 1 FROM _mig045_bak_reimb_item_tx b
  WHERE b.ledger_id = reimbursement_items.ledger_id AND b.id = reimbursement_items.id
);

UPDATE bank_transactions
SET imported_txn_id = (
  SELECT b.imported_txn_id FROM _mig045_bak_bank_imported b
  WHERE b.ledger_id = bank_transactions.ledger_id AND b.id = bank_transactions.id
)
WHERE EXISTS (
  SELECT 1 FROM _mig045_bak_bank_imported b
  WHERE b.ledger_id = bank_transactions.ledger_id AND b.id = bank_transactions.id
);

UPDATE reimbursement_advances
SET source_tx_id = (
  SELECT b.source_tx_id FROM _mig045_bak_adv_source b
  WHERE b.ledger_id = reimbursement_advances.ledger_id AND b.id = reimbursement_advances.id
)
WHERE EXISTS (
  SELECT 1 FROM _mig045_bak_adv_source b
  WHERE b.ledger_id = reimbursement_advances.ledger_id AND b.id = reimbursement_advances.id
);

DROP TABLE IF EXISTS _mig045_bak_tx_att;
DROP TABLE IF EXISTS _mig045_bak_tx_post;
DROP TABLE IF EXISTS _mig045_bak_adv_usage;
DROP TABLE IF EXISTS _mig045_bak_loan_gen;
DROP TABLE IF EXISTS _mig045_bak_reimb_paid;
DROP TABLE IF EXISTS _mig045_bak_reimb_item_tx;
DROP TABLE IF EXISTS _mig045_bak_bank_imported;
DROP TABLE IF EXISTS _mig045_bak_adv_source;

-- Revision bumps at the SQLite layer so Vue, native Wear engine, and restore stay aligned.
CREATE TRIGGER IF NOT EXISTS trg_wear_rev_tx_ai
AFTER INSERT ON transactions
BEGIN
  UPDATE wear_sync_state
     SET snapshot_revision = snapshot_revision + 1,
         updated_at = strftime('%Y-%m-%dT%H:%M:%f','now')
   WHERE id = 1;
END;

CREATE TRIGGER IF NOT EXISTS trg_wear_rev_tx_au
AFTER UPDATE ON transactions
BEGIN
  UPDATE wear_sync_state
     SET snapshot_revision = snapshot_revision + 1,
         updated_at = strftime('%Y-%m-%dT%H:%M:%f','now')
   WHERE id = 1;
END;

CREATE TRIGGER IF NOT EXISTS trg_wear_rev_account_ai
AFTER INSERT ON accounts
BEGIN
  UPDATE wear_sync_state
     SET catalog_revision = catalog_revision + 1,
         snapshot_revision = snapshot_revision + 1,
         updated_at = strftime('%Y-%m-%dT%H:%M:%f','now')
   WHERE id = 1;
END;

CREATE TRIGGER IF NOT EXISTS trg_wear_rev_account_au
AFTER UPDATE ON accounts
BEGIN
  UPDATE wear_sync_state
     SET catalog_revision = catalog_revision + 1,
         snapshot_revision = snapshot_revision + 1,
         updated_at = strftime('%Y-%m-%dT%H:%M:%f','now')
   WHERE id = 1;
END;

CREATE TRIGGER IF NOT EXISTS trg_wear_rev_category_ai
AFTER INSERT ON categories
BEGIN
  UPDATE wear_sync_state
     SET catalog_revision = catalog_revision + 1,
         snapshot_revision = snapshot_revision + 1,
         updated_at = strftime('%Y-%m-%dT%H:%M:%f','now')
   WHERE id = 1;
END;

CREATE TRIGGER IF NOT EXISTS trg_wear_rev_category_au
AFTER UPDATE ON categories
BEGIN
  UPDATE wear_sync_state
     SET catalog_revision = catalog_revision + 1,
         snapshot_revision = snapshot_revision + 1,
         updated_at = strftime('%Y-%m-%dT%H:%M:%f','now')
   WHERE id = 1;
END;

CREATE TRIGGER IF NOT EXISTS trg_wear_rev_ledger_ai
AFTER INSERT ON ledgers
BEGIN
  UPDATE wear_sync_state
     SET ledger_revision = ledger_revision + 1,
         snapshot_revision = snapshot_revision + 1,
         updated_at = strftime('%Y-%m-%dT%H:%M:%f','now')
   WHERE id = 1;
END;

CREATE TRIGGER IF NOT EXISTS trg_wear_rev_ledger_au
AFTER UPDATE ON ledgers
BEGIN
  UPDATE wear_sync_state
     SET ledger_revision = ledger_revision + 1,
         snapshot_revision = snapshot_revision + 1,
         updated_at = strftime('%Y-%m-%dT%H:%M:%f','now')
   WHERE id = 1;
END;
`,Oi=`-- Migration 046 — bank sync Architecture B account checkpoints
-- Account-level watermark / status (v1.1.1)
ALTER TABLE bank_accounts ADD COLUMN last_success_sync_at TEXT;
ALTER TABLE bank_accounts ADD COLUMN sync_cursor TEXT;
ALTER TABLE bank_accounts ADD COLUMN last_sync_status TEXT NOT NULL DEFAULT 'idle';
ALTER TABLE bank_accounts ADD COLUMN last_error TEXT;

-- Connection aggregate + opt-in auto-import
ALTER TABLE bank_connections ADD COLUMN last_attempt_at TEXT;
ALTER TABLE bank_connections ADD COLUMN last_full_success_at TEXT;
ALTER TABLE bank_connections ADD COLUMN auto_import_enabled INTEGER NOT NULL DEFAULT 0;
ALTER TABLE bank_transactions ADD COLUMN identity_scheme TEXT;

-- Best-effort backfill: copy connection last_sync_at onto enabled accounts
UPDATE bank_accounts
SET last_success_sync_at = (
  SELECT c.last_sync_at FROM bank_connections c
  WHERE c.ledger_id = bank_accounts.ledger_id
    AND c.id = bank_accounts.connection_id
    AND c.deleted_at IS NULL
  LIMIT 1
)
WHERE IFNULL(last_success_sync_at, '') = ''
  AND enabled = 1
  AND deleted_at IS NULL;

UPDATE bank_connections
SET last_full_success_at = last_sync_at
WHERE IFNULL(last_full_success_at, '') = ''
  AND IFNULL(last_sync_at, '') != ''
  AND deleted_at IS NULL;
`,Si=`-- Migration 047: restore deleted_log triggers lost by rebuild-by-rename
-- (026 / 045 DROP TABLE transactions) and cover SNAPSHOT_TABLE_ORDER tables
-- added after 018 that never received trg_deleted_log_*.
-- CREATE TRIGGER IF NOT EXISTS is idempotent for already-patched databases.

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_transactions
AFTER DELETE ON transactions
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'transactions',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.occurred_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_transaction_postings
AFTER DELETE ON transaction_postings
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'transaction_postings',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_budget_save_settlements
AFTER DELETE ON budget_save_settlements
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'budget_save_settlements',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_budget_containers
AFTER DELETE ON budget_containers
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'budget_containers',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_securities
AFTER DELETE ON securities
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'securities',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_security_transactions
AFTER DELETE ON security_transactions
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'security_transactions',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.occurred_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_credit_statements
AFTER DELETE ON credit_statements
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'credit_statements',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_credit_repayments
AFTER DELETE ON credit_repayments
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'credit_repayments',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.paid_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_credit_repayment_allocations
AFTER DELETE ON credit_repayment_allocations
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'credit_repayment_allocations',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.deleted_at, OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;
`,Ri=`-- Migration 048: soft-delete postings when parent transaction is soft-deleted.
-- FK ON DELETE CASCADE never fires for app-level deleted_at (DB-002 / DB-014).

DROP TRIGGER IF EXISTS trg_tx_soft_delete_postings;
CREATE TRIGGER trg_tx_soft_delete_postings
AFTER UPDATE OF deleted_at ON transactions
WHEN OLD.deleted_at IS NULL AND NEW.deleted_at IS NOT NULL
BEGIN
  UPDATE transaction_postings
     SET deleted_at = NEW.deleted_at,
         updated_at = COALESCE(NEW.updated_at, NEW.deleted_at)
   WHERE ledger_id = NEW.ledger_id
     AND transaction_id = NEW.id
     AND deleted_at IS NULL;
END;

DROP TRIGGER IF EXISTS trg_tx_soft_restore_postings;
CREATE TRIGGER trg_tx_soft_restore_postings
AFTER UPDATE OF deleted_at ON transactions
WHEN OLD.deleted_at IS NOT NULL AND NEW.deleted_at IS NULL
BEGIN
  UPDATE transaction_postings
     SET deleted_at = NULL,
         updated_at = COALESCE(NEW.updated_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
   WHERE ledger_id = NEW.ledger_id
     AND transaction_id = NEW.id
     AND deleted_at IS NOT NULL;
END;

UPDATE transaction_postings
   SET deleted_at = (
         SELECT t.deleted_at
           FROM transactions t
          WHERE t.ledger_id = transaction_postings.ledger_id
            AND t.id = transaction_postings.transaction_id
            AND t.deleted_at IS NOT NULL
       ),
       updated_at = COALESCE(updated_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
 WHERE deleted_at IS NULL
   AND EXISTS (
         SELECT 1
           FROM transactions t
          WHERE t.ledger_id = transaction_postings.ledger_id
            AND t.id = transaction_postings.transaction_id
            AND t.deleted_at IS NOT NULL
       );
`,bi=`ALTER TABLE budget_containers ADD COLUMN surplus_mode TEXT NOT NULL DEFAULT 'roll';

UPDATE budget_containers
SET surplus_mode = 'save'
WHERE budget_save_enabled = 1;
`,yi=`ALTER TABLE reimbursements ADD COLUMN paid_minor INTEGER NOT NULL DEFAULT 0;
ALTER TABLE reimbursement_items ADD COLUMN settled_minor INTEGER NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS reimbursement_payments (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  reimbursement_id TEXT NOT NULL,
  account_id TEXT,
  paid_at TEXT NOT NULL,
  amount_minor INTEGER NOT NULL CHECK (amount_minor > 0),
  generated_tx_id TEXT,
  note TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, reimbursement_id) REFERENCES reimbursements(ledger_id, id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, account_id) REFERENCES accounts(ledger_id, id) ON DELETE SET NULL,
  FOREIGN KEY (ledger_id, generated_tx_id) REFERENCES transactions(ledger_id, id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS reimbursement_payment_allocations (
  ledger_id TEXT NOT NULL,
  id TEXT NOT NULL,
  payment_id TEXT NOT NULL,
  item_id TEXT NOT NULL,
  amount_minor INTEGER NOT NULL CHECK (amount_minor > 0),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ledger_id, id),
  FOREIGN KEY (ledger_id, payment_id) REFERENCES reimbursement_payments(ledger_id, id) ON DELETE CASCADE,
  FOREIGN KEY (ledger_id, item_id) REFERENCES reimbursement_items(ledger_id, id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_reim_payments_claim
  ON reimbursement_payments(ledger_id, reimbursement_id, paid_at);
CREATE INDEX IF NOT EXISTS idx_reim_pay_alloc_payment
  ON reimbursement_payment_allocations(ledger_id, payment_id);

UPDATE reimbursement_items
SET settled_minor = amount_minor
WHERE reimbursement_id IN (
  SELECT id FROM reimbursements WHERE status = 'paid' AND deleted_at IS NULL
)
AND settled_minor = 0;

UPDATE reimbursements
SET paid_minor = total_minor
WHERE status = 'paid'
  AND deleted_at IS NULL
  AND paid_minor = 0
  AND total_minor > 0;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_reimbursement_payments
AFTER DELETE ON reimbursement_payments
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'reimbursement_payments',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.updated_at, OLD.paid_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;

CREATE TRIGGER IF NOT EXISTS trg_deleted_log_reimbursement_payment_allocations
AFTER DELETE ON reimbursement_payment_allocations
BEGIN
  INSERT INTO deleted_log (ledger_id, table_name, row_pk, payload_json, deleted_at)
  VALUES (
    OLD.ledger_id,
    'reimbursement_payment_allocations',
    OLD.id,
    json_object('id', OLD.id),
    COALESCE(OLD.updated_at, OLD.created_at, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
END;
`,Di=`ALTER TABLE reimbursement_items ADD COLUMN amount_manual_override INTEGER NOT NULL DEFAULT 0 CHECK (amount_manual_override IN (0, 1));
`;function Ii(e){const t=[];let n="",a="",r="",i=!1,o=!1,s=!1,c=!1,d="";const E=()=>{if(!a)return;const T=a.toUpperCase();T==="TRIGGER"&&n.toUpperCase().includes("CREATE")&&(i=!0),r=T,a=""},u=()=>{const T=n.trim();T&&t.push(T),n="",a="",r="",i=!1,o=!1,s=!1,c=!1,d=""};for(let T=0;T<e.length;T+=1){const g=e[T],N=e[T+1];if(o){g===`
`?(s||(n+=g),o=!1,s=!1):s||(n+=g);continue}if(c){n+=g,g==="*"&&N==="/"&&(n+=N,T+=1,c=!1);continue}if(d){n+=g,g===d&&(d==="'"&&N==="'"?(n+=N,T+=1):d="");continue}if(g==="-"&&N==="-"){n+=g,n+=N,T+=1,E(),o=!0,s=!1;continue}if(g==="#"){E(),o=!0,s=!0;continue}if(g==="/"&&N==="*"){n+=g,n+=N,T+=1,E(),c=!0;continue}if(n+=g,g==="'"||g==='"'||g==="`"){E(),d=g;continue}/[A-Za-z0-9_]/.test(g)?a+=g:E(),g===";"&&(!i||r==="END")&&u()}return E(),u(),t}function nn(e){const t=String(e?.message??e??"").toLowerCase();return t.includes("duplicate column name")||t.includes("already exists")||t.includes("duplicate index name")}function Ci(e){return Ii(e).map(t=>({statement:t,values:[]}))}async function me(e,t){await e.executeSet([{statement:t,values:[]}])}function Ui(e){return`mig_sp_${e}`}function hi(e){return typeof e?.beginTransaction=="function"}function wi(e){return/^\s*ALTER\s+TABLE\b/i.test(String(e??""))}async function vi(e,t){for(const n of t)try{await e.executeSet([n])}catch(a){if(!nn(a))throw a}}async function ki(e,t){let n=!1;try{await me(e,"BEGIN;"),n=!0}catch{}try{for(let a=0;a<t.length;a+=1){const r=t[a],i=wi(r.statement),o=Ui(a);i&&await me(e,`SAVEPOINT ${o};`);try{await e.executeSet([r]),i&&await me(e,`RELEASE ${o};`)}catch(s){if(i){try{await me(e,`ROLLBACK TO ${o};`)}catch{}try{await me(e,`RELEASE ${o};`)}catch{}}if(!nn(s))throw s}}n&&await me(e,"COMMIT;")}catch(a){if(n)try{await me(e,"ROLLBACK;")}catch{}throw a}}async function Xi(e,t){const n=Ci(t);if(n.length){if(hi(e)){await vi(e,n);return}await ki(e,n)}}const Fi=Object.freeze([20,21,22,27,29]);function Mi(e){const t=new Set(Fi),n=[...new Set((e??[]).map(a=>Number(a?.version)).filter(a=>t.has(a)))].sort((a,r)=>a-r);if(n.length>0)throw new Error(`Do NOT reuse reserved migration versions ${n.join(", ")} — existing devices would skip the new SQL.`)}const Bi="APP_DOWNGRADE_BLOCKED",ar="data_floor_app_version",ir="data_floor_schema_version",rn="straw.data_floor.v1";function or(){return String(ba?.version).trim()}function wn(e){const t=String(e??"").trim().replace(/^v/i,"").match(/\d+/g);return t?.length?t.map(n=>Number.parseInt(String(n),10)).map(n=>Number.isFinite(n)?Math.max(0,n):0):[]}function Ht(e,t){const n=wn(e),a=wn(t),r=Math.max(n.length,a.length,3);for(let i=0;i<r;i+=1){const o=Number(n[i]??0),s=Number(a[i]??0);if(o>s)return 1;if(o<s)return-1}return 0}function xi(e={}){const t=String(e.reason??"unknown").trim()||"unknown",n=String(e.floorAppVersion??"").trim(),a=String(e.currentAppVersion??"").trim(),r=Number(e.floorSchemaVersion??0),i=Number(e.knownSchemaMax??0);let o="偵測到本機資料曾由較新版本寫入。為避免資料回損，已阻止此舊版開啟帳本。請改安裝相同或更新的版本。";t==="schema_ahead"?o=`本機資料庫 schema（${r}）高於此 App 支援上限（${i}）。為避免資料回損，已阻止開啟。請改安裝較新版本。`:t==="app_version_ahead"&&n&&a&&(o=`本機資料曾由 App ${n} 寫入，目前版本為 ${a}。為避免資料回損，已阻止開啟。請改安裝 ${n} 或更新版本。`);const s=new Error(o);return s.code=Bi,s.i18nKey="app.downgrade_blocked",s.reason=t,s.floorAppVersion=n||null,s.currentAppVersion=a||null,s.floorSchemaVersion=Number.isFinite(r)?r:null,s.knownSchemaMax=Number.isFinite(i)?i:null,s.recoverable=!1,s.silentWipeBlocked=!0,s}function an(){try{return globalThis.localStorage??null}catch{return null}}function sr(){const e=an();if(!e)return{appVersion:"",schemaVersion:0};try{const t=e.getItem(rn);if(!t)return{appVersion:"",schemaVersion:0};const n=JSON.parse(t);return{appVersion:String(n?.appVersion??"").trim(),schemaVersion:Number.parseInt(String(n?.schemaVersion??"0"),10)||0}}catch{return{appVersion:"",schemaVersion:0}}}function Gi({appVersion:e,schemaVersion:t}={}){const n=an();if(!n)return;const a=String(e??"").trim(),r=Number.parseInt(String(t??"0"),10)||0,i=sr(),o=a&&(!i.appVersion||Ht(a,i.appVersion)>0)?a:i.appVersion,s=Math.max(i.schemaVersion||0,r||0);try{n.setItem(rn,JSON.stringify({appVersion:o,schemaVersion:s,updatedAt:new Date().toISOString()}))}catch{}}function Pi(){const e=an();if(e)try{e.removeItem(rn)}catch{}}function ji({knownSchemaMax:e,dbMaxSchemaVersion:t=0,floorSchemaVersion:n=0,prefsSchemaVersion:a=0,floorAppVersion:r="",prefsAppVersion:i="",currentAppVersion:o=""}={}){const s=Number(e??0)||0,c=Number(t??0)||0,d=Math.max(Number(n??0)||0,Number(a??0)||0,c);if(s>0&&d>s)return{reason:"schema_ahead",floorSchemaVersion:d,knownSchemaMax:s,currentAppVersion:o,floorAppVersion:r||i||""};const E=(()=>{const T=String(r??"").trim(),g=String(i??"").trim();return T&&g?Ht(T,g)>=0?T:g:T||g})(),u=String(o??"").trim();return E&&u&&Ht(u,E)<0?{reason:"app_version_ahead",floorAppVersion:E,currentAppVersion:u,floorSchemaVersion:d,knownSchemaMax:s}:null}function Hi(e={}){const t=ji(e);if(t)throw xi(t)}const on=[{version:1,name:"init_schema",sql:Fa},{version:2,name:"transaction_reimbursement_flags",sql:Ma},{version:3,name:"transaction_budget_analysis_flags",sql:Ba},{version:4,name:"account_category_icons",sql:xa},{version:5,name:"default_icons_backfill",sql:Ga},{version:6,name:"ledger_sort_order",sql:Pa},{version:7,name:"remove_default_sample_transaction",sql:ja},{version:8,name:"bank_sync",sql:Ha},{version:9,name:"allow_zero_amount_transaction",sql:Ka},{version:10,name:"account_include_in_assets",sql:Ya},{version:11,name:"reimbursement_advances",sql:Wa},{version:12,name:"reimbursement_item_entry_type",sql:$a},{version:13,name:"budget_item_daily_rules",sql:qa},{version:14,name:"reimbursement_advance_category",sql:za},{version:15,name:"savings_jars",sql:Va},{version:16,name:"loan_payment_interest_tx",sql:Ja},{version:17,name:"account_credit_profile",sql:Za},{version:18,name:"shared_sync_deleted_log",sql:Qa},{version:19,name:"bank_transaction_metadata",sql:ei},{version:23,name:"reimbursement_item_advance_source",sql:ti},{version:24,name:"savings_jars_auto_save",sql:ni},{version:25,name:"budget_save",sql:ri},{version:26,name:"transaction_origin_type_refund",sql:ai},{version:28,name:"advance_return_amount",sql:ii},{version:30,name:"account_group_statistics",sql:oi},{version:31,name:"remove_invoice_carrier",sql:si},{version:32,name:"einvoice_import",sql:di},{version:33,name:"einvoice_credential_password_iv",sql:ci},{version:34,name:"budget_containers",sql:_i},{version:35,name:"category_default_flags",sql:Ei},{version:36,name:"transaction_reimburse_target",sql:ui},{version:37,name:"einvoice_carrier_sync",sql:li},{version:38,name:"budget_container_period_mode",sql:Ti},{version:39,name:"budget_pay_cycle",sql:mi},{version:40,name:"transaction_editor_attribution",sql:gi},{version:41,name:"securities",sql:Li},{version:42,name:"securities_settlement_v2",sql:Ni},{version:43,name:"credit_card_system_p0",sql:pi},{version:44,name:"security_sell_source_buy",sql:fi},{version:45,name:"wear_companion",sql:Ai},{version:46,name:"bank_sync_account_checkpoints",sql:Oi},{version:47,name:"restore_deleted_log_triggers",sql:Si},{version:48,name:"soft_delete_transaction_postings",sql:Ri},{version:49,name:"budget_container_surplus_mode",sql:bi},{version:50,name:"claim_sheet_payments",sql:yi},{version:51,name:"reimbursement_item_amount_manual",sql:Di}];Mi(on);function dr(){return on.reduce((e,t)=>Math.max(e,Number(t.version)||0),0)}const vn="legacy_schema_patched_v1",Ki={ledgers:["ALTER TABLE ledgers ADD COLUMN currency_code TEXT NOT NULL DEFAULT 'TWD';","ALTER TABLE ledgers ADD COLUMN timezone TEXT NOT NULL DEFAULT 'Asia/Taipei';","ALTER TABLE ledgers ADD COLUMN color TEXT;","ALTER TABLE ledgers ADD COLUMN icon TEXT;","ALTER TABLE ledgers ADD COLUMN sort_order INTEGER NOT NULL DEFAULT 0;","ALTER TABLE ledgers ADD COLUMN is_archived INTEGER NOT NULL DEFAULT 0;","ALTER TABLE ledgers ADD COLUMN created_at TEXT;","ALTER TABLE ledgers ADD COLUMN updated_at TEXT;","ALTER TABLE ledgers ADD COLUMN deleted_at TEXT;"],account_groups:["ALTER TABLE account_groups ADD COLUMN sort_order INTEGER NOT NULL DEFAULT 0;","ALTER TABLE account_groups ADD COLUMN is_archived INTEGER NOT NULL DEFAULT 0;","ALTER TABLE account_groups ADD COLUMN deleted_at TEXT;","ALTER TABLE account_groups ADD COLUMN created_at TEXT;","ALTER TABLE account_groups ADD COLUMN updated_at TEXT;"],accounts:["ALTER TABLE accounts ADD COLUMN group_id TEXT;","ALTER TABLE accounts ADD COLUMN account_type TEXT NOT NULL DEFAULT 'asset';","ALTER TABLE accounts ADD COLUMN account_kind TEXT NOT NULL DEFAULT 'cash';","ALTER TABLE accounts ADD COLUMN allow_negative INTEGER NOT NULL DEFAULT 0;","ALTER TABLE accounts ADD COLUMN include_in_assets INTEGER NOT NULL DEFAULT 1;","ALTER TABLE accounts ADD COLUMN include_in_group_statistics INTEGER NOT NULL DEFAULT 1;","ALTER TABLE accounts ADD COLUMN opening_balance_minor INTEGER NOT NULL DEFAULT 0;","ALTER TABLE accounts ADD COLUMN currency_code TEXT NOT NULL DEFAULT 'TWD';","ALTER TABLE accounts ADD COLUMN icon TEXT;","ALTER TABLE accounts ADD COLUMN credit_limit_minor INTEGER NOT NULL DEFAULT 0;","ALTER TABLE accounts ADD COLUMN repayment_reminder_day INTEGER;","ALTER TABLE accounts ADD COLUMN statement_close_day INTEGER;","ALTER TABLE accounts ADD COLUMN payment_due_day INTEGER;","ALTER TABLE accounts ADD COLUMN card_last4 TEXT;","ALTER TABLE accounts ADD COLUMN issuer TEXT;","ALTER TABLE accounts ADD COLUMN sort_order INTEGER NOT NULL DEFAULT 0;","ALTER TABLE accounts ADD COLUMN is_archived INTEGER NOT NULL DEFAULT 0;","ALTER TABLE accounts ADD COLUMN deleted_at TEXT;","ALTER TABLE accounts ADD COLUMN created_at TEXT;","ALTER TABLE accounts ADD COLUMN updated_at TEXT;"],category_groups:["ALTER TABLE category_groups ADD COLUMN sort_order INTEGER NOT NULL DEFAULT 0;","ALTER TABLE category_groups ADD COLUMN is_archived INTEGER NOT NULL DEFAULT 0;","ALTER TABLE category_groups ADD COLUMN deleted_at TEXT;","ALTER TABLE category_groups ADD COLUMN created_at TEXT;","ALTER TABLE category_groups ADD COLUMN updated_at TEXT;"],categories:["ALTER TABLE categories ADD COLUMN group_id TEXT;","ALTER TABLE categories ADD COLUMN kind TEXT NOT NULL DEFAULT 'expense';","ALTER TABLE categories ADD COLUMN icon TEXT;","ALTER TABLE categories ADD COLUMN is_budgetable INTEGER NOT NULL DEFAULT 1;","ALTER TABLE categories ADD COLUMN sort_order INTEGER NOT NULL DEFAULT 0;","ALTER TABLE categories ADD COLUMN is_archived INTEGER NOT NULL DEFAULT 0;","ALTER TABLE categories ADD COLUMN deleted_at TEXT;","ALTER TABLE categories ADD COLUMN created_at TEXT;","ALTER TABLE categories ADD COLUMN updated_at TEXT;"],transactions:["ALTER TABLE transactions ADD COLUMN type TEXT NOT NULL DEFAULT 'expense';","ALTER TABLE transactions ADD COLUMN transfer_group_id TEXT;","ALTER TABLE transactions ADD COLUMN account_id TEXT;","ALTER TABLE transactions ADD COLUMN peer_account_id TEXT;","ALTER TABLE transactions ADD COLUMN category_id TEXT;","ALTER TABLE transactions ADD COLUMN amount_minor INTEGER;","ALTER TABLE transactions ADD COLUMN occurred_at TEXT;","ALTER TABLE transactions ADD COLUMN posted_at TEXT;","ALTER TABLE transactions ADD COLUMN note TEXT;","ALTER TABLE transactions ADD COLUMN location TEXT;","ALTER TABLE transactions ADD COLUMN tags_json TEXT;","ALTER TABLE transactions ADD COLUMN origin_type TEXT NOT NULL DEFAULT 'manual';","ALTER TABLE transactions ADD COLUMN external_ref_id TEXT;","ALTER TABLE transactions ADD COLUMN idempotency_key TEXT;","ALTER TABLE transactions ADD COLUMN include_in_budget INTEGER NOT NULL DEFAULT 1;","ALTER TABLE transactions ADD COLUMN include_in_analysis INTEGER NOT NULL DEFAULT 1;","ALTER TABLE transactions ADD COLUMN deleted_at TEXT;","ALTER TABLE transactions ADD COLUMN created_at TEXT;","ALTER TABLE transactions ADD COLUMN updated_at TEXT;","ALTER TABLE transactions ADD COLUMN created_by_user_id TEXT;","ALTER TABLE transactions ADD COLUMN created_by_display_name TEXT;","ALTER TABLE transactions ADD COLUMN updated_by_user_id TEXT;","ALTER TABLE transactions ADD COLUMN updated_by_display_name TEXT;"],transaction_attachments:["ALTER TABLE transaction_attachments ADD COLUMN file_uri TEXT;","ALTER TABLE transaction_attachments ADD COLUMN mime_type TEXT;","ALTER TABLE transaction_attachments ADD COLUMN file_size INTEGER;","ALTER TABLE transaction_attachments ADD COLUMN checksum TEXT;","ALTER TABLE transaction_attachments ADD COLUMN created_at TEXT;"],counterparties:["ALTER TABLE counterparties ADD COLUMN contact_json TEXT;","ALTER TABLE counterparties ADD COLUMN note TEXT;","ALTER TABLE counterparties ADD COLUMN is_archived INTEGER NOT NULL DEFAULT 0;","ALTER TABLE counterparties ADD COLUMN created_at TEXT;","ALTER TABLE counterparties ADD COLUMN updated_at TEXT;"],loans:["ALTER TABLE loans ADD COLUMN counterparty_id TEXT;","ALTER TABLE loans ADD COLUMN direction TEXT NOT NULL DEFAULT 'lend';","ALTER TABLE loans ADD COLUMN principal_minor INTEGER NOT NULL DEFAULT 0;","ALTER TABLE loans ADD COLUMN interest_rule_json TEXT;","ALTER TABLE loans ADD COLUMN start_date TEXT;","ALTER TABLE loans ADD COLUMN due_date TEXT;","ALTER TABLE loans ADD COLUMN status TEXT NOT NULL DEFAULT 'active';","ALTER TABLE loans ADD COLUMN settled_at TEXT;","ALTER TABLE loans ADD COLUMN note TEXT;","ALTER TABLE loans ADD COLUMN created_at TEXT;","ALTER TABLE loans ADD COLUMN updated_at TEXT;","ALTER TABLE loans ADD COLUMN deleted_at TEXT;"],loan_payments:["ALTER TABLE loan_payments ADD COLUMN loan_id TEXT;","ALTER TABLE loan_payments ADD COLUMN account_id TEXT;","ALTER TABLE loan_payments ADD COLUMN paid_at TEXT;","ALTER TABLE loan_payments ADD COLUMN amount_minor INTEGER;","ALTER TABLE loan_payments ADD COLUMN principal_component_minor INTEGER;","ALTER TABLE loan_payments ADD COLUMN interest_component_minor INTEGER;","ALTER TABLE loan_payments ADD COLUMN generated_tx_id TEXT;","ALTER TABLE loan_payments ADD COLUMN generated_interest_tx_id TEXT;","ALTER TABLE loan_payments ADD COLUMN note TEXT;","ALTER TABLE loan_payments ADD COLUMN created_at TEXT;","ALTER TABLE loan_payments ADD COLUMN updated_at TEXT;"],reimbursements:["ALTER TABLE reimbursements ADD COLUMN title TEXT;","ALTER TABLE reimbursements ADD COLUMN counterparty_id TEXT;","ALTER TABLE reimbursements ADD COLUMN status TEXT NOT NULL DEFAULT 'draft';","ALTER TABLE reimbursements ADD COLUMN submitted_at TEXT;","ALTER TABLE reimbursements ADD COLUMN approved_at TEXT;","ALTER TABLE reimbursements ADD COLUMN paid_at TEXT;","ALTER TABLE reimbursements ADD COLUMN paid_tx_id TEXT;","ALTER TABLE reimbursements ADD COLUMN total_minor INTEGER NOT NULL DEFAULT 0;","ALTER TABLE reimbursements ADD COLUMN note TEXT;","ALTER TABLE reimbursements ADD COLUMN idempotency_key TEXT;","ALTER TABLE reimbursements ADD COLUMN created_at TEXT;","ALTER TABLE reimbursements ADD COLUMN updated_at TEXT;","ALTER TABLE reimbursements ADD COLUMN deleted_at TEXT;","ALTER TABLE reimbursements ADD COLUMN paid_minor INTEGER NOT NULL DEFAULT 0;"],reimbursement_items:["ALTER TABLE reimbursement_items ADD COLUMN source_type TEXT NOT NULL DEFAULT 'manual';","ALTER TABLE reimbursement_items ADD COLUMN entry_type TEXT NOT NULL DEFAULT 'expense';","ALTER TABLE reimbursement_items ADD COLUMN transaction_id TEXT;","ALTER TABLE reimbursement_items ADD COLUMN category_id TEXT;","ALTER TABLE reimbursement_items ADD COLUMN account_id TEXT;","ALTER TABLE reimbursement_items ADD COLUMN description TEXT;","ALTER TABLE reimbursement_items ADD COLUMN amount_minor INTEGER;","ALTER TABLE reimbursement_items ADD COLUMN occurred_at TEXT;","ALTER TABLE reimbursement_items ADD COLUMN attachment_uri TEXT;","ALTER TABLE reimbursement_items ADD COLUMN created_at TEXT;","ALTER TABLE reimbursement_items ADD COLUMN updated_at TEXT;","ALTER TABLE reimbursement_items ADD COLUMN settled_minor INTEGER NOT NULL DEFAULT 0;"],reimbursement_advances:["ALTER TABLE reimbursement_advances ADD COLUMN category_id TEXT;"],budgets:["ALTER TABLE budgets ADD COLUMN name TEXT;","ALTER TABLE budgets ADD COLUMN include_transfers INTEGER NOT NULL DEFAULT 0;","ALTER TABLE budgets ADD COLUMN include_loan_repayments INTEGER NOT NULL DEFAULT 0;","ALTER TABLE budgets ADD COLUMN include_reimbursed_expenses INTEGER NOT NULL DEFAULT 0;","ALTER TABLE budgets ADD COLUMN budget_save_total_enabled INTEGER NOT NULL DEFAULT 0;","ALTER TABLE budgets ADD COLUMN budget_save_total_target_account_id TEXT;","ALTER TABLE budgets ADD COLUMN budget_save_total_source_account_id TEXT;","ALTER TABLE budgets ADD COLUMN created_at TEXT;","ALTER TABLE budgets ADD COLUMN updated_at TEXT;","ALTER TABLE budgets ADD COLUMN deleted_at TEXT;"],budget_items:["ALTER TABLE budget_items ADD COLUMN scope_type TEXT NOT NULL DEFAULT 'category';","ALTER TABLE budget_items ADD COLUMN category_id TEXT;","ALTER TABLE budget_items ADD COLUMN category_group_id TEXT;","ALTER TABLE budget_items ADD COLUMN amount_minor INTEGER NOT NULL DEFAULT 0;","ALTER TABLE budget_items ADD COLUMN amount_mode TEXT NOT NULL DEFAULT 'fixed';","ALTER TABLE budget_items ADD COLUMN day_rule_unit TEXT NOT NULL DEFAULT 'none';","ALTER TABLE budget_items ADD COLUMN day_rule_values_json TEXT NOT NULL DEFAULT '[]';","ALTER TABLE budget_items ADD COLUMN budget_save_enabled INTEGER NOT NULL DEFAULT 0;","ALTER TABLE budget_items ADD COLUMN budget_save_target_account_id TEXT;","ALTER TABLE budget_items ADD COLUMN budget_save_source_account_id TEXT;","ALTER TABLE budget_items ADD COLUMN sort_order INTEGER NOT NULL DEFAULT 0;","ALTER TABLE budget_items ADD COLUMN created_at TEXT;","ALTER TABLE budget_items ADD COLUMN updated_at TEXT;"],savings_jars:["ALTER TABLE savings_jars ADD COLUMN auto_save_source_account_id TEXT;","ALTER TABLE savings_jars ADD COLUMN auto_save_amount_minor INTEGER;","ALTER TABLE savings_jars ADD COLUMN auto_save_interval_value INTEGER;","ALTER TABLE savings_jars ADD COLUMN auto_save_interval_unit TEXT;","ALTER TABLE savings_jars ADD COLUMN auto_save_start_date TEXT;","ALTER TABLE savings_jars ADD COLUMN auto_save_charge_day INTEGER;","ALTER TABLE savings_jars ADD COLUMN auto_save_paused INTEGER NOT NULL DEFAULT 0;"],app_settings:["ALTER TABLE app_settings ADD COLUMN value_json TEXT;","ALTER TABLE app_settings ADD COLUMN updated_at TEXT;"],deleted_log:["ALTER TABLE deleted_log ADD COLUMN payload_json TEXT;","ALTER TABLE deleted_log ADD COLUMN deleted_at TEXT;"],security_transactions:["ALTER TABLE security_transactions ADD COLUMN source_buy_tx_id TEXT;"]};async function ne(e,t){return!!(await e.query(`SELECT 1 AS ok
     FROM sqlite_master
     WHERE type = 'table'
       AND name = ?
     LIMIT 1;`,[t]))?.values?.length}async function Yi(e,t,n){if(await ne(e,t))for(const a of n)try{await e.execute(a)}catch(r){if(!nn(r))throw r}}async function Wi(e){for(const[n,a]of Object.entries(Ki))await Yi(e,n,a);const t="strftime('%Y-%m-%dT%H:%M:%fZ','now')";await ne(e,"transactions")&&(await e.execute(`UPDATE transactions
       SET created_at = COALESCE(created_at, ${t}),
           updated_at = COALESCE(updated_at, created_at, ${t});`),await e.execute(`UPDATE transactions
       SET occurred_at = COALESCE(occurred_at, created_at, updated_at, ${t}),
           amount_minor = COALESCE(amount_minor, 0),
           origin_type = COALESCE(origin_type, 'manual'),
           include_in_budget = COALESCE(include_in_budget, 1),
           include_in_analysis = COALESCE(include_in_analysis, 1);`),await e.execute(`UPDATE transactions
       SET include_in_budget = 0,
           include_in_analysis = 0
       WHERE origin_type = 'reimbursement';`)),await ne(e,"budgets")&&await e.execute(`UPDATE budgets
       SET created_at = COALESCE(created_at, ${t}),
           updated_at = COALESCE(updated_at, created_at, ${t}),
           include_transfers = COALESCE(include_transfers, 0),
           include_loan_repayments = COALESCE(include_loan_repayments, 0),
           include_reimbursed_expenses = COALESCE(include_reimbursed_expenses, 0),
           budget_save_total_enabled = COALESCE(budget_save_total_enabled, 0);`),await ne(e,"budget_items")&&await e.execute(`UPDATE budget_items
       SET created_at = COALESCE(created_at, ${t}),
           updated_at = COALESCE(updated_at, created_at, ${t}),
           sort_order = COALESCE(sort_order, 0),
           amount_minor = COALESCE(amount_minor, 0),
           amount_mode = COALESCE(amount_mode, 'fixed'),
           day_rule_unit = COALESCE(day_rule_unit, 'none'),
           day_rule_values_json = COALESCE(day_rule_values_json, '[]'),
           budget_save_enabled = COALESCE(budget_save_enabled, 0);`),await ne(e,"accounts")&&await e.execute(`UPDATE accounts
       SET created_at = COALESCE(created_at, ${t}),
           updated_at = COALESCE(updated_at, created_at, ${t}),
           sort_order = COALESCE(sort_order, 0),
           opening_balance_minor = COALESCE(opening_balance_minor, 0),
           account_type = COALESCE(account_type, 'asset'),
           allow_negative = COALESCE(allow_negative, 0),
           include_in_assets = COALESCE(include_in_assets, 1),
           include_in_group_statistics = COALESCE(include_in_group_statistics, 1),
           currency_code = COALESCE(currency_code, 'TWD'),
           is_archived = COALESCE(is_archived, 0);`),await ne(e,"ledgers")&&await e.execute(`UPDATE ledgers
       SET created_at = COALESCE(created_at, ${t}),
           updated_at = COALESCE(updated_at, created_at, ${t}),
           sort_order = COALESCE(sort_order, 0),
           is_archived = COALESCE(is_archived, 0),
           currency_code = COALESCE(currency_code, 'TWD'),
           timezone = COALESCE(timezone, 'Asia/Taipei');`),await ne(e,"categories")&&await e.execute(`UPDATE categories
       SET created_at = COALESCE(created_at, ${t}),
           updated_at = COALESCE(updated_at, created_at, ${t}),
           sort_order = COALESCE(sort_order, 0),
           kind = COALESCE(kind, 'expense'),
           is_budgetable = COALESCE(is_budgetable, 1),
           is_archived = COALESCE(is_archived, 0);`),await ne(e,"app_settings")&&await e.execute(`UPDATE app_settings
       SET value_json = COALESCE(value_json, '{}'),
           updated_at = COALESCE(updated_at, ${t});`),await ne(e,"savings_jars")&&await e.execute(`UPDATE savings_jars
       SET created_at = COALESCE(created_at, ${t}),
           updated_at = COALESCE(updated_at, created_at, ${t}),
           auto_save_paused = COALESCE(auto_save_paused, 0);`)}async function $i(e){await e.execute(`
    CREATE TABLE IF NOT EXISTS schema_meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );
  `)}async function Kt(e,t){const n=await e.query(`SELECT value
     FROM schema_meta
     WHERE key = ?
     LIMIT 1;`,[t]);return String(n?.values?.[0]?.value??"")}async function Yt(e,t,n){await e.run(`INSERT INTO schema_meta (key, value, updated_at)
     VALUES (?, ?, strftime('%Y-%m-%dT%H:%M:%fZ','now'))
     ON CONFLICT(key) DO UPDATE SET
       value = excluded.value,
       updated_at = excluded.updated_at;`,[t,String(n??"")])}async function cr(e){try{const t=await e.query("SELECT MAX(version) AS max_version FROM schema_migrations;");return Number.parseInt(String(t?.values?.[0]?.max_version??"0"),10)||0}catch{return 0}}async function qi(e){const t=dr(),n=await cr(e),a=await Kt(e,ar).catch(()=>""),r=await Kt(e,ir).catch(()=>""),i=Number.parseInt(String(r||"0"),10)||0,o=sr();Hi({knownSchemaMax:t,dbMaxSchemaVersion:n,floorSchemaVersion:i,prefsSchemaVersion:o.schemaVersion,floorAppVersion:a,prefsAppVersion:o.appVersion,currentAppVersion:or()})}async function zi(e){const t=dr(),n=await cr(e),a=Math.max(t,n),r=or();r&&await Yt(e,ar,r),await Yt(e,ir,String(a)),Gi({appVersion:r,schemaVersion:a})}async function Vi(e){await $i(e),await Kt(e,vn).then(r=>r==="1").catch(()=>!1)||(await Wi(e),await Yt(e,vn,"1")),await e.execute(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      applied_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );
  `),await qi(e);const n=await e.query("SELECT version FROM schema_migrations ORDER BY version ASC;"),a=new Set((n?.values??[]).map(r=>r.version));for(const r of on)a.has(r.version)||(await Xi(e,r.sql),await e.run("INSERT INTO schema_migrations (version, name) VALUES (?, ?);",[r.version,r.name]));await zi(e)}let Ji=1,ot=null;function Zi(){const e=Ji++;return{id:`txctx_${e}_${Date.now().toString(36)}`,token:`tok_${e}_${Math.random().toString(36).slice(2,10)}`,depth:0,status:"open"}}function _r(){return ot}async function Qi(e,t){const n=ot;ot=e;try{return await t()}finally{ot=n}}class eo{constructor(){this._tail=Promise.resolve(),this._pending=0}get pendingCount(){return this._pending}enqueue(t){this._pending+=1;const n=this._tail.then(()=>t());return this._tail=n.then(()=>{this._pending=Math.max(0,this._pending-1)},()=>{this._pending=Math.max(0,this._pending-1)}),n}}const to=new eo,kn="/app/assets".replace(/\/{2,}/g,"/");let Be=null,kt=null;async function no(){if(!customElements.get("jeep-sqlite")){if(kt||(kt=(async()=>{try{await Sa(window)}catch(e){console.warn("[sqlite] loader registration failed, fallback to esm bundle",e),await Qn(()=>import("./vendor-sqlite-DBXcMGql.js").then(t=>t.j),[])}})()),await kt,!customElements.get("jeep-sqlite"))throw new Error("jeep-sqlite custom element registration failed");await customElements.whenDefined("jeep-sqlite")}}async function ro(){if(A.getPlatform()==="web")return Be||(Be=(async()=>{await no();const e=document.querySelector("jeep-sqlite")??document.createElement("jeep-sqlite");e.wasmPath=kn,e.setAttribute("wasmpath",kn),e.parentElement||document.body.appendChild(e),await Promise.resolve(),await new Zn(er).initWebStore()})().catch(e=>{throw Be=null,e}),Be)}const ao=Object.freeze({USER_RESET_ALL:"user_reset_all",USER_IMPORT_JSON:"user_import_json",USER_RESTORE_GOOGLE_BACKUP:"user_restore_google_backup",USER_RESTORE_WEBDAV_BACKUP:"user_restore_webdav_backup",USER_RESTORE_LOCAL_RECOVERY:"user_restore_local_recovery"}),io="LOCAL_DB_INTEGRITY",oo="EMPTY_REMOTE_REPLACE_BLOCKED",so="DATA_WIPE_DENIED",Er="straw.data_wipe_audit.v1",sn=40,co=new Set(Object.values(ao));function Xt(e,t={}){const n=String(e?.message??e??"").trim(),a=String(t.message??"").trim()||"本機資料庫無法安全開啟。系統不會自動清空帳本；請從備份／Google Drive／匯入還原，或至資料管理明確重設。",r=new Error(a);if(r.code=io,r.i18nKey=t.i18nKey||"app.local_db_integrity",r.originalMessage=n,r.recoverable=!1,r.silentWipeBlocked=!0,e&&typeof e=="object")try{r.cause=e}catch{}return r}function oc(e={}){const t=Number(e.localTransactionCount??0),n=Number(e.remoteTransactionCount??0),a=String(e.message??"").trim()||`遠端帳本快照交易數（${n}）為空，但本機仍有 ${t} 筆交易；已阻止覆蓋以避免 silent wipe。請改用合併同步、從備份還原，或在確認後以匯入／重設路徑處理。`,r=new Error(a);return r.code=oo,r.i18nKey=e.i18nKey||"settings_google_sync.error.empty_remote_replace_blocked",r.localTransactionCount=t,r.remoteTransactionCount=n,r.silentWipeBlocked=!0,r}function _o(e={}){const t=String(e.reason??"").trim(),n=String(e.source??"").trim();if(!(e.confirmed===!0)||!co.has(t)||!n){const r=new Error("本機資料清空被拒絕：缺少使用者確認或合法 wipe 理由。FK／migration／bootstrap 不得靜默 wipe。");throw r.code=so,r.i18nKey="sqlite.error.data_wipe_denied",r.silentWipeBlocked=!0,r}return{reason:t,source:n,confirmed:!0}}function Eo(){if(typeof localStorage>"u")return[];try{const e=localStorage.getItem(Er),t=e?JSON.parse(e):[];return Array.isArray(t)?t:[]}catch{return[]}}function uo(e){if(!(typeof localStorage>"u"))try{localStorage.setItem(Er,JSON.stringify(e.slice(0,sn)))}catch{}}function lo(e={}){const t={at:String(e.at??new Date().toISOString()),reason:String(e.reason??""),source:String(e.source??""),confirmed:e.confirmed===!0,note:String(e.note??"").slice(0,240)},n=[t,...Eo()].slice(0,sn);return uo(n),typeof console<"u"&&typeof console.info=="function"&&console.info("[data-wipe-audit]",t),t}const dn="RECOVERY_BACKUP_REQUIRED";function Ft(e,t={}){const n=String(e?.message??e??"").trim(),a=String(t.message??"").trim()||"本機 recovery 備份建立失敗，已中止清空本機資料。請先手動匯出備份後再重試還原／匯入／重設。",r=new Error(a);if(r.code=dn,r.i18nKey=t.i18nKey||"settings_data.toast.recovery_backup_required",r.source=String(t.source??"").trim(),r.originalMessage=n,r.silentWipeBlocked=!0,e&&typeof e=="object")try{r.cause=e}catch{}return r}async function To(e,t={}){if(typeof e!="function")throw Ft(new Error("recovery backup creator missing"),t);let n;try{n=await e()}catch(a){throw a?.code===dn?a:Ft(a,t)}if(!rr(n))throw Ft(new Error("recovery backup proof missing or unverified (download-only / memory are not durable)"),t);return n}async function mo({createRecoveryBackup:e,wipeFn:t,source:n,i18nKey:a}={}){const r=await To(e,{source:n,i18nKey:a});if(typeof t!="function")throw new Error("wipe function missing after recovery backup");return await t(),r}function sc(e){const t=e?.tables?.transactions;return Array.isArray(t)?t.filter(n=>!n?.deleted_at).length:0}const go=Object.freeze({USER_EXPLICIT:"user_explicit_repair",USER_IMPORT_JSON:"user_import_integrity_repair",USER_RESTORE_BACKUP:"user_restore_integrity_repair"}),Lo=new Set(Object.values(go)),ur="straw.ledger_integrity_scan.v1",Xn="straw.ledger_repair_audit.v1",No="LEDGER_REPAIR_DENIED";function dc(e={}){const t=String(e.reason??"").trim(),n=String(e.source??"").trim();if(!(e.confirmed===!0)||!Lo.has(t)||!n){const r=new Error("帳本修復被拒絕：缺少使用者確認。啟動／migration／orphan prune 不得靜默改寫帳本語意。");throw r.code=No,r.i18nKey="sqlite.error.ledger_repair_denied",r.silentRewriteBlocked=!0,r}return{reason:t,source:n,confirmed:!0}}function cc(e={}){const t={at:String(e.at??new Date().toISOString()),ledgerId:String(e.ledgerId??""),issueCount:Number(e.issueCount??0)||0,autoRepaired:e.autoRepaired===!0,issues:e.issues&&typeof e.issues=="object"?e.issues:{}};if(typeof localStorage<"u")try{localStorage.setItem(ur,JSON.stringify(t))}catch{}return t}function _c(){if(typeof localStorage>"u")return null;try{const e=localStorage.getItem(ur);return e?JSON.parse(e):null}catch{return null}}function Ec(e={}){const t={at:String(e.at??new Date().toISOString()),reason:String(e.reason??""),source:String(e.source??""),ledgerId:String(e.ledgerId??""),confirmed:e.confirmed===!0,fixedCount:Number(e.fixedCount??0)||0};if(typeof localStorage<"u")try{const n=JSON.parse(localStorage.getItem(Xn)||"[]"),a=Array.isArray(n)?n:[];localStorage.setItem(Xn,JSON.stringify([t,...a].slice(0,sn)))}catch{}return typeof console<"u"&&typeof console.info=="function"&&console.info("[ledger-repair-audit]",t),t}const po=Object.freeze(["transaction_attachments","loan_payments","reimbursement_payment_allocations","reimbursement_payments","reimbursement_advance_usages","reimbursement_advances","reimbursement_items","reimbursements","budget_save_settlements","budget_items","budget_containers","budgets","loans","bank_transactions","bank_sync_rules","bank_accounts","bank_connections","credit_repayment_allocations","credit_repayments","transaction_postings","credit_statements","wear_applied","transactions","security_transactions","securities","savings_jars","accounts","account_groups","categories","category_groups","counterparties","app_settings","deleted_log"]),fo=Object.freeze([...po.filter(e=>e!=="deleted_log"),"deleted_log","wear_sync_state","ledgers"]),cn="SQLITE_CONSTRAINT_FOREIGNKEY",lr=1811,Tr=/foreign\s*key|SQLITE_CONSTRAINT_FOREIGNKEY|\b1811\b/i;function mr(e){if(!e)return!1;if(e?.code===cn||Number(e?.numericCode??e?.resultCode??e?.errno)===lr)return!0;const t=String(e?.message??e??"");return/unique\s*constraint/i.test(t)&&!/foreign\s*key/i.test(t)?!1:/foreign\s*key/i.test(t)||/SQLITE_CONSTRAINT_FOREIGNKEY/i.test(t)||/\b1811\b/.test(t)||/constraint\s*failed/i.test(t)&&/FOREIGN KEY/i.test(t)?!0:Tr.test(t)}function gr(e=""){const t=String(e??"").trim();return t&&!Tr.test(t)?t:"資料關聯不一致（外鍵約束）。請重試同步／匯入，或先修復本機資料後再操作。"}function Ao(e,t={}){const n=String(e?.message??e??"").trim(),a=String(t.message??"").trim()||gr(n),r=new Error(a);if(r.code=cn,r.numericCode=lr,r.i18nKey=t.i18nKey||"sqlite.error.foreign_key_constraint",r.recoverable=t.recoverable!==!1,r.originalMessage=n,e&&typeof e=="object")try{r.cause=e}catch{}return r}function Lr(e,t={}){throw!mr(e)||e?.code===cn&&e?.i18nKey?e:Ao(e,t)}function uc(e){return mr(e)?gr(e?.message).slice(0,240):String(e?.message??e??"同步失敗").slice(0,240)}const pe="straw_money_book",Fn=1,$=new Zn(er);let M=null,Le=null,We=pe;function Oo(e){const t=String(e??"").trim();if(!t)return!1;const n=t.toUpperCase();return!(!(n.startsWith("INSERT")||n.startsWith("UPDATE")||n.startsWith("DELETE")||n.startsWith("REPLACE"))||n.includes("APP_SETTINGS"))}function Nr(){if(!(typeof window>"u"||typeof window.dispatchEvent!="function")){if(typeof CustomEvent=="function"){window.dispatchEvent(new CustomEvent("app:data-mutated"));return}window.dispatchEvent(new Event("app:data-mutated"))}}async function pr(){A.getPlatform()==="web"&&await $.saveToStore(We)}function re(e){if(typeof e=="string"&&e.trim())return e;const t=e?.message;if(typeof t=="string"&&t.trim())return t;try{const n=JSON.stringify(e);if(n&&n!=="{}")return n}catch{}return"unknown sqlite error"}function So(e){const t=re(e).toLowerCase();return/foreign\s*key|\b1811\b|sqlite_constraint_foreignkey/.test(t)?!1:t.includes("datatype mismatch")||t.includes("no such column")||t.includes("no such table")||t.includes("code20")||t.includes("code 20")}function Ro(e){const t=re(e).toLowerCase();return t.includes("capacitorsqliteplugin: null")||t==="null"}function bo(e){return re(e).toLowerCase().includes("no such table")}async function yo(){A.getPlatform()==="web"&&await ro()}async function _n(){try{await $.closeAllConnections()}catch{}}async function fr(e){await e.query("PRAGMA foreign_keys = ON;"),await e.query("PRAGMA busy_timeout = 5000;")}async function ct(e=We){if((await $.isConnection(e,!1)).result)try{M=await $.retrieveConnection(e,!1)}catch{await _n(),M=await $.createConnection(e,!1,"no-encryption",Fn,!1)}else M=await $.createConnection(e,!1,"no-encryption",Fn,!1);return await M.open(),await fr(M),await Vi(M),We=e,M}async function Do(e=We){if(M){try{await M.close()}catch{}M=null}if((await $.isConnection(e,!1)).result){const n=await $.retrieveConnection(e,!1);try{await n.close()}catch{}try{await $.closeConnection(e,!1)}catch{}}await _n();try{return await $.deleteDatabase(e,!1),ct(e)}catch(n){const a=await ct(e);try{await fr(a);for(const r of fo)try{await a.run(`DELETE FROM ${r};`)}catch(i){bo(i)||Lr(i)}}catch(r){const i=re(n),o=re(r);throw new Error(`[sqlite] reset fallback failed; delete: ${i}; wipe: ${o}`)}return a}}async function Io(e={}){const t=_o(e);lo({reason:t.reason,source:t.source,confirmed:!0,note:String(e.note??"").slice(0,240)}),Pi(),Le=null,We=pe;const n=await Do(pe);try{const{rotateWearSyncEpoch:a}=await Qn(async()=>{const{rotateWearSyncEpoch:r}=await import("./wear-sync-epoch.service-CksO_YW_.js");return{rotateWearSyncEpoch:r}},__vite__mapDeps([0,1,2,3,4]));await a()}catch{}return n}async function Ar(){return M||Le||(Le=(async()=>{const e=A.getPlatform();try{return await yo(),await ct(pe)}catch(t){if(e==="android"&&Ro(t))try{return console.warn("[sqlite] plugin null on primary open — retrying primary (recovery empty-db fallback disabled)"),await _n(),M=null,await ct(pe)}catch(n){Le=null;let a=!1;try{a=!!(await $.isDatabase(pe,!1))?.result}catch{a=!1}throw Xt(n,{message:a?`[sqlite:${e}] plugin null: primary DB file exists but cannot open (empty recovery fallback disabled): ${re(n)}`:`[sqlite:${e}] plugin null on primary open (empty recovery fallback disabled): ${re(n)}`})}throw Le=null,So(t)?Xt(t,{message:`[sqlite:${e}] schema integrity error (no silent wipe): ${re(t)}`}):Xt(t,{message:`[sqlite:${e}] ${re(t)}`})}})(),Le)}async function $e(){return M||await Ar(),M}let Pe=!1;function Co(){const e=_r();return!!(e&&e.depth>0&&e.status==="open")}async function Ot(e,t=[]){const n=await $e();try{const a=Co(),r=await n.run(e,t,!a);return Oo(e)&&(a?Pe=!0:(await pr(),Nr())),r}catch(a){Lr(a)}}async function q(e,t=[]){return(await $e()).query(e,t)}async function Uo(e){const t=_r();if(t&&t.status==="open"){t.depth+=1;try{const n=await $e();return await e(n,t)}finally{t.depth=Math.max(0,t.depth-1)}}return to.enqueue(async()=>{const n=Zi();n.depth=1,Pe=!1;const a=await $e();await a.beginTransaction();try{const r=await Qi(n,async()=>e(a,n));return n.status="committing",await a.commitTransaction(),n.status="committed",Pe&&(await pr(),Nr()),Pe=!1,r}catch(r){n.status="rolling_back";try{await a.rollbackTransaction()}catch{}throw n.status="rolled_back",Pe=!1,r}finally{n.depth=0}})}const lc=Object.freeze(Object.defineProperty({__proto__:null,PRIMARY_DB_NAME:pe,getDatabase:$e,initDatabase:Ar,query:q,resetDatabase:Io,run:Ot,withTransaction:Uo},Symbol.toStringTag,{value:"Module"}));function Tc(e=""){const t=Date.now().toString(36),n=Math.random().toString(36).slice(2,10);return e?`${e}_${t}_${n}`:`${t}_${n}`}function Or(){return new Date().toISOString()}function mc(e=new Date){const t=typeof e=="string"?new Date(e):e,n=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0");return`${n}-${a}`}function gc(e=new Date){const t=typeof e=="string"?new Date(e):e,n=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0");return`${n}-${a}-${r}`}function Lc(e){if(!e)throw new Error("ledgerId is required")}function ho(e){return e?.values??[]}function wo(e){return ho(e)[0]??null}async function Sr(e,t){const n=await q(`SELECT value_json
     FROM app_settings
     WHERE ledger_id = ? AND key = ?
     LIMIT 1;`,[e,t]),a=wo(n);if(!a)return null;try{return JSON.parse(a.value_json)}catch{return null}}async function _t(e,t,n){await Ot(`INSERT INTO app_settings (ledger_id, key, value_json, updated_at)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(ledger_id, key)
     DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at;`,[e,t,JSON.stringify(n),Or()])}async function vo(e,t){await Ot(`DELETE FROM app_settings
     WHERE ledger_id = ? AND key = ?;`,[e,t])}async function ko(e){const t=await q(`SELECT key, value_json, updated_at
     FROM app_settings
     WHERE ledger_id = ?;`,[e]);return Array.isArray(t?.values)?t.values:[]}async function Xo(e,t={}){await Ot(`INSERT INTO app_settings (ledger_id, key, value_json, updated_at)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(ledger_id, key)
     DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at;`,[e,String(t?.key??"").trim(),String(t?.value_json??"null"),String(t?.updated_at??"").trim()||Or()])}const Nc=Object.freeze(Object.defineProperty({__proto__:null,getSetting:Sr,listAppSettingRows:ko,removeSetting:vo,setSetting:_t,upsertAppSettingRow:Xo},Symbol.toStringTag,{value:"Module"}));function qe(e){const t=Number(e);if(!Number.isFinite(t))throw new Error("amountMinor 必須為有效數字");return Math.round(t)}function pc(e){return Math.abs(qe(e))}function fc(e){const t=qe(e);return t===0?0:-t}function Ac(e){const t=Number(e);if(!Number.isInteger(t)||t<0)throw new Error("amountMinor 必須為大於或等於 0 的數字");return t}function Oc(e){const t=Number(e);if(!Number.isInteger(t)||t<=0)throw new Error("amountMinor 必須為大於 0 的數字");return t}function Sc(e){const t=Number(e);if(!Number.isFinite(t)||t===0)throw new Error("adjustment amountMinor 不能為 0");return t}function Fo(e){return qe(e??0)}function Rc(e=[]){const t=Array.isArray(e)?e:[];let n=0;for(const a of t){const r=Math.round(Number(a?.remaining_minor??a?.remainingMinor??0));!Number.isFinite(r)||r<=0||(n+=r)}return n}function Mo(e,t){return qe(e??0)+qe(t??0)}function Rr(e="rt",t="rc"){return`(
        ${e}.origin_type = 'refund'
        OR ${t}.name = '退款'
        OR ${e}.note LIKE '退款：%'
        OR ${e}.note LIKE '退款:%'
      )`}function Bo(e="t"){return`EXISTS (
    SELECT 1
    FROM transactions rt
    LEFT JOIN categories rc
      ON rc.ledger_id = rt.ledger_id
     AND rc.id = rt.category_id
    WHERE rt.ledger_id = ${e}.ledger_id
      AND rt.deleted_at IS NULL
      AND rt.external_ref_id = ${e}.id
      AND ${Rr("rt","rc")}
  )`}function xo(e="t"){return`COALESCE((
    SELECT SUM(ABS(rt.amount_minor))
    FROM transactions rt
    LEFT JOIN categories rc
      ON rc.ledger_id = rt.ledger_id
     AND rc.id = rt.category_id
    WHERE rt.ledger_id = ${e}.ledger_id
      AND rt.deleted_at IS NULL
      AND rt.external_ref_id = ${e}.id
      AND ${Rr("rt","rc")}
  ), 0)`}const Go={BASE_URL:"/app/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BANK_SYNC_ENABLE_UNSUPPORTED_REAL_PROVIDERS:"true",VITE_BANK_SYNC_FEATURE_ENABLED:"true",VITE_EINVOICE_CLIENT_SHARED_KEY:"bdf6d030f54e8b6da78d5b457f6987206493812e7ae7a8139dbbdadf603ef7c0",VITE_GOOGLE_OAUTH_CLIENT_SHARED_KEY:"6e492bbe47f72176ac0b731d452ff88426a3f7c93f550e7ca6ac415d2e1cd683",VITE_GOOGLE_USE_SERVER_AUTH_CODE:"true",VITE_GOOGLE_WEB_CLIENT_ID:"110585924943-419l5kajjdao1c7jktsg64v4k64qh5o0.apps.googleusercontent.com",VITE_PRIVACY_POLICY_URL:"https://www.strawmb.com/privacy-policy",VITE_WEB_HASH_ROUTER:"true"},Po=["VITE_GOOGLE_WEB_CLIENT_ID","VITE_GOOGLE_OAUTH_CLIENT_ID","VITE_GOOGLE_CLIENT_ID"];function En(){for(const e of Po){const t=String(Go[e]??"").trim();if(t)return t}return""}function Et(){return L("common.missing_google_web_client_id","缺少 Google Web Client ID（請設定 VITE_GOOGLE_WEB_CLIENT_ID）")}const jo="https://www.googleapis.com/auth/drive.appdata",Ho=["email","profile",jo],un="straw.google.oauth.token_cache.v1",Ko=60*1e3,st=120*1e3,br=20*1e3,Yo=8*1e3,Wo=3300,$o=st+br+15*1e3,Mt="Google 登入逾時，請重試",qo="Google 授權交換逾時，請檢查網路後重試",yr="https://api.strawmb.com",zo=Jo("true"),ln=Zo(),Mn=Qo(),Bn=Ir(void 0,"/api/google/oauth/exchange"),xn=Ir(void 0,"/api/google/oauth/refresh"),Gn="6e492bbe47f72176ac0b731d452ff88426a3f7c93f550e7ca6ac415d2e1cd683".trim();let Pn="",ut="",ze="",ie="",ce=0,V="",P=null,Re=null,at=0,it=!1;const Vo="GOOGLE_REAUTH_REQUIRED",jn="Google 登入成功但未取得長效 refresh token，無法用於自動備份";function Jo(e){const t=String(e).trim().toLowerCase();return t==="1"||t==="true"||t==="yes"||t==="on"}function Ve(){return ln?ze!=="online":!1}function Dr(){if(!ln)throw new Error("Google 自動備份需要長效授權，但目前未啟用 server auth code flow");ze==="online"&&(ze="",ut="",Rt())}function Zo(){if(!zo)return!1;if(!A.isNativePlatform())return!0;const e="".trim(),t="".trim(),n="".trim(),a=Ne(t)&&Ne(n),r=Ne(e);return a||r||Ne(yr)?!0:(console.warn("[google-auth] VITE_GOOGLE_USE_SERVER_AUTH_CODE=true but no explicit Google OAuth backend is configured for native runtime; fallback to online mode."),!1)}function Ne(e){return/^https?:\/\//i.test(String(e??"").trim())}function Qo(){const e="".trim();return Ne(e)?e.replace(/\/+$/,""):yr}function es(){if(A.isNativePlatform()||Ne("".trim()))return!0;if(typeof window<"u"){const e=String(window.location?.origin??"").trim();if(/^https?:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?$/i.test(e))return!1}return!0}function Ir(e,t){const n="".trim()||String(t??"").trim();if(!n)return"";if(Ne(n)||!n.startsWith("/")||!es())return n;try{return new URL(n,`${Mn}/`).toString()}catch{return`${Mn}${n}`}}function Bt(e,t,n){let a=0;const r=new Promise((i,o)=>{a=globalThis.setTimeout(()=>{o(new Error(n))},t)});return Promise.race([e,r]).finally(()=>{a&&globalThis.clearTimeout(a)})}async function Cr(e,t,n,a){const r=typeof AbortController=="function"?new AbortController:null;let i=0;r&&Number.isFinite(n)&&n>0&&(i=globalThis.setTimeout(()=>{r.abort()},n));try{return await fetch(e,{...t??{},...r?{signal:r.signal}:{}})}catch(o){throw r?.signal?.aborted?new Error(a):o}finally{i&&globalThis.clearTimeout(i)}}function ts(){if(!A.isNativePlatform())throw new Error("Google 備份僅支援 App 裝置")}function Ze(e){return e?typeof e=="string"?e:String(e.token??"").trim():""}function Ee(e){const t=e&&typeof e=="object"?e:{};return{email:String(t.email??"").trim(),name:String(t.name??"").trim(),imageUrl:String(t.imageUrl??t.picture??"").trim()}}function Ur(){return!ie||!Number.isFinite(ce)||ce<=0?!1:Date.now()+Ko<ce}function Tn(){return typeof localStorage<"u"}function Fe(){if(!Tn())return;const e={accessToken:ie,accessTokenExpiresAtMs:ce,refreshToken:V,profile:P,mode:hr()};try{localStorage.setItem(un,JSON.stringify(e))}catch{}}function ns(){if(Tn())try{const e=localStorage.getItem(un);if(!e)return;const t=JSON.parse(e);if(!t||typeof t!="object")return;ie=Ze(t.accessToken),V=String(t.refreshToken??"").trim(),ce=Math.max(0,Number(t.accessTokenExpiresAtMs??0)||0),P=Ee(t.profile)}catch{}}function rs(){if(Tn())try{localStorage.removeItem(un)}catch{}}function St({accessToken:e,refreshToken:t,expiresInSec:n,expiresAtMs:a}={}){typeof e=="string"&&(ie=e.trim()),typeof t=="string"&&(V=t.trim());const r=Number(a);if(Number.isFinite(r)&&r>0)ce=r;else{const i=Number(n);ce=Number.isFinite(i)&&i>0?Date.now()+i*1e3:0}Fe()}function Rt({keepRefreshToken:e=!1}={}){ie="",ce=0,e||(V=""),e?Fe():rs()}function as(){return"".trim()}function is(){return En()}function hr(){return Ve()?"offline":"online"}function wr(e){const t=String(e?.message??e??"").toLowerCase();return t.includes("account reauth failed")||t.includes("[16]")}function os(e){const t=[],n=String(e?.code??e?.errorCode??"").trim(),a=String(e?.status??"").trim(),r=String(e?.name??"").trim(),i=String(e?.message??e??"").trim();return n&&t.push(`code=${n}`),a&&t.push(`status=${a}`),r&&r!=="Error"&&t.push(`name=${r}`),i&&t.push(`raw=${i}`),t}function ye(e,t){const n=os(t);return n.length?`${e}（${n.join(" | ")}）`:e}function De(e){if(wr(e))return new Error(ye("Google 需要重新授權，請再試一次；若仍失敗請先在裝置 Google 帳號中移除本 App 授權後重登。",e));const t=String(e?.message??"").trim(),n=t.toLowerCase();return n.includes("missing_google_oauth_env")||n.includes("google_exchange_004")||n.includes("google_refresh_004")||n.includes("google_oauth_client_secret")||n.includes("invalid_client")||n.includes("client secret is invalid")?new Error(ye("Google 自動備份後端設定錯誤，請通知管理員檢查 Google OAuth client / secret 設定。",e)):n.includes("invalid_grant")||n.includes("redirect_uri_mismatch")||n.includes("code was already redeemed")?new Error(ye("Google 授權碼已失效或無法交換，請到自動備份頁重新登入 Google。",e)):new Error(ye(t||"Google 登入失敗",e))}function dt(e="Google 需要重新授權，請到自動備份頁重新登入 Google。",t=null){const n=new Error(ye(e,t));return n.code=Vo,n}function vr(e){const t=e&&typeof e=="object"?e:{},n=Ze(t.accessToken??t.access_token);if(!n)throw new Error("後端未回傳 access token");const a=t.refreshToken??t.refresh_token,r=typeof a=="string"?a.trim():"",i=Number(t.expiresIn??t.expires_in??0),o=Number.isFinite(i)&&i>0?i:0,s=Number(t.accessTokenExpiresAtMs??t.access_token_expires_at_ms??t.expiresAtMs??0),c=Number.isFinite(s)&&s>0?s:0,d=Ee(t.profile),E=Ee(t),u=d.email||d.name||d.imageUrl?d:E;return t.idToken??t.id_token,{accessToken:n,refreshToken:r,expiresInSec:o,expiresAtMs:c,profile:u}}async function kr(e,t){const n={"Content-Type":"application/json"};Gn&&(n["X-Straw-Client-Key"]=Gn);let a;try{a=await Cr(e,{method:"POST",headers:n,body:JSON.stringify(t??{})},br,qo)}catch(o){throw new Error(ye(`Google OAuth 請求失敗（url=${e}）`,o))}const r=await a.text();let i=null;if(r)try{i=JSON.parse(r)}catch{i=null}if(!a.ok){const o=String(i?.message??i?.error_description??r??i?.error??"").trim(),s=String(i?.errorNumber??"").trim(),c=s?`（errorNumber=${s}）`:"";throw new Error(`${o||`HTTP ${a.status}`}${c}（url=${e}）`)}if(!i||typeof i!="object")throw new Error(`後端回應格式錯誤（url=${e}）`);return i}async function Xr(e){if(!e)return null;try{const t=await Cr("https://openidconnect.googleapis.com/v1/userinfo",{method:"GET",headers:{Authorization:`Bearer ${e}`}},Yo,"Google 使用者資料讀取逾時");if(!t.ok)return null;const n=await t.json(),a=Ee(n);return!a.email&&!a.name&&!a.imageUrl?null:a}catch{return null}}async function ss(e){const t=String(e??"").trim();if(!t)throw new Error("Google 登入成功但未取得 server auth code");if(!Bn)throw new Error("缺少 Google OAuth 後端交換端點（請設定 VITE_GOOGLE_OAUTH_EXCHANGE_URL）");const n=await kr(Bn,{serverAuthCode:t});return console.info("[google-auth] exchangeServerAuthCode success"),vr(n)}async function ds(e){const t=String(e??"").trim();if(!t)throw dt("Google 授權已失效，請到自動備份頁重新登入 Google。");if(!xn)throw new Error("缺少 Google OAuth 後端 refresh 端點（請設定 VITE_GOOGLE_OAUTH_REFRESH_URL）");const n=await kr(xn,{refreshToken:t});return n?.accessToken??n?.access_token,vr(n)}async function xt(e={}){const t=String(e.preferredEmail??e.loginHint??"").trim(),n={scopes:Ho,...e};return delete n.preferredEmail,t&&!n.loginHint&&(n.loginHint=t),Ue.login({provider:"google",options:n})}function cs(e=""){ze!=="online"&&(ze="online",ut="",Rt(),e&&console.warn("[google-auth] switch to online mode fallback",e))}function _s(e){return Ee({email:e?.profile?.email||"",name:e?.profile?.name||"",imageUrl:e?.profile?.imageUrl||""})}function Fr(e){const t=e&&typeof e=="object"?e:{},n=Number(t.expiresAtMs??t.expires_at_ms??t.expireTimeMs??t.expirationTimeMs??0);if(Number.isFinite(n)&&n>Date.now()){const r=Math.floor((n-Date.now())/1e3);if(r>0)return r}const a=Number(t.expiresIn??t.expires_in??t.expires??0);return Number.isFinite(a)&&a>0?a:Wo}async function Es(){if(!(await Ue.isLoggedIn({provider:"google"}))?.isLoggedIn)return"";const t=await Ue.getAuthorizationCode({provider:"google"}),n=Ze(t?.accessToken);if(!n)return"";St({accessToken:n,refreshToken:"",expiresInSec:Fr(t)});const a=Ee(t?.profile);return(a.email||a.name||a.imageUrl)&&(P=a,Fe()),ie}function Hn(e){const t=Ze(e?.accessToken);if(!t)throw new Error("Google 登入成功但未取得 access token");return St({accessToken:t,refreshToken:"",expiresInSec:Fr(e)}),P=_s(e),Fe(),{accessToken:t,profile:P}}async function Wt(){ts();const e=is();if(!e)throw new Error(Et());const t=hr();if(Pn===e&&ut===t)return;const n={webClientId:e,mode:t},a=as();a&&(n.iOSClientId=a),t==="offline"&&(n.iOSServerClientId=e),await Ue.initialize({google:n}),Pn=e,ut=t}async function $t(e={}){const t=!!e?.requireRefreshToken;if(Re){const a=Date.now()-at;if(a>=0&&a<$o){if(!t||it)return Re;console.warn("[google-auth] refresh-token sign-in cannot reuse an online-only sign-in promise")}else console.warn("[google-auth] stale sign-in promise detected, forcing a fresh login attempt",{elapsedMs:a});Re=null,at=0,it=!1}at=Date.now(),it=t;const n=(async()=>{t&&Dr(),await Wt();let a;try{a=await Bt(xt({forceRefreshToken:!0,filterByAuthorizedAccounts:!1,style:Ve()?"standard":"bottom",preferredEmail:e.preferredEmail}),st,Mt)}catch(r){if(wr(r)){try{await Ue.logout({provider:"google"})}catch{}try{a=await Bt(xt({forceRefreshToken:!0,filterByAuthorizedAccounts:!1,forcePrompt:!0,style:"standard",preferredEmail:e.preferredEmail}),st,Mt)}catch(i){throw De(new Error(`首次登入失敗：${String(r?.message??r)}；重試仍失敗：${String(i?.message??i)}`))}}else throw De(r)}if(a.provider!=="google")throw new Error("Google 登入失敗，請重試");if(Ve())try{if(a.result?.responseType!=="offline")throw new Error("Google 登入成功但未取得 server auth code");const r=await ss(a.result.serverAuthCode),i=r.accessToken;if(t&&!r.refreshToken)throw new Error(jn);const o=r.refreshToken||V,s=r.profile,c=s.email||s.name||s.imageUrl?s:await Xr(i);return St({accessToken:i,refreshToken:o,expiresInSec:r.expiresInSec,expiresAtMs:r.expiresAtMs}),P=Ee(c),Fe(),{accessToken:ie,profile:P}}catch(r){if(t)throw De(r);console.warn("[google-auth] offline auth flow failed, fallback to online mode",r),cs(String(r?.message??r)),await Wt();let i=a;if((i.result?.responseType!=="online"||!Ze(i.result?.accessToken))&&(i=await Bt(xt({forceRefreshToken:!0,filterByAuthorizedAccounts:!1,forcePrompt:!0,style:"standard",preferredEmail:e.preferredEmail}),st,Mt)),i.result?.responseType!=="online")throw De(r);return Hn(i.result)}if(t)throw new Error(jn);if(a.result?.responseType!=="online")throw new Error("Google 登入失敗，請重試");return Hn(a.result)})();Re=n;try{return await n}finally{Re===n&&(Re=null,at=0,it=!1)}}async function Qe(e={}){const t=!!e?.requireRefreshToken;if(t&&Dr(),Ur()&&(!t||V))return ie;const n=e?.interactive!==!1,a=String(e?.preferredEmail??"").trim();if(Ve()){if(V)try{const r=await ds(V);if(St({accessToken:r.accessToken,refreshToken:r.refreshToken||V,expiresInSec:r.expiresInSec,expiresAtMs:r.expiresAtMs}),!P?.email){const i=r.profile.email||r.profile.name||r.profile.imageUrl?r.profile:await Xr(r.accessToken);i&&(P=Ee(i),Fe())}return ie}catch(r){console.warn("[google-auth] backend refresh failed",r)}if(n)try{return(await $t({preferredEmail:a,requireRefreshToken:t})).accessToken}catch(r){throw De(r)}throw dt()}await Wt();try{const r=await Es();if(r)return r}catch(r){if(!n)throw console.warn("[google-auth] background token fetch failed",r),dt(void 0,r);console.warn("[google-auth] silent token fetch before interactive sign-in failed",r)}if(n)try{return(await $t({preferredEmail:a,requireRefreshToken:t})).accessToken}catch(r){throw De(r)}throw dt()}async function bc(e={}){const t=e?.interactive!==!1;return Rt({keepRefreshToken:Ve()}),Qe({interactive:t,requireRefreshToken:!!e?.requireRefreshToken})}async function us(){try{await Ue.logout({provider:"google"})}catch(e){if(!ln||!String(e?.message??"").toLowerCase().includes("offline mode"))throw e}finally{Rt(),P=null}}function he(){return P}function Mr(){const e=P&&typeof P=="object"?P:{};return!!(V||Ur()||e.email||e.name||e.imageUrl)}ns();const ls=en("FileOpener"),Ts=en("FileShare"),ms="StrawMoneyBook",Br=["account_groups","accounts","category_groups","categories","transactions","wear_applied","transaction_attachments","counterparties","loans","loan_payments","reimbursement_advances","reimbursement_advance_usages","reimbursements","reimbursement_items","reimbursement_payments","reimbursement_payment_allocations","budget_save_settlements","budgets","budget_containers","budget_items","savings_jars","securities","security_transactions","credit_statements","credit_repayments","credit_repayment_allocations","transaction_postings","bank_connections","bank_accounts","bank_transactions","bank_sync_rules","app_settings","deleted_log"],gs=/(password|token|secret|authorization|client[_-]?key)/i,Ls=/^(?:bank_sync\.credentials\.[^.]+|backup\.webdav\.credentials)$/i,qt="【附加項目】";function Ns(e){if(e==null)return"";const t=String(e);return t.includes(",")||t.includes('"')||t.includes(`
`)?`"${t.replaceAll('"','""')}"`:t}function bt(e,t=null){const n=Array.isArray(t)&&t.length?t:Object.keys(e[0]??{});if(!n.length)return"";const a=[n.join(",")];for(const r of e)a.push(n.map(i=>Ns(r[i])).join(","));return a.join(`\r
`)}function lt(e){if(Array.isArray(e))return e.map(n=>lt(n));if(!e||typeof e!="object")return e;const t={};for(const[n,a]of Object.entries(e))t[n]=gs.test(n)?"":lt(a);return t}function ps(e){if(!e||typeof e!="object")return e;const t=String(e.key??"").trim();if(Ls.test(t))return null;try{const n=JSON.parse(String(e.value_json??"null"));return!n||typeof n!="object"?e:t==="backup.webdav"?{...e,value_json:JSON.stringify({...lt(n),connected:!1,autoEnabled:!1,dataChangeAutoEnabled:!1,password:"",lastError:""})}:{...e,value_json:JSON.stringify(lt(n))}}catch{return e}}function xr(e){const t=String(e??"").split(`
`).map(n=>n.trim()).find(n=>n.startsWith(qt));return t?t.slice(qt.length).trim():""}function Gr(e){return String(e??"").split(`
`).map(t=>t.trim()).filter(t=>t&&!t.startsWith(qt)).join(`
`)}function fs(e){const[t,n]=String(e??"").split("-").map(i=>Number(i)),a=new Date(t,n-1,1,0,0,0),r=new Date(t,n,1,0,0,0);return{startUtc:a.toISOString(),endUtc:r.toISOString()}}function As(e){const t=Number(e),n=new Date(t,0,1,0,0,0),a=new Date(t+1,0,1,0,0,0);return{startUtc:n.toISOString(),endUtc:a.toISOString()}}function Os(e){const[t,n,a]=String(e??"").split("-").map(o=>Number(o)),r=new Date(t,n-1,a,0,0,0),i=new Date(t,n-1,a+1,0,0,0);return{startUtc:r.toISOString(),endUtc:i.toISOString()}}function Ss(e,t){const[n,a,r]=String(e??"").split("-").map(E=>Number(E)),[i,o,s]=String(t??"").split("-").map(E=>Number(E)),c=new Date(n,a-1,r,0,0,0),d=new Date(i,o-1,s+1,0,0,0);return{startUtc:c.toISOString(),endUtc:d.toISOString()}}function Rs(e=new Date){const t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0"),r=String(e.getHours()).padStart(2,"0"),i=String(e.getMinutes()).padStart(2,"0"),o=String(e.getSeconds()).padStart(2,"0");return`${t}-${n}-${a}_${r}${i}${o}`}function bs(e,t="ledger"){const n=String(e??"").replace(/[\\/:*?"<>|]/g,"_").replace(/\s+/g,"_").replace(/_+/g,"_").replace(/^_+|_+$/g,"");return n?Array.from(n).slice(0,40).join(""):t}function ys(e,t={}){return e==="year"?As(t.yearKey):e==="month"?fs(t.monthKey):e==="day"?Os(t.dayKey):e==="custom"?Ss(t.startDate,t.endDate):{startUtc:null,endUtc:null}}const Ds=["類型","記帳時間","交易帳戶","交易帳本","貨幣符號","交易金額","當期帳戶餘額","一級分類","二級分類","交易標籤","備註","附加項目","退款&轉銷","收回","歸還","匯率"],Is=Ds.filter(e=>e!=="交易標籤");function Kn(e){const t=String(e??"").trim();return t?t.split(/\s*(?:-->|->|→|＞)\s*/g).map(n=>n.trim()).filter(Boolean):[]}function Cs(e,t){const n=Kn(e),a=Kn(t),r=n[0]||a[0]||"";let i="";return a.length>1?i=a.slice(1).join(" / "):a.length===1?i=a[0]:n.length>1&&(i=n.slice(1).join(" / ")),{primary:r,secondary:i}}async function yt(e,t){const a=(await q(`SELECT * FROM ${t} WHERE ledger_id = ?;`,[e]))?.values??[];return t!=="app_settings"?a:a.map(r=>ps(r)).filter(Boolean)}async function Pr(){const e=await q("SELECT MAX(version) AS version FROM schema_migrations;");return Number(e?.values?.[0]?.version??0)}async function Us(e,t=null){const n=!!t,a=n?`SELECT
         a.id AS account_id,
         a.opening_balance_minor + COALESCE(SUM(t.amount_minor), 0) AS balance_minor
       FROM accounts a
       LEFT JOIN transactions t
         ON t.ledger_id = a.ledger_id
        AND t.account_id = a.id
        AND t.deleted_at IS NULL
        AND t.occurred_at < ?
       WHERE a.ledger_id = ?
       GROUP BY a.id, a.opening_balance_minor;`:`SELECT
         a.id AS account_id,
         a.opening_balance_minor AS balance_minor
       FROM accounts a
       WHERE a.ledger_id = ?
       GROUP BY a.id, a.opening_balance_minor;`,i=(n?await q(a,[t,e]):await q(a,[e]))?.values??[],o=new Map;for(const s of i)o.set(String(s.account_id),Fo(s.balance_minor));return o}async function yc(e){const t={schema_version:0,exported_at:new Date().toISOString(),ledger_id:e,tables:{}};t.schema_version=await Pr();const n=await q("SELECT * FROM ledgers WHERE id = ?;",[e]);t.tables.ledgers=n?.values??[];for(const a of Br)t.tables[a]=await yt(e,a);return t}async function jr(){const e={schema_version:await Pr(),exported_at:new Date().toISOString(),backup_scope:"all_ledgers",ledgers:[]},n=(await q("SELECT * FROM ledgers WHERE deleted_at IS NULL ORDER BY sort_order ASC, created_at ASC, id ASC;"))?.values??[];for(const a of n){const r=a?.id;if(!r)continue;const i={schema_version:e.schema_version,exported_at:e.exported_at,ledger_id:r,tables:{ledgers:[a]}};for(const o of Br)i.tables[o]=await yt(r,o);e.ledgers.push(i)}return e}async function Dc(e){const n=((await q(`SELECT *
     FROM transactions
     WHERE ledger_id = ?
       AND deleted_at IS NULL
     ORDER BY occurred_at DESC, created_at DESC;`,[e]))?.values??[]).map(r=>({...r,note_without_addon:Gr(r.note),addon_items:xr(r.note)})),a=n.length?Object.keys(n[0]):["ledger_id","id","type","transfer_group_id","account_id","peer_account_id","category_id","amount_minor","occurred_at","note","location","tags_json","origin_type","external_ref_id","idempotency_key","is_reimbursable","reimbursement_state","reimbursed_at","note_without_addon","addon_items","created_at","updated_at","deleted_at"];return bt(n,a)}async function Ic(e){const t=await yt(e,"accounts");return bt(t)}async function Cc(e){const t=await yt(e,"categories");return bt(t)}function hs(e){return e==="expense"?"支出":e==="income"?"收入":e==="transfer"?"轉帳":"調整"}function ws(e){if(Array.isArray(e))return e.map(n=>String(n??"").trim()).filter(Boolean).join("、");const t=String(e??"").trim();if(!t)return"";try{const n=JSON.parse(t);if(Array.isArray(n))return n.map(a=>String(a??"").trim()).filter(Boolean).join("、")}catch{}return t}function vs(e,t){const n=[],a=[];for(const r of e){const i=Number(r.amount_minor??0)/100,o=String(r.account_id??""),s=Mo(t.get(o),r.amount_minor);t.set(o,s);const c=s/100,d=Cs(r.category_group_name,r.category_name),E=xr(r.note),u={類型:hs(r.type),記帳時間:r.occurred_at??"",交易帳戶:r.account_name??"",交易帳本:r.ledger_name??"",貨幣符號:r.currency_code??"TWD",交易金額:String(i),當期帳戶餘額:String(c),一級分類:d.primary,二級分類:d.secondary,備註:Gr(r.note),附加項目:E,"退款&轉銷":"",收回:"",歸還:"",匯率:"1"};n.push(u),a.push({...u,交易標籤:ws(r.tags_json)})}return{csvRows:n,excelRows:a}}async function ks(e,t={}){const n=["all","year","month","day","custom"].includes(t.mode)?t.mode:"all",{startUtc:a,endUtc:r}=ys(n,t),i=await Us(e,a),o=[e];let s="";a&&r&&(s=" AND t.occurred_at >= ? AND t.occurred_at < ?",o.push(a,r));const d=(await q(`SELECT
       t.type,
       t.account_id,
       t.category_id,
       t.include_in_analysis,
       CASE WHEN ${Bo("t")} THEN 1 ELSE 0 END AS has_refund_link,
       ${xo("t")} AS refund_deducted_minor,
       t.occurred_at,
       t.note,
       t.tags_json,
       t.origin_type,
       t.amount_minor,
       a.name AS account_name,
       a.icon AS account_icon,
       a.currency_code,
       l.name AS ledger_name,
       cg.name AS category_group_name,
       c.name AS category_name,
       c.icon AS category_icon
     FROM transactions t
     LEFT JOIN accounts a
       ON a.ledger_id = t.ledger_id
      AND a.id = t.account_id
     LEFT JOIN ledgers l
       ON l.id = t.ledger_id
     LEFT JOIN categories c
       ON c.ledger_id = t.ledger_id
      AND c.id = t.category_id
     LEFT JOIN category_groups cg
       ON cg.ledger_id = c.ledger_id
      AND cg.id = c.group_id
     WHERE t.ledger_id = ?
       AND t.deleted_at IS NULL
       ${s}
     ORDER BY t.occurred_at ASC, t.created_at ASC;`,o))?.values??[],{csvRows:E,excelRows:u}=vs(d,i),T=E[0]?.交易帳本||d[0]?.ledger_name||"ledger";return{mode:n,ledgerName:T,rowCount:E.length,csvRows:E,excelRows:u,records:d}}async function Uc(e,t={}){const n=await ks(e,t),r=`${bs(n.ledgerName)}_transactions_${n.mode}_${Rs()}.csv`,i=bt(n.csvRows,Is);return{filename:r,csvText:i,rowCount:n.rowCount}}function hc(e,t){const n=new Blob([JSON.stringify(t,null,2)],{type:"application/json"});Ms(e,n)}function wc(e){const t=new Blob([`\uFEFF${e}`],{type:"text/csv;charset=utf-8"});return Hr(t)}const mn=new Map;function Hr(e){const t=URL.createObjectURL(e);return mn.set(t,e),t}function vc(e){const t=e instanceof Blob?e:new Blob([e],{type:"application/pdf"});return Hr(t)}function kc(e){e&&(mn.delete(e),URL.revokeObjectURL(e))}function Xs(e,t){if(!e)return;const n=document.createElement("a");n.href=e,n.download=t,document.body.appendChild(n),n.click(),n.remove()}function Kr(e,t){if(t)return t;const n=String(e??"").toLowerCase().split(".").pop();return n==="pdf"?"application/pdf":n==="csv"?"text/csv":"application/octet-stream"}function Yr(e,t,n){const a=mn.get(String(e??"").trim());return!a||typeof File!="function"?null:new File([a],t||"export",{type:n})}function Fs(e,{filename:t="",mimeType:n=""}={}){const a=String(e??"").trim();if(!a)return!1;if(A.isNativePlatform())return!a.startsWith("blob:")&&!a.startsWith("data:");if(typeof navigator>"u"||typeof navigator.share!="function"||typeof navigator.canShare!="function")return!1;const r=Yr(a,t,Kr(t,n));return!!r&&navigator.canShare({files:[r]})}function Xc(e,{filename:t="",mimeType:n="",title:a=""}={}){const r=String(e??"").trim(),i=Kr(t,n),o=a||t;if(A.isNativePlatform())return!r||r.startsWith("blob:")||r.startsWith("data:")?Promise.resolve(!1):Ts.shareFile({uri:r,mimeType:i,title:o}).then(()=>!0).catch(c=>{if(c?.code==="AbortError"){const d=new Error("share cancelled");throw d.name="AbortError",d}throw c});const s=Yr(r,t,i);return!s||!Fs(r,{filename:t,mimeType:i})?Promise.resolve(!1):navigator.share({files:[s],title:o}).then(()=>!0)}function Fc(e){const t=String(e??"").trim();if(!t||typeof window>"u"||typeof document>"u")return!1;const n=t.startsWith("blob:")||t.startsWith("data:"),a=/^file:\/\//i.test(t)||/^content:\/\//i.test(t)||t.startsWith("/");if(A.isNativePlatform()){if(n)return!1;if(a)return ls.openFile({uri:t}).catch(i=>{console.warn("[file-opener] failed to open exported file",i)}),!0;try{return window.location.assign(t),!0}catch{}}const r=()=>{const i=document.createElement("a");return i.href=t,i.target="_blank",i.rel="noopener noreferrer",document.body.appendChild(i),i.click(),i.remove(),!0};try{if(window.open(t,"_blank","noopener,noreferrer"))return!0}catch{}try{return r()}catch{try{return window.location.assign(t),!0}catch{return!1}}}function Ms(e,t){const n=URL.createObjectURL(t);Xs(n,e),URL.revokeObjectURL(n)}function Wr(e){const t=new TextEncoder().encode(e),n=32768;let a="";for(let r=0;r<t.length;r+=n)a+=String.fromCharCode(...t.subarray(r,r+n));return btoa(a)}function Bs(e){const t=e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e??[]),n=32768;let a="";for(let r=0;r<t.length;r+=n)a+=String.fromCharCode(...t.subarray(r,r+n));return btoa(a)}async function gn(e,t,n={}){if(!A.isNativePlatform())return{saved:!1,reason:"not-native"};const a=xs(e),r=Gs(n.category,"exports"),i=`${ms}/${r}/${a}`,o=`Documents/${i}`,s=[{directory:Cn.Documents,path:i,location:o},{directory:Cn.ExternalStorage,path:o,location:o}].filter(d=>!!d.directory);let c=null;for(const d of s)try{const E=await Ra.writeFile({path:d.path,data:t,directory:d.directory,recursive:!0});return{saved:!0,uri:E?.uri??"",openUrl:E?.uri?A.convertFileSrc(E.uri):"",filename:a,location:d.location}}catch(E){c=E}return{saved:!1,reason:c?.message??"write-failed"}}function xs(e){const t=String(e??"").trim(),n=`export_${Date.now()}.csv`;if(!t)return n;const i=(t.includes(".")?t:`${t}.csv`).normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w.-]+/g,"_").replace(/_+/g,"_").replace(/^_+|_+$/g,"").slice(0,80);return i||n}function Gs(e,t="exports"){return String(e??"").trim().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w.-]+/g,"_").replace(/_+/g,"_").replace(/^_+|_+$/g,"").toLowerCase()||t}async function Mc(e,t,n={}){const a=JSON.stringify(t,null,2),r=Wr(a);return gn(e,r,n)}async function Bc(e,t,n={}){const a=Wr(`\uFEFF${t}`);return gn(e,a,n)}async function xc(e,t,n={}){const a=t instanceof Blob?await t.arrayBuffer():t,r=Bs(a);return gn(e,r,n)}function $r(e){return Math.max(1,Number(e??24)||24)}function Ps(e,t=Date.now()){if(!e?.connected||!e?.autoEnabled)return!1;const n=String(e?.lastBackupAt??"").trim();if(!n)return!0;const a=Date.parse(n);if(!Number.isFinite(a))return!0;const r=$r(e?.intervalHours)*60*60*1e3;return t-a>=r}const we="https://www.googleapis.com/drive/v3/files",qr="https://www.googleapis.com/upload/drive/v3/files";function le(e,t={}){const n=js(t);return delete n.Authorization,delete n.authorization,{...n,Authorization:`Bearer ${e}`}}function js(e){return e?Array.isArray(e)?Object.fromEntries(e):typeof e.entries=="function"?Object.fromEntries(Array.from(e.entries())):typeof e=="object"?{...e}:{}:{}}async function fe(e,t,n,a){const r=await fetch(n,a);if(r.status!==401||typeof t!="function")return r;const i=await t();return fetch(n,{...a,headers:le(i,a?.headers??{})})}function Ae(e,t){return e.ok?e:e.text().then(n=>{throw new Error(`${t}：${n||e.status}`)})}function Hs(e,t){const n=`strawmoneybook_${Math.random().toString(16).slice(2)}`,a=`\r
--${n}\r
`,r=`\r
--${n}--`;return{body:new Blob([a,`Content-Type: application/json; charset=UTF-8\r
\r
`,JSON.stringify(e),a,`Content-Type: application/json; charset=UTF-8\r
\r
`,t,r]),contentType:`multipart/related; boundary=${n}`}}async function Ks(e,t,n){const a=encodeURIComponent(`name='${n}' and 'appDataFolder' in parents and trashed=false`),r=encodeURIComponent("files(id,name,modifiedTime,size)"),i=`${we}?spaces=appDataFolder&q=${a}&fields=${r}&orderBy=modifiedTime desc`,o=await fe(e,t,i,{method:"GET",headers:le(e)});await Ae(o,"讀取 Google 備份清單失敗");const s=await o.json();return Array.isArray(s?.files)?s.files:[]}async function Ys(e,t,n){const a=`${we}/${encodeURIComponent(n)}`,r=await fe(e,t,a,{method:"DELETE",headers:le(e)});await Ae(r,"刪除重複備份失敗")}async function Ws(e,t,n,a){const r={name:n,parents:["appDataFolder"]},{body:i,contentType:o}=Hs(r,a),s=await fe(e,t,`${qr}?uploadType=multipart&fields=id,name,modifiedTime`,{method:"POST",headers:le(e,{"Content-Type":o}),body:i});return await Ae(s,"建立 Google 備份失敗"),s.json()}async function $s(e,t,n,a){const r=await fe(e,t,`${qr}/${encodeURIComponent(n)}?uploadType=media`,{method:"PATCH",headers:le(e,{"Content-Type":"application/json; charset=UTF-8"}),body:a});await Ae(r,"更新 Google 備份失敗")}async function qs({accessToken:e,reauth:t,filename:n,jsonText:a}){let r=e;const i=typeof t=="function"?async()=>{const d=await t();return r=String(d??"").trim()||r,r}:null,o=await Ks(r,i,n),s=o[0]||null;if(s?.id){await $s(r,i,s.id,a);for(const d of o.slice(1))d?.id&&await Ys(r,i,d.id);return{fileId:s.id,filename:n,modifiedTime:new Date().toISOString(),created:!1}}const c=await Ws(r,i,n,a);return{fileId:String(c?.id??""),filename:String(c?.name??n),modifiedTime:String(c?.modifiedTime??new Date().toISOString()),created:!0}}async function zr({accessToken:e,reauth:t,pageSize:n=100}={}){const a=[];let r="";const i=Math.min(1e3,Math.max(1,Number(n)||100)),o=encodeURIComponent("nextPageToken,files(id,name,modifiedTime,size)");do{let s=`${we}?spaces=appDataFolder&fields=${o}&orderBy=modifiedTime desc&pageSize=${i}`;r&&(s+=`&pageToken=${encodeURIComponent(r)}`);const c=await fe(e,t,s,{method:"GET",headers:le(e)});await Ae(c,"讀取 Google 備份清單失敗");const d=await c.json(),E=Array.isArray(d?.files)?d.files:[];a.push(...E),r=String(d?.nextPageToken??"").trim()}while(r);return a}async function zs({accessToken:e,reauth:t,fileId:n,pageSize:a=200}={}){const r=String(n??"").trim();if(!r)throw new Error("缺少 Google Drive 檔案 id");const i=[];let o="";const s=Math.min(1e3,Math.max(1,Number(a)||200)),c=encodeURIComponent("nextPageToken,revisions(id,modifiedTime,size,keepForever)");do{let d=`${we}/${encodeURIComponent(r)}/revisions?fields=${c}&pageSize=${s}`;o&&(d+=`&pageToken=${encodeURIComponent(o)}`);const E=await fe(e,t,d,{method:"GET",headers:le(e)});await Ae(E,"讀取 Google Drive 檔案版本失敗");const u=await E.json(),T=Array.isArray(u?.revisions)?u.revisions:[];i.push(...T),o=String(u?.nextPageToken??"").trim()}while(o);return i.map(d=>({id:String(d?.id??"").trim(),modifiedTime:String(d?.modifiedTime??"").trim(),size:d?.size!=null?String(d.size):"",keepForever:!!d?.keepForever})).filter(d=>d.id).sort((d,E)=>String(E.modifiedTime).localeCompare(String(d.modifiedTime)))}async function Vr({accessToken:e,reauth:t,fileId:n,revisionId:a}={}){const r=String(n??"").trim();if(!r)throw new Error("缺少 Google Drive 檔案 id");const i=String(a??"").trim(),o=i?`${we}/${encodeURIComponent(r)}/revisions/${encodeURIComponent(i)}?alt=media`:`${we}/${encodeURIComponent(r)}?alt=media`,s=await fe(e,t,o,{method:"GET",headers:le(e)});return await Ae(s,"下載 Google 備份失敗"),s.text()}const Yn="https://accounts.google.com/gsi/client",Wn="https://api.strawmb.com",Vs="".trim(),Gt=(()=>{try{return new URL(Vs||Wn).origin}catch{return Wn}})();function Jr(e,t){const n="".trim();if(!n)return`${Gt}${t}`;try{return new URL(n,`${Gt}/`).toString()}catch{return`${Gt}${t}`}}Jr(void 0,"/api/google/oauth/exchange");const Dt=Jr(void 0,"/api/google/oauth/refresh"),Js=`${new URL(Dt).origin}/api/google/oauth/start`,Zs=`${new URL(Dt).origin}/api/google/oauth/callback`,Qs=`${new URL(Dt).origin}/api/google/oauth/revoke`,ed=["openid","email","profile","https://www.googleapis.com/auth/drive.appdata"].join(" "),td=6e4;let xe=null,je=null,zt="",Je="",Vt=0,Ie="",Tt=0,mt={email:"",name:"",imageUrl:""};function v(e,t="google_web_oauth_error"){const n=new Error(String(e??"").trim()||"Google web authorization failed");return n.code=t,n}function It(){return typeof window<"u"&&window.location?.protocol!=="capacitor:"}function Jt(){return globalThis.google?.accounts?.oauth2??null}function nd(){return It()?Jt()?Promise.resolve():xe||(xe=new Promise((e,t)=>{const n=document.querySelector(`script[src="${Yn}"]`);if(n){n.addEventListener("load",e,{once:!0}),n.addEventListener("error",()=>t(v(L("common.gis_load_failed","Google Identity Services 載入失敗"),"google_gis_load_failed")),{once:!0});return}const a=document.createElement("script");a.src=Yn,a.async=!0,a.defer=!0,a.onload=e,a.onerror=()=>t(v(L("common.gis_load_failed","Google Identity Services 載入失敗"),"google_gis_load_failed")),document.head.appendChild(a)}).then(()=>{if(!Jt())throw v(L("leftover.google.gis_not_ready","Google Identity Services 尚未就緒"),"google_gis_not_ready")}).catch(e=>{throw xe=null,e}),xe):Promise.reject(v(L("common.web_gis_browser_only","Web GIS 僅支援瀏覽器環境"),"google_web_oauth_browser_only"))}function Zr(e="",t=Je){const n=String(e??"").trim(),a=String(t??"").trim(),r=`${n}\0${a}`;if(je&&zt===r)return je;const i=En();if(!i)throw v(Et(),"google_client_id_missing");const o=Jt();if(!o?.initCodeClient)throw v(L("leftover.google.gis_not_ready","Google Identity Services 尚未就緒"),"google_gis_not_ready");if(!a)throw v(L("settings_auto_backup.error.google_web_oauth_failed","Google Drive 連線失敗，請重試"),"google_web_oauth_state_missing");return je=o.initCodeClient({client_id:i,scope:ed,ux_mode:"redirect",redirect_uri:Zs,state:a,login_hint:n||void 0,select_account:!n,include_granted_scopes:!0,error_callback:s=>{console.error("[google-web-oauth] redirect authorization failed",String(s?.type??"unknown"))}}),zt=r,je}async function Gc(){if(!It())return!1;await nd();const e=await Ln(Js);if(Je=String(e?.state??"").trim(),!Je)throw v(L("settings_auto_backup.error.google_web_oauth_failed","Google Drive 連線失敗，請重試"),"google_web_oauth_state_missing");return Vt=Date.now(),je=null,zt="",Zr(),!0}function rd(e=""){if(!Je||Date.now()-Vt>540*1e3)throw v(L("settings_auto_backup.error.google_web_oauth_state_expired","授權工作階段已逾期，請重新整理頁面後再試"),"google_web_oauth_state_expired");const t=Zr(e);Je="",Vt=0,t.requestCode()}async function Ln(e,t={}){let n;try{n=await fetch(e,{method:"POST",credentials:"include",headers:{"Content-Type":"application/json","X-Requested-With":"XmlHttpRequest"},body:JSON.stringify(t)})}catch(i){throw v(`${L("settings_auto_backup.error.google_web_oauth_failed","Google Drive 連線失敗，請重試")}：${String(i?.message??i)}`,"google_web_oauth_network_error")}const a=await n.text();let r={};if(a)try{r=JSON.parse(a)}catch{throw v(L("settings_auto_backup.error.google_web_oauth_failed","Google Drive 連線失敗，請重試"),"google_web_oauth_invalid_response")}if(!n.ok){const i=v(String(r?.message??r?.error_description??r?.error??`HTTP ${n.status}`),String(r?.errorNumber??"google_web_oauth_request_failed"));throw i.status=n.status,i}return r}function Qr(e={}){return{email:String(e?.email??"").trim(),name:String(e?.name??"").trim(),imageUrl:String(e?.imageUrl??e?.picture??"").trim()}}function ad(e={}){Ie=String(e.accessToken??"").trim();const t=Math.max(0,Number(e.expiresIn??0)||0);return Tt=t?Date.now()+t*1e3:0,mt=Qr(e.profile),Ie}async function ea(e=""){if(!It())throw v(L("common.web_gis_browser_only","Web GIS 僅支援瀏覽器環境"),"google_web_oauth_browser_only");return rd(e),new Promise(()=>{})}async function Nn({interactive:e=!1,preferredEmail:t=""}={}){if(Ie&&Date.now()+td<Tt)return Ie;try{const n=await Ln(Dt),a=ad(n);if(!a)throw v(L("settings_auto_backup.error.google_web_oauth_failed","Google Drive 連線失敗，請重試"),"google_web_oauth_missing_access_token");return a}catch(n){const a=String(n?.code??"");if(!(a==="GOOGLE_REFRESH_003"||a==="GOOGLE_REFRESH_005"&&/invalid_grant/i.test(String(n?.message??""))))throw n;if(Ie="",Tt=0,!e)throw v(L("settings_auto_backup.error.google_web_oauth_reauth","Google 需要重新授權，請在自動備份頁重新連線。"),"GOOGLE_REAUTH_REQUIRED");return(await ea(t)).accessToken}}async function id(){const e=await Nn({interactive:!1}),t=await fetch("https://openidconnect.googleapis.com/v1/userinfo",{headers:{Authorization:`Bearer ${e}`}});if(!t.ok)throw v(L("settings_auto_backup.error.google_web_oauth_failed","Google Drive 連線失敗，請重試"),"google_web_oauth_profile_failed");return mt=Qr(await t.json()),{...mt}}function od(){if(!It())return"";const e=String(window.location.hash??""),t=e.indexOf("?");if(t<0)return"";const n=e.slice(0,t),a=new URLSearchParams(e.slice(t+1)),r=String(a.get("google_oauth")??"").trim();if(!r)return"";a.delete("google_oauth");const i=a.toString(),o=`${n}${i?`?${i}`:""}`;if(typeof window.history?.replaceState=="function"){const s=`${window.location.pathname??""}${window.location.search??""}`;window.history.replaceState(window.history.state??null,"",`${s}${o}`)}return r}async function sd(){try{await Ln(Qs)}finally{Ie="",Tt=0,mt={email:"",name:"",imageUrl:""}}}function ta(e){const t=e?.deleted_at;return t==null?!1:String(t).trim()!==""}function dd(e){const t=String(e??"").trim();if(!t)return"";const n=t.match(/^(\d{4})-(\d{2})/);if(n)return`${n[1]}-${n[2]}`;const a=Date.parse(t);if(!Number.isFinite(a))return"";const r=new Date(a);if(Number.isNaN(r.getTime()))return"";const i=r.getUTCFullYear(),o=String(r.getUTCMonth()+1).padStart(2,"0");return`${i}-${o}`}function cd(e){return!e||typeof e!="object"?[]:Array.isArray(e.ledgers)&&e.backup_scope==="all_ledgers"?e.ledgers.filter(t=>t&&typeof t=="object"):e.tables&&typeof e.tables=="object"?[e]:[]}function _d(e){const t=Array.isArray(e?.tables?.ledgers)?e.tables.ledgers:[],n=t.find(i=>i&&!ta(i))||t[0],a=String(n?.name??e?.ledger_name??"").trim();return a||String(e?.ledger_id??n?.id??"").trim()||""}function Ed(e){const t=Array.isArray(e?.tables?.transactions)?e.tables.transactions:[];let n=0;const a=Object.create(null);for(const r of t){if(!r||typeof r!="object"||ta(r))continue;n+=1;const i=dd(r.occurred_at);i&&(a[i]=(a[i]||0)+1)}return{count:n,monthDistribution:a}}function ud(...e){const t=Object.create(null);for(const n of e)if(!(!n||typeof n!="object"))for(const[a,r]of Object.entries(n))t[a]=(t[a]||0)+Number(r||0);return t}function He(e){const t={ok:!1,parseError:"",backupScope:"",exportedAt:"",ledgerNames:[],ledgerCount:0,transactionCount:0,monthDistribution:{},months:[],earliestMonth:"",latestMonth:""};if(!e||typeof e!="object")return{...t,parseError:"invalid_payload"};const n=cd(e);if(!n.length)return{...t,parseError:"missing_ledgers",backupScope:String(e.backup_scope??"").trim(),exportedAt:String(e.exported_at??"").trim()};const a=[];let r=0,i=Object.create(null);for(const s of n){const c=_d(s);c&&a.push(c);const d=Ed(s);r+=d.count,i=ud(i,d.monthDistribution)}const o=Object.keys(i).sort();return{ok:!0,parseError:"",backupScope:String(e.backup_scope??(n.length>1?"all_ledgers":"single")).trim(),exportedAt:String(e.exported_at??"").trim(),ledgerNames:a,ledgerCount:n.length,transactionCount:r,monthDistribution:i,months:o,earliestMonth:o[0]||"",latestMonth:o[o.length-1]||""}}function na(e){const t=String(e??"");if(!t.trim())return He(null);try{return He(JSON.parse(t))}catch{return{...He(null),parseError:"json_parse_error"}}}function ld(e,t,n={}){const a=e&&typeof e=="object"?e:{},r=t&&typeof t=="object"?t:{},i=String(n.remoteModifiedAt??a.exportedAt??"").trim(),o=String(n.localModifiedAt??r.exportedAt??"").trim();let s="unknown";const c=Date.parse(i),d=Date.parse(o);Number.isFinite(c)&&Number.isFinite(d)&&(c<d-1e3?s="older":c>d+1e3?s="newer":s="same");const E=Array.isArray(a.months)?a.months:[],u=Array.isArray(r.months)?r.months:[],T=new Set(E),g=new Set(u),N=u.filter(I=>!T.has(I)),B=E.filter(I=>!g.has(I));let O="unknown";!a.ok&&!r.ok?O="unknown":!E.length&&!u.length||!N.length&&!B.length?O="equal":!N.length&&B.length?O="remote_wider":N.length&&!B.length?O="remote_narrower":E.length&&u.length?O="overlapping":O="disjoint";const j=Number(r.transactionCount??0)||0,Q=Number(a.transactionCount??0)||0,oe=!!(a.ok&&r.ok&&(N.length>0||j>0&&Q<j));return{ageRelation:s,coverage:O,monthsOnlyInLocal:N,monthsOnlyInRemote:B,localTxCount:j,remoteTxCount:Q,warnIncompleteRemote:oe,warnOlderRemote:s==="older",warnNewerRemote:s==="newer"}}function Pc(e,{limit:t=8}={}){const n=Object.entries(e||{}).sort(([i],[o])=>i.localeCompare(o));if(!n.length)return"";const a=n.slice(0,Math.max(1,t)).map(([i,o])=>`${i}:${o}`),r=n.length-a.length;return r>0?`${a.join(", ")} (+${r})`:a.join(", ")}const Td=["ledgers","account_groups","accounts","category_groups","categories","transactions","transaction_attachments","counterparties","loans","loan_payments","reimbursement_advances","reimbursement_advance_usages","reimbursements","reimbursement_items","reimbursement_payments","reimbursement_payment_allocations","budget_save_settlements","budgets","budget_containers","budget_items","savings_jars","securities","security_transactions","credit_statements","credit_repayments","credit_repayment_allocations","transaction_postings","bank_connections","bank_accounts","bank_transactions","bank_sync_rules","app_settings","deleted_log"],md=Object.freeze({app_settings:"key",bank_sync_rules:"connection_id",savings_jars:"account_id"});function w(e){return JSON.parse(JSON.stringify(e??null))}function l(e){return String(e??"").trim()}function ue(e){if(e==null||e==="")return Number.NaN;if(e instanceof Date){const a=e.getTime();return Number.isFinite(a)?a:Number.NaN}if(typeof e=="number")return Number.isFinite(e)?Math.abs(e)<1e11?Math.round(e*1e3):Math.round(e):Number.NaN;const t=l(e);if(!t)return Number.NaN;if(/^-?\d+(\.\d+)?$/.test(t))return ue(Number(t));const n=Date.parse(t);return Number.isFinite(n)?n:Number.NaN}function gt(e){const t=ue(e);return Number.isFinite(t)?new Date(t).toISOString():""}function m(e,t){const n=e?.tables?.[t];return Array.isArray(n)?n.map(a=>w(a)):[]}function pn(e,t){const n=Td.filter(r=>r!=="deleted_log"),a=new Set;for(const r of[e,t]){const i=r?.tables&&typeof r.tables=="object"?Object.keys(r.tables):[];for(const o of i){const s=l(o);!s||s==="deleted_log"||n.includes(s)||a.add(s)}}return[...n,...Array.from(a).sort((r,i)=>r.localeCompare(i))]}function R(e,t,n=0){const a=md[e];if(a){const i=l(t?.[a]);if(i)return i}const r=l(t?.id);return r||`__row_${e}_${n}_${JSON.stringify(t??{})}`}function H(e){const t=[e?.deleted_at,e?.updated_at,e?.occurred_at,e?.posted_at,e?.paid_at,e?.received_at,e?.submitted_at,e?.approved_at,e?.settled_at,e?.last_seen_at,e?.first_seen_at,e?.last_sync_at,e?.created_at];for(const n of t){const a=ue(n);if(Number.isFinite(a))return a}return 0}function et(e,t){return[...t].sort((n,a)=>{const r=R(e,n),i=R(e,a),o=r.localeCompare(i);if(o!==0)return o;const s=H(n)-H(a);return s!==0?s:JSON.stringify(n).localeCompare(JSON.stringify(a))})}function fn(e){return[...e].sort((t,n)=>{const a=l(t?.table_name),r=l(n?.table_name),i=a.localeCompare(r);if(i!==0)return i;const o=l(t?.row_pk),s=l(n?.row_pk),c=o.localeCompare(s);if(c!==0)return c;const d=H(t)-H(n);return d!==0?d:JSON.stringify(t).localeCompare(JSON.stringify(n))})}function p(e=[],t="id"){return new Set(e.map(n=>l(n?.[t])).filter(Boolean))}function ge(e,t=[],n=new Set){let a=e;for(const r of t){const i=l(a?.[r]);i&&!n.has(i)&&(a={...a,[r]:null})}return a}const y=Object.freeze({created_at:"1970-01-01T00:00:00.000Z",updated_at:"1970-01-01T00:00:00.000Z"});function D(e,t,n,a){const r=p(e[t]),i=[];for(const o of n){const s=l(o);!s||r.has(s)||(i.push(a(s)),r.add(s))}return i.length===0?0:(e[t]=et(t,[...m({tables:e},t),...i]),i.length)}function S(e,t){const n=new Set;for(const a of e){const r=l(a?.[t]);r&&n.add(r)}return n}function gd(e,t,n="system_fk_preserve_accounts"){return t.synthesizedAccountGroups+=D(e,"account_groups",[n],a=>({id:a,name:L("snapshot.preserve_group","資料保全群組"),type:"other",sort_order:9999,is_archived:1,...y})),n}function te(e,t,n){if(!n?.length)return 0;const a=gd(e,t);return D(e,"accounts",n,r=>({id:r,group_id:a,name:L("snapshot.preserve_account","資料保全帳戶"),account_type:"asset",account_kind:"cash",allow_negative:1,opening_balance_minor:0,currency_code:"TWD",include_in_assets:0,include_in_group_statistics:0,sort_order:9999,is_archived:1,...y}))}function Pt(e,t,n){if(!n?.length)return 0;const a="system_fk_preserve_categories";return t.synthesizedCategoryGroups+=D(e,"category_groups",[a],r=>({id:r,name:L("snapshot.preserve_category_group","資料保全分類群組"),type:"expense",sort_order:9999,is_archived:1,...y})),D(e,"categories",n,r=>({id:r,group_id:a,name:L("snapshot.preserve_category","資料保全分類"),type:"expense",sort_order:9999,is_archived:1,...y}))}function Ld(e){const t={...e},n={synthesizedAccountGroups:0,synthesizedAccounts:0,synthesizedCategoryGroups:0,synthesizedCategories:0,synthesizedCounterparties:0,synthesizedBudgets:0,synthesizedBankConnections:0,synthesizedLoans:0,nulledOptionalRefs:0,droppedChildRows:0},a=m({tables:t},"accounts");n.synthesizedAccountGroups+=D(t,"account_groups",S(a,"group_id"),_=>({id:_,name:L("snapshot.preserve_group","資料保全群組"),type:"other",sort_order:9999,is_archived:1,...y})),t.accounts=a;let r=p(t.accounts);const i=m({tables:t},"categories");n.synthesizedCategoryGroups+=D(t,"category_groups",S(i,"group_id"),_=>({id:_,name:L("snapshot.preserve_category_group","資料保全分類群組"),type:"expense",sort_order:9999,is_archived:1,...y})),t.categories=i;let o=p(t.categories);const s=m({tables:t},"transactions"),c=[...S(s,"account_id")].filter(_=>!r.has(_));n.synthesizedAccounts+=te(t,n,c),r=p(t.accounts);const d=[...S(s,"peer_account_id")].filter(_=>!r.has(_));n.synthesizedAccounts+=te(t,n,d),r=p(t.accounts);const E=[...S(s,"category_id")].filter(_=>!o.has(_));n.synthesizedCategories+=Pt(t,n,E),o=p(t.categories),t.transactions=s;const u=p(t.transactions);t.transaction_attachments=m({tables:t},"transaction_attachments");const T=m({tables:t},"loans");n.synthesizedCounterparties+=D(t,"counterparties",S(T,"counterparty_id"),_=>({id:_,name:L("snapshot.preserve_counterparty","資料保全往來對象"),...y})),t.loans=T;let g=p(t.loans);const N=m({tables:t},"loan_payments"),B=[...S(N,"loan_id")].filter(_=>!g.has(_));n.synthesizedLoans+=D(t,"loans",B,_=>({id:_,counterparty_id:null,principal_minor:0,status:"active",...y})),g=p(t.loans),n.synthesizedAccounts+=te(t,n,[...S(N,"account_id")].filter(_=>!r.has(_))),r=p(t.accounts),t.loan_payments=N.map(_=>ge(_,["generated_tx_id","generated_interest_tx_id"],u));const O=m({tables:t},"reimbursement_advances");n.synthesizedAccounts+=te(t,n,[...S(O,"account_id")].filter(_=>!r.has(_))),r=p(t.accounts),t.reimbursement_advances=O.map(_=>ge(_,["source_tx_id"],u));const j=p(t.reimbursement_advances),Q=m({tables:t},"reimbursement_advance_usages"),oe=[...S(Q,"advance_id")].filter(_=>!j.has(_));if(oe.length>0){const _="system_fk_preserve_advance_account";n.synthesizedAccounts+=te(t,n,[_]),r=p(t.accounts),D(t,"reimbursement_advances",oe,X=>({id:X,account_id:_,amount_minor:0,...y}))}t.reimbursement_advance_usages=Q.map(_=>{const X=l(_?.expense_tx_id),x=ge(_,["expense_tx_id"],u);return X&&!l(x?.expense_tx_id)&&(n.nulledOptionalRefs+=1),x});const Me=m({tables:t},"reimbursements");n.synthesizedCounterparties+=D(t,"counterparties",S(Me,"counterparty_id"),_=>({id:_,name:L("snapshot.preserve_counterparty","資料保全往來對象"),...y})),t.reimbursements=Me.map(_=>{const X=l(_?.paid_tx_id),x=ge(_,["paid_tx_id"],u);return X&&!l(x?.paid_tx_id)&&(n.nulledOptionalRefs+=1),x});let z=p(t.reimbursements);const I=m({tables:t},"reimbursement_items"),h=[...S(I,"reimbursement_id")].filter(_=>!z.has(_));D(t,"reimbursements",h,_=>({id:_,title:L("snapshot.preserve_claim","資料保全請款"),status:"open",total_minor:0,...y})),n.synthesizedAccounts+=te(t,n,[...S(I,"account_id")].filter(_=>!r.has(_))),r=p(t.accounts),n.synthesizedCategories+=Pt(t,n,[...S(I,"category_id")].filter(_=>!o.has(_))),o=p(t.categories),t.reimbursement_items=I.map(_=>{const X=l(_?.transaction_id),x=ge(_,["transaction_id"],u);return X&&!l(x?.transaction_id)&&(n.nulledOptionalRefs+=1),x});const k=m({tables:t},"reimbursement_payments"),Y=[...S(k,"reimbursement_id")].filter(_=>!z.has(_));D(t,"reimbursements",Y,_=>({id:_,title:L("snapshot.preserve_claim","資料保全請款"),status:"open",total_minor:0,paid_minor:0,...y})),z=p(t.reimbursements),n.synthesizedAccounts+=te(t,n,[...S(k,"account_id")].filter(_=>!r.has(_))),r=p(t.accounts),t.reimbursement_payments=k.map(_=>{const X=l(_?.generated_tx_id),x=ge(_,["generated_tx_id"],u);return X&&!l(x?.generated_tx_id)&&(n.nulledOptionalRefs+=1),x});let W=p(t.reimbursement_payments);const se=p(t.reimbursement_items),de=m({tables:t},"reimbursement_payment_allocations"),Te=[...S(de,"payment_id")].filter(_=>!W.has(_)),Se=[...z][0]||"system_fk_preserve_reimbursement";Te.length&&!z.has(Se)&&(D(t,"reimbursements",[Se],_=>({id:_,title:L("snapshot.preserve_claim","資料保全請款"),status:"open",total_minor:0,paid_minor:0,...y})),z=p(t.reimbursements)),D(t,"reimbursement_payments",Te,_=>({id:_,reimbursement_id:Se,paid_at:"1970-01-01T00:00:00.000Z",amount_minor:1,...y})),W=p(t.reimbursement_payments);const ma=[...S(de,"item_id")].filter(_=>!se.has(_));D(t,"reimbursement_items",ma,_=>({id:_,reimbursement_id:Se,source_type:"manual",entry_type:"expense",amount_minor:0,occurred_at:"1970-01-01T00:00:00.000Z",...y})),t.reimbursement_payment_allocations=de;const ga=m({tables:t},"budgets");t.budgets=ga;let nt=p(t.budgets);const Rn=m({tables:t},"budget_containers"),La=[...S(Rn,"budget_id")].filter(_=>!nt.has(_));n.synthesizedBudgets+=D(t,"budgets",La,_=>({id:_,month_key:"1970-01",...y})),nt=p(t.budgets),t.budget_containers=Rn;const rt=m({tables:t},"budget_items"),Na=[...S(rt,"budget_id")].filter(_=>!nt.has(_));n.synthesizedBudgets+=D(t,"budgets",Na,_=>({id:_,month_key:"1970-01",...y})),nt=p(t.budgets),n.synthesizedCategories+=Pt(t,n,rt.filter(_=>l(_?.scope_type)==="category").map(_=>l(_?.category_id)).filter(_=>_&&!o.has(_))),o=p(t.categories),n.synthesizedCategoryGroups+=D(t,"category_groups",rt.filter(_=>l(_?.scope_type)==="group").map(_=>l(_?.category_group_id)).filter(_=>_&&!p(t.category_groups).has(_)),_=>({id:_,name:L("snapshot.preserve_category_group","資料保全分類群組"),type:"expense",sort_order:9999,is_archived:1,...y})),t.budget_items=rt;const bn=m({tables:t},"savings_jars");n.synthesizedAccounts+=te(t,n,[...S(bn,"account_id")].filter(_=>!r.has(_))),r=p(t.accounts),t.savings_jars=bn;const pa=m({tables:t},"bank_connections");t.bank_connections=pa;let ee=p(t.bank_connections);const wt=m({tables:t},"bank_accounts"),fa=[...S(wt,"connection_id")].filter(_=>!ee.has(_));n.synthesizedBankConnections+=D(t,"bank_connections",fa,_=>({id:_,provider:"fk_preserve",display_name:L("snapshot.preserve_bank_connection","資料保全銀行連線"),...y})),ee=p(t.bank_connections),n.synthesizedAccounts+=te(t,n,[...S(wt,"mapped_account_id")].filter(_=>!r.has(_))),r=p(t.accounts),t.bank_accounts=wt;let yn=p(t.bank_accounts);const vt=m({tables:t},"bank_transactions"),Aa=[...S(vt,"connection_id")].filter(_=>!ee.has(_));n.synthesizedBankConnections+=D(t,"bank_connections",Aa,_=>({id:_,provider:"fk_preserve",display_name:L("snapshot.preserve_bank_connection","資料保全銀行連線"),...y})),ee=p(t.bank_connections);const Dn=[...S(vt,"bank_account_id")].filter(_=>!yn.has(_));if(Dn.length>0){const _=[...ee][0]||"system_fk_preserve_bank_connection";[...ee].length||(n.synthesizedBankConnections+=D(t,"bank_connections",[_],X=>({id:X,provider:"fk_preserve",display_name:L("snapshot.preserve_bank_connection","資料保全銀行連線"),...y})),ee=p(t.bank_connections)),D(t,"bank_accounts",Dn,X=>({id:X,connection_id:[...ee][0],display_name:L("snapshot.preserve_bank_account","資料保全銀行帳戶"),...y})),yn=p(t.bank_accounts)}t.bank_transactions=vt.map(_=>{const X=l(_?.imported_txn_id),x=ge(_,["imported_txn_id"],u);return X&&!l(x?.imported_txn_id)&&(n.nulledOptionalRefs+=1),x});const In=m({tables:t},"bank_sync_rules"),Oa=[...S(In,"connection_id")].filter(_=>!ee.has(_));return n.synthesizedBankConnections+=D(t,"bank_connections",Oa,_=>({id:_,provider:"fk_preserve",display_name:L("snapshot.preserve_bank_connection","資料保全銀行連線"),...y})),t.bank_sync_rules=In,n.droppedChildRows=0,t.__fk_preserve_report=n,t}function Nd(e){try{const t=JSON.parse(String(e?.payload_json??"{}"));return t&&typeof t=="object"?t:null}catch{return null}}function pd(e=[]){let t=0;for(const n of e)t=Math.max(t,H(n));return t}function fd(e,t){const n={...e},a=(r,i,o)=>{const s=l(i);if(!s||p(n[r]).has(s))return;const d=`${r}::${s}`,E=t.get(d);if(!E)return;const u=ue(E.deleted_at),T=pd(o);if(!Number.isFinite(u)||!(T>u))return;const g=Nd(E);if(!g)return;const N={...w(g),id:s,updated_at:gt(g.updated_at)||gt(T)||new Date().toISOString()};n[r]=et(r,[...m({tables:n},r),N]),t.delete(d)};for(const r of m({tables:n},"transactions"))a("accounts",r?.account_id,[r]),a("accounts",r?.peer_account_id,[r]),a("categories",r?.category_id,[r]);for(const r of m({tables:n},"accounts"))a("account_groups",r?.group_id,[r,...m({tables:n},"transactions").filter(i=>l(i?.account_id)===l(r?.id)||l(i?.peer_account_id)===l(r?.id))]);for(const r of m({tables:n},"categories"))a("category_groups",r?.group_id,[r,...m({tables:n},"transactions").filter(i=>l(i?.category_id)===l(r?.id))]);return n}function Ad(e){if(!e||typeof e!="object")return null;const t=l(e.table_name),n=l(e.row_pk);if(!t||!n)return null;const a=gt(e.deleted_at||e.updated_at||e.created_at)||new Date().toISOString();return{...w(e),table_name:t,row_pk:n,payload_json:String(e?.payload_json??"{}"),deleted_at:a}}function An(e=[]){const t=new Map;for(const n of e){const a=Ad(n);if(!a)continue;const r=`${a.table_name}::${a.row_pk}`,i=ue(a.deleted_at),o=t.get(r),s=ue(o?.deleted_at);(!o||i>=s)&&t.set(r,a)}return t}function be(e,t){return JSON.stringify(e)===JSON.stringify(t)}function Od(e,t,n="remote"){return ra(e,t,n).row}function ve(e,t){return`${e}::${t}`}function ra(e,t,n="remote"){if(!e&&!t)return{row:null,source:"none"};if(!e)return{row:w(t),source:"remote"};if(!t)return{row:w(e),source:"local"};if(be(e,t))return{row:w(e),source:"same"};const a=H(e),r=H(t);if(a>r)return{row:w(e),source:"local"};if(r>a)return{row:w(t),source:"remote"};const i=n==="local"?"local":"remote";return{row:w(i==="local"?e:t),source:i}}function Zt(e,t,n){for(const[a,r]of m({tables:e},t).entries())if(R(t,r,a)===n)return r;return null}function F(e,t,n,a,r){const i=l(n);if(!i||!a||!r)return;const o=`${t}::${i}`;e.has(o)||e.set(o,{type:t,unitKey:i,members:[]});const s=e.get(o);s.members.some(c=>c.tableName===a&&c.rowKey===r)||s.members.push({tableName:a,rowKey:r})}function Sd(e,t){const n=new Map;for(const a of[e,t])for(const r of m({tables:a},"transactions")){const i=l(r?.transfer_group_id);if(!i)continue;const o=R("transactions",r);F(n,"transfer_group",i,"transactions",o)}for(const a of[e,t])for(const r of m({tables:a},"loan_payments")){const i=l(r?.id)||R("loan_payments",r);F(n,"loan_payment_bundle",i,"loan_payments",R("loan_payments",r));for(const o of[r?.generated_tx_id,r?.generated_interest_tx_id]){const s=l(o);if(!s)continue;const c=m({tables:a},"transactions").find(d=>l(d?.id)===s);c&&F(n,"loan_payment_bundle",i,"transactions",R("transactions",c))}}for(const a of[e,t])for(const r of m({tables:a},"reimbursements")){const i=l(r?.id);if(!i)continue;F(n,"reimbursement_bundle",i,"reimbursements",R("reimbursements",r));for(const s of m({tables:a},"reimbursement_items"))l(s?.reimbursement_id)===i&&F(n,"reimbursement_bundle",i,"reimbursement_items",R("reimbursement_items",s));const o=new Set;for(const s of m({tables:a},"reimbursement_payments"))l(s?.reimbursement_id)===i&&(o.add(l(s?.id)),F(n,"reimbursement_bundle",i,"reimbursement_payments",R("reimbursement_payments",s)));for(const s of m({tables:a},"reimbursement_payment_allocations"))o.has(l(s?.payment_id))&&F(n,"reimbursement_bundle",i,"reimbursement_payment_allocations",R("reimbursement_payment_allocations",s))}for(const a of[e,t])for(const r of m({tables:a},"reimbursement_advances")){const i=l(r?.id);if(i){F(n,"advance_bundle",i,"reimbursement_advances",R("reimbursement_advances",r));for(const o of m({tables:a},"reimbursement_advance_usages"))l(o?.advance_id)===i&&F(n,"advance_bundle",i,"reimbursement_advance_usages",R("reimbursement_advance_usages",o))}}for(const a of[e,t])for(const r of m({tables:a},"credit_statements")){const i=l(r?.account_id);if(!i)continue;const o=i;F(n,"credit_card_bundle",o,"credit_statements",R("credit_statements",r));const s=m({tables:a},"accounts").find(d=>l(d?.id)===i);s&&F(n,"credit_card_bundle",o,"accounts",R("accounts",s));for(const d of m({tables:a},"credit_repayments")){if(l(d?.account_id)!==i)continue;F(n,"credit_card_bundle",o,"credit_repayments",R("credit_repayments",d));const E=l(d?.id);for(const u of m({tables:a},"credit_repayment_allocations"))l(u?.repayment_id)===E&&F(n,"credit_card_bundle",o,"credit_repayment_allocations",R("credit_repayment_allocations",u))}const c=l(r?.id);for(const d of m({tables:a},"transaction_postings")){if(l(d?.statement_id)!==c)continue;F(n,"credit_card_bundle",o,"transaction_postings",R("transaction_postings",d));const E=l(d?.transaction_id);if(!E)continue;const u=m({tables:a},"transactions").find(T=>l(T?.id)===E);u&&F(n,"credit_card_bundle",o,"transactions",R("transactions",u))}}return Array.from(n.values())}function Rd(e,t,n,a){let r=0,i=0;for(const o of e.members){const s=Zt(t,o.tableName,o.rowKey),c=Zt(n,o.tableName,o.rowKey);s&&(r=Math.max(r,H(s))),c&&(i=Math.max(i,H(c)))}return r>i?"local":i>r?"remote":a==="local"?"local":"remote"}function bd(e,t,n,a){const r=(e[t]??[]).filter((i,o)=>R(t,i,o)!==n);a&&r.push(w(a)),e[t]=et(t,r)}function aa({mergedTables:e,rowDecisions:t,localTables:n,remoteTables:a,prefer:r}){const i=[],o={...e};for(const s of Sd(n,a)){const c=new Set;for(const u of s.members){const T=t.get(ve(u.tableName,u.rowKey));(T?.source==="local"||T?.source==="remote")&&c.add(T.source)}if(c.size<2)continue;const d=Rd(s,n,a,r);i.push({tableName:s.members[0]?.tableName??"",rowKey:s.unitKey,conflictType:s.type,unitKey:s.unitKey,resolution:d});const E=d==="local"?n:a;for(const u of s.members){const T=Zt(E,u.tableName,u.rowKey);bd(o,u.tableName,u.rowKey,T),t.set(ve(u.tableName,u.rowKey),{source:T?d:"none",row:T?w(T):null})}}return{conflicts:i,mergedTables:o}}function ia(e,t,n){const a=[];for(const[r,i]of t.entries()){const o=`${e}::${r}`,s=n.get(o),c=H(i),d=ue(s?.deleted_at);s&&Number.isFinite(d)&&d>=c||(s&&c>d&&n.delete(o),a.push(i))}return et(e,a)}function yd(e,t,n={}){const a=n?.prefer==="local"?"local":"remote",r=pn(e,t),i=An([...m(e,"deleted_log"),...m(t,"deleted_log")]),o={},s=new Map;for(const d of r){const E=new Map;for(const[u,T]of m(e,d).entries()){const g=R(d,T,u),N=w(T);E.set(g,N),s.set(ve(d,g),{source:"local",row:N})}for(const[u,T]of m(t,d).entries()){const g=R(d,T,u),N=ra(E.get(g),T,a);N.row?E.set(g,N.row):E.delete(g),s.set(ve(d,g),N)}o[d]=ia(d,E,i)}o.deleted_log=fn(Array.from(i.values()));const c=aa({mergedTables:o,rowDecisions:s,localTables:e.tables,remoteTables:t.tables,prefer:a});return{mergedTables:c.mergedTables,conflicts:c.conflicts}}function J(e){const t=w(e);if(!t||typeof t!="object")return{schema_version:null,ledger_id:"",exported_at:"",tables:{}};const n=pn(t,null),a=An(m(t,"deleted_log")),r={};for(const d of n){const E=new Map;for(const[T,g]of m(t,d).entries()){const N=R(d,g,T),B=E.get(N);E.set(N,Od(B,g,"remote"))}const u=[];for(const[T,g]of E.entries()){const N=`${d}::${T}`,B=a.get(N),O=H(g),j=ue(B?.deleted_at);B&&Number.isFinite(j)&&j>=O||(B&&O>j&&a.delete(N),u.push(g))}r[d]=et(d,u)}const i=fd(r,a),o=Ld(i),s=o.__fk_preserve_report||null;delete o.__fk_preserve_report,o.deleted_log=fn(Array.from(a.values()));const c={schema_version:t.schema_version??null,ledger_id:l(t.ledger_id),exported_at:gt(t.exported_at),tables:o};return s&&(c.fk_preserve_report=s),c}function Dd(e){return J(e)}function jc(e,t,n={}){const a=J(e),r=J(t),i=l(a.ledger_id||r.ledger_id);if(a.ledger_id&&r.ledger_id&&a.ledger_id!==r.ledger_id)throw new Error(L("leftover.shared.snapshot_ledger_mismatch","共同帳本快照 ledger_id 不一致，無法合併"));const{mergedTables:o,conflicts:s}=yd(a,r,n),c=J({schema_version:r.schema_version??a.schema_version??null,ledger_id:i,exported_at:new Date().toISOString(),tables:o});return n?.detectConflicts?{mergedSnapshot:c,conflicts:s,hasConflicts:s.length>0}:c}function Hc(e,t,n,a={}){const r=J(e),i=J(t),o=J(n),s=l(i.ledger_id||o.ledger_id||r.ledger_id);if(i.ledger_id&&o.ledger_id&&i.ledger_id!==o.ledger_id)throw new Error(L("leftover.shared.snapshot_ledger_mismatch","共同帳本快照 ledger_id 不一致，無法合併"));const c=a?.prefer==="local"?"local":"remote",d=pn(i,o),E=An([...m(r,"deleted_log"),...m(i,"deleted_log"),...m(o,"deleted_log")]),u={},T=[],g=new Map;for(const O of d){const j=new Map;for(const[I,h]of m(r,O).entries())j.set(R(O,h,I),w(h));const Q=new Map;for(const[I,h]of m(i,O).entries())Q.set(R(O,h,I),w(h));const oe=new Map;for(const[I,h]of m(o,O).entries())oe.set(R(O,h,I),w(h));const Me=new Set([...j.keys(),...Q.keys(),...oe.keys()]),z=new Map;for(const I of Me){const h=j.get(I)??null,k=Q.get(I)??null,Y=oe.get(I)??null;let W=null,se="same";if(be(k,h))W=Y,se=Y&&!be(Y,h)?"remote":"same";else if(be(Y,h))W=k,se=k&&!be(k,h)?"local":"same";else if(be(k,Y))W=k,se="same";else{const de=H(k),Te=H(Y);if(de!==Te){const Se=Te>de;W=c==="local"?de>=Te?k:Y:Te>=de?Y:k,se=Se?"remote":"local"}else W=c==="local"?k:Y,se=c;T.push({tableName:O,rowKey:I,baseRow:h,localRow:k,remoteRow:Y,chosenRow:W,resolution:c})}if(!W){g.set(ve(O,I),{source:"none",row:null});continue}z.set(I,W),g.set(ve(O,I),{source:se,row:W})}u[O]=ia(O,z,E)}u.deleted_log=fn(Array.from(E.values()));const N=aa({mergedTables:u,rowDecisions:g,localTables:i.tables,remoteTables:o.tables,prefer:c});return T.push(...N.conflicts),{mergedSnapshot:J({schema_version:o.schema_version??i.schema_version??r.schema_version??null,ledger_id:s,exported_at:new Date().toISOString(),tables:N.mergedTables}),conflicts:T,hasConflicts:T.length>0}}function Kc(e=[],t={}){const n=t?.prefer==="local"?"local":"remote",a=l(t?.mergeMode)||"unknown",r=Array.isArray(e)?e:[];return{mergeMode:a,prefer:n,conflictCount:r.length,conflicts:r.map(i=>({tableName:l(i?.tableName),rowKey:l(i?.rowKey),conflictType:l(i?.conflictType)||"row",unitKey:l(i?.unitKey),resolution:l(i?.resolution)||n})),recordedAt:new Date().toISOString()}}function Yc(e,t){const n=J(e),a=J(t),r={schema_version:n.schema_version??null,ledger_id:n.ledger_id,tables:n.tables},i={schema_version:a.schema_version??null,ledger_id:a.ledger_id,tables:a.tables};return JSON.stringify(r)===JSON.stringify(i)}const Id=Object.freeze(["account_groups","accounts","category_groups","categories","transactions","wear_applied","transaction_attachments","counterparties","loans","loan_payments","reimbursement_advances","reimbursement_advance_usages","reimbursements","reimbursement_items","reimbursement_payments","reimbursement_payment_allocations","budget_save_settlements","budgets","budget_containers","budget_items","savings_jars","securities","security_transactions","credit_statements","credit_repayments","credit_repayment_allocations","transaction_postings","bank_connections","bank_accounts","bank_transactions","bank_sync_rules","app_settings","deleted_log"]);function f(...e){return Object.freeze(new Set(e))}function C(e){const t={};for(const[n,a]of Object.entries(e))t[n]=Object.freeze([...a]);return Object.freeze(t)}const Cd=Object.freeze({account_groups:{columns:f("ledger_id","id","name","type","sort_order","is_archived","created_at","updated_at","deleted_at"),required:Object.freeze(["id","name","type","created_at","updated_at"]),enums:C({type:["cash","bank","ewallet","credit_card","other"]})},accounts:{columns:f("ledger_id","id","group_id","name","account_type","account_kind","allow_negative","opening_balance_minor","currency_code","icon","credit_limit_minor","repayment_reminder_day","statement_close_day","payment_due_day","card_last4","issuer","sort_order","is_archived","created_at","updated_at","deleted_at","include_in_assets","include_in_group_statistics","is_settlement"),required:Object.freeze(["id","group_id","name","created_at","updated_at"]),enums:C({account_type:["asset","liability"],account_kind:["cash","credit"]})},category_groups:{columns:f("ledger_id","id","name","kind","sort_order","is_archived","created_at","updated_at","deleted_at"),required:Object.freeze(["id","name","kind","created_at","updated_at"]),enums:C({kind:["expense","income","both"]})},categories:{columns:f("ledger_id","id","group_id","name","kind","icon","is_budgetable","sort_order","is_archived","created_at","updated_at","deleted_at","default_include_in_analysis","default_include_in_budget","default_is_reimbursable","system_key"),required:Object.freeze(["id","group_id","name","kind","created_at","updated_at"]),enums:C({kind:["expense","income","both"]})},transactions:{columns:f("ledger_id","id","type","transfer_group_id","account_id","peer_account_id","category_id","amount_minor","occurred_at","posted_at","note","location","tags_json","origin_type","external_ref_id","idempotency_key","include_in_budget","include_in_analysis","created_at","updated_at","deleted_at","is_reimbursable","reimbursement_state","reimbursed_at","reimburse_target_minor","created_by_user_id","created_by_display_name","updated_by_user_id","updated_by_display_name"),required:Object.freeze(["id","type","account_id","amount_minor","occurred_at","created_at","updated_at"]),enums:C({type:["expense","income","adjustment","transfer"],origin_type:["manual","loan_payment","reimbursement","import","recurring","refund","wear"],reimbursement_state:["none","pending","reimbursed"]})},wear_applied:{columns:f("idempotency_key","ledger_id","tx_id","applied_at"),required:Object.freeze(["idempotency_key","ledger_id","tx_id","applied_at"])},transaction_attachments:{columns:f("ledger_id","id","transaction_id","file_uri","mime_type","file_size","checksum","created_at"),required:Object.freeze(["id","transaction_id","file_uri","mime_type","file_size","created_at"])},counterparties:{columns:f("ledger_id","id","name","contact_json","note","is_archived","created_at","updated_at"),required:Object.freeze(["id","name","created_at","updated_at"])},loans:{columns:f("ledger_id","id","counterparty_id","direction","principal_minor","interest_rule_json","start_date","due_date","status","settled_at","note","created_at","updated_at","deleted_at"),required:Object.freeze(["id","counterparty_id","direction","principal_minor","start_date","status","created_at","updated_at"]),enums:C({direction:["lend","borrow"],status:["active","partial","settled","void"]})},loan_payments:{columns:f("ledger_id","id","loan_id","account_id","paid_at","amount_minor","principal_component_minor","interest_component_minor","generated_tx_id","generated_interest_tx_id","note","created_at","updated_at"),required:Object.freeze(["id","loan_id","account_id","paid_at","amount_minor","created_at","updated_at"])},reimbursement_advances:{columns:f("ledger_id","id","account_id","source_tx_id","amount_minor","used_minor","note","received_at","created_at","updated_at","deleted_at","category_id","return_amount_minor"),required:Object.freeze(["id","account_id","received_at","created_at","updated_at"])},reimbursement_advance_usages:{columns:f("ledger_id","id","advance_id","expense_tx_id","amount_minor","created_at","updated_at"),required:Object.freeze(["id","advance_id","expense_tx_id","created_at","updated_at"])},reimbursements:{columns:f("ledger_id","id","title","counterparty_id","status","submitted_at","approved_at","paid_at","paid_tx_id","total_minor","paid_minor","note","idempotency_key","created_at","updated_at","deleted_at"),required:Object.freeze(["id","title","status","created_at","updated_at"]),enums:C({status:["draft","submitted","in_review","approved","paid","rejected"]})},reimbursement_items:{columns:f("ledger_id","id","reimbursement_id","source_type","transaction_id","category_id","account_id","description","amount_minor","settled_minor","occurred_at","attachment_uri","created_at","updated_at","entry_type","amount_manual_override"),required:Object.freeze(["id","reimbursement_id","source_type","amount_minor","occurred_at","created_at","updated_at"]),enums:C({source_type:["transaction","manual","advance"],entry_type:["expense","income"],amount_manual_override:[0,1]})},reimbursement_payments:{columns:f("ledger_id","id","reimbursement_id","account_id","paid_at","amount_minor","generated_tx_id","note","created_at","updated_at"),required:Object.freeze(["id","reimbursement_id","paid_at","amount_minor","created_at","updated_at"])},reimbursement_payment_allocations:{columns:f("ledger_id","id","payment_id","item_id","amount_minor","created_at","updated_at"),required:Object.freeze(["id","payment_id","item_id","amount_minor","created_at","updated_at"])},budget_save_settlements:{columns:f("ledger_id","id","scope_type","scope_ref_id","period_key","source_account_id","target_account_id","settled_amount_minor","status","transfer_group_id","last_error","created_at","updated_at"),required:Object.freeze(["id","scope_type","scope_ref_id","period_key","status","created_at","updated_at"]),enums:C({scope_type:["budget_item_day","budget_item_month","budget_total_month"],status:["settled","skipped_no_surplus","invalid_config","conflict","failed"]})},budgets:{columns:f("ledger_id","id","month_key","name","include_transfers","include_loan_repayments","include_reimbursed_expenses","created_at","updated_at","deleted_at","budget_save_total_enabled","budget_save_total_target_account_id","budget_save_total_source_account_id","period_key","period_start_date","period_end_date","period_mode"),required:Object.freeze(["id","month_key","created_at","updated_at"])},budget_containers:{columns:f("ledger_id","id","budget_id","name","amount_minor","budget_save_enabled","budget_save_target_account_id","budget_save_source_account_id","sort_order","created_at","updated_at","period_mode","surplus_mode"),required:Object.freeze(["id","budget_id","name","created_at","updated_at"]),enums:C({surplus_mode:["roll","save"]})},budget_items:{columns:f("ledger_id","id","budget_id","scope_type","category_id","category_group_id","amount_minor","sort_order","created_at","updated_at","amount_mode","day_rule_unit","day_rule_values_json","budget_save_enabled","budget_save_target_account_id","budget_save_source_account_id","budget_container_id"),required:Object.freeze(["id","budget_id","scope_type","amount_minor","created_at","updated_at"]),enums:C({scope_type:["category","group"],amount_mode:["fixed","daily_average"],day_rule_unit:["none","weekday","monthday"]})},savings_jars:{columns:f("ledger_id","account_id","goal_type","target_amount_minor","created_at","updated_at","auto_save_source_account_id","auto_save_amount_minor","auto_save_interval_value","auto_save_interval_unit","auto_save_start_date","auto_save_charge_day","auto_save_paused"),required:Object.freeze(["account_id","created_at","updated_at"]),enums:C({goal_type:["open","target"]})},securities:{columns:f("ledger_id","id","symbol","name","market","asset_class","currency_code","include_in_assets","manual_price_minor","manual_price_at","price_source","sort_order","is_archived","settlement_account_id","created_at","updated_at","deleted_at"),required:Object.freeze(["id","symbol","name","created_at","updated_at"]),enums:C({asset_class:["stock","etf"]})},security_transactions:{columns:f("ledger_id","id","security_id","type","occurred_at","quantity","price_minor","fee_minor","fee_mode","record_mode","principal_minor","proceeds_minor","settle_at","settlement_status","confirmed_at","cash_account_id","cash_principal_tx_id","cash_pnl_tx_id","source_buy_tx_id","note","created_at","updated_at","deleted_at"),required:Object.freeze(["id","security_id","type","occurred_at","quantity","price_minor","created_at","updated_at"]),enums:C({type:["buy","sell"],fee_mode:["into_cost","from_proceeds"],record_mode:["position","funds"],settlement_status:["scheduled","confirmed","cancelled"]})},credit_statements:{columns:f("ledger_id","id","account_id","period_start_inclusive","period_end_exclusive","status","closing_balance_minor","due_on","closed_at","closing_hash","close_token","created_at","updated_at","deleted_at"),required:Object.freeze(["id","account_id","period_start_inclusive","period_end_exclusive","status","created_at","updated_at"]),enums:C({status:["open","closed"]})},credit_repayments:{columns:f("ledger_id","id","account_id","source_account_id","amount_minor","paid_at","transfer_group_id","idempotency_key","note","created_at","updated_at","deleted_at"),required:Object.freeze(["id","account_id","source_account_id","amount_minor","paid_at","idempotency_key","created_at","updated_at"])},credit_repayment_allocations:{columns:f("ledger_id","id","repayment_id","statement_id","amount_minor","created_at","updated_at","deleted_at"),required:Object.freeze(["id","repayment_id","statement_id","amount_minor","created_at","updated_at"])},transaction_postings:{columns:f("ledger_id","id","transaction_id","role","account_id","category_id","amount_minor","statement_id","include_in_budget","include_in_analysis","created_at","updated_at","deleted_at"),required:Object.freeze(["id","transaction_id","role","amount_minor","created_at","updated_at"]),enums:C({role:["expense_accrual","card_liability","cash_transfer","fee","adjustment","reversal"]})},bank_connections:{columns:f("ledger_id","id","provider","provider_connection_id","status","user_label","last_sync_at","sync_cursor","last_sync_status","last_error","last_attempt_at","last_full_success_at","auto_import_enabled","created_at","updated_at","deleted_at"),required:Object.freeze(["id","provider","provider_connection_id","created_at","updated_at"]),enums:C({status:["active","revoked","error"],last_sync_status:["idle","ok","error"]})},bank_accounts:{columns:f("ledger_id","id","connection_id","provider_account_id","account_mask","account_name","account_type","currency","enabled","user_label","mapped_account_id","last_success_sync_at","sync_cursor","last_sync_status","last_error","created_at","updated_at","deleted_at"),required:Object.freeze(["id","connection_id","provider_account_id","account_name","created_at","updated_at"]),enums:C({last_sync_status:["idle","ok","error"]})},bank_transactions:{columns:f("ledger_id","id","connection_id","bank_account_id","provider_transaction_id","posted_at","amount_minor","currency","description","merchant","status","seen_in_app","imported","imported_txn_id","raw_json","first_seen_at","last_seen_at","created_at","updated_at","transaction_type","note","summary","balance_minor","identity_scheme"),required:Object.freeze(["id","connection_id","bank_account_id","provider_transaction_id","posted_at","amount_minor","first_seen_at","last_seen_at","created_at","updated_at"]),enums:C({status:["pending","posted","reversed"]})},bank_sync_rules:{columns:f("ledger_id","connection_id","direction","exclude_keywords_json","min_amount_minor","include_pending","lookback_days","updated_at"),required:Object.freeze(["connection_id","updated_at"]),enums:C({direction:["all","income","expense"]})},app_settings:{columns:f("ledger_id","key","value_json","updated_at"),required:Object.freeze(["key","value_json","updated_at"])},deleted_log:{columns:f("id","ledger_id","table_name","row_pk","payload_json","deleted_at"),required:Object.freeze(["table_name","row_pk","payload_json","deleted_at"])}});function oa(e,t){const n=String(e??"").trim();if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(n))throw new Error(`表 ${t} 欄位名稱不合法：${n}`);return n}function Ud(e,t){const n=Object.keys(t).map(o=>oa(o,e));if(!n.length)throw new Error(`表 ${e} 缺少欄位資料`);const a=n.map(()=>"?").join(", "),r=`INSERT INTO ${e} (${n.join(", ")}) VALUES (${a});`,i=n.map(o=>t[o]);return{sql:r,values:i}}function sa(e){return e==null||e===""}function hd(e,t,n){const a=t?.enums;if(!(!a||typeof a!="object"))for(const[r,i]of Object.entries(a)){if(!(r in n)||sa(n[r]))continue;const o=n[r];if(!i.includes(o))throw new Error(`表 ${e} 欄位 ${r} 值不符合約束：${o}`)}}function wd(e){const t=e?.tables&&typeof e.tables=="object"?e.tables:{};for(const n of Id){const a=Array.isArray(t[n])?t[n]:[],r=Cd[n];if(!r)throw new Error(`表 ${n} 缺少匯入 schema 合約`);for(let i=0;i<a.length;i+=1){const o=a[i];if(!o||typeof o!="object"||Array.isArray(o))throw new Error(`表 ${n} 第 ${i+1} 筆資料格式無效`);const s={...o,ledger_id:o.ledger_id||"gate_ledger_probe"};n==="deleted_log"&&delete s.id;const c=Object.keys(s);if(!c.length)throw new Error(`表 ${n} 缺少欄位資料`);for(const d of c)if(oa(d,n),!r.columns.has(d))throw new Error(`表 ${n} 含不存在的欄位：${d}`);for(const d of r.required)if(sa(s[d]))throw new Error(`表 ${n} 缺少必要欄位：${d}`);hd(n,r,s),Ud(n,s)}}}function vd(e){try{return JSON.parse(String(e??""))}catch{throw new Error("JSON 格式錯誤")}}function kd(e){const t=e?.ledger_id??e?.tables?.ledgers?.[0]?.id;if(!t)throw new Error("JSON 缺少 ledger_id");const n=e?.tables?.ledgers?.find(a=>a.id===t)??e?.tables?.ledgers?.[0];if(!n)throw new Error("JSON 缺少 ledgers 資料");return{sourceLedgerId:t,ledgerRow:n}}function $n(e){const t=Dd(e);return kd(t),wd(t),t}function Xd(e){const t=vd(e),n=Array.isArray(t?.ledgers)?t.ledgers:null;if(!n||t?.backup_scope!=="all_ledgers")return $n(t),{mode:"single",ledgerCount:1};if(!n.length)throw new Error("JSON 缺少可匯入的帳本資料");for(const a of n)$n(a);return{mode:"all_ledgers",ledgerCount:n.length}}const da="DRIVE_RESTORE_PREVIEW_REQUIRED",Ct="DRIVE_RESTORE_NOT_IMPORTABLE",Fd="DRIVE_RESTORE_IMPORT_FAILED_RESTORED";function jt(e,t={}){const n=String(e?.message??e??"").trim(),a=String(t.message??"").trim()||"還原前必須完成可匯入的備份預覽。預覽失敗或內容無法解析時，禁止進入清空本機流程。",r=new Error(a);return r.code=da,r.i18nKey=t.i18nKey||"settings_auto_backup.drive_browser.preview_required",r.originalMessage=n,r.silentWipeBlocked=!0,r}function Z(e,t={}){const n=String(e?.message??e??"").trim(),a=String(t.parseError??"").trim(),r=String(t.message??"").trim()||`選定的 Drive 檔／舊版無法匯入（${a||n||"invalid_backup"}）。已中止，不清空本機。`,i=new Error(r);return i.code=Ct,i.i18nKey=t.i18nKey||"settings_auto_backup.drive_browser.not_importable",i.parseError=a||n,i.originalMessage=n,i.silentWipeBlocked=!0,i}function Md(e,t={}){const n=String(e?.message??e??"").trim(),a=String(t.message??"").trim()||`雲端備份匯入失敗（${n||"import_failed"}）。已從本機 durable recovery 回滾，本機資料未清空。`,r=new Error(a);if(r.code=Fd,r.i18nKey=t.i18nKey||"settings_auto_backup.drive_browser.import_failed_restored",r.originalMessage=n,r.localDataRestoredFromRecovery=!0,r.silentWipeBlocked=!0,e&&typeof e=="object")try{r.cause=e}catch{}return r}function On(e,t={}){const n=String(e??"");if(!n.trim())throw Z(new Error("empty_json"),{...t,parseError:"empty_json"});const a=na(n);if(!a.ok)throw Z(new Error(a.parseError||"invalid_backup"),{...t,parseError:a.parseError||"invalid_backup"});try{Xd(n)}catch(r){throw r?.code===Ct?r:Z(r,{...t,parseError:String(r?.message??"importer_structure_rejected").trim()||"importer_structure_rejected"})}return a}function Sn(e,t={}){if(!e||typeof e!="object")throw jt(new Error("preview_missing"),t);if(!String(e.jsonText??"").trim())throw jt(new Error("preview_json_missing"),t);try{On(e.jsonText,t)}catch(n){throw n?.code===Ct?jt(n,{...t,message:n.message}):n}return e}function Wc(e){try{return Sn(e),!0}catch{return!1}}function $c(e){try{return Sn(e),""}catch(t){return String(t?.message??t??"").trim()}}async function Bd({createRecoveryBackup:e,wipeFn:t,importFn:n,restoreFromRecovery:a,source:r,i18nKey:i}={}){if(typeof n!="function")throw Z(new Error("import_missing"),{parseError:"import_missing"});const o=await mo({createRecoveryBackup:e,wipeFn:t,source:r,i18nKey:i});try{return{imported:await n(),recoveryProof:o}}catch(s){if(typeof a!="function")throw Z(s,{parseError:"import_failed_after_wipe_no_rollback",message:`備份匯入失敗且無法回滾（缺少 restoreFromRecovery）：${String(s?.message??s??"").trim()||"import_failed"}`});try{await t()}catch(c){const d=Z(s,{parseError:"import_failed_partial_clear_failed",message:`備份匯入失敗，且清除部分匯入殘留亦失敗：${String(c?.message??c??"").trim()||"partial_clear_failed"}`});throw d.localDataRestoredFromRecovery=!1,d.clearError=c,d}try{await a(o)}catch(c){const d=Z(s,{parseError:"import_failed_rollback_failed",message:`備份匯入失敗，且 durable recovery 回滾亦失敗：${String(c?.message??c??"").trim()||"rollback_failed"}`});throw d.localDataRestoredFromRecovery=!1,d.rollbackError=c,d}throw Md(s)}}async function qc({preview:e,downloadBackup:t,createRecoveryBackup:n,wipeFn:a,importBackupJson:r,restoreFromRecovery:i,source:o,i18nKey:s}={}){if(Sn(e,{i18nKey:"settings_auto_backup.drive_browser.preview_required"}),typeof t!="function")throw Z(new Error("download_missing"),{parseError:"download_missing"});if(typeof r!="function")throw Z(new Error("import_missing"),{parseError:"import_missing"});let c;try{c=await t()}catch(u){throw u?.code===Ct||u?.code===da||u?.code===dn?u:Z(u,{parseError:"download_failed",message:`下載 Drive 備份失敗，已中止不清空本機：${String(u?.message??u??"").trim()||"download_failed"}`})}On(c?.jsonText,{i18nKey:"settings_auto_backup.drive_browser.not_importable"});const{imported:d,recoveryProof:E}=await Bd({createRecoveryBackup:n,wipeFn:a,importFn:()=>r(c.jsonText),restoreFromRecovery:i,source:o,i18nKey:s});return{backup:c,imported:d,recoveryProof:E}}const Lt="backup.google_drive",Ke="StrawMoneyBook_all_ledgers.json",U=(e,t,n)=>L(e,t,n);function xd(){return{connected:!1,accountEmail:"",accountName:"",accountImageUrl:"",autoEnabled:!1,dataChangeAutoEnabled:!1,intervalHours:24,lastBackupFilename:"",lastBackupAt:"",lastBackupStatus:"idle",lastError:"",lastAutoCheckAt:"",lastAutoCheckStatus:"idle",lastAutoCheckReason:""}}function Nt(e){const t=xd();return!e||typeof e!="object"?t:{...t,...e,connected:!!e.connected,accountEmail:String(e.accountEmail??"").trim(),accountName:String(e.accountName??"").trim(),accountImageUrl:String(e.accountImageUrl??"").trim(),autoEnabled:!!e.autoEnabled,dataChangeAutoEnabled:!!e.dataChangeAutoEnabled,intervalHours:$r(e.intervalHours),lastBackupFilename:String(e.lastBackupFilename??"").trim(),lastBackupAt:String(e.lastBackupAt??""),lastBackupStatus:String(e.lastBackupStatus??"idle"),lastError:String(e.lastError??""),lastAutoCheckAt:String(e.lastAutoCheckAt??""),lastAutoCheckStatus:String(e.lastAutoCheckStatus??"idle"),lastAutoCheckReason:String(e.lastAutoCheckReason??"")}}function K(e){if(!e)throw new Error(U("settings_auto_backup.error.missing_ledger_id"))}function Oe(){return A.getPlatform()==="web"}function pt({interactive:e=!1,preferredEmail:t=""}={}){return Oe()?Nn({interactive:e,preferredEmail:t}):Qe({interactive:e,preferredEmail:t,requireRefreshToken:!0})}function Gd(e){return!Array.isArray(e)||!e.length?null:e.find(n=>String(n?.name??"")===Ke)??e[0]}function qn(e){return{id:String(e?.id??"").trim(),name:String(e?.name??"").trim(),modifiedTime:String(e?.modifiedTime??"").trim(),size:e?.size!=null?String(e.size):""}}function zn(e){const t=String(e??"").trim();return t===Ke?"all_ledgers":/^StrawMoneyBook_sync_.+\.json$/i.test(t)?"ledger_sync":/\.json$/i.test(t)?"other_json":"other"}function Ut(){if(typeof window>"u")return null;const e=window.__SMB_DRIVE_APPDATA_MOCK__;return e&&typeof e=="object"?e:null}async function ht(e,t={}){K(e);const n=t?.interactiveAuth!==!1,a=await ke(e);if(!a.connected)throw new Error(U("settings_auto_backup.error.google.connect_required"));const r=()=>pt({interactive:n,preferredEmail:a.accountEmail});return{accessToken:await pt({interactive:n,preferredEmail:a.accountEmail}),reauthHandler:r,state:a}}function Pd(e){return!e||typeof e!="object"?!1:!!(e.email||e.name||e.imageUrl)}function Ce(e){return{email:String(e?.email??"").trim(),name:String(e?.name??"").trim(),imageUrl:String(e?.imageUrl??"").trim()}}function ca(e,t){const n={};return t.email&&t.email!==e.accountEmail&&(n.accountEmail=t.email),t.name&&t.name!==e.accountName&&(n.accountName=t.name),t.imageUrl&&t.imageUrl!==e.accountImageUrl&&(n.accountImageUrl=t.imageUrl),n}function Ye(e){return String(e??"").trim().toLowerCase()}function ft(e={}){return{connected:!0,lastError:"",lastBackupStatus:"idle",...e}}function Qt(e,t){const n=ft({accountEmail:t.email,accountName:t.name,accountImageUrl:t.imageUrl});return e?.lastAutoCheckReason==="reauth_required"&&(n.lastAutoCheckAt="",n.lastAutoCheckStatus="idle",n.lastAutoCheckReason=""),n}function _a(e,t){const n=Ye(e?.accountEmail),a=Ye(t?.email);return!n||!a?!1:n!==a}async function jd(e,t){if(!t.connected)return t;const n=Ce(he());if(_a(t,n)){const i=Nt({...t,connected:!1,lastError:""});return await _t(e,Lt,i),i}const a=ca(t,n);if(!Object.keys(a).length)return t;const r=Nt({...t,...a});return await _t(e,Lt,r),r}async function Ea(e=""){const t=Ye(e);let n=!1;try{await Qe({interactive:!1,requireRefreshToken:!0}),n=!0}catch{n=!1}let a=Ce(he());if(t&&Ye(a.email)&&Ye(a.email)!==t&&(n=!1,a=Ce({})),!n){const r=await $t({preferredEmail:t||e,requireRefreshToken:!0});a=Ce(r?.profile??he())}return a}function Vn(e){return A.isNativePlatform()||Mr()?!0:!e||typeof e!="object"?!1:e.connected?!0:!!(e.autoEnabled||e.dataChangeAutoEnabled||e.accountEmail||e.accountName||e.accountImageUrl)}function Hd(e){return Mr()?!0:!e||typeof e!="object"?!1:e.connected?!0:!!(e.autoEnabled||e.dataChangeAutoEnabled||e.accountEmail||e.accountName||e.accountImageUrl)}function Kd(e){return!e||typeof e!="object"?!1:!!(e.connected||e.autoEnabled||e.dataChangeAutoEnabled||e.accountEmail||e.accountName||e.accountImageUrl)}function Yd(){return(Array.isArray(Un()?.user?.auth_providers)?Un().user.auth_providers:[]).some(t=>String(t?.provider??"").trim()==="google")}function Wd(e,t={}){return!t?.allowInteractiveWhenGoogleLinked||!Kd(e)?!1:Yd()}async function $d(e,t){if(Oe()){if(!t.connected||!Vn(t))return t;try{return await Nn({interactive:!1,preferredEmail:t.accountEmail}),t}catch{return t}}if(!A.isNativePlatform()||!Vn(t))return t;let n="";try{n=String(await Qe({interactive:!1,requireRefreshToken:!0})??"").trim()}catch{return t}if(!n)return t;const a=Ce(he());if(_a(t,a))return b(e,{connected:!1,lastError:""});const r=ca(t,a),i=ft(r);return t.connected&&!Object.keys(r).length&&!t.lastError?t:!t.connected||Pd(a)?b(e,i):b(e,ft())}async function b(e,t){const n=await ke(e),a=Nt({...n,...t});return await _t(e,Lt,a),a}function qd(e){return e.connected?e.autoEnabled?typeof navigator<"u"&&navigator.onLine===!1?"offline":Ps(e)?"":"not_due":"auto_disabled":e.lastError?"connect_restore_failed":"not_connected"}async function ke(e){K(e);const t=await Sr(e,Lt),n=Nt(t);return jd(e,n)}async function ua(e,t={}){K(e);const n=!!t.allowInteractive,a=await ke(e);if(Oe()){const s=od();if(s==="connected")try{const c=await id();return b(e,Qt(a,c))}catch(c){return b(e,{lastError:String(c?.message??c??U("settings_auto_backup.error.google_connect_failed"))})}if(s)return b(e,{connected:!1,lastError:s==="denied"?U("settings_auto_backup.error.google_web_oauth_denied","Google 授權已取消"):U("settings_auto_backup.error.google_connect_failed")})}const r=await $d(e,a),i=String(r.accountEmail||a.accountEmail||"").trim(),o=Hd(r)||Wd(r,t);if(!n||!o)return r;if(r.connected)try{return await Qe({interactive:!1,preferredEmail:i,requireRefreshToken:!0}),r}catch{}try{const s=await Ea(i);return b(e,ft({accountEmail:s.email,accountName:s.name,accountImageUrl:s.imageUrl}))}catch(s){const c=String(s?.message??s??"").trim();return b(e,{lastError:c||U("settings_auto_backup.error.google_connect_failed")})}}async function zc(e,t={}){return K(e),b(e,t)}async function Vc(e,t=""){if(K(e),Oe()){const r=ea(t),i=await ke(e),o=await r;return b(e,Qt(i,Ce(o.profile)))}const n=await ke(e),a=await Ea(n.accountEmail);return b(e,Qt(n,a))}async function Jc(e){K(e);try{Oe()?await sd():await us()}catch(t){console.warn("[google-backup] sign out failed",t)}return b(e,{connected:!1,autoEnabled:!1,accountEmail:"",accountName:"",accountImageUrl:"",lastAutoCheckAt:"",lastAutoCheckStatus:"idle",lastAutoCheckReason:"",lastError:""})}async function la(e,t={}){K(e);const n=t?.interactiveAuth!==!1,a=await ke(e);if(!a.connected)throw new Error(U("settings_auto_backup.error.google.connect_required"));const r=await pt({interactive:n,preferredEmail:a.accountEmail}),i=()=>pt({interactive:n,preferredEmail:a.accountEmail}),o=await jr(),s=JSON.stringify(o,null,2),c=new Date().toISOString(),d=await qs({accessToken:r,reauth:i,filename:Ke,jsonText:s}),E=await b(e,{lastBackupFilename:d.filename||Ke,lastBackupAt:d.modifiedTime||c,lastBackupStatus:"ok",lastError:""});return{filename:E.lastBackupFilename||Ke,lastBackupAt:E.lastBackupAt||c}}async function Zc(e,t={}){K(e);const n=Ut();if(n&&typeof n.restorePreferred=="function")return n.restorePreferred({ledgerId:e,options:t});const{accessToken:a,reauthHandler:r}=await ht(e,t),i=await zr({accessToken:a,reauth:r}),o=Gd(i);if(!o?.id)throw new Error(U("settings_auto_backup.error.google.restore_file_missing"));const s=await Vr({accessToken:a,reauth:r,fileId:o.id});return{filename:String(o.name??""),modifiedTime:String(o.modifiedTime??""),fileId:String(o.id??""),revisionId:"",jsonText:s}}async function Qc(e,t={}){K(e);const n=Ut();if(n&&typeof n.listFiles=="function"){const o=await n.listFiles({ledgerId:e,options:t});return(Array.isArray(o)?o:[]).map(s=>{const c=qn(s);return{...c,kind:String(s?.kind??zn(c.name))}})}const{accessToken:a,reauthHandler:r}=await ht(e,t);return(await zr({accessToken:a,reauth:r})).map(o=>{const s=qn(o);return{...s,kind:zn(s.name)}})}async function e_(e,t,n={}){K(e);const a=String(t??"").trim();if(!a)throw new Error(U("settings_auto_backup.error.google.restore_file_missing"));const r=Ut();if(r&&typeof r.listRevisions=="function"){const s=await r.listRevisions({ledgerId:e,fileId:a,options:n});return Array.isArray(s)?s:[]}const{accessToken:i,reauthHandler:o}=await ht(e,n);return zs({accessToken:i,reauth:o,fileId:a})}async function zd(e,t={},n={}){K(e);const a=String(t?.fileId??"").trim(),r=String(t?.revisionId??"").trim();if(!a)throw new Error(U("settings_auto_backup.error.google.restore_file_missing"));const i=Ut();if(i&&typeof i.download=="function"){const d=await i.download({ledgerId:e,fileId:a,revisionId:r,options:n});return{fileId:a,revisionId:r,filename:String(d?.filename??t?.filename??""),modifiedTime:String(d?.modifiedTime??t?.modifiedTime??""),jsonText:String(d?.jsonText??"")}}const{accessToken:o,reauthHandler:s}=await ht(e,n),c=await Vr({accessToken:o,reauth:s,fileId:a,revisionId:r||void 0});return{fileId:a,revisionId:r,filename:String(t?.filename??""),modifiedTime:String(t?.modifiedTime??""),jsonText:c}}async function Vd(e,t={},n={}){const a=await zd(e,t,n),r=na(a.jsonText);let i=He(null),o="";try{const c=await jr();i=He(c),o=String(c?.exported_at??"").trim()}catch(c){console.warn("[google-backup] local summary failed",c)}const s=ld(r,i,{remoteModifiedAt:a.modifiedTime||r.exportedAt,localModifiedAt:o||i.exportedAt});return{...a,remoteSummary:r,localSummary:i,comparison:s}}async function t_(e,t={},n={}){const a=await Vd(e,t,n);if(!a.jsonText)throw new Error(U("settings_auto_backup.error.google.restore_file_missing"));return On(a.jsonText),{filename:a.filename,modifiedTime:a.modifiedTime,fileId:a.fileId,revisionId:a.revisionId,jsonText:a.jsonText,remoteSummary:a.remoteSummary,localSummary:a.localSummary,comparison:a.comparison}}async function n_(e){K(e);const t=new Date().toISOString();if(!A.isNativePlatform()&&!Oe())return await b(e,{lastAutoCheckAt:t,lastAutoCheckStatus:"skipped",lastAutoCheckReason:"platform_unsupported"}),{status:"skipped",skipped:!0,reason:"platform_unsupported",checkedAt:t};const n=await ua(e),a=qd(n);if(a){const r=(a==="not_connected"||a==="connect_restore_failed")&&(n.autoEnabled||!!n.accountEmail);return await b(e,{lastAutoCheckAt:t,lastAutoCheckStatus:r?"error":"skipped",lastAutoCheckReason:r?"reauth_required":a,...r?{lastBackupStatus:"error",lastError:U("settings_auto_backup.error.google.auto_backup_reauth_required",{detailSuffix:""})}:{}}),{status:r?"error":"skipped",skipped:!r,error:r,reason:r?"reauth_required":a,checkedAt:t}}try{const r=he();return r?.email&&!n.accountEmail&&await b(e,{accountEmail:r.email,accountName:r.name||"",accountImageUrl:r.imageUrl||""}),await la(e,{interactiveAuth:!1}),await b(e,{lastAutoCheckAt:t,lastAutoCheckStatus:"ok",lastAutoCheckReason:"backup_completed"}),{status:"completed",skipped:!1,reason:"backup_completed",checkedAt:t}}catch(r){const i=String(r?.code??"")==="GOOGLE_REAUTH_REQUIRED",o=String(r?.message??r??"").trim(),s=o?U("settings_auto_backup.error.detail_suffix",{detail:o}):"";return await b(e,{lastBackupStatus:"error",lastError:i?U("settings_auto_backup.error.google.auto_backup_reauth_required",{detailSuffix:s}):o||U("settings_auto_backup.error.google.auto_backup_failed"),lastAutoCheckAt:t,lastAutoCheckStatus:"error",lastAutoCheckReason:i?"reauth_required":"backup_failed",...i?{connected:!1}:{}}),{status:"error",skipped:!1,error:!0,reason:i?"reauth_required":"backup_failed",checkedAt:t}}}async function r_(e){K(e);const t=new Date().toISOString();if(!A.isNativePlatform()&&!Oe())return await b(e,{lastAutoCheckAt:t,lastAutoCheckStatus:"skipped",lastAutoCheckReason:"platform_unsupported"}),{status:"skipped",skipped:!0,reason:"platform_unsupported",checkedAt:t};const n=await ua(e);if(!n.connected||!n.autoEnabled||!n.dataChangeAutoEnabled){const a=n.connected?n.autoEnabled?"data_change_disabled":"auto_disabled":n.lastError?"connect_restore_failed":"not_connected",r=(a==="not_connected"||a==="connect_restore_failed")&&(n.autoEnabled||!!n.accountEmail);return await b(e,{lastAutoCheckAt:t,lastAutoCheckStatus:r?"error":"skipped",lastAutoCheckReason:r?"reauth_required":a,...r?{lastBackupStatus:"error",lastError:U("settings_auto_backup.error.google.auto_backup_reauth_required",{detailSuffix:""})}:{}}),{status:r?"error":"skipped",skipped:!r,error:r,reason:r?"reauth_required":a,checkedAt:t}}if(typeof navigator<"u"&&navigator.onLine===!1)return await b(e,{lastAutoCheckAt:t,lastAutoCheckStatus:"skipped",lastAutoCheckReason:"offline"}),{status:"skipped",skipped:!0,reason:"offline",checkedAt:t};try{const a=he();return a?.email&&!n.accountEmail&&await b(e,{accountEmail:a.email,accountName:a.name||"",accountImageUrl:a.imageUrl||""}),await la(e,{interactiveAuth:!1}),await b(e,{lastAutoCheckAt:t,lastAutoCheckStatus:"ok",lastAutoCheckReason:"data_change_backup_completed"}),{status:"completed",skipped:!1,reason:"data_change_backup_completed",checkedAt:t}}catch(a){const r=String(a?.code??"")==="GOOGLE_REAUTH_REQUIRED",i=String(a?.message??a??"").trim(),o=i?U("settings_auto_backup.error.detail_suffix",{detail:i}):"";return await b(e,{lastBackupStatus:"error",lastError:r?U("settings_auto_backup.error.google.data_change_backup_reauth_required",{detailSuffix:o}):i||U("settings_auto_backup.error.google.data_change_backup_failed"),lastAutoCheckAt:t,lastAutoCheckStatus:"error",lastAutoCheckReason:r?"reauth_required":"backup_failed",...r?{connected:!1}:{}}),{status:"error",skipped:!1,error:!0,reason:r?"reauth_required":"backup_failed",checkedAt:t}}}const Jn="https://accounts.google.com/gsi/client",Xe=En(),Ta=en("GoogleIdentity");let Ge=null;function G(e,t="google_identity_error"){const n=new Error(String(e??"").trim()||"Google identity error");return n.code=t,n}function At(){return globalThis.google?.accounts?.id??null}function tt(){return A.getPlatform()==="web"}function a_(){return Xe?tt()?!0:A.isNativePlatform()&&A.getPlatform()==="android":!1}function i_(){return Xe?tt()||A.isNativePlatform()&&A.getPlatform()==="android"?"":A.isNativePlatform()?L("common.google_android_only","目前僅支援 Android App 的 Google 登入"):Et():Et()}async function Jd(){if(!tt())throw G(L("common.web_gis_browser_only","Web GIS 僅支援瀏覽器環境"),"google_identity_web_only");return Ge||(Ge=new Promise((e,t)=>{const n=document.querySelector(`script[src="${Jn}"]`);if(n){n.addEventListener("load",()=>e(),{once:!0}),n.addEventListener("error",()=>t(G(L("common.gis_load_failed","Google Identity Services 載入失敗"),"google_gis_load_failed")),{once:!0}),At()&&e();return}const a=document.createElement("script");a.src=Jn,a.async=!0,a.defer=!0,a.onload=()=>e(),a.onerror=()=>t(G(L("common.gis_load_failed","Google Identity Services 載入失敗"),"google_gis_load_failed")),document.head.appendChild(a)}).finally(()=>{At()||(Ge=null)}),Ge)}function Zd(e){const t=String(e?.message??e??"").trim()||L("settings_account.google_login_failed","Google 登入失敗"),n=String(e?.code??"").trim();return G(t,n||"google_identity_native_failed")}async function o_({nonce:e}={}){if(!A.isNativePlatform()||A.getPlatform()!=="android")throw G(L("leftover.google.credential_manager_android_only","Credential Manager 僅支援 Android App"),"google_identity_android_only");if(!Xe)throw G(L("common.missing_google_web_client_id","缺少 Google Web Client ID（請設定 VITE_GOOGLE_WEB_CLIENT_ID）"),"google_client_id_missing");if(!e)throw G(L("leftover.google.missing_nonce","缺少 Google nonce"),"google_nonce_required");try{const t=await Ta.signIn({serverClientId:Xe,nonce:String(e).trim(),filterByAuthorizedAccounts:!1});return{idToken:String(t?.idToken??"").trim(),displayName:String(t?.displayName??"").trim(),email:String(t?.email??"").trim(),avatarUrl:String(t?.avatarUrl??"").trim()}}catch(t){throw Zd(t)}}async function s_(e,{nonce:t,text:n="signin_with",theme:a="outline",shape:r="pill",size:i="large",width:o=280,onCredential:s=null,onError:c=null}={}){if(!e)throw G(L("leftover.google.missing_button_container","缺少 Google 按鈕容器"),"google_button_container_missing");if(!tt())throw G(L("leftover.google.gis_button_web_only","Google GIS 按鈕僅支援 Web"),"google_identity_web_only");if(!Xe)throw G(L("common.missing_google_web_client_id","缺少 Google Web Client ID（請設定 VITE_GOOGLE_WEB_CLIENT_ID）"),"google_client_id_missing");if(!t)throw G(L("leftover.google.missing_nonce","缺少 Google nonce"),"google_nonce_required");await Jd();const d=At();if(!d)throw G(L("leftover.google.gis_not_ready","Google Identity Services 尚未就緒"),"google_gis_not_ready");e.innerHTML="",d.initialize({client_id:Xe,nonce:String(t).trim(),ux_mode:"popup",cancel_on_tap_outside:!0,callback:E=>{const u=String(E?.credential??"").trim();if(!u){const T=G(L("leftover.google.missing_id_token","Google 未回傳 ID token"),"google_id_token_missing");typeof c=="function"&&c(T);return}typeof s=="function"&&s({idToken:u,selectBy:String(E?.select_by??"").trim()})},error_callback:E=>{typeof c=="function"&&c(G(String(E?.type??L("settings_account.google_login_failed","Google 登入失敗")),"google_gis_error"))}}),d.renderButton(e,{type:"standard",theme:a,text:n,shape:r,size:i,logo_alignment:"left",width:o})}async function d_(){if(tt()){At()?.disableAutoSelect?.();return}if(A.isNativePlatform()&&A.getPlatform()==="android")try{await Ta.clearCredentialState()}catch{}}export{ka as $,cc as A,Wt as B,Qe as C,Ar as D,Bi as E,Xt as F,vo as G,jr as H,$r as I,Ps as J,r_ as K,po as L,n_ as M,la as N,Dd as O,kd as P,Id as Q,Ud as R,Lr as S,Xd as T,uc as U,yc as V,Yc as W,Kc as X,Hc as Y,jc as Z,Xa as _,ho as a,ke as a$,To as a0,Mr as a1,oo as a2,$t as a3,zr as a4,qs as a5,Vr as a6,he as a7,bc as a8,sc as a9,Dc as aA,Ic as aB,Cc as aC,ac as aD,mo as aE,Io as aF,ao as aG,dn as aH,On as aI,Bd as aJ,Ct as aK,Fd as aL,ic as aM,Qc as aN,Vd as aO,Wc as aP,e_ as aQ,Sn as aR,qc as aS,t_ as aT,da as aU,$c as aV,Pc as aW,Gc as aX,Vc as aY,Jc as aZ,zc as a_,oc as aa,ko as ab,Xo as ac,ro as ad,ua as ae,kc as af,Fc as ag,Xs as ah,Xc as ai,ks as aj,xc as ak,vc as al,Fs as am,Uc as an,Bc as ao,wc as ap,gc as aq,s_ as ar,o_ as as,d_ as at,a_ as au,i_ as av,_c as aw,Rs as ax,Mc as ay,hc as az,Lc as b,Zc as b0,lc as b1,Nc as b2,Tc as c,Fo as d,pc as e,wo as f,Sr as g,qe as h,mr as i,Bo as j,xo as k,rc as l,mc as m,Or as n,Oc as o,Rc as p,q,Ot as r,_t as s,Ac as t,fc as u,Sc as v,Uo as w,dc as x,go as y,Ec as z};
