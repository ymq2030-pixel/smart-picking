const HTML = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Smart Picking</title>
<style>
:root{--ink:#182c28;--muted:#64756e;--line:#dfe7e1;--green:#164e40;--bg:#f4f6f2}
*{box-sizing:border-box}
body{font:16px system-ui,Tahoma,Arial,sans-serif;background:var(--bg);color:var(--ink);margin:0;line-height:1.55}
header{background:#183c32;color:white;padding:22px max(18px,calc((100vw - 1120px)/2));border-bottom:3px solid #b9a477}
header h1{font-size:25px;letter-spacing:.3px;margin:0}
header p{color:#d5e2d9;font-size:13px;margin:5px 0 0}
main{max-width:1120px;margin:auto;padding:16px}
section{background:white;padding:18px;border:1px solid var(--line);border-radius:16px;margin:12px 0}
button,input,select{font:inherit;padding:11px 14px;border:1px solid #cbd8cf;border-radius:10px;margin:4px;max-width:100%}
button{background:var(--green);color:white;cursor:pointer;font-weight:650;min-height:44px}
button:disabled{opacity:.45}
button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #b9a477;outline-offset:2px}
.secondary{background:#eef3ed;color:var(--green)}
.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}
.bin{padding:14px 4px;text-align:center;background:#f0f4ef;border:1px solid var(--line);border-radius:10px;overflow-wrap:anywhere}
.active{background:#dceee2;color:#164e40;border-color:#91b7a1}
small,.muted{color:var(--muted);font-size:13px}
.hidden{display:none!important}
.error{color:#a21d1d}
h1,h2,h3{margin:6px 0 12px}h2{font-size:21px}h3{font-size:17px}
.nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0}
.nav button{margin:0;background:white;color:var(--green);border-color:var(--line)}
.nav button[aria-selected="true"]{background:var(--green);color:white}
.toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:4px}.toolbar button{margin:0}
.kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}
.kpi{border:1px solid var(--line);background:#f8faf7;padding:12px;border-radius:12px;min-width:0}
.kpi strong{display:block;font-size:25px;font-variant-numeric:tabular-nums}.kpi span{font-size:12px;color:var(--muted)}
.notice{background:#f8f4e9;border:1px solid #e8dec6;border-radius:10px;padding:10px 12px;font-size:13px;color:#67542c}
.filters{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:12px 0}.filters input[type=search]{flex:1;min-width:180px;margin:0}.filters select{margin:0}
.inventory-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.product-card{border:1px solid var(--line);border-radius:14px;padding:14px;min-width:0;overflow-wrap:anywhere}
.product-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}.product-top h3{margin:0}
.status{font-size:12px;padding:4px 8px;border-radius:7px;background:#edf1ec;color:#52635a;white-space:nowrap}
.status.critical{background:#fce7e6;color:#a21d1d}.status.attention{background:#fff0d7;color:#84510c}.status.good{background:#e2f0e5;color:#1c6343}
.metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0}
.metric{background:#f5f7f3;padding:8px;border-radius:8px}.metric span{display:block;font-size:12px;color:var(--muted)}.metric strong{font-size:21px;font-variant-numeric:tabular-nums}
.track{height:7px;background:#e7ece6;border-radius:6px;overflow:hidden;margin:5px 0}.track div{height:100%;background:#43876a}.track.low div{background:#b45332}
.product-card details{margin-top:10px;border-top:1px solid var(--line);padding-top:8px}.product-card summary{cursor:pointer;color:var(--green);font-size:13px}
.cart-button{background:#f0f4ef;color:var(--ink);border:1px solid var(--line);margin:0;padding:12px 4px}.cart-button[aria-pressed="true"]{background:var(--green);color:white}
.cart-button strong{font-size:22px;display:block}.cart-button span{font-size:12px}
#login{max-width:420px;margin:38px auto}#login input,#login button{width:100%;margin:6px 0}
#inventoryStatus{font-size:13px;color:var(--muted)}
.inventory-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:16px 0}
.inventory-tabs button{margin:0;background:#f0f4ef;color:var(--green);border:1px solid var(--line);text-align:right}
.inventory-tabs button[aria-pressed="true"]{background:var(--green);color:white}
.task-amount{background:#e5eee7;border-radius:12px;padding:14px;margin:12px 0;color:var(--green)}.task-amount strong{display:block;font-size:30px}
.plan-tools{border:1px solid var(--line);border-radius:12px;padding:12px;margin:12px 0}.plan-tools input{max-width:100%;margin:4px 0}
@media(min-width:800px){.inventory-tabs{grid-template-columns:repeat(4,minmax(0,1fr))}}
.workspace-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:22px 0}
.workspace{display:block;text-align:right;background:white;color:var(--ink);border:1px solid var(--line);padding:24px;margin:0;border-radius:16px;min-height:200px}
.workspace strong{display:block;font-size:23px;margin:14px 0 7px;color:var(--green)}.workspace span{display:block;font-size:14px;color:var(--muted);font-weight:400}.workspace .enter{color:var(--green);font-weight:700;margin-top:22px}
.workspace-icon{display:inline-grid!important;place-items:center;background:#e7eee7;color:var(--green)!important;width:48px;height:48px;border-radius:12px}.workspace-icon svg{width:27px;height:27px}
.pagebar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:12px 0}.pagebar strong{font-size:18px}
@media(max-width:650px){.workspace-grid{grid-template-columns:1fr}.workspace{min-height:0;padding:20px}}
@media(max-width:650px){main{padding:12px}section{padding:14px}.inventory-grid{grid-template-columns:1fr}.kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.grid{gap:5px}.bin{font-size:13px}h2{font-size:19px}}
@media print{header,button,input,.noPrint,.nav{display:none!important}body{background:white}section{border:0}}
</style>
</head>
<body>
<header>
<h1>Smart Picking</h1>
<p>أرا عود | إدارة عمليات المستودع · نسخة اختبار V2</p>
</header>
<main>
<section id="login">
<h2>مرحباً بك</h2><p class="muted">سجّل الدخول إلى مساحة عمل المستودع.</p>
<input id="password" type="password" placeholder="كلمة مرور المستودع" autocomplete="current-password" style="width:95%">
<button onclick="login()">دخول</button>
<p id="loginMsg" class="error"></p>
</section>
<div id="app" class="hidden">
<section id="homePage" class="noPrint">
<h2>اختر قسم عملك</h2><p class="muted">ثلاث مساحات عمل مستقلة لمهام المستودع اليومية.</p>
<div class="workspace-grid">
<button class="workspace" onclick="showPage('inventory')"><span class="workspace-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m3 6 9-4 9 4v12l-9 4-9-4zM3 6l9 4 9-4M12 10v12M7 4l10 4"/></svg></span><strong>موظف المخزون</strong><span>الاحتياج الصباحي · متابعة الرفوف والاحتياطي · كميات التجهيز والتعبئة</span><span class="enter">دخول المخزون ←</span></button>
<button class="workspace" onclick="showPage('picking')"><span class="workspace-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 3h2l3 13h11l3-9H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg></span><strong>موظف التجميع</strong><span>استلام العربات · جمع المنتجات وتوزيع البوكسات · تسليم للتغليف</span><span class="enter">دخول التجميع ←</span></button>
<button class="workspace" onclick="showPage('packing')"><span class="workspace-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 5h18v16H3zM3 5l3-3h12l3 3M9 13l2 2 5-5"/></svg></span><strong>موظف التغليف</strong><span>العربات الجاهزة · خريطة الطلبات · تأكيد التغليف وتفريغ العربة</span><span class="enter">دخول التغليف ←</span></button>
</div><button class="secondary" onclick="logout()">تسجيل الخروج</button>
<p class="muted">نسخة اختبار بكلمة مرور مشتركة؛ اختيار القسم ليس صلاحية دخول مستقلة.</p>
</section>
<div id="pagebar" class="pagebar hidden noPrint"><strong id="pageTitle"></strong><button class="secondary" onclick="showPage('home')">الرئيسية</button></div>
<div id="cartPage" class="hidden">
<section class="noPrint">
<h2 id="operationTitle">عمليات التجميع</h2><div class="kpis" id="cartKpis"></div><h3 id="pending">بانتظار التجهيز: 0</h3><div class="toolbar"><button id="demoButton" onclick="demo()">إنشاء 48 طلباً تجريبياً</button><button class="secondary" onclick="refresh()">تحديث</button><button class="secondary" onclick="logout()">خروج</button></div>
<p id="msg"></p>
<small>البيانات التجريبية مشتركة بين الأجهزة. الربط مع زد غير مفعل.</small>
</section>
<section>
<h2>العربات</h2>
<div id="carts" class="grid"></div>
</section>
<section id="work"></section></div>
<section id="inventoryPanel" class="hidden noPrint">
<h2>المخزون والاحتياج الصباحي</h2><p class="muted">متابعة الكميات · قراءة فقط</p>
<div class="notice">نسخة اختبار. الربط مع زد غير مفعل. الأرقام ليست مبيعات مؤكدة، والرمز — يعني أن الكمية غير مسجلة أو غير متاحة.</div>
<div class="kpis" id="inventoryKpis"></div>
<div class="inventory-tabs" aria-label="مهام المخزون">
<button id="inv-morning" aria-pressed="true" onclick="setInventoryMode('morning')">احتياج بداية الدوام</button>
<button id="inv-refill" aria-pressed="false" onclick="setInventoryMode('refill')">إعادة تعبئة الرفوف</button>
<button id="inv-production" aria-pressed="false" onclick="setInventoryMode('production')">تجهيز مخزون إضافي</button>
<button id="inv-all" aria-pressed="false" onclick="setInventoryMode('all')">جميع المنتجات</button>
</div>
<div id="planTools" class="plan-tools"><label for="planDate">تاريخ الخطة</label><br><input id="planDate" type="date" onchange="changePlanDate()"><p class="muted" id="forecastNotice"></p></div>
<p id="inventoryModeHelp" class="muted"></p><p id="refillMessage" role="status" aria-live="polite"></p>
<div class="filters"><input type="search" id="inventorySearch" placeholder="ابحث عن منتج أو موقع أو SKU" oninput="renderInventory()"><select id="inventoryFamily" aria-label="العائلة" onchange="renderInventory()"><option value="">كل العائلات</option></select></div>
<label id="inventoryAlertsLabel"><input id="inventoryAlerts" type="checkbox" onchange="renderInventory()"> الحالات التي تحتاج متابعة فقط</label>
<p id="inventoryStatus" role="status"></p>
<div class="inventory-grid" id="inventoryBody"></div><div class="toolbar"><button class="secondary" onclick="logout()">خروج</button></div>
</section>
</div>
</main>
<script>
const $=id=>document.getElementById(id);
let state=null,selected='A',busy=false,refreshBusy=false;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

async function api(path,body){
const r=await fetch('/api/'+path,{
method:body?'POST':'GET',
headers:body?{'Content-Type':'application/json'}:{},
body:body?JSON.stringify(body):undefined
});
const d=await r.json();
if(!r.ok)throw Error(d.error||'حدث خطأ');
return d;
}

async function login(){
try{
await api('login',{password:$('password').value});
$('password').value='';
$('login').classList.add('hidden');
$('app').classList.remove('hidden');
showPage('home');
}catch(e){$('loginMsg').textContent=e.message}
}

async function logout(){
try{await api('logout',{})}finally{location.reload()}
}

function say(s){$('msg').textContent=s}

async function refresh(){
if(busy||refreshBusy)return;
refreshBusy=true;
try{
const next=await api('state');
if(busy)return;
state=next;
$('pending').textContent='بانتظار التجهيز: '+state.pending;
render();
}catch(e){
if(e.message.includes('تسجيل')){
$('app').classList.add('hidden');
$('login').classList.remove('hidden');
}else{say(e.message)}
}finally{refreshBusy=false}
}

async function action(path,data={}){
if(busy||refreshBusy)return;
busy=true;
try{
const result=await api(path,data);
say(result.message||'تم بنجاح');
}catch(e){say(e.message)}
finally{busy=false;await refresh()}
}

let inventoryRows=[],inventoryOpen=false,inventoryBusy=false,currentPage='home',inventoryMode='morning',forecastInfo=null,inventoryLoadedDate='',inventoryReload=false;
const inventoryColumns=[
['name','المنتج'],['sku','SKU'],['family','العائلة'],['zone','المنطقة'],['shelf_location','موقع الرف'],['shelf_capacity','السعة'],['actual_need','الاحتياج المسجل'],['target_qty','المستهدف مع الاحتياط'],['shelf_qty','الرف'],['reserve_qty','الاحتياطي'],['active_target','مستهدف الرف'],['remaining_pct','المتبقي %'],['prepare_qty','تجهيز إضافي'],['refill_qty','تعبئة متاحة'],['alert_status','الحالة']
];
const inventoryLabels={NOT_COUNTED:'غير مجرود',CRITICAL_SHORTAGE:'نقص عاجل',SET_CAPACITY:'حدد سعة الرف',URGENT_REFILL:'تعبئة عاجلة',RESERVE_EMPTY:'الاحتياطي فارغ',LOW_STOCK:'انخفاض الرف',PREPARE_MORE:'تجهيز إضافي',OK:'كافٍ وفق البيانات المسجلة'};
function showPage(page){
if(busy){say('توجد عملية قيد التنفيذ');return}
if(!['home','picking','packing','inventory'].includes(page))return;
currentPage=page;
inventoryOpen=page==='inventory';
const cartsOpen=page==='picking'||page==='packing';
$('homePage').classList.toggle('hidden',page!=='home');
$('inventoryPanel').classList.toggle('hidden',!inventoryOpen);
$('cartPage').classList.toggle('hidden',!cartsOpen);
$('pagebar').classList.toggle('hidden',page==='home');
$('pageTitle').textContent=({inventory:'موظف المخزون',picking:'موظف التجميع',packing:'موظف التغليف'})[page]||'';
$('operationTitle').textContent=page==='packing'?'عمليات التغليف':'عمليات التجميع';
$('demoButton').classList.toggle('hidden',page!=='picking');
$('pending').classList.toggle('hidden',page!=='picking');
$('msg').textContent='';
window.scrollTo(0,0);
if(inventoryOpen){
if(!$('planDate').value)$('planDate').value=new Date(Date.now()+3*3600000).toISOString().slice(0,10);
setInventoryMode(inventoryMode);
loadInventory();
}
else if(cartsOpen){render();refresh()}
}
function setInventoryMode(mode){
if(!['morning','refill','production','all'].includes(mode))return;
inventoryMode=mode;
for(const key of ['morning','refill','production','all'])$('inv-'+key).setAttribute('aria-pressed',String(key===mode));
$('planTools').classList.toggle('hidden',mode!=='morning');
$('inventoryAlertsLabel').classList.toggle('hidden',mode!=='all');
$('inventoryModeHelp').textContent=({morning:'خطة استرشادية من التاريخ المقابل في الموسم السابق. الطلب المسجل الحالي يظهر منفصلاً؛ لا نجمعهما لتجنب التكرار.',refill:'الكمية المتاحة للنقل من الاحتياطي إلى الرف حسب المستهدف الحالي. الحالات العاجلة أولاً.',production:'الكمية الإضافية المطلوب تجهيزها لتغطية الطلب المسجل والاحتياط. القائمة للمتابعة فقط.',all:'عرض جميع المنتجات وحالة كل منتج.'})[mode];
renderInventory();
}
function changePlanDate(){
forecastInfo=null;inventoryLoadedDate='';$('forecastNotice').textContent='جاري تحميل الخطة…';renderInventory();loadInventory();
}
async function loadInventory(){
if(!inventoryOpen)return;
if(inventoryBusy){inventoryReload=true;return}
inventoryBusy=true;
const requestedDate=$('planDate').value;
try{
const data=await api('inventory-v2?day='+encodeURIComponent(requestedDate));
if(requestedDate!==$('planDate').value){inventoryReload=true;return}
inventoryRows=data.rows;
forecastInfo=data.forecast;
inventoryLoadedDate=requestedDate;
const family=$('inventoryFamily'), previous=family.value;
const families=[...new Set(inventoryRows.map(r=>r.family).filter(Boolean))];
family.innerHTML='<option value="">كل العائلات</option>'+families.map(f=>'<option value="'+esc(f)+'">'+esc(f)+'</option>').join('');
if(families.includes(previous))family.value=previous;
renderInventory();
$('inventoryStatus').textContent='عدد المنتجات: '+inventoryRows.length+' | آخر تحديث: '+new Date().toLocaleTimeString('ar-SA',{timeZone:'Asia/Riyadh'});
}catch(e){if(e.message.includes('تسجيل')){$('app').classList.add('hidden');$('login').classList.remove('hidden')}else $('inventoryStatus').textContent='تعذر التحديث؛ البيانات المعروضة قديمة أو غير متاحة: '+e.message}
finally{inventoryBusy=false;if(inventoryReload){inventoryReload=false;if(inventoryOpen)loadInventory()}}
}
let refillBusy=false;
const refillOperations=new Map();
$('inventoryBody').addEventListener('click',async event=>{
const button=event.target.closest('.refill-confirm');
if(!button||refillBusy||inventoryMode!=='refill'||currentPage!=='inventory')return;
const sku=button.dataset.sku,qty=Number(button.dataset.qty),shelf=Number(button.dataset.shelf),reserve=Number(button.dataset.reserve);
if(!Number.isSafeInteger(qty)||qty<=0)return;
const row=inventoryRows.find(r=>r.sku===sku);
if(!row||row.refill_qty!==qty||row.shelf_qty!==shelf||row.reserve_qty!==reserve){$('refillMessage').textContent='تغيرت الكمية؛ حدّث القائمة أولاً.';return}
if(!confirm('هل نقلت '+qty+' حبة من احتياطي '+row.name+' إلى الرف فعلياً؟'))return;
refillBusy=true;
renderInventory();
const key=JSON.stringify([sku,qty,shelf,reserve]);
const operation=refillOperations.get(key)||crypto.randomUUID();
refillOperations.set(key,operation);
try{
const result=await api('inventory-refill',{sku,qty,shelf,reserve,operation_id:operation});
$('refillMessage').textContent=result.message;
refillOperations.delete(key);
}catch(e){$('refillMessage').textContent=e.message+' — راجع الكميات قبل إعادة التأكيد.'}
finally{refillBusy=false;await loadInventory();renderInventory()}
});
function metric(label,value){return '<div class="metric"><span>'+esc(label)+'</span><strong>'+esc(value??'—')+'</strong></div>'}
function kpi(label,value){return '<div class="kpi"><span>'+esc(label)+'</span><strong>'+esc(value)+'</strong></div>'}
function renderInventory(){
const q=$('inventorySearch').value.trim().toLowerCase(),family=$('inventoryFamily').value;
let filtered=inventoryRows.filter(r=>(!family||r.family===family)&&(inventoryMode!=='all'||!$('inventoryAlerts').checked||r.alert_status!=='OK')&&[r.name,r.sku,r.family,r.zone,r.shelf_location].some(v=>String(v??'').toLowerCase().includes(q)));
const sum=(rows,key)=>rows.reduce((n,r)=>n+(Number(r[key])||0),0);
const refill=inventoryRows.filter(r=>r.refill_qty>0), production=inventoryRows.filter(r=>r.prepare_qty>0);
const urgency=r=>['CRITICAL_SHORTAGE','RESERVE_EMPTY'].includes(r.alert_status)?0:['URGENT_REFILL','LOW_STOCK'].includes(r.alert_status)?1:2;
if(inventoryMode==='refill')filtered=filtered.filter(r=>r.refill_qty>0).sort((a,b)=>urgency(a)-urgency(b));
if(inventoryMode==='production')filtered=filtered.filter(r=>r.prepare_qty>0).sort((a,b)=>urgency(a)-urgency(b));
const planReady=forecastInfo&&inventoryLoadedDate===$('planDate').value;
$('forecastNotice').textContent=!planReady?'الخطة غير محملة بعد.':forecastInfo.status==='available'?'توقع تاريخي متاح لـ '+forecastInfo.count+' منتج في هذا التاريخ؛ لا يمثل مبيعات فعلية.':forecastInfo.status==='missing_table'?'بيانات الموسم السابق لم تُحمّل في هذه القاعدة.': 'لا توجد بيانات تاريخية لهذا التاريخ.';
if(inventoryMode==='morning'){
const planRows=planReady?inventoryRows.filter(r=>r.forecast_qty!=null):[];
$('inventoryKpis').innerHTML=kpi('الاحتياج التاريخي',planRows.length?sum(planRows,'forecast_qty'):'—')+kpi('التوقع مع الاحتياط',planRows.length?sum(planRows,'forecast_target'):'—')+kpi('الطلب المسجل الآن',sum(inventoryRows,'actual_need'))+kpi('منتجات بلا جرد',inventoryRows.filter(r=>r.shelf_qty==null).length);
}else if(inventoryMode==='refill')$('inventoryKpis').innerHTML=kpi('منتجات للتعبئة',refill.length)+kpi('إجمالي النقل (حبة)',sum(refill,'refill_qty'));
else if(inventoryMode==='production')$('inventoryKpis').innerHTML=kpi('منتجات للتجهيز',production.length)+kpi('إجمالي التجهيز (حبة)',sum(production,'prepare_qty'));
else $('inventoryKpis').innerHTML=kpi('المنتجات',inventoryRows.length)+kpi('نقص عاجل',inventoryRows.filter(r=>r.alert_status==='CRITICAL_SHORTAGE').length)+kpi('تحتاج تعبئة',refill.length)+kpi('غير مجرود',inventoryRows.filter(r=>r.alert_status==='NOT_COUNTED').length);
const opened=new Set(Array.from($('inventoryBody').querySelectorAll('details[open]')).map(d=>d.dataset.sku));
$('inventoryBody').innerHTML=filtered.map(r=>{
const status=r.alert_status, tone=['CRITICAL_SHORTAGE','RESERVE_EMPTY'].includes(status)?'critical':['URGENT_REFILL','LOW_STOCK','PREPARE_MORE'].includes(status)?'attention':status==='OK'?'good':'';
const percent=r.remaining_pct==null?null:Math.max(0,Math.min(100,Number(r.remaining_pct)||0));
const head='<article class="product-card"><div class="product-top"><h3>'+esc(r.name)+'</h3><span class="status '+tone+'">'+esc(inventoryLabels[status]||status||'غير متاح')+'</span></div><small>'+esc(r.family)+' · '+esc(r.shelf_location||r.zone||'الموقع غير محدد')+' · '+esc(r.sku)+'</small>';
if(inventoryMode==='refill'||inventoryMode==='production'){
const isRefill=inventoryMode==='refill';
const confirmButton=isRefill?'<button class="refill-confirm" style="width:100%;margin:4px 0 0" data-sku="'+esc(r.sku)+'" data-qty="'+esc(r.refill_qty)+'" data-shelf="'+esc(r.shelf_qty)+'" data-reserve="'+esc(r.reserve_qty)+'" '+(refillBusy?'disabled':'')+'>✓ تم النقل</button><small>اضغط بعد نقل كامل الكمية فعلياً.</small>':'';
return head+'<div class="task-amount">'+(isRefill?'انقل إلى الرف':'جهّز كمية إضافية')+'<strong>'+esc((isRefill?r.refill_qty:r.prepare_qty)??'—')+' حبة</strong></div><div class="metrics">'+metric('الرف',r.shelf_qty)+metric('الاحتياطي',r.reserve_qty)+metric('مستهدف الرف',r.active_target)+metric('الطلب المسجل',r.actual_need)+'</div>'+confirmButton+'</article>';
}
if(inventoryMode==='morning'){
const forecast=planReady?r.forecast_qty:null,ft=planReady?r.forecast_target:null;
const sameDay=$('planDate').value===forecastInfo?.today;
const recommended=ft==null?null:(sameDay?Math.max(ft,r.target_qty??0):ft);
const counted=r.shelf_qty!=null&&r.reserve_qty!=null;
const shelfTarget=recommended==null||r.shelf_capacity==null?null:Math.min(recommended,r.shelf_capacity);
const morningRefill=shelfTarget==null||!counted?null:Math.min(r.reserve_qty,Math.max(0,shelfTarget-r.shelf_qty));
const morningPrep=recommended==null||!counted?null:Math.max(0,recommended-r.shelf_qty-r.reserve_qty);
return head+'<div class="metrics">'+metric('توقع الموسم السابق',forecast)+metric('التوقع مع الاحتياط',ft)+metric('الطلب المسجل الآن',r.actual_need)+metric('المستهدف المقترح للخطة',recommended)+metric('تعبئة مقترحة من المتاح',morningRefill)+metric('تجهيز إضافي مقترح',morningPrep)+'</div><small>المخزون المعروض هو الرصيد الحالي وليس رصيد يوم الخطة. التوقع لا يُجمع مع الطلب المسجل.</small></article>';
}
return '<article class="product-card"><div class="product-top"><h3>'+esc(r.name)+'</h3><span class="status '+tone+'">'+esc(inventoryLabels[status]||status||'غير متاح')+'</span></div><small>'+esc(r.family)+' · '+esc(r.shelf_location||r.zone||'الموقع غير محدد')+' · '+esc(r.sku)+'</small><div class="metrics">'+metric('الرف',r.shelf_qty)+metric('الاحتياطي',r.reserve_qty)+metric('تعبئة متاحة',r.refill_qty)+metric('تجهيز إضافي',r.prepare_qty)+'</div><small>المتبقي من مستهدف الرف: '+esc(r.remaining_pct==null?'—':r.remaining_pct+'%')+'</small>'+(percent===null?'':'<div class="track '+(percent<=20?'low':'')+'"><div style="width:'+percent+'%"></div></div>')+'<details data-sku="'+esc(r.sku)+'" '+(opened.has(String(r.sku))?'open':'')+'><summary>تفاصيل الاحتياج والموقع</summary><div class="metrics">'+metric('الاحتياج المسجل',r.actual_need)+metric('المستهدف مع الاحتياط',r.target_qty)+metric('مستهدف الرف',r.active_target)+metric('سعة الرف',r.shelf_capacity)+'</div></details></article>';
}).join('')||'<p class="muted">لا توجد منتجات مطابقة.</p>';
}
function demo(){if(currentPage==='picking'&&!busy&&!refreshBusy&&confirm('إنشاء دفعة جديدة من 48 طلباً وهمياً لتجربة العربات الأربع؟ لن تُحذف الطلبات الحالية.'))action('demo')}
function assign(){if(currentPage!=='picking'||!state?.carts[selected]||state.carts[selected].status!=='empty')return;action('assign',{cart:selected,version:state.carts[selected].version})}
function papers(){if(currentPage!=='picking'||!state?.carts[selected]||state.carts[selected].status!=='picking')return;action('papers',{cart:selected,version:state.carts[selected].version})}
function nextProduct(){
if(currentPage!=='picking'||!state?.carts[selected]||state.carts[selected].status!=='picking')return;
const c=state.carts[selected];
const p=c.products.find(p=>!c.done.includes(p.sku));
if(p)action('product-done',{cart:selected,sku:p.sku,version:c.version});
}
function handoff(){if(currentPage!=='picking'||!state?.carts[selected]||state.carts[selected].status!=='picking')return;action('handoff',{cart:selected,version:state.carts[selected].version})}
function release(){
if(currentPage!=='packing'||!state?.carts[selected]||state.carts[selected].status!=='packing')return;
if(confirm('هل تم تغليف جميع الطلبات وتفريغ العربة؟'))
action('release',{cart:selected,version:state.carts[selected].version});
}

function render(){
if(!['picking','packing'].includes(currentPage))return;
if(!state){$('carts').innerHTML='';$('work').textContent='جاري تحميل العربات…';return}
const labels={empty:'فارغة',picking:'تجميع',packing:'تغليف'};
const cs=Object.values(state.carts);
const packing=currentPage==='packing';
const visible=Object.entries(state.carts).filter(([id,c])=>packing?c.status==='packing':['empty','picking'].includes(c.status));
$('cartKpis').innerHTML=packing?kpi('عربات جاهزة للتغليف',visible.length)+kpi('طلبات للتغليف',visible.reduce((n,[id,c])=>n+c.orders.length,0)):kpi('بانتظار التجهيز',state.pending)+kpi('عربات فارغة',cs.filter(c=>c.status==='empty').length)+kpi('عربات التجميع',cs.filter(c=>c.status==='picking').length);
if(!visible.some(([id])=>id===selected))selected=visible[0]?.[0]||'';
$('carts').innerHTML=visible.map(([id,c])=>
'<button class="cart-button" aria-pressed="'+String(id===selected)+'" onclick="selected=\\''+id+'\\';render()"><strong>'+id+'</strong><span>'+labels[c.status]+'</span><br><span>'+c.orders.length+' / 12</span></button>').join('');

if(!selected){$('work').textContent=packing?'لا توجد عربات جاهزة للتغليف حالياً.':'لا توجد عربات متاحة للتجميع حالياً.';return}
const c=state.carts[selected];
let h='<h2>العربة '+selected+'</h2>';

if(c.status==='empty'){
h+='<button onclick="assign()" '+(state.pending?'':'disabled')+'>تخصيص حتى 12 طلباً</button>';
}else{
h+='<div class="grid">'+c.orders.map((o,i)=>
'<div class="bin">'+selected+String(i+1).padStart(2,'0')+'<br><small>'+esc(o.id)+'</small></div>').join('')+'</div>';

h+='<button onclick="window.print()">طباعة خريطة الطلبات</button>';

if(c.status==='packing'){
h+='<h2>جاهزة للتغليف</h2><button onclick="release()">تأكيد اكتمال التغليف وتفريغ العربة</button>';
}else{
h+='<p>الفواتير والبوليصات تضاف يدوياً من زد.</p>';
h+='<button onclick="papers()" '+(c.papers?'disabled':'')+'>'+(c.papers?'تم تأكيد المستندات':'تأكيد الفواتير والبوليصات')+'</button>';

const p=c.products.find(p=>!c.done.includes(p.sku));
if(p){
h+='<h2>'+esc(p.name)+' — خذ '+p.total+' حبة</h2><small>SKU: '+esc(p.sku)+'</small><p>'+esc(p.family||'منتج تجريبي أو غير معرف')+' | '+esc(p.location||'الموقع غير محدد')+'</p>';
h+='<div class="grid">'+p.bins.map((n,i)=>
'<div class="bin '+(n?'active':'')+'">'+selected+String(i+1).padStart(2,'0')+'<h2>'+(n||'—')+'</h2></div>').join('')+'</div>';
h+='<button onclick="nextProduct()">تم توزيع المنتج</button>';
}else{
h+='<h2>اكتمل التجميع</h2><button onclick="handoff()" '+(c.papers?'':'disabled')+'>تسليم للتغليف</button>';
}
}
}
$('work').innerHTML=h;
}
setInterval(()=>{if(!$('app').classList.contains('hidden')){if(currentPage==='picking'||currentPage==='packing')refresh();else if(currentPage==='inventory')loadInventory()}},6000);
</script>
</body>
</html>`;

const enc=new TextEncoder();

const json=(data,status=200,headers={})=>
new Response(JSON.stringify(data),{
status,
headers:{
'Content-Type':'application/json; charset=utf-8',
'Cache-Control':'no-store',
...headers
}
});

async function sign(secret,value){
const key=await crypto.subtle.importKey(
'raw',enc.encode(secret),
{name:'HMAC',hash:'SHA-256'},false,['sign']
);
const sig=await crypto.subtle.sign('HMAC',key,enc.encode(value));
return Array.from(new Uint8Array(sig),b=>b.toString(16).padStart(2,'0')).join('');
}

async function authorized(request,secret){
const cookie=request.headers.get('Cookie')||'';
const m=cookie.match(/(?:^|;\s*)sp_session=([^;]+)/);
if(!m)return false;
const [exp,sig]=m[1].split('.');
if(!exp||!sig||!/^\d+$/.test(exp)||Number(exp)<Date.now())return false;
return await sign(secret,exp)===sig;
}

async function initDB(db){
await db.batch([
db.prepare("CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY,status TEXT NOT NULL DEFAULT 'pending',items TEXT NOT NULL,cart_id TEXT,box_number INTEGER,created_at TEXT DEFAULT CURRENT_TIMESTAMP,updated_at TEXT DEFAULT CURRENT_TIMESTAMP)"),
db.prepare("CREATE TABLE IF NOT EXISTS carts (id TEXT PRIMARY KEY,status TEXT NOT NULL DEFAULT 'empty',papers_confirmed INTEGER DEFAULT 0,updated_at TEXT DEFAULT CURRENT_TIMESTAMP)"),
db.prepare("CREATE TABLE IF NOT EXISTS completed_orders (id TEXT PRIMARY KEY,completed_at TEXT DEFAULT CURRENT_TIMESTAMP)"),
db.prepare("INSERT OR IGNORE INTO carts (id) VALUES ('A'),('B'),('C'),('D')")
]);
const columns=await db.prepare("PRAGMA table_info(carts)").all();
const names=columns.results.map(c=>c.name);
if(!names.includes('done')){
try{await db.prepare("ALTER TABLE carts ADD COLUMN done TEXT NOT NULL DEFAULT '[]'").run()}
catch(e){if(!String(e.message).includes('duplicate column'))throw e}
}
if(!names.includes('version')){
try{await db.prepare("ALTER TABLE carts ADD COLUMN version INTEGER NOT NULL DEFAULT 0").run()}
catch(e){if(!String(e.message).includes('duplicate column'))throw e}
}
}

async function apiHandler(request,env,path){
if(!env.APP_PASSWORD)return json({error:'APP_PASSWORD غير موجود'},500);

const secret=env.APP_PASSWORD;
const db=env.DB;

if(request.method==='POST'){
const origin=request.headers.get('Origin');
if(origin!==new URL(request.url).origin)
return json({error:'طلب غير مصرح به'},403);
}

if(path==='login'&&request.method==='POST'){
const b=await request.json();
if(b.password!==secret)return json({error:'كلمة المرور غير صحيحة'},401);
const exp=String(Date.now()+8*60*60*1000);
const token=exp+'.'+await sign(secret,exp);
return json({ok:true},200,{
'Set-Cookie':'sp_session='+token+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=28800'
});
}

if(path==='logout'&&request.method==='POST'){
return json({ok:true},200,{
'Set-Cookie':'sp_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0'
});
}

if(!await authorized(request,secret))
return json({error:'يلزم تسجيل الدخول'},401);

if(!db)return json({error:'قاعدة البيانات DB غير مرتبطة'},500);

if(path==='inventory-v2'&&request.method==='GET'){
const result=await db.prepare("SELECT c.sku,c.name,c.family,c.zone,c.shelf_location,c.shelf_capacity,m.actual_need,m.target_qty,m.shelf_qty,m.reserve_qty,m.active_target,m.remaining_pct,m.refill_qty,m.alert_status,p.prepare_qty FROM sp2_catalog c LEFT JOIN sp2_shelf_monitor m ON m.sku=c.sku LEFT JOIN sp2_morning_plan p ON p.sku=c.sku ORDER BY c.sequence,c.sku").all();
const today=new Date(Date.now()+3*3600000).toISOString().slice(0,10);
const day=new URL(request.url).searchParams.get('day')||today;
if(!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(day)||!Number.isFinite(Date.parse(day))||new Date(day).toISOString().slice(0,10)!==day)return json({error:'تاريخ الخطة غير صحيح'},400);
const table=await db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='sp2_forecast'").first();
const forecast=new Map();
if(table){
const f=await db.prepare("SELECT f.sku,f.base_qty,CAST((f.base_qty*(100+s.buffer_pct)+99)/100 AS INTEGER) AS forecast_target FROM sp2_forecast f JOIN sp2_settings s ON s.id=1 WHERE f.day=?").bind(day).all();
for(const row of f.results)forecast.set(row.sku,row);
}
const rows=result.results.map(row=>({...row,forecast_qty:forecast.get(row.sku)?.base_qty??null,forecast_target:forecast.get(row.sku)?.forecast_target??null}));
const count=rows.filter(row=>row.forecast_qty!=null).length;
return json({rows,forecast:{day,today,count,status:!table?'missing_table':count?'available':'no_data'}});
}
if(path==='inventory-refill'&&request.method==='POST'){
const b=await request.json();
const {sku,qty,shelf,reserve,operation_id}=b;
if(typeof sku!=='string'||sku.length>500||!sku||typeof operation_id!=='string'||!/^[a-f0-9-]{36}$/i.test(operation_id)||![qty,shelf,reserve].every(Number.isSafeInteger)||qty<=0||shelf<0||reserve<qty)return json({error:'بيانات النقل غير صحيحة'},400);
// Same movement ledger schema as the main database. Test DB creates it lazily.
await db.batch([
db.prepare("CREATE TABLE IF NOT EXISTS sp2_stock_movements (id INTEGER PRIMARY KEY AUTOINCREMENT,operation_id TEXT NOT NULL UNIQUE,sku TEXT NOT NULL REFERENCES sp2_catalog(sku),movement_type TEXT NOT NULL CHECK(movement_type IN ('opening','picking','refill','production','return','adjustment')),shelf_change INTEGER NOT NULL DEFAULT 0,reserve_change INTEGER NOT NULL DEFAULT 0,employee_id TEXT NOT NULL,cart_id TEXT,order_id TEXT,notes TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)"),
db.prepare("CREATE TRIGGER IF NOT EXISTS sp2_movement_apply AFTER INSERT ON sp2_stock_movements BEGIN SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM sp2_stock WHERE sku=NEW.sku) THEN RAISE(ABORT,'STOCK_NOT_COUNTED') END; SELECT CASE WHEN NEW.movement_type='refill' AND (NEW.shelf_change<=0 OR NEW.reserve_change<>-NEW.shelf_change) THEN RAISE(ABORT,'INVALID_REFILL') END; SELECT CASE WHEN NEW.movement_type='picking' AND (NEW.shelf_change>=0 OR NEW.reserve_change<>0) THEN RAISE(ABORT,'INVALID_PICKING') END; SELECT CASE WHEN NEW.movement_type='production' AND (NEW.reserve_change<=0 OR NEW.shelf_change<>0) THEN RAISE(ABORT,'INVALID_PRODUCTION') END; SELECT CASE WHEN EXISTS(SELECT 1 FROM sp2_stock s JOIN sp2_catalog c ON c.sku=s.sku WHERE s.sku=NEW.sku AND (s.shelf_qty+NEW.shelf_change<0 OR s.reserve_qty+NEW.reserve_change<0 OR (c.shelf_capacity IS NOT NULL AND s.shelf_qty+NEW.shelf_change>c.shelf_capacity))) THEN RAISE(ABORT,'STOCK_LIMIT') END; UPDATE sp2_stock SET shelf_qty=shelf_qty+NEW.shelf_change,reserve_qty=reserve_qty+NEW.reserve_change,updated_at=CURRENT_TIMESTAMP WHERE sku=NEW.sku; END")
]);
const previous=await db.prepare("SELECT sku,movement_type,shelf_change,reserve_change FROM sp2_stock_movements WHERE operation_id=?").bind(operation_id).first();
if(previous){
if(previous.sku!==sku||previous.movement_type!=='refill'||previous.shelf_change!==qty||previous.reserve_change!==-qty)return json({error:'معرّف العملية مستخدم لعملية أخرى'},409);
return json({ok:true,message:'تم تسجيل النقل مسبقاً دون تكرار الخصم'});
}
const result=await db.prepare("INSERT INTO sp2_stock_movements(operation_id,sku,movement_type,shelf_change,reserve_change,employee_id,notes) SELECT ?,s.sku,'refill',?,?,'shared-preview','تأكيد نقل من واجهة المخزون' FROM sp2_stock s JOIN sp2_catalog c ON c.sku=s.sku JOIN sp2_shelf_monitor m ON m.sku=s.sku WHERE s.sku=? AND s.shelf_qty=? AND s.reserve_qty=? AND s.reserve_qty>=? AND c.shelf_capacity IS NOT NULL AND s.shelf_qty+?<=c.shelf_capacity AND m.refill_qty>=? ON CONFLICT(operation_id) DO NOTHING").bind(operation_id,qty,-qty,sku,shelf,reserve,qty,qty,qty).run();
if(!result.meta.changes){
const existing=await db.prepare("SELECT sku,movement_type,shelf_change,reserve_change FROM sp2_stock_movements WHERE operation_id=?").bind(operation_id).first();
if(existing&&existing.sku===sku&&existing.movement_type==='refill'&&existing.shelf_change===qty&&existing.reserve_change===-qty)return json({ok:true,message:'تم تسجيل النقل مسبقاً دون تكرار الخصم'});
return json({error:'تغير المخزون أو المستهدف. راجع الكمية الحالية قبل التأكيد'},409);
}
return json({ok:true,message:'تم تسجيل نقل '+qty+' حبة إلى الرف'});
}
await initDB(db);

if(path==='state'&&request.method==='GET'){
const snapshot=await db.batch([
db.prepare("SELECT COUNT(*) AS n FROM orders WHERE status='pending'"),
db.prepare("SELECT * FROM carts ORDER BY id"),
db.prepare("SELECT id,items,cart_id FROM orders WHERE status IN ('picking','packing') ORDER BY created_at,id")
]);
let locations=new Map();
try{
const catalog=await db.prepare("SELECT sku,name,family,zone,sequence,shelf_location FROM sp2_catalog").all();
locations=new Map(catalog.results.map(p=>[p.sku,p]));
}catch(e){console.error('Catalog unavailable',e)}
const carts={};
for(const c of snapshot[1].results){
const orders=snapshot[2].results.filter(o=>o.cart_id===c.id).map(o=>({id:o.id,items:JSON.parse(o.items)}));
const products=new Map();

orders.forEach((o,i)=>o.items.forEach(it=>{
if(!products.has(it.sku)){
products.set(it.sku,{sku:it.sku,name:it.name,total:0,bins:Array(12).fill(0)});
}
const p=products.get(it.sku);
p.total+=it.qty;
p.bins[i]+=it.qty;
}));

carts[c.id]={
status:c.status,
version:c.version,
papers:!!c.papers_confirmed,
done:JSON.parse(c.done||'[]'),
orders,
products:[...products.values()].map(p=>{
const loc=locations.get(p.sku);
return {...p,family:loc?.family??null,location:loc?.shelf_location||loc?.zone||null,sequence:loc?.sequence??999999};
}).sort((a,b)=>a.sequence-b.sequence||String(a.sku).localeCompare(String(b.sku)))
};
}
return json({pending:snapshot[0].results[0].n,carts});
}

if(request.method!=='POST')
return json({error:'طريقة الطلب غير مسموحة'},405);

if(path==='demo'){
const batch=crypto.randomUUID();
const statements=[];
const demoProducts=[
{sku:'TEST-01',name:'عود فيتنامي تجريبي'},
{sku:'TEST-02',name:'عود لاوسي تجريبي'},
{sku:'TEST-03',name:'عود ترات تجريبي'},
{sku:'TEST-04',name:'عود مروكي تجريبي'}
];
for(let i=0;i<48;i++){
const id='DEMO-'+batch.slice(0,12)+'-'+String(i+1).padStart(2,'0');
const items=[
{...demoProducts[i%4],qty:1+i%3},
{...demoProducts[(i+1)%4],qty:1+i%2}
];
if(i%3===0)items.push({...demoProducts[(i+2)%4],qty:1});
statements.push(db.prepare("INSERT INTO orders(id,items) VALUES (?,?)").bind(id,JSON.stringify(items)));
}
await db.batch(statements);
return json({message:'تم إنشاء 48 طلباً تجريبياً جديداً. خصص 12 طلباً لكل عربة فارغة.'});
}

const b=await request.json();
const cart=String(b.cart||'');
if(!['A','B','C','D'].includes(cart))
return json({error:'العربة غير صحيحة'},400);

const c=await db.prepare("SELECT * FROM carts WHERE id=?").bind(cart).first();

if(!c||b.version!==c.version)
return json({error:'تغيرت حالة العربة، حاول مرة أخرى بعد التحديث'},409);

const version=c.version;

if(path==='assign'){
if(c.status!=='empty')return json({error:'العربة ليست فارغة'},409);

const result=await db.batch([
db.prepare("UPDATE orders SET status='picking',cart_id=?,updated_at=CURRENT_TIMESTAMP WHERE status='pending' AND id IN (SELECT id FROM orders WHERE status='pending' ORDER BY created_at,id LIMIT 12) AND EXISTS (SELECT 1 FROM carts WHERE id=? AND status='empty' AND version=?)").bind(cart,cart,version),
db.prepare("UPDATE carts SET status='picking',done='[]',papers_confirmed=0,version=version+1 WHERE id=? AND status='empty' AND version=? AND EXISTS (SELECT 1 FROM orders WHERE cart_id=? AND status='picking')").bind(cart,version,cart)
]);

if(!result[1].meta.changes)return json({error:'لا توجد طلبات أو تغيرت حالة العربة'},409);
return json({ok:true});
}

if(path==='papers'){
const r=await db.prepare(
"UPDATE carts SET papers_confirmed=1,version=version+1 WHERE id=? AND status='picking' AND version=?"
).bind(cart,version).run();
if(!r.meta.changes)return json({error:'تغيرت حالة العربة'},409);
return json({ok:true});
}

if(path==='product-done'){
if(c.status!=='picking')return json({error:'العربة ليست في التجميع'},409);

const rows=await db.prepare("SELECT items FROM orders WHERE cart_id=? AND status='picking'").bind(cart).all();

const valid=rows.results.some(r=>JSON.parse(r.items).some(i=>i.sku===b.sku));
if(!valid)return json({error:'المنتج غير موجود في العربة'},400);

const done=JSON.parse(c.done||'[]');
if(!done.includes(b.sku))done.push(b.sku);

const r=await db.prepare("UPDATE carts SET done=?,version=version+1 WHERE id=? AND status='picking' AND version=?").bind(JSON.stringify(done),cart,version).run();

if(!r.meta.changes)return json({error:'تغيرت حالة العربة'},409);
return json({ok:true});
}

if(path==='handoff'){
if(c.status!=='picking'||!c.papers_confirmed)
return json({error:'أكد المستندات أولاً'},409);

const rows=await db.prepare("SELECT items FROM orders WHERE cart_id=? AND status='picking'").bind(cart).all();
const done=JSON.parse(c.done||'[]');

if(!rows.results.length||rows.results.some(r=>JSON.parse(r.items).some(i=>!done.includes(i.sku))))
return json({error:'أكمل تجميع جميع المنتجات أولاً'},409);

const r=await db.batch([
db.prepare("UPDATE orders SET status='packing' WHERE cart_id=? AND status='picking' AND EXISTS (SELECT 1 FROM carts WHERE id=? AND status='picking' AND version=?)").bind(cart,cart,version),
db.prepare("UPDATE carts SET status='packing',version=version+1 WHERE id=? AND status='picking' AND version=?").bind(cart,version)
]);
if(!r[1].meta.changes)return json({error:'تغيرت حالة العربة'},409);
return json({ok:true});
}

if(path==='release'){
if(c.status!=='packing')return json({error:'العربة ليست في التغليف'},409);

const r=await db.batch([
db.prepare("INSERT OR IGNORE INTO completed_orders(id) SELECT id FROM orders WHERE cart_id=? AND status='packing' AND EXISTS (SELECT 1 FROM carts WHERE id=? AND status='packing' AND version=?)").bind(cart,cart,version),
db.prepare("UPDATE orders SET status='completed',cart_id=NULL,updated_at=CURRENT_TIMESTAMP WHERE cart_id=? AND status='packing' AND EXISTS (SELECT 1 FROM carts WHERE id=? AND status='packing' AND version=?)").bind(cart,cart,version),
db.prepare("UPDATE carts SET status='empty',done='[]',papers_confirmed=0,version=version+1 WHERE id=? AND status='packing' AND version=?").bind(cart,version)
]);
if(!r[2].meta.changes)return json({error:'تغيرت حالة العربة'},409);
return json({ok:true});
}

return json({error:'المسار غير موجود'},404);
}

export default {
async fetch(request,env){
const url=new URL(request.url);

if(url.pathname.startsWith('/api/')){
try{
return await apiHandler(request,env,url.pathname.slice(5));
}catch(e){
console.error(e);
return json({error:'حدث خطأ في الخادم أو قاعدة البيانات'},500);
}
}

if(url.pathname==='/health')
return new Response('Smart Picking is running');

if(url.pathname!=='/')
return new Response('Not found',{status:404});

return new Response(HTML,{
headers:{
'Content-Type':'text/html; charset=utf-8',
'X-Content-Type-Options':'nosniff',
'X-Frame-Options':'DENY',
'Cache-Control':'no-store'
}
});
}
};
