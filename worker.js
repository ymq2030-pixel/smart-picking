const HTML = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Smart Picking</title>
<style>
*{box-sizing:border-box}
body{font:17px Tahoma,Arial;background:#f1f5f9;color:#172b40;margin:0}
header{background:#12354a;color:white;padding:20px}
main{max-width:980px;margin:auto;padding:14px}
section{background:white;padding:16px;border-radius:14px;margin:12px 0}
button,input,select{font:inherit;padding:12px;border:1px solid #ccd5df;border-radius:9px;margin:5px}
button{background:#155e75;color:white;cursor:pointer}
button:disabled{opacity:.4}
.secondary{background:#e7eef3;color:#17364a}
.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.bin{padding:14px 4px;text-align:center;background:#eef2f6;border-radius:9px;overflow-wrap:anywhere}
.active{background:#d1fae5;color:#065f46}
small,.muted{color:#617487}
.hidden{display:none}
.error{color:#a21d1d}
h1,h2,h3{margin:8px 0}
.inventory-table{overflow:auto;max-height:70vh}
.inventory-table table{border-collapse:collapse;width:100%;font-size:14px}
.inventory-table th,.inventory-table td{border-bottom:1px solid #dbe3eb;padding:9px;text-align:right;white-space:nowrap}
.inventory-table th{position:sticky;top:0;background:#e7eef3}
.inventory-warning{color:#a21d1d;font-weight:bold}
@media print{header,button,input,.noPrint{display:none!important}body{background:white}}
</style>
</head>
<body>
<header>
<h1>Smart Picking</h1>
<p>نظام التجهيز الذكي — V2 / نسخة تطوير</p>
</header>
<main>
<section id="login">
<h2>تسجيل الدخول</h2>
<input id="password" type="password" placeholder="كلمة مرور المستودع" autocomplete="current-password" style="width:95%">
<button onclick="login()">دخول</button>
<p id="loginMsg" class="error"></p>
</section>
<div id="app" class="hidden">
<section class="noPrint">
<h2 id="pending">بانتظار التجهيز: 0</h2>
<button onclick="demo()">تحميل 24 طلباً تجريبياً</button>
<button onclick="refresh()">تحديث</button>
<button class="secondary" onclick="logout()">خروج</button>
<p id="msg"></p>
<small>البيانات التجريبية مشتركة بين الأجهزة. الربط مع زد غير مفعل.</small>
</section>
<section>
<h2>العربات</h2>
<div id="carts" class="grid"></div>
</section>
<section id="work"></section>
<section class="noPrint">
<button onclick="toggleInventory()">المخزون والاحتياج الصباحي</button>
<div id="inventoryPanel" class="hidden">
<h2>لوحة المخزون — قراءة فقط</h2>
<p>الربط مع زد غير مفعل. الطلبات المسجلة ليست مبيعات مؤكدة. الصفر لا يعني عدم وجود مبيعات. الكميات غير المجرودة تظهر بعلامة —.</p>
<input id="inventorySearch" placeholder="الاسم أو SKU أو العائلة أو الموقع" oninput="renderInventory()" style="width:95%">
<label><input id="inventoryAlerts" type="checkbox" onchange="renderInventory()"> الحالات التي تحتاج متابعة فقط</label>
<p id="inventoryStatus" role="status"></p>
<div class="inventory-table"><table><thead><tr id="inventoryHead"></tr></thead><tbody id="inventoryBody"></tbody></table></div>
</div>
</section>
</div>
</main>
<script>
const $=id=>document.getElementById(id);
let state=null,selected='A',busy=false;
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
await refresh();
}catch(e){$('loginMsg').textContent=e.message}
}

async function logout(){
try{await api('logout',{})}finally{location.reload()}
}

function say(s){$('msg').textContent=s}

async function refresh(){
if(busy)return;
try{
state=await api('state');
$('pending').textContent='بانتظار التجهيز: '+state.pending;
render();
}catch(e){
if(e.message.includes('تسجيل')){
$('app').classList.add('hidden');
$('login').classList.remove('hidden');
}else{say(e.message)}
}
}

async function action(path,data={}){
if(busy)return;
busy=true;
try{
const result=await api(path,data);
say(result.message||'تم بنجاح');
}catch(e){say(e.message)}
finally{busy=false;await refresh()}
}

let inventoryRows=[],inventoryOpen=false,inventoryBusy=false;
const inventoryColumns=[
['name','المنتج'],['sku','SKU'],['family','العائلة'],['zone','المنطقة'],['shelf_location','موقع الرف'],['shelf_capacity','السعة'],['actual_need','الاحتياج المسجل'],['target_qty','المستهدف مع الاحتياط'],['shelf_qty','الرف'],['reserve_qty','الاحتياطي'],['active_target','مستهدف الرف'],['remaining_pct','المتبقي %'],['prepare_qty','تجهيز إضافي'],['refill_qty','تعبئة متاحة'],['alert_status','الحالة']
];
const inventoryLabels={NOT_COUNTED:'غير مجرود',CRITICAL_SHORTAGE:'نقص عاجل',SET_CAPACITY:'حدد سعة الرف',URGENT_REFILL:'تعبئة عاجلة',RESERVE_EMPTY:'الاحتياطي فارغ',LOW_STOCK:'انخفاض الرف',PREPARE_MORE:'تجهيز إضافي',OK:'كافٍ وفق البيانات المسجلة'};
function toggleInventory(){
inventoryOpen=!inventoryOpen;
$('inventoryPanel').classList.toggle('hidden',!inventoryOpen);
if(inventoryOpen)loadInventory();
}
async function loadInventory(){
if(!inventoryOpen||inventoryBusy)return;
inventoryBusy=true;
try{
const data=await api('inventory-v2');
inventoryRows=data.rows;
renderInventory();
$('inventoryStatus').textContent='عدد المنتجات: '+inventoryRows.length+' | آخر تحديث: '+new Date().toLocaleTimeString('ar-SA',{timeZone:'Asia/Riyadh'});
}catch(e){$('inventoryStatus').textContent='تعذر التحديث؛ البيانات المعروضة قديمة أو غير متاحة: '+e.message}
finally{inventoryBusy=false}
}
function renderInventory(){
const q=$('inventorySearch').value.trim().toLowerCase();
const filtered=inventoryRows.filter(r=>(!$('inventoryAlerts').checked||r.alert_status!=='OK')&&[r.name,r.sku,r.family,r.zone,r.shelf_location].some(v=>String(v??'').toLowerCase().includes(q)));
$('inventoryHead').innerHTML=inventoryColumns.map(c=>'<th>'+esc(c[1])+'</th>').join('');
$('inventoryBody').innerHTML=filtered.map(r=>'<tr>'+inventoryColumns.map(c=>'<td'+(c[0]==='alert_status'&&r.alert_status!=='OK'?' class="inventory-warning"':'')+'>'+esc(c[0]==='alert_status'?(inventoryLabels[r[c[0]]]||r[c[0]]||'—'):(r[c[0]]??'—'))+'</td>').join('')+'</tr>').join('');
}
function demo(){action('demo')}
function assign(){action('assign',{cart:selected,version:state.carts[selected].version})}
function papers(){action('papers',{cart:selected,version:state.carts[selected].version})}
function nextProduct(){
const c=state.carts[selected];
const p=c.products.find(p=>!c.done.includes(p.sku));
if(p)action('product-done',{cart:selected,sku:p.sku,version:c.version});
}
function handoff(){action('handoff',{cart:selected,version:state.carts[selected].version})}
function release(){
if(confirm('هل تم تغليف جميع الطلبات وتفريغ العربة؟'))
action('release',{cart:selected,version:state.carts[selected].version});
}

function render(){
if(!state)return;
const labels={empty:'فارغة',picking:'تجميع',packing:'تغليف'};
$('carts').innerHTML=Object.entries(state.carts).map(([id,c])=>
'<button onclick="selected=\\''+id+'\\';render()">'+id+'<br>'+labels[c.status]+'<br>'+c.orders.length+' طلب</button>').join('');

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
setInterval(()=>{if(!$('app').classList.contains('hidden')){refresh();if(inventoryOpen)loadInventory()}},6000);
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
return json({rows:result.results});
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
const statements=[];
for(let i=0;i<24;i++){
const id='DEMO-'+(1001+i);
const items=[
{sku:'M',name:'عطر مسك',qty:1+i%3},
{sku:i%2?'O':'B',name:i%2?'عطر عود':'بخور',qty:1}
];
statements.push(db.prepare(
"INSERT OR IGNORE INTO orders(id,items) SELECT ?,? WHERE NOT EXISTS (SELECT 1 FROM completed_orders WHERE id=?)"
).bind(id,JSON.stringify(items),id));
}
await db.batch(statements);
return json({message:'تم تحميل الطلبات التجريبية غير المكررة'});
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
