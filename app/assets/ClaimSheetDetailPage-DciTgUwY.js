import{_ as Te,J as Ae,al as Me,e as Ie,b as ze,cu as O,G as Ge,I as Je,cC as Xe,cv as V,cD as ve,cE as ye,cF as be,cz as Ne,cG as De,cH as ne,cI as Qe,cJ as Ke,d as Ye,o as Ze,L as et,cw as tt,cr as xe,cA as at,cK as nt}from"./index-DmjCBn7G.js";import{C as it}from"./vendor-sqlite-DBXcMGql.js";import{w as ae,j as Pe,k as g,n as ie,p as fe,l as _,F as oe,q as i,t as m,x as u,D as x,s as I,U as ue,V as de,W as Le,m as ge,a7 as ot,e as T,c as k,X as rt,a3 as lt,a4 as st,G as ct,o as mt,u as ut,O as dt}from"./vendor-C9w5J0Kb.js";import{M as E}from"./MoneyText-CZ5XieWI.js";import{u as Ee,b as Se}from"./app-i18n-C4OtvlG9.js";import{c as pt,b as ft}from"./claim-sheet-presentation-x-1C8j7q.js";import{af as gt,ak as ht,al as $e,ah as we,ag as _t,ai as vt,am as yt}from"./app-google-C7wfnF_l.js";import"./vendor-icons-ByCgcYCR.js";import"./app-membership-JiNSvqcK.js";import"./claim-sheet-import-1YFuO21N.js";const bt={class:"row"},xt={key:0,class:"row"},Lt={class:"row"},St={class:"row"},$t={class:"row"},wt={class:"copy-wrap"},kt={key:0,class:"copy-ledger-list"},Ct=["value"],Tt={class:"copy-ledger-name"},At={class:"advance-meta-line"},Mt={class:"muted copy-ledger-meta"},It={class:"muted copy-ledger-meta"},zt={key:1,class:"muted"},Nt={key:2,class:"row advance-summary-row"},Dt={key:3,class:"muted"},Pt={key:4,class:"muted"},Et={key:5,class:"muted"},Rt={key:1},Ft=["placeholder"],Ht=["disabled"],Bt={__name:"ClaimSheetRecordPaymentSheet",props:{open:{type:Boolean,default:!1},claim:{type:Object,default:null}},emits:["close","recorded"],setup(e,{emit:n}){const a=e,t=n,{t:r}=Ee(),p=Ae(),h=Me(),y=Ie(),C=ze(),v=T(null),L=T([]),b=T(!1),f=rt({accountId:"",note:"",amountMajor:0,selectedAdvanceIds:[]}),N=k(()=>new Set((f.selectedAdvanceIds??[]).map(s=>String(s??"").trim()).filter(Boolean))),R=k(()=>h.advances.filter(s=>{const c=String(s?.id??"").trim(),F=Math.max(0,Math.round(Number(s?.available_minor??0)));return!!c&&(F>0||N.value.has(c))})),d=k(()=>V(v.value)),S=k(()=>Math.max(0,Math.round(Number(f.amountMajor??0)*100))),P=k(()=>be(L.value,S.value).allocations),A=k(()=>S.value>0&&S.value===d.value),D=k(()=>P.value.reduce((s,c)=>ve(c.item)||ye(c.item)||!String(c.item?.transaction_id??"").trim()||String(c.item?.entry_type??"")==="income"?s:s+c.amountMinor,0)),q=k(()=>{let s=D.value;if(s<=0)return 0;const c=new Map(R.value.map($=>[String($?.id??"").trim(),$]));let F=0;for(const $ of f.selectedAdvanceIds??[]){const z=String($??"").trim();if(!z||s<=0)continue;const Q=c.get(z);if(!Q)continue;const ee=Math.max(0,Math.round(Number(Q.available_minor??0)));if(ee<=0)continue;const te=Math.min(ee,s);F+=te,s-=te}return F}),B=k(()=>{const s=S.value;return Math.max(0,s-q.value-K.value-U.value)}),K=k(()=>P.value.reduce((s,c)=>ye(c.item)?s+c.amountMinor:s,0)),U=k(()=>P.value.reduce((s,c)=>ve(c.item)?s+c.amountMinor:s,0)),j=k(()=>B.value>0||K.value>0||U.value>0),W=k(()=>!v.value||S.value<=0||S.value>d.value||be(L.value,S.value).leftoverMinor>0?!1:j.value?y.accounts.some(s=>s.id===String(f.accountId??"").trim()):!0);function G(s){f.amountMajor=V(s)/100}function se(s){f.accountId=String(y.accounts[0]?.id??""),f.note=String(s?.title??"").trim()?r("claim_sheet.default_complete_note_named",{title:s.title}):r("claim_sheet.default_complete_note"),f.selectedAdvanceIds=[],G(s)}function J(){b.value||t("close")}async function Y(s){if(!(!C.activeLedgerId||!s))try{const c=await Ne(C.activeLedgerId,s);if(String(v.value?.id??"")!==String(s))return;v.value=c.claim??v.value,L.value=Array.isArray(c.items)?c.items:[],G(v.value)}catch(c){t("close"),p.pushToast(c.message??r("claim_sheet.toast.load_failed"),"error")}}function X(s){const c=String(s?.category_name??"").trim();return c||String(s?.note??"").trim()||"代收"}function Z(s){return String(s?.category_icon??"").trim()}async function ce(){if(!(!W.value||b.value||!C.activeLedgerId||!v.value)){b.value=!0;try{const s=await Xe(C.activeLedgerId,{reimbursementId:v.value.id,accountId:j.value?f.accountId:"",note:f.note,selectedAdvanceIds:f.selectedAdvanceIds,amountMinor:S.value});await Promise.all([y.load(),h.load()]);const c=Math.max(0,Math.round(Number(s?.remainingMinor??0)));c>0?p.pushToast(r("claim_sheet.toast.recorded_remaining",{amount:c/100})):p.pushToast(r("claim_sheet.toast.completed")),t("recorded",{result:s,claim:v.value}),t("close")}catch(s){p.pushToast(s.message??r("claim_sheet.toast.complete_failed"),"error")}finally{b.value=!1}}}return ae(()=>[a.open,a.claim?.id,a.claim?.updated_at],([s,c])=>{if(!s||!c){v.value=null,L.value=[],f.selectedAdvanceIds=[];return}v.value=a.claim?{...a.claim}:null,L.value=[],se(v.value),Y(c)},{immediate:!0}),(s,c)=>{const F=Pe("font-awesome-icon");return g(),ie(Je,{open:e.open,title:u(r)("claim_sheet.record_payment"),size:"form","header-close":!1,"close-variant":"icon","body-class":"stack form-wrap","sheet-class":"sheet","show-footer":!0,onClose:J},{footer:fe(()=>[i("button",{class:"btn",onClick:J},m(u(r)("common.cancel")),1),i("button",{class:"btn primary","data-testid":"claim-payment-submit",disabled:b.value||!W.value,onClick:ce},m(b.value?u(r)("claim_sheet.processing"):A.value?u(r)("claim_sheet.confirm_complete"):u(r)("claim_sheet.confirm_payment")),9,Ht)]),default:fe(()=>[v.value?(g(),_(oe,{key:0},[i("div",bt,[i("span",null,m(u(r)("claim_sheet.sheet_label")),1),i("strong",null,m(v.value.title),1)]),v.value.counterparty_name?(g(),_("div",xt,[i("span",null,m(u(r)("claim_sheet.form.counterparty")),1),i("strong",null,m(v.value.counterparty_name),1)])):x("",!0),i("div",Lt,[i("span",null,m(u(r)("claim_sheet.net_amount")),1),I(E,{"value-minor":v.value.total_minor},null,8,["value-minor"])]),i("div",St,[i("span",null,m(u(r)("claim_sheet.paid_amount")),1),I(E,{"value-minor":u(O)(v.value)},null,8,["value-minor"])]),i("div",$t,[i("span",null,m(u(r)("claim_sheet.remaining_amount")),1),I(E,{"value-minor":d.value},null,8,["value-minor"])]),i("label",null,[ue(m(u(r)("claim_sheet.form.payment_amount"))+" ",1),de(i("input",{"onUpdate:modelValue":c[0]||(c[0]=$=>f.amountMajor=$),class:"input","data-testid":"claim-payment-amount",type:"number",min:"0",step:"1"},null,512),[[Le,f.amountMajor,void 0,{number:!0}]])]),i("div",wt,[c[6]||(c[6]=i("p",{class:"copy-title"},"代收抵扣（可複選）",-1)),R.value.length?(g(),_("div",kt,[(g(!0),_(oe,null,ge(R.value,$=>(g(),_("label",{key:$.id,class:"copy-ledger-item"},[de(i("input",{"onUpdate:modelValue":c[1]||(c[1]=z=>f.selectedAdvanceIds=z),class:"copy-ledger-check",type:"checkbox",value:$.id},null,8,Ct),[[ot,f.selectedAdvanceIds]]),c[4]||(c[4]=i("span",{class:"copy-ledger-mark"},"✓",-1)),i("span",Tt,[i("span",At,[Z($)?(g(),ie(F,{key:0,icon:Z($),class:"advance-category-icon"},null,8,["icon"])):x("",!0),i("span",null,m(X($)),1)]),i("small",Mt,m($.account_name||"未指定帳戶"),1),i("small",It,[I(E,{"value-minor":$.available_minor},null,8,["value-minor"])])])]))),128))])):(g(),_("p",zt,"目前沒有可用代收")),q.value>0?(g(),_("div",Nt,[c[5]||(c[5]=i("span",null,"本次代收抵扣",-1)),I(E,{"value-minor":q.value},null,8,["value-minor"])])):x("",!0),c[7]||(c[7]=i("p",{class:"muted"},"代收只是可抵金額紀錄，可跨不同帳戶抵消；從 A 收，也可以從 B 出。",-1)),D.value<=0?(g(),_("p",Dt,"這張請款單沒有可供代收抵扣的匯入報銷項目。")):(g(),_("p",Pt,"代收會優先抵扣匯入的報銷項目，剩餘金額才建立新的入帳交易。")),B.value<=0?(g(),_("p",Et,"本次將全額以代收抵扣，不再建立新的入帳交易。")):x("",!0)]),j.value?(g(),_("label",Rt,[ue(m(u(r)("claim_sheet.form.account"))+" ",1),I(Ge,{modelValue:f.accountId,"onUpdate:modelValue":c[2]||(c[2]=$=>f.accountId=$),groups:u(y).groupedRegularAccounts},null,8,["modelValue","groups"])])):x("",!0),i("label",null,[ue(m(u(r)("claim_sheet.form.complete_note"))+" ",1),de(i("input",{"onUpdate:modelValue":c[3]||(c[3]=$=>f.note=$),class:"input",type:"text",placeholder:u(r)("claim_sheet.form.complete_note_placeholder")},null,8,Ft),[[Le,f.note]])])],64)):x("",!0)]),_:1},8,["open","title"])}}},qt=Te(Bt,[["__scopeId","data-v-76108589"]]),re=794,he=1123;function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ke(e,n="claim-sheet"){return String(e??"").replace(/[\\/:*?"<>|]/g,"_").replace(/\s+/g,"_").replace(/_+/g,"_").replace(/^_+|_+$/g,"")||n}function Re(e,n="zh-TW"){if(!e)return"-";const a=new Date(e);return Number.isNaN(a.getTime())?"-":a.toLocaleString(n,{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function Vt(e,n="zh-TW"){if(!e)return"-";const a=new Date(e);return Number.isNaN(a.getTime())?"-":a.toLocaleDateString(n,{year:"numeric",month:"2-digit",day:"2-digit"})}function H(e,n="zh-TW"){const a=Math.max(0,Math.round(Number(e??0)))/100;return new Intl.NumberFormat(n,{minimumFractionDigits:2,maximumFractionDigits:2}).format(a)}function Ot(e,n){return String(e?.source_type??"").trim()==="advance"?n.advanceType:String(e?.entry_type??"").trim()==="income"?n.incomeType:n.expenseType}function Ut(e,n){return String(e?.source_type??"").trim()==="advance"?n.advanceSource:String(e?.transaction_id??"").trim()?n.importedSource:n.manualSource}function jt(e={}){return{title:e.title||"請款單",detailTitle:e.detailTitle||"請款單明細",totalLabel:e.totalLabel||"請款淨額",statusLabel:e.statusLabel||"狀態",counterpartyLabel:e.counterpartyLabel||"請款對象",noteLabel:e.noteLabel||"備註",updatedAtLabel:e.updatedAtLabel||"更新時間",itemCountLabel:e.itemCountLabel||"項目數",categoryLabel:e.categoryLabel||"分類",descriptionLabel:e.descriptionLabel||"說明",amountLabel:e.amountLabel||"金額",dateLabel:e.dateLabel||"日期",sourceLabel:e.sourceLabel||"來源",importedNoteLabel:e.importedNoteLabel||"報銷備註",statusValue:e.statusValue||"",incomeType:e.incomeType||"收入",expenseType:e.expenseType||"支出",advanceType:e.advanceType||"代收",manualSource:e.manualSource||"手動項目",importedSource:e.importedSource||"導入報銷",advanceSource:e.advanceSource||"代收項目",emptyDescription:e.emptyDescription||"未命名項目",uncategorized:e.uncategorized||"未分類",summaryHint:e.summaryHint||"匯入報銷備註與手動代收項目均已納入此 PDF。",paidLabel:e.paidLabel||"已入帳",remainingLabel:e.remainingLabel||"剩餘未收",itemClaimAmountLabel:e.itemClaimAmountLabel||"請款金額",itemSettledLabel:e.itemSettledLabel||"已請款",itemRemainingLabel:e.itemRemainingLabel||"剩餘",paymentsTitle:e.paymentsTitle||"入帳紀錄",paymentsEmpty:e.paymentsEmpty||"尚無入帳紀錄",paymentDateLabel:e.paymentDateLabel||"入帳時間",paymentAmountLabel:e.paymentAmountLabel||"入帳金額",paymentAccountLabel:e.paymentAccountLabel||"帳戶",unknownAccount:e.unknownAccount||"未指定帳戶"}}function Fe(e,n=[]){const a=O(e),t=De(e);return a>0&&V(e)>0||a>0&&t>0&&a<t?!0:n.some(r=>ne(r)>0)}function Wt(){return`
    <style>
      .claim-pdf-page {
        width: ${re}px;
        height: ${he}px;
        box-sizing: border-box;
        padding: 34px;
        color: #0f172a;
        background:
          radial-gradient(circle at top right, rgba(59, 130, 246, 0.10), transparent 24%),
          linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
        font-family: "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif;
        overflow: hidden;
      }
      .claim-pdf {
        height: 100%;
        display: grid;
        align-content: start;
        gap: 14px;
      }
      .hero,
      .continuation-head {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        align-items: flex-start;
        padding: 18px 20px;
        border-radius: 24px;
        background: rgba(255, 255, 255, 0.92);
        border: 1px solid rgba(148, 163, 184, 0.26);
      }
      .hero {
        background: linear-gradient(135deg, #eff6ff 0%, #ffffff 62%);
      }
      .eyebrow {
        margin-bottom: 8px;
        font-size: 11px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #2563eb;
      }
      .hero h1,
      .continuation-head h2,
      .items-panel-head h3 {
        margin: 0;
        line-height: 1.2;
      }
      .hero h1 {
        font-size: 28px;
      }
      .continuation-head h2 {
        font-size: 22px;
      }
      .hero-note,
      .continuation-note {
        margin: 10px 0 0;
        font-size: 12px;
        line-height: 1.6;
        color: #475569;
      }
      .payment-summary {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
      }
      .payment-metric {
        padding: 14px 16px;
        border-radius: 18px;
        border: 1px solid rgba(148, 163, 184, 0.22);
        background: rgba(255, 255, 255, 0.94);
        display: grid;
        gap: 6px;
      }
      .payment-metric--total {
        background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
        color: #f8fafc;
        border-color: transparent;
      }
      .payment-metric--paid {
        background: linear-gradient(135deg, #ecfdf5 0%, #ffffff 88%);
        border-color: rgba(16, 185, 129, 0.28);
      }
      .payment-metric--remaining {
        background: linear-gradient(135deg, #fffbeb 0%, #ffffff 88%);
        border-color: rgba(245, 158, 11, 0.28);
      }
      .payment-metric span {
        font-size: 11px;
        color: #64748b;
      }
      .payment-metric--total span {
        color: rgba(248, 250, 252, 0.72);
      }
      .payment-metric strong {
        font-size: 22px;
        line-height: 1.15;
        letter-spacing: -0.02em;
      }
      .continuation-total {
        min-width: 160px;
        padding: 14px 16px;
        border-radius: 20px;
        background: #0f172a;
        color: #f8fafc;
        display: grid;
        gap: 6px;
      }
      .continuation-total span {
        font-size: 11px;
        color: rgba(248, 250, 252, 0.72);
      }
      .continuation-total strong {
        font-size: 24px;
        line-height: 1.1;
      }
      .continuation-metrics {
        display: grid;
        gap: 6px;
        min-width: 180px;
        text-align: right;
        font-size: 12px;
        color: #475569;
      }
      .continuation-metrics strong {
        color: #0f172a;
      }
      .summary-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }
      .payments-panel {
        padding: 12px 14px;
        border-radius: 18px;
        background: rgba(255, 255, 255, 0.92);
        border: 1px solid rgba(148, 163, 184, 0.20);
        display: grid;
        gap: 8px;
      }
      .payments-panel h4 {
        margin: 0;
        font-size: 14px;
      }
      .payments-table {
        border-radius: 12px;
        border: 1px solid rgba(148, 163, 184, 0.18);
        overflow: hidden;
      }
      .payments-table-head,
      .payments-table-row {
        display: grid;
        grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 1.2fr);
        gap: 10px;
        padding: 8px 12px;
        align-items: center;
      }
      .payments-table-head {
        background: #f1f5f9;
        font-size: 11px;
        font-weight: 700;
        color: #334155;
      }
      .payments-table-row {
        background: #ffffff;
        border-top: 1px solid rgba(226, 232, 240, 0.9);
        font-size: 12px;
      }
      .payments-table-row .amount {
        text-align: right;
        font-weight: 700;
      }
      .summary-card,
      .claim-note,
      .items-panel,
      .item-row {
        break-inside: avoid;
      }
      .summary-card {
        padding: 12px 14px;
        border-radius: 18px;
        background: #ffffff;
        border: 1px solid rgba(148, 163, 184, 0.20);
        display: grid;
        gap: 6px;
      }
      .meta-label {
        font-size: 11px;
        color: #64748b;
      }
      .summary-card strong,
      .claim-note p,
      .cell,
      .item-note-row p {
        font-size: 13px;
      }
      .claim-note {
        padding: 12px 14px;
        border-radius: 18px;
        background: rgba(255, 255, 255, 0.88);
        border: 1px solid rgba(148, 163, 184, 0.20);
      }
      .claim-note p,
      .item-note-row p {
        margin: 6px 0 0;
        white-space: pre-wrap;
        line-height: 1.55;
      }
      .items-panel {
        padding: 14px 16px 16px;
        border-radius: 22px;
        background: rgba(255, 255, 255, 0.94);
        border: 1px solid rgba(148, 163, 184, 0.22);
        display: grid;
        gap: 10px;
      }
      .items-panel-head {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        align-items: flex-end;
      }
      .items-panel-head h3 {
        font-size: 18px;
      }
      .items-count {
        font-size: 12px;
        color: #1e293b;
        white-space: nowrap;
      }
      .items-table {
        border-radius: 16px;
        border: 1px solid rgba(148, 163, 184, 0.18);
        overflow: hidden;
      }
      .items-table-head,
      .item-main-grid {
        display: grid;
        grid-template-columns: 46px minmax(0, 2.25fr) minmax(0, 1.15fr) minmax(0, 1.3fr) 98px 94px;
        gap: 12px;
        align-items: start;
      }
      .items-table--partial .items-table-head,
      .items-table--partial .item-main-grid {
        grid-template-columns: 36px minmax(0, 2fr) minmax(0, 1fr) 78px 72px 72px 72px;
      }
      .items-table--partial .cell-amount-settled {
        text-align: right;
        font-size: 12px;
        color: #047857;
      }
      .items-table--partial .cell-amount-remaining {
        text-align: right;
        font-size: 12px;
        color: #b45309;
      }
      .items-table-head {
        padding: 10px 14px;
        background: #e2e8f0;
        font-size: 11px;
        font-weight: 700;
        color: #334155;
      }
      .items-table-body {
        display: grid;
      }
      .item-row {
        padding: 10px 14px;
        background: #ffffff;
        border-top: 1px solid rgba(226, 232, 240, 0.9);
      }
      .item-row:first-child {
        border-top: 0;
      }
      .item-index,
      .cell-date,
      .cell-amount {
        white-space: nowrap;
      }
      .item-index {
        font-size: 12px;
        color: #2563eb;
        font-weight: 700;
      }
      .cell {
        line-height: 1.5;
        color: #0f172a;
      }
      .cell-description strong {
        display: block;
        font-size: 13px;
        line-height: 1.45;
      }
      .cell-description small {
        display: block;
        margin-top: 4px;
        font-size: 11px;
        color: #64748b;
      }
      .cell-amount {
        text-align: right;
        font-size: 14px;
      }
      .item-note-row {
        margin-top: 8px;
        padding: 8px 10px;
        border-radius: 12px;
        background: #eff6ff;
      }
      .item-row-note-continuation {
        background: #f8fbff;
      }
      .item-note-continuation-head {
        display: flex;
        gap: 12px;
        align-items: flex-start;
      }
      .item-note-continuation-head .cell-description {
        min-width: 0;
      }
      .item-note-row-continued {
        background: #eef2ff;
      }
      .empty-note {
        margin: 0;
        padding: 14px;
        color: #64748b;
        font-size: 13px;
      }
    </style>
  `}function Gt(){const e=document.createElement("div");return e.setAttribute("data-claim-sheet-pdf","true"),e.style.position="fixed",e.style.left="-99999px",e.style.top="0",e.style.width=`${re}px`,e.style.padding="0",e.style.background="#ffffff",e.style.zIndex="-1",e.innerHTML=Wt(),e}function Jt(e,n,a){const t=De(e),r=O(e),p=V(e);return`
    <section class="payment-summary">
      <article class="payment-metric payment-metric--total">
        <span>${o(n.totalLabel)}</span>
        <strong>${o(H(t,a))}</strong>
      </article>
      <article class="payment-metric payment-metric--paid">
        <span>${o(n.paidLabel)}</span>
        <strong>${o(H(r,a))}</strong>
      </article>
      <article class="payment-metric payment-metric--remaining">
        <span>${o(n.remainingLabel)}</span>
        <strong>${o(H(p,a))}</strong>
      </article>
    </section>
  `}function Xt(e,n,a){const t=Array.isArray(e)?e:[];return t.length?`
    <section class="payments-panel">
      <h4>${o(n.paymentsTitle)}</h4>
      <div class="payments-table">
        <div class="payments-table-head">
          <span>${o(n.paymentDateLabel)}</span>
          <span>${o(n.paymentAccountLabel)}</span>
          <span>${o(n.paymentAmountLabel)}</span>
        </div>
        ${t.map(r=>`
          <div class="payments-table-row">
            <span>${o(Re(r?.paid_at,a))}</span>
            <span>${o(String(r?.account_name??"").trim()||n.unknownAccount)}</span>
            <span class="amount">${o(H(r?.amount_minor,a))}</span>
          </div>
        `).join("")}
      </div>
    </section>
  `:`
      <section class="payments-panel">
        <h4>${o(n.paymentsTitle)}</h4>
        <p class="empty-note">${o(n.paymentsEmpty)}</p>
      </section>
    `}function Qt(e,n,a,t,r=[]){const p=O(e)>0||Array.isArray(r)&&r.length>0;return`
    <div class="claim-pdf">
      <header class="hero">
        <div>
          <div class="eyebrow">${o(a.title)}</div>
          <h1>${o(String(e?.title??"").trim()||a.detailTitle)}</h1>
          <p class="hero-note">${o(a.summaryHint)}</p>
        </div>
      </header>

      ${Jt(e,a,t)}

      <section class="summary-grid">
        <article class="summary-card">
          <span class="meta-label">${o(a.statusLabel)}</span>
          <strong>${o(a.statusValue)}</strong>
        </article>
        <article class="summary-card">
          <span class="meta-label">${o(a.counterpartyLabel)}</span>
          <strong>${o(String(e?.counterparty_name??"").trim()||"-")}</strong>
        </article>
        <article class="summary-card">
          <span class="meta-label">${o(a.updatedAtLabel)}</span>
          <strong>${o(Re(e?.updated_at,t))}</strong>
        </article>
        <article class="summary-card">
          <span class="meta-label">${o(a.itemCountLabel)}</span>
          <strong>${o(String(n.length))}</strong>
        </article>
      </section>

      ${String(e?.note??"").trim()?`<section class="claim-note"><span class="meta-label">${o(a.noteLabel)}</span><p>${o(e.note)}</p></section>`:""}

      ${p?Xt(r,a,t):""}

      ${He(e,n,a)}
    </div>
  `}function Kt(e,n,a,t){const r=O(e),p=V(e);return`
    <div class="claim-pdf">
      <header class="continuation-head">
        <div>
          <div class="eyebrow">${o(a.detailTitle)}</div>
          <h2>${o(String(e?.title??"").trim()||a.detailTitle)}</h2>
          <p class="continuation-note">${o(a.summaryHint)}</p>
        </div>
        <div class="continuation-metrics">
          <div>${o(a.totalLabel)} <strong>${o(H(e?.total_minor,t))}</strong></div>
          <div>${o(a.paidLabel)} <strong>${o(H(r,t))}</strong></div>
          <div>${o(a.remainingLabel)} <strong>${o(H(p,t))}</strong></div>
        </div>
      </header>

      ${He(e,n,a)}
    </div>
  `}function He(e,n,a,t){const r=Fe(e,n),p=r?"items-table items-table--partial":"items-table",h=r?`
          <span>#</span>
          <span>${o(a.descriptionLabel)}</span>
          <span>${o(a.categoryLabel)}</span>
          <span>${o(a.dateLabel)}</span>
          <span>${o(a.itemClaimAmountLabel)}</span>
          <span>${o(a.itemSettledLabel)}</span>
          <span>${o(a.itemRemainingLabel)}</span>
        `:`
          <span>#</span>
          <span>${o(a.descriptionLabel)}</span>
          <span>${o(a.categoryLabel)}</span>
          <span>${o(a.sourceLabel)}</span>
          <span>${o(a.dateLabel)}</span>
          <span>${o(a.amountLabel)}</span>
        `;return`
    <section class="items-panel">
      <div class="items-panel-head">
        <div>
          <div class="meta-label">${o(a.detailTitle)}</div>
          <h3>${o(String(e?.title??"").trim()||a.detailTitle)}</h3>
        </div>
        <strong class="items-count">${o(`${a.itemCountLabel}：${n.length}`)}</strong>
      </div>
      <div class="${p}" data-partial="${r?"1":"0"}">
        <div class="items-table-head">
          ${h}
        </div>
        <div class="items-table-body" data-role="items-body"></div>
      </div>
    </section>
  `}function Ce(e){return`${e}（續）`}function Yt(e,n,a,t,r,p=!1){const h=String(e?.description??"").trim()||a.emptyDescription,y=String(e?.transaction_note??"").trim(),C=`${Ot(e,a)} / ${Ut(e,a)}`,v=Qe(e),L=ne(e),b=Ke(e);return{amountText:H(v,t),settledText:H(L,t),remainingText:H(b,t),partialColumns:p,categoryName:r,dateText:Vt(e?.occurred_at,t),description:h,importedNote:y,indexLabel:String(n+1).padStart(2,"0"),itemSourceText:C}}function Zt(e){return e.partialColumns?`
    <div class="item-main-grid">
      <span class="item-index">${o(e.indexLabel)}</span>
      <div class="cell cell-description">
        <strong>${o(e.description)}</strong>
        <small>${o(e.itemSourceText)}</small>
      </div>
      <span class="cell">${o(e.categoryName)}</span>
      <span class="cell cell-date">${o(e.dateText)}</span>
      <strong class="cell cell-amount">${o(e.amountText)}</strong>
      <strong class="cell cell-amount-settled">${o(e.settledText)}</strong>
      <strong class="cell cell-amount-remaining">${o(e.remainingText)}</strong>
    </div>
  `:`
    <div class="item-main-grid">
      <span class="item-index">${o(e.indexLabel)}</span>
      <div class="cell cell-description">
        <strong>${o(e.description)}</strong>
        <small>${o(e.itemSourceText)}</small>
      </div>
      <span class="cell">${o(e.categoryName)}</span>
      <span class="cell">${o(e.itemSourceText)}</span>
      <span class="cell cell-date">${o(e.dateText)}</span>
      <strong class="cell cell-amount">${o(e.amountText)}</strong>
    </div>
  `}function ea(e,n,a,t,r,p=[]){const h=document.createElement("section");return h.className="claim-pdf-page",h.innerHTML=r?Qt(e,n,a,t,p):Kt(e,n,a,t),{page:h,body:h.querySelector('[data-role="items-body"]')}}function Be(e,n,a={}){const t=String(a.noteText??e.importedNote??"").trim(),r=document.createElement("article");return r.className="item-row",r.innerHTML=`
    ${Zt(e)}
    ${t?`<div class="item-note-row"><span class="meta-label">${o(n.importedNoteLabel)}</span><p>${o(t)}</p></div>`:""}
  `,r}function pe(e,n,a){const t=document.createElement("article");return t.className="item-row item-row-note-continuation",t.innerHTML=`
    <div class="item-note-continuation-head">
      <span class="item-index">${o(e.indexLabel)}</span>
      <div class="cell cell-description">
        <strong>${o(e.description)}</strong>
        <small>${o(Ce(n.importedNoteLabel))}</small>
      </div>
    </div>
    <div class="item-note-row item-note-row-continued">
      <span class="meta-label">${o(Ce(n.importedNoteLabel))}</span>
      <p>${o(a)}</p>
    </div>
  `,t}function ta(e){const n=document.createElement("p");return n.className="empty-note",n.textContent=e.detailTitle,n}async function aa(){await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e)))}async function na(e){return await aa(),st(e,{scale:2,backgroundColor:"#ffffff",useCORS:!0,logging:!1,width:re,height:he,windowWidth:re,windowHeight:he})}function qe(e){return e.scrollHeight>e.clientHeight}function le(e,n){return e.body.appendChild(n),qe(e.page)?(e.body.removeChild(n),!1):!0}function ia(e,n){const a=Math.max(1,Math.min(e.length,Math.floor(n)));if(a>=e.length)return e.length;const t=e.slice(0,a),r=t.lastIndexOf(`
`),p=t.lastIndexOf(" "),h=Math.max(r,p),y=Math.max(1,Math.floor(a*.6));return h>=y?h+1:a}function oa(e,n,a){const t=String(n??"");if(!t)return null;let r=1,p=t.length,h=null;for(;r<=p;){const y=Math.floor((r+p)/2),C=ia(t,y),v=t.slice(0,C),L=a(v);e.body.appendChild(L);const b=!qe(e.page);if(e.body.removeChild(L),b){h={consumedLength:C,text:v},r=y+1;continue}p=y-1}return h}function ra(e,n){return String(e??"").slice(n).replace(/^\s+/,"")}function la(e,n,a,t){const r=Be(e,n,{noteText:""});le(a,r)||(a.body.childElementCount&&(a=t(!1)),le(a,r)||a.body.appendChild(r));let p=e.importedNote;for(;p;){const h=oa(a,p,y=>pe(e,n,y));if(!h){if(!a.body.childElementCount){a.body.appendChild(pe(e,n,p));break}a=t(!1);continue}a.body.appendChild(pe(e,n,h.text)),p=ra(p,h.consumedLength),p&&(a=t(!1))}return a}function sa(e,n={},a){const t=e?.claim??{},r=Array.isArray(e?.items)?e.items:[],p=Array.isArray(e?.payments)?e.payments:[],h=n.locale||"zh-TW",y=jt(n),C=Fe(t,r),v=[];function L(f){const N=ea(t,r,y,h,f,p);return a.appendChild(N.page),v.push(N),N}let b=L(!0);return r.forEach((f,N)=>{const R=n.categoryName?.(f?.category_id)||y.uncategorized,d=Yt(f,N,y,h,R,C),S=Be(d,y);le(b,S)||(b.body.childElementCount&&(b=L(!1)),le(b,S)||(b=la(d,y,b,L)))}),v.forEach(({body:f})=>{f.childElementCount||f.appendChild(ta(y))}),{container:a,pages:v}}async function ca(e,n={}){if(typeof document>"u")throw new Error("目前環境不支援 PDF 匯出");const a=Gt();document.body.appendChild(a);const{pages:t}=sa(e,n,a);try{const r=new lt({orientation:"portrait",unit:"pt",format:"a4",compress:!0}),p=r.internal.pageSize.getWidth(),h=r.internal.pageSize.getHeight();for(const[v,{page:L}]of t.entries()){const f=(await na(L)).toDataURL("image/png");v>0&&r.addPage(),r.addImage(f,"PNG",0,0,p,h,void 0,"FAST")}const y=ke(e?.claim?.title??n.title??"claim-sheet"),C=ke(e?.claim?.id??"claim");return{filename:`${y}_${C}.pdf`,blob:r.output("blob")}}finally{a.remove()}}const ma={key:0,class:"card panel"},ua={class:"row claim-head"},da={class:"claim-title"},pa={class:"muted"},fa={class:"detail-grid"},ga={class:"detail-row"},ha={class:"muted"},_a={class:"detail-row"},va={class:"muted"},ya={class:"detail-row"},ba={class:"muted"},xa={class:"detail-row"},La={class:"muted"},Sa={key:0,class:"detail-row"},$a={class:"muted"},wa={class:"detail-row"},ka={class:"muted"},Ca={key:0,class:"note"},Ta={class:"row action-row"},Aa=["disabled"],Ma=["disabled"],Ia=["disabled"],za={key:1,class:"muted file-note"},Na={key:2,class:"muted file-note"},Da={key:3,class:"row export-open-row"},Pa={key:1,class:"card panel"},Ea={class:"row"},Ra={class:"detail-list"},Fa={key:0,class:"muted"},Ha={class:"row detail-item-head"},Ba={class:"detail-item-title"},qa={class:"detail-meta"},Va={class:"detail-badge muted"},Oa={class:"detail-badge muted"},Ua={class:"detail-badge muted"},ja={key:0,class:"detail-badge muted"},Wa={key:0,class:"muted detail-note"},Ga={key:2,class:"card panel"},Ja={class:"row"},Xa={class:"detail-list"},Qa={class:"row detail-item-head"},Ka={class:"detail-item-title"},Ya={class:"detail-meta"},Za={key:0,class:"detail-badge muted"},en={key:1,class:"detail-badge muted"},tn={key:0,class:"muted"},an={key:3,class:"card panel"},nn={class:"muted"},on={__name:"ClaimSheetDetailPage",setup(e){const n=ut(),a=dt(),{t,locale:r}=Ee(),p=Ae(),h=ze(),y=Ye(),C=Me(),v=Ie(),L=T(!1),b=T(!1),f=T(!1),N=T(!1),R=T(!1),d=T(null),S=T([]),P=T([]),A=T(""),D=T(""),q=T(""),B=k(()=>String(n.params.id??"").trim()),K=k(()=>ft(y.categories)),U=k(()=>{const l=String(n.query.tab??"").trim();return l==="completed"?"completed":l==="active"?"active":xe(d.value)?"completed":"active"}),j=k(()=>U.value==="completed"?{name:"claim-sheets",query:{tab:"completed"}}:{name:"claim-sheets"});ct(async()=>{await Promise.all([y.load(),C.load(),v.load()])}),mt(()=>{W()}),ae([B,()=>h.activeLedgerId],()=>{Q()},{immediate:!0}),ae([()=>n.query.recordPayment,d],([l])=>{if(String(l??"").trim()==="1"&&d.value?.id){if(X(d.value)){s();return}R.value=!0}},{immediate:!0});function W(){A.value.startsWith("blob:")&&gt(A.value)}function G(l){return l?new Date(l).toLocaleString(Se(r.value),{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}):"-"}function se(l){return t(l==="paid"?"claim_sheet.status.paid":l==="rejected"?"claim_sheet.status.rejected":l==="approved"?"claim_sheet.status.approved":l==="in_review"?"claim_sheet.status.in_review":l==="submitted"?"claim_sheet.status.submitted":"claim_sheet.status.draft")}function J(l){return tt(l)?t("claim_sheet.status.collecting"):xe(l)?t("claim_sheet.status.paid"):se(l?.status)}function Y(l){return at(l,{payments:P.value})}function X(l){return V(l)<=0||String(l?.status??"")==="rejected"}function Z(){!d.value?.id||X(d.value)||(R.value=!0)}function ce(){R.value=!1,s()}function s(){if(!String(n.query.recordPayment??"").trim())return;const l={...n.query};delete l.recordPayment,a.replace({name:"claim-sheet-detail",params:{id:B.value},query:l})}async function c(){await Q(),s()}function F(l){return Math.max(0,Math.round(Number(l?.amount_minor??0)))}function $(l){const M=String(l??"").trim();return M?y.categories.find(me=>me.id===M)?.name??t("analysis_page.uncategorized"):t("analysis_page.uncategorized")}function z(l){return pt(l,K.value,t)}async function Q(){if(!h.activeLedgerId||!B.value){d.value=null,S.value=[],P.value=[];return}L.value=!0;try{const l=await Ne(h.activeLedgerId,B.value);if(B.value!==String(n.params.id??"").trim())return;d.value=l.claim??null,S.value=Array.isArray(l.items)?l.items:[],P.value=Array.isArray(l.payments)?l.payments:[]}catch(l){d.value=null,S.value=[],P.value=[],p.pushToast(l.message??t("claim_sheet.toast.load_failed"),"error")}finally{L.value=!1}}function ee(){!d.value?.id||!Y(d.value)||a.push({name:"claim-sheet-edit",params:{id:B.value},query:U.value==="completed"?{tab:"completed"}:{}})}async function te(){if(!(!d.value||b.value)){b.value=!0;try{const l=await ca({claim:d.value,items:S.value,payments:P.value},{locale:Se(r.value),title:t("claim_sheet.title"),detailTitle:t("claim_sheet.detail_title"),totalLabel:t("claim_sheet.form.net_total"),paidLabel:t("claim_sheet.paid_amount"),remainingLabel:t("claim_sheet.remaining_amount"),statusLabel:t("claim_sheet.status_label"),counterpartyLabel:t("claim_sheet.form.counterparty"),noteLabel:t("claim_sheet.form.note"),updatedAtLabel:t("transaction_about.detail.updated_at"),itemCountLabel:t("claim_sheet.item_count_label"),categoryLabel:t("transaction_about.detail.category"),descriptionLabel:t("claim_sheet.export_headers.description"),amountLabel:t("claim_sheet.export_headers.amount"),itemClaimAmountLabel:t("claim_sheet.export_headers.claim_amount"),itemSettledLabel:t("claim_sheet.export_headers.settled_amount"),itemRemainingLabel:t("claim_sheet.export_headers.remaining_amount"),dateLabel:t("claim_sheet.export_headers.date"),sourceLabel:t("claim_sheet.export_headers.source"),importedNoteLabel:t("claim_sheet.form.import_note"),paymentsTitle:t("claim_sheet.payments_title"),paymentsEmpty:t("claim_sheet.payments_empty"),paymentDateLabel:t("claim_sheet.export_headers.payment_date"),paymentAmountLabel:t("claim_sheet.form.payment_amount"),paymentAccountLabel:t("claim_sheet.form.account"),unknownAccount:t("common.unknown_account"),incomeType:t("claim_sheet.entry_type.income"),expenseType:t("claim_sheet.entry_type.expense"),advanceType:t("claim_sheet.entry_type.advance"),manualSource:t("claim_sheet.item_source.manual"),importedSource:t("claim_sheet.item_source.imported"),advanceSource:t("claim_sheet.item_source.advance"),emptyDescription:t("claim_sheet.form.unnamed_item"),uncategorized:t("analysis_page.uncategorized"),statusValue:J(d.value),categoryName:M=>$(M),summaryHint:t("claim_sheet.export_pdf_hint")});if(W(),D.value=l.filename,q.value="",it.isNativePlatform()){const M=await ht(l.filename,l.blob,{category:"claim-sheets"});if(M?.saved){D.value=String(M.filename??l.filename),q.value=String(M.location||t("claim_sheet.device_files")),A.value=String(M.uri??"").trim()||String(M.openUrl??"").trim()||$e(l.blob),p.pushToast(t("claim_sheet.toast.exported_saved",{location:M.location||t("claim_sheet.device_files")}));return}}A.value=$e(l.blob),we(A.value,l.filename),p.pushToast(t("claim_sheet.toast.exported"))}catch(l){p.pushToast(l.message??t("claim_sheet.toast.export_failed"),"error")}finally{b.value=!1}}}function Ve(){if(!A.value)return;!_t(A.value)&&D.value&&we(A.value,D.value)}const _e=T(!1);ae([A,D],([l,M])=>{_e.value=yt(l,{filename:M})},{immediate:!0});function Oe(){A.value&&vt(A.value,{filename:D.value,title:D.value}).catch(l=>{l?.name!=="AbortError"&&p.pushToast(String(l?.message??l??t("analysis_print.toast.export_failed")),"error")})}function Ue(){d.value&&(N.value=!0)}function je(){f.value||(N.value=!1)}async function We(){if(!(!h.activeLedgerId||!d.value?.id||f.value)){f.value=!0;try{await nt(h.activeLedgerId,d.value.id),await C.load(),p.pushToast(t("claim_sheet.toast.voided")),await a.replace(j.value)}catch(l){p.pushToast(l.message??t("claim_sheet.toast.void_failed"),"error")}finally{f.value=!1,N.value=!1}}}return(l,M)=>{const me=Pe("font-awesome-icon");return g(),ie(Ze,{title:u(t)("claim_sheet.detail_title"),kicker:u(t)("claim_sheet.habitat_hello"),"test-id":"claim-sheet-detail-view","back-to":"/claim-sheets"},{default:fe(()=>[d.value?(g(),_("article",ma,[i("header",ua,[i("div",da,[i("h3",null,m(d.value.title||u(t)("claim_sheet.detail_title")),1),i("small",pa,m(J(d.value)),1)]),I(E,{"value-minor":d.value.total_minor},null,8,["value-minor"])]),i("div",fa,[i("div",ga,[i("small",ha,m(u(t)("claim_sheet.net_amount")),1),i("span",null,[I(E,{"value-minor":d.value.total_minor},null,8,["value-minor"])])]),i("div",_a,[i("small",va,m(u(t)("claim_sheet.paid_amount")),1),i("span",null,[I(E,{"value-minor":u(O)(d.value)},null,8,["value-minor"])])]),i("div",ya,[i("small",ba,m(u(t)("claim_sheet.remaining_amount")),1),i("span",null,[I(E,{"value-minor":u(V)(d.value)},null,8,["value-minor"])])]),i("div",xa,[i("small",La,m(u(t)("claim_sheet.item_count_label")),1),i("span",null,m(S.value.length),1)]),d.value.counterparty_name?(g(),_("div",Sa,[i("small",$a,m(u(t)("claim_sheet.form.counterparty")),1),i("span",null,m(d.value.counterparty_name),1)])):x("",!0),i("div",wa,[i("small",ka,m(u(t)("transaction_about.detail.updated_at")),1),i("span",null,m(G(d.value.updated_at)),1)])]),d.value.note?(g(),_("p",Ca,m(d.value.note),1)):x("",!0),i("div",Ta,[X(d.value)?x("",!0):(g(),_("button",{key:0,class:"btn primary",onClick:Z},m(u(t)("claim_sheet.record_payment")),1)),i("button",{class:"btn",disabled:!Y(d.value),onClick:ee},m(u(t)("common.edit")),9,Aa),i("button",{class:"btn",disabled:b.value,onClick:te},m(b.value?u(t)("claim_sheet.processing"):u(t)("claim_sheet.export")),9,Ma),i("button",{class:"btn danger",disabled:f.value,onClick:Ue},m(u(t)("common.delete")),9,Ia)]),D.value?(g(),_("p",za,m(D.value),1)):x("",!0),q.value?(g(),_("p",Na,m(q.value),1)):x("",!0),A.value?(g(),_("div",Da,[i("button",{class:"btn",onClick:Ve},m(u(t)("analysis_print.open_link")),1),_e.value?(g(),_("button",{key:0,class:"btn","data-testid":"claim-sheet-share-file-btn",onClick:Oe},m(u(t)("analysis_print.share_file","分享檔案")),1)):x("",!0)])):x("",!0)])):x("",!0),d.value?(g(),_("article",Pa,[i("header",Ea,[i("h3",null,m(u(t)("claim_sheet.item_count",{count:S.value.length})),1)]),i("ul",Ra,[S.value.length?x("",!0):(g(),_("li",Fa,m(u(t)("claim_sheet.items_empty")),1)),(g(!0),_(oe,null,ge(S.value,w=>(g(),_("li",{key:w.id,class:"detail-item"},[i("div",Ha,[i("div",Ba,[z(w).icon?(g(),ie(me,{key:0,icon:z(w).icon,class:"detail-item-icon"},null,8,["icon"])):x("",!0),i("strong",null,m(z(w).title),1)]),I(E,{"value-minor":F(w)},null,8,["value-minor"])]),i("div",qa,[i("span",Va,m(z(w).entryLabel),1),i("span",Oa,m(z(w).sourceLabel),1),i("span",Ua,m(z(w).categoryName||u(t)("analysis_page.uncategorized")),1),u(ne)(w)>0?(g(),_("span",ja,m(u(t)("claim_sheet.item_settled",{amount:u(ne)(w)/100})),1)):x("",!0)]),z(w).note?(g(),_("p",Wa,m(z(w).note),1)):x("",!0)]))),128))])])):x("",!0),d.value?(g(),_("article",Ga,[i("header",Ja,[i("h3",null,m(u(t)("claim_sheet.payments_title")),1)]),i("ul",Xa,[(g(!0),_(oe,null,ge(P.value,w=>(g(),_("li",{key:w.id,class:"detail-item"},[i("div",Qa,[i("div",Ka,[i("strong",null,m(G(w.paid_at)),1)]),I(E,{"value-minor":w.amount_minor},null,8,["value-minor"])]),i("div",Ya,[w.account_name?(g(),_("span",Za,m(w.account_name),1)):x("",!0),w.note?(g(),_("span",en,m(w.note),1)):x("",!0)])]))),128)),P.value.length?x("",!0):(g(),_("li",tn,m(u(t)("claim_sheet.payments_empty")),1))])])):x("",!0),!d.value&&!L.value?(g(),_("article",an,[i("p",nn,m(u(t)("claim_sheet.not_found")),1)])):x("",!0),I(qt,{open:R.value,claim:d.value,onClose:ce,onRecorded:c},null,8,["open","claim"]),I(et,{open:N.value,title:u(t)("claim_sheet.delete_dialog.title"),message:d.value?u(t)("claim_sheet.confirm_void",{title:d.value.title||d.value.id}):"","confirm-text":u(t)("common.delete"),"confirm-disabled":f.value,loading:f.value,"loading-text":u(t)("claim_sheet.processing"),onClose:je,onConfirm:We},null,8,["open","title","message","confirm-text","confirm-disabled","loading","loading-text"])]),_:1},8,["title","kicker"])}}},hn=Te(on,[["__scopeId","data-v-1b512b25"]]);export{hn as default};
