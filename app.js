const CATS = {
 "COUNT": {
  "SUPPLY": ["RESTORATION","COFFEE","Grocery","Fruits","Meat","Drink","Vegetables","Bread","Dairy","Sweet","Nuts","ICECREAM"],
  "SPENT": ["HOME","Baby","Guest","Facture","Cleaning","Wedding","Contribution","Other","Sacrifice","Reception","Lawyer","Loyer"],
  "GIVES": ["Donation","ZAKAT","Sarah","Guest","Gift","Baby"],
  "TRANSPORT": ["Fuel","Public","Taxi","PARKING","Travelling"],
  "UTILITIES": ["INTERNET","COMMUNICATION","DOCS","Education","Accessories","Other"],
  "HEALTHCARE": ["Medication","Herbs","DENTIST","CONTROL","Tools"],
  "EQUIPMENT": ["Commodity","Quincaillerie","Tools","Accessories","Phone","PC","Heating","Appliance","Mending","Kitchen","Sport","Cleaning"],
  "REHABILITATION": ["Construction","Sanitary","Electricity","RESTORATION","Workforce","Paint","Gas","House","Transport","Ceiling"],
  "VEHICULE": ["Mending","Cleaning","Accessories","DOCS","Insurance","Infraction","CONTROL","AMORTISSEMENT"],
  "CLOTHING": ["Pants","Socks","SHOES","SHIRT","Tshirt","Underwear","Cleaning","Flip-flop","VEST","Jogging","Tank","Belt"],
  "MAKEUP": ["BATH","HAIRCUT","Toilet","Tools","Other"],
  "ENTERTAINMENT": ["Journey","Sport"],
  "GIFT": ["Work","Ali","CHERCHAB","Bounouar","Bennacer","HAMDAN","Bechoucha","Maarouf"],
  "OTHER": ["LOST","Other","Pilgrimage"],
  "EXPENSE": ["BOX"],
  "POCKET": ["Expenses","Remain"]
 },
 "BANK": {
  "Withdraw": ["BEA","Expenses","LOUALI"],
  "Salary": ["PROFITABILITY","oeuvres","Payday Loan","JANUARY","FEBRUARY","MARCH","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"],
  "POCKET": ["BOX"],
  "Lent": ["FARSI","Arabi","HABIB","CHERCHAB","MAHMAH","Maarouf","mehdi","Loba","Sofiane","BOUABDELLAH","hadj zbr","HAMDAN"],
  "Saving": ["CNEP","BADR","DEVISE"],
  "Investment": ["House","CLIO","207"]
 }
};
const SEED = [];
const NONEXP = ['POCKET','Lent','Withdraw','Salary','Saving','Investment'];
const $ = id => document.getElementById(id);

const EN={'عداد الكيلومتر':'Odometer (km)','مجلد النسخ الاحتياطي':'Backup folder','نسخة كاملة':'Full backup','حفظ نسخة كاملة':'Save full backup','استرجاع من ملف':'Restore from file','عدّ النقود':'Cash counter','المجموع':'Total','الفرق عن الحصالة':'Difference from money box','تفاصيل العمليات':'Operation details','حذف التفصيل':'Remove detail','تفصيل جديد':'New detail','إضافة':'Add','شهر / سنة / الكل':'Month / Year / All','كل الفترة':'All period','الرصيد الفعلي':'Real cash','آخر عداد':'Last reading','المسافة':'Distance','تراجع':'Undo','تم حفظ المجلد':'Folder saved','ملف غير صالح':'Not a valid backup file','سيُستبدل كل ما في التطبيق. متأكد؟':'Everything in the app will be replaced. Continue?','مدخرات الحصالة':'Money box savings','رسوم السحب (اختياري)':'Withdrawal fee (optional)','شهر / سنة':'Month / Year','قفل التطبيق':'App lock','تعيين أو إزالة الرمز (6 أرقام)':'Set or remove PIN (6 digits)','الميزانية الشهرية':'Monthly budget','الحد (0 للإزالة)':'Limit (0 to remove)','حفظ الحد':'Save limit','إحصاء':'Stats','الإحصاء':'Statistics','الرصيد مطابق':'The balance matches','تسجيل الفرق كرسوم بنكية؟':'Record the difference as a bank fee?','مطابقة البنك':'Bank reconciliation','مطابقة: يُسجَّل الفرق كرسوم':'Reconcile: the difference is recorded as a fee','مقارنة بالفترة السابقة':'Vs previous period','مقارنة بالعام الماضي':'Vs same month last year','الأبواب':'Categories','تنبيه الميزانية':'Budget warning','إزالة الرمز؟':'Remove the PIN?','رمز جديد من 6 أرقام':'New 6-digit PIN','أعد كتابة الرمز':'Repeat the PIN','لم يُحفظ الرمز':'PIN not saved','مر أسبوع دون نسخة خارج الهاتف: الإعدادات ← حفظ نسخة إلى…':'No copy outside the phone for a week: Settings → Save a copy to…','رقم الشيك':'Cheque number','شيك ملغى (Barré)':'Cancelled cheque (Barré)','حفظ نسخة إلى…':'Save a copy to…','المشاركة غير متاحة هنا':'Sharing is not available here','— عمولات البنك':'— Bank fees','عمولات البنك':'Bank fees','بحث':'Search','ابحث في الملاحظات':'Search notes','الكل':'All','المظهر':'Appearance','حسب الهاتف':'Follow phone','نهاري':'Light','ليلي':'Dark','حجم الخط':'Text size','العمليات المتكررة':'Recurring entries','حفظ كعملية متكررة شهريًا':'Save as monthly recurring','— الاستهلاك':'— Consumption','— الممتلكات':'— Assets','الجيب':'Pocket','البنك':'Bank','توزيع المصروف':'Spending shares','اتجاه المصروف (12 شهرًا)':'Spending trend (12 months)','عدد العمليات':'Entries','مجموع المصروف':'Total out','مجموع الدخل':'Total in','مستحقة':'Due','مراجعة وتأكيد':'Review and confirm','حذف العملية المتكررة؟':'Delete this recurring entry?','أضيفت إلى المتكررة، احفظها أيضًا إن لم تكن مسجّلة':'Added to recurring. Also save it if not yet recorded','المال من / إلى':'Money from / to','الحصالة (نقدًا)':'Money box (cash)','حساب البنك':'Bank account','كل السنوات':'All years','الدخل':'Income','الحاصل':'Result','أين الحاصل':'Where it went','المدخرات':'Savings','الحصالة':'Money box','الممتلكات':'Assets','البنك والجيب':'Bank and pocket','المصروف مقارنة بـ':'Spending vs','متوسط المصروف اليومي':'Daily average','السنوات':'Years','الأشهر':'Months','الأيام':'Days','أكبر أبواب المصروف':'Top spending','السلف حسب الشخص':'Loans by person','منذ':'since','أعطيت':'lent','رجع':'returned','الشراء':'bought','البيع':'sold','الفرق':'difference','رصيد الجيب أول الشهر':'Pocket at start of month','المضاف إلى الجيب':'Added to pocket','مصروف الجيب':'Pocket spending','الباقي آخر الشهر':'Left at end of month','المبلغ الموجود فعلاً في الجيب':'Actual cash in pocket','معادلة الرصيد (LOST)':'Balance it (LOST)','الباقي في الحصالة':'Left in money box','رصيد BOX (مدخرات الحصالة)':'Money box savings (BOX)','الرصيد الحقيقي في الحصالة':'Actual cash in money box','الجدول الشهري':'Monthly table','الشهر':'Month','المصروف':'Spending','الراتب':'Salary','السلف':'Lent','عمليات الشهر':'Month entries','مصروفاتي':'My Expenses','ملخص الشهر':'Monthly summary','الإعدادات':'Settings','التاريخ':'Date','المصدر':'Source','الحساب (COUNT)':'Account (COUNT)','البنك (BANK)':'Bank (BANK)','العملية':'Operation','التفصيل':'Detail','النوع':'Type','مصروف':'Expense','دخل':'Income','المبلغ (دج)':'Amount (DZD)','ملاحظة (اختياري)':'Note (optional)','أنت تعدّل عملية مسجّلة':'Editing a saved entry','حفظ':'Save','حفظ التعديل':'Save changes','حذف هذه العملية':'Delete this entry','إلغاء التعديل':'Cancel edit','آخر ما سجّلته':'Latest entries','(اضغط على عملية لتعديلها أو حذفها)':'(tap an entry to edit or delete it)','عرض كل العمليات':'Show all entries','مستهلكات الشهر':'Month spending','الأرصدة الحالية':'Current balances','الباقي في الجيب':'Left in pocket','الباقي في الحصالة':'Left in money box','الباقي في البنك':'Left in bank','الجيب (Remain) أول الشهر':'Pocket at start of month','الفرق: الجيب ناقص المستهلكات':'Pocket minus spending','السلف (Lent) هذا الشهر':'Lent this month','ما في مصروف في هذا الشهر':'No spending this month','الباقي في الجيب (Remain)':'Left in pocket (Remain)','رصيد BOX (مدخرات الحصالة)':'Money box savings (BOX)','رصيد البنك':'Bank balance','تعديل يدوي للرصيد':'Set balance manually','الرصيد الحقيقي في الحصالة':'Actual cash in money box','الرصيد الحقيقي في البنك':'Actual bank balance','اللغة':'Language','نقل البيانات':'Data','تصدير CSV':'Export CSV','استيراد CSV':'Import CSV','نسخة تلقائية في Documents/masrofati':'Auto backup in Documents/masrofati','إدخال':'Add','الملخص':'Summary','اكتب المبلغ':'Enter an amount','تم الحفظ':'Saved','تم الحذف':'Deleted','تم حفظ التعديل':'Changes saved','حذف هذه العملية نهائياً؟':'Delete this entry permanently?','اكتب التفصيل الجديد':'New detail','+ تفصيل جديد…':'+ New detail…'};
let LANG=null; try{LANG=localStorage.getItem('lang');}catch(e){}
const T = a => LANG==='en' ? (EN[a]||a) : a;
function translate(){
  document.documentElement.lang = LANG==='en'?'en':'ar';
  document.documentElement.dir = LANG==='en'?'ltr':'rtl';
  if(LANG!=='en') return;
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let n; while((n=w.nextNode())){ const k=n.nodeValue.trim(); if(EN[k]) n.nodeValue=EN[k]; }
  document.querySelectorAll('[placeholder]').forEach(e=>e.placeholder=T(e.placeholder));
}
function setLang(l){ try{localStorage.setItem('lang',l);}catch(e){} location.reload(); }
const fmt = n => Math.round(n).toLocaleString('en-US');
let db, ROWS = [];

function openDB(){return new Promise((res,rej)=>{
  const q = indexedDB.open('expenses',1);
  q.onupgradeneeded = e => { e.target.result.createObjectStore('rows',{keyPath:'id',autoIncrement:true}); e.target.result.createObjectStore('meta'); };
  q.onsuccess = e => res(e.target.result); q.onerror = rej;
});}
const tx = (st,mode='readonly') => db.transaction(st,mode).objectStore(st);
const getAll = () => new Promise(r=>{const q=tx('rows').getAll(); q.onsuccess=()=>r(q.result);});
const addRow = o => new Promise(r=>{o.seq=o.seq||Date.now();const q=tx('rows','readwrite').add(o); q.onsuccess=()=>r(q.result);});
const putRow = o => new Promise(r=>{const q=tx('rows','readwrite').put(o); q.onsuccess=()=>r(q.result);});
const delRow = id => new Promise(r=>{const q=tx('rows','readwrite').delete(id); q.onsuccess=()=>r();});
const getMeta = k => new Promise(r=>{const q=tx('meta').get(k); q.onsuccess=()=>r(q.result);});
const setMeta = (k,v) => new Promise(r=>{const q=tx('meta','readwrite').put(v,k); q.onsuccess=()=>r();});
async function reload(){ ROWS = await getAll(); }

let src='COUNT', kind='out';
function seg(id, cb){
  $(id).querySelectorAll('button').forEach(b=>b.onclick=()=>{
    $(id).querySelectorAll('button').forEach(x=>x.classList.remove('on'));
    b.classList.add('on'); cb(b.dataset.v);
  });
}
function fillOps(){
  $('fOp').innerHTML = Object.keys(CATS[src]||{}).map(o=>`<option>${o}</option>`).join('');
  fillPrec();
}
function fillPrec(){
  const list = (CATS[src]||{})[$('fOp').value] || [];
  $('fPrec').innerHTML = list.map(p=>`<option>${p}</option>`).join('') + `<option value="__new">${T('+ تفصيل جديد…')}</option>`;
  selfHint();
}
function selfBalance(adj){
  const base = adj ? adj.value : 0, after = adj ? adj.afterId : 0;
  return base + ROWS.filter(r=>r.src==='BANK'&&r.op==='POCKET'&&r.prec==='BOX'&&r.id>after).reduce((a,r)=>a+(r.out||0),0);
}
async function selfHint(){
  kmInfo();
  $('chqBox').style.display = src==='BANK'&&$('fOp').value==='Withdraw'?'block':'none';
  
  const h=$('selfHint');
  if ($('fPrec').value==='BOX'){
    h.style.display='block'; h.textContent=(LANG==='en'?'Money box savings left: ':'الباقي في مدخرات الحصالة: ')+fmt(selfBalance(await getMeta('selfAdj')))+' دج';
  } else h.style.display='none';
}
$('fPrec').onchange = () => {
  if ($('fPrec').value==='__new'){
    const v = prompt(T('اكتب التفصيل الجديد'));
    if (v && v.trim()){ const o=$('fOp').value; CATS[src][o].unshift(v.trim()); fillPrec(); $('fPrec').value=v.trim(); }
    else $('fPrec').selectedIndex=0;
  }
  selfHint();
};
$('fOp').onchange = fillPrec;
seg('fSrc', v=>{src=v; fillOps();});
seg('fKind', v=>{kind=v;});

const boxSign = w => !w ? 0 : (w.src==='BANK'&&w.op&&!['Salary','Withdraw','POCKET'].includes(w.op)) ? ((w.out||0)-(w.inc||0)<0?1:-1) : (w.src==='BANK'&&w.op==='Saving') ? ((w.out||0)-(w.inc||0)<0?1:-1) : (w.src==='BANK'&&w.op==='Withdraw'&&w.prec!=='Expenses') ? (w.inc>0?-1:1) : (w.src==='COUNT'&&w.op==='POCKET'&&w.prec==='Expenses') ? -1 : 0;
function pairOf(w){
  const sg = boxSign(w); if(!sg) return null;
  const c = ROWS.filter(r=>r.src==='BANK'&&r.op==='POCKET'&&r.prec==='BOX');
  return c.find(r=>r.link===w.id) || c.find(r=>!r.link&&(w.op==='Withdraw'||w.op==='POCKET'||Math.abs(r.id-w.id)===1)&&r.day===w.day&&r.out===sg*Math.abs(w.out||w.inc)) || null;
}
let editId = null;
function setEditUI(on){
  $('editBar').style.display = on?'block':'none';
  $('delBtn').style.display = on?'block':'none';
  $('cancelEditBtn').style.display = on?'block':'none';
  $('saveBtn').textContent = T(on?'حفظ التعديل':'حفظ');
}
function startEdit(id){
  const r = ROWS.find(x=>x.id===id); if(!r) return;
  editId = id; setEditUI(true);
  $('fDay').value = r.day || '';
  src = r.src; $('fSrc').querySelectorAll('button').forEach(b=>b.classList.toggle('on', b.dataset.v===src));
  fillOps(); $('fOp').value = r.op;
  fillPrec();
  if (r.prec && ![...$('fPrec').options].some(o=>o.value===r.prec)){
    const o=document.createElement('option'); o.textContent=r.prec; $('fPrec').insertBefore(o, $('fPrec').firstChild);
  }
  $('fPrec').value = r.prec || '';
  kind = r.inc ? 'in' : 'out';
  $('fKind').querySelectorAll('button').forEach(b=>b.classList.toggle('on', b.dataset.v===kind));
  kind = r.op==='Withdraw' ? (r.inc>0?'in':'out') : (r.inc || (r.out<0&&['Lent','Saving','Investment'].includes(r.op))) ? 'in':'out';
  $('fKind').querySelectorAll('button').forEach(x=>x.classList.toggle('on', x.dataset.v===kind));
  $('fChq').value=r.chq||''; $('fBarre').checked=r.obs==='Barré';
  $('fFrom').value = r.op==='Saving' && !pairOf(r) ? 'bank' : 'box';
  $('fAmt').value = Math.abs(r.inc || r.out) || '';
  $('fObs').value = r.obs || '';
  selfHint();
  document.querySelector('nav button[data-p="p-add"]').click();
  window.scrollTo(0,0);
}
function endEdit(){
  $('fChq').value=''; $('fBarre').checked=false;
  editId = null; setEditUI(false);
  $('fAmt').value=''; $('fObs').value='';
}
$('cancelEditBtn').onclick = endEdit;
$('delBtn').onclick = async () => {
  if (editId===null) return;
  if (!confirm(T('حذف هذه العملية نهائياً؟'))) return;
  const dp = pairOf(ROWS.find(x=>x.id===editId));
  await delRow(editId); if(dp) await delRow(dp.id);
  endEdit(); await reload(); autoBackup(); renderAll();
  $('saveNote').textContent=T(T('تم الحذف')); setTimeout(()=>$('saveNote').textContent='',1800);
};
$('saveBtn').onclick = async () => {
  let amt = Math.abs(calc($('fAmt').value));
  const barre = $('fBarre').checked && src==='BANK' && $('fOp').value==='Withdraw';
  if (barre) amt=0; const none = !amt && !barre;
  const prev = ROWS.find(x=>x.id===editId);
  if (prev && prev.op!=='Withdraw' && (prev.out<0||prev.inc<0) && kind===(prev.inc?'in':'out')) amt = -amt;
  const base = {day:$('fDay').value, src, op:$('fOp').value, prec:$('fPrec').value==='__new'?'':$('fPrec').value, ...amounts(src,$('fOp').value,kind,amt), obs:$('fObs').value.trim()};
  if(base.prec==='Fuel'&&$('fKm').value) base.obs=($('fKm').value+' km '+base.obs.replace(/^\d+ km ?/,'')).trim();
  base.chq = base.src==='BANK'&&base.op==='Withdraw' ? $('fChq').value.trim() : '';
  if (barre) base.obs = base.obs||'Barré';
  if (none) Object.assign(base,{op:'',prec:'',inc:0,out:0,chq:'',obs:base.obs||(LANG==='en'?'No spending':'بدون صرف')});
  if (editId!==null){
    base.id = editId; base.seq = prev && prev.seq;
    const old = ROWS.find(x=>x.id===editId), op_ = pairOf(old);
    await putRow(base);
    if (amt && boxSign(base)){
      const pr = {day:base.day,src:'BANK',op:'POCKET',prec:'BOX',inc:0,out:boxSign(base)*Math.abs(amt),obs:'',link:base.id};
      if (op_) await putRow({...pr,id:op_.id,seq:op_.seq}); else await addRow(pr);
    } else if (op_) await delRow(op_.id);
    endEdit(); await reload(); autoBackup(); renderAll();
    $('saveNote').textContent=T(T('تم حفظ التعديل')); setTimeout(()=>$('saveNote').textContent='',1800);
    return;
  }
  const newId = await addRow(base);
  if (amt && boxSign(base)){
    await addRow({day:base.day,src:'BANK',op:'POCKET',prec:'BOX',inc:0,out:boxSign(base)*Math.abs(amt),obs:'',link:newId});
  }
  await reload(); autoBackup(); await doneDue(); await addFee(base); warnBudget(base); $('fChq').value=''; $('fBarre').checked=false; $('pad').classList.remove('on'); $('fAmt').value=''; $('fObs').value='';
  $('saveNote').textContent=T(T('تم الحفظ')); setTimeout(()=>$('saveNote').textContent='',1800);
  renderRecent(); renderSet(); selfHint();
};
let showAll=false;
$('allBtn').onclick=()=>{showAll=!showAll; renderRecent();};
function renderRecent(){
  const last = ROWS.slice().sort((a,b)=>b.id-a.id).slice(0,showAll?ROWS.length:6);
  $('recent').innerHTML = last.map(r=>`<div class="item" onclick="startEdit(${r.id})"><div>${r.op} · ${r.prec||'-'}<small>${r.day}${r.obs?' · '+r.obs:''}</small></div><div class="num ${r.inc?'pos':''}">${fmt(r.inc||r.out)}</div></div>`).join('');
}

let path=[];
const h=v=>String(v||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const val=r=>(r.out||0)-(r.inc||0);
function totals(R){
  const t={inc:0,exp:0,sav:0,box:0,lent:0,inv:0,pk:0};
  for(const r of R){ const v=val(r);
    if(r.src==='COUNT') t.pk += r.op==='POCKET' ? (r.prec==='Remain'?0:(r.out||r.inc||0)) : isExp(r)?-v:0;
    if(r.op==='Salary') t.inc+=r.inc||r.out||0;
    else if(r.op==='Saving') t.sav+=v;
    else if(r.op==='Investment'){ if(v>0){t.inv+=v;t.exp+=v;} else t.inc-=v; }
    else if(isExp(r)) t.exp+=v;
    else if(r.op==='Lent') t.lent+=v;
    else if(r.op==='POCKET'&&r.src==='BANK'&&r.prec==='BOX') t.box+=r.out||0;
  }
  return t;
}
const line=(l,v,c)=>`<div class="row"><span>${T(l)}</span><span class="num ${c||''}">${fmt(Math.round(v))}</span></div>`;
const label=k=>k.length===4?k:k.length===7?new Date(k+'-15').toLocaleDateString(LANG==='en'?'en-GB':'ar-DZ',{month:'long',year:'numeric'}):k;
function go(k){ path=k?[k.slice(0,4),k.slice(0,7),k].slice(0,k.length===4?1:k.length===7?2:3):[]; renderSummary(); window.scrollTo(0,0); }
function renderSummary(){
  const key=path[path.length-1]||'';
  const all=ROWS.filter(r=>r.day), R=all.filter(r=>r.day.startsWith(key)), t=totals(R), res=t.inc-t.exp;
  let out=`<div class="card crumb"><a onclick="go('')">${T('كل السنوات')}</a>${path.map(k=>` ‹ <a onclick="go('${k}')">${h(label(k))}</a>`).join('')}</div>`;
  if(key.length<10){
    out+=`<div class="card">${line('الدخل',t.inc)}${line('المصروف',t.exp)}${line('— الاستهلاك',t.exp-t.inv)}${line('— الممتلكات',t.inv)}${line('— عمولات البنك',R.filter(isFee).reduce((a,r)=>a+val(r),0))}<b>${line('الحاصل',res,res<0?'neg':'pos')}</b>
    <div class="note">${T('أين الحاصل')}</div>${line('المدخرات',t.sav)}${line('الحصالة',t.box)}${line('السلف',t.lent)}${line('الجيب',t.pk)}${line('البنك',R.filter(r=>r.src==='BANK'&&(r.op==='Salary'||r.op==='Withdraw')).reduce((a,r)=>a+(r.op==='Salary'?(r.inc||r.out||0):(r.inc||0)-(r.out||0)),0))}`;
    if(key){
      const keys=[...new Set(all.map(r=>r.day.slice(0,key.length)))].sort(), prev=keys[keys.indexOf(key)-1];
      if(prev){ const pe=totals(all.filter(r=>r.day.startsWith(prev))).exp; if(pe>0) out+=`<div class="note">${T('المصروف مقارنة بـ')} ${h(label(prev))}: ${t.exp>=pe?'+':''}${Math.round((t.exp-pe)/pe*100)}%</div>`; }
    }
    if(key.length===7){
      const p=pocketMonth(key), days=new Set(R.filter(r=>isExp(r)&&val(r)).map(r=>r.day)).size;
      out+=line('متوسط المصروف اليومي',days?(t.exp-t.inv)/days:0);
      if(p&&p.month===key) out+=line('رصيد الجيب أول الشهر',p.open)+line('المضاف إلى الجيب',p.added)+line('الباقي آخر الشهر',p.left);
    }
    out+='</div>';
    const len=key.length===0?4:key.length===4?7:10, g={};
    R.forEach(r=>(g[r.day.slice(0,len)]=g[r.day.slice(0,len)]||[]).push(r));
    const list=Object.keys(g).sort().reverse().map(k=>[k,totals(g[k])]), max=Math.max(1,...list.map(x=>Math.max(x[1].exp,x[1].inc)));
    out+=`<div class="card"><b>${T(len===4?'السنوات':len===7?'الأشهر':'الأيام')}</b>`+list.map(([k,x])=>`<div class="item" onclick="go('${k}')"><div style="flex:1">${h(label(k))}<small>${T('المصروف')} ${fmt(Math.round(x.exp))}${len<10?' · '+T('الحاصل')+' '+fmt(Math.round(x.inc-x.exp)):''}</small><div class="two"><i class="gi" style="width:${Math.max(0,x.inc/max*100)}%"></i><i class="re" style="width:${Math.max(0,x.exp/max*100)}%"></i></div></div></div>`).join('')+'</div>';
    const c={}; R.filter(r=>isExp(r)&&r.op).forEach(r=>{const k=isFee(r)?T('عمولات البنك'):r.op; c[k]=(c[k]||0)+val(r);});
    const tot=Object.values(c).reduce((x,y)=>x+Math.max(0,y),0)||1;
    out+=`<div class="card"><b>${T('توزيع المصروف')}</b>${Object.entries(c).sort((x,y)=>y[1]-x[1]).map(([k,v])=>`${line(h(k)+' · '+Math.round(v/tot*100)+'%',v)}<div class="two"><i class="re" style="width:${Math.max(0,v/tot*100)}%"></i></div>`).join('')}</div>`;
    if(key.length<7){ const g2={}; all.filter(r=>!key||r.day<=key+'~').forEach(r=>(g2[r.day.slice(0,7)]=g2[r.day.slice(0,7)]||[]).push(r));
      const m=Object.keys(g2).sort().slice(-12).map(k=>[k,totals(g2[k]).exp]), mx=Math.max(1,...m.map(x=>x[1]));
      out+=`<div class="card"><b>${T('اتجاه المصروف (12 شهرًا)')}</b><div class="trend">${m.map(([k,v])=>`<div><i style="height:${Math.max(0,v/mx*90)}px"></i>${k.slice(5)}</div>`).join('')}</div></div>`; }
  } else {
    out+=`<div class="card">${line('المصروف',t.exp)}<div class="dlist">${R.slice().sort(cmp).map(r=>`<div class="item di" data-id="${r.id}" data-src="${r.src}" onclick="startEdit(${r.id})"><span class="drag" onclick="event.stopPropagation()">☰</span><div style="flex:1">${h(r.op)} · ${h(r.prec)}<small>${h(r.src)} · ${h(r.obs)}</small></div><div class="num ${r.inc>0?'pos':''}">${fmt(r.inc||r.out)}</div></div>`).join('')}</div></div>`;
  }
  if(!key) out+=extras(all);
  $('drill').innerHTML=out;
}
function extras(all){
  const group=op=>{const g={}; all.filter(r=>r.op===op).sort((a,b)=>a.day.localeCompare(b.day)||a.id-b.id).forEach(r=>{const n=(r.prec||r.obs||'?').trim(), k=n.toUpperCase(), x=g[k]=g[k]||{n,bal:0,buy:0,sell:0,since:''}, v=val(r); if(Math.abs(x.bal)<0.01&&v) x.since=r.day; x.bal+=v; if(v>0) x.buy+=v; else x.sell-=v;}); return Object.values(g);};
  const loans=group('Lent').filter(x=>Math.abs(x.bal)>=1).sort((a,b)=>b.bal-a.bal);
  return `<div class="card"><b>${T('السلف حسب الشخص')}</b>${loans.map(x=>`<div class="item"><div>${h(x.n)}<small>${T('منذ')} ${x.since} · ${T('أعطيت')} ${fmt(x.buy)} · ${T('رجع')} ${fmt(x.sell)}</small></div><div class="num ${x.bal<0?'neg':''}">${fmt(x.bal)}</div></div>`).join('')}</div>
  <div class="card"><b>${T('الممتلكات')}</b>${group('Investment').map(x=>`<div class="item"><div>${h(x.n)}<small>${T('الشراء')} ${fmt(x.buy)}${x.sell?' · '+T('البيع')+' '+fmt(x.sell)+' · '+T('الفرق')+' '+fmt(x.sell-x.buy):''}</small></div></div>`).join('')}</div>`;
}
function pocketMonth(month){
  const cur = month || new Date().toLocaleDateString('en-CA').slice(0,7);
  const by={};
  ROWS.forEach(r=>{ if(r.src!=='COUNT'||!r.day) return; const k=r.day.slice(0,7); (by[k]=by[k]||[]).push(r); });
  const months=[...new Set([...Object.keys(by),cur])].sort().filter(k=>k<=cur);
  let close=0, res=null;
  for(const k of months){
    const R=by[k]||[];
    const rec=R.filter(r=>r.op==='POCKET'&&r.prec==='Remain'&&(r.out||r.inc)>0).sort((a,b)=>a.day.localeCompare(b.day)||a.id-b.id)[0];
    const open = rec ? (rec.out||rec.inc) : close;
    const added = R.filter(r=>r.op==='POCKET'&&r.prec!=='Remain').reduce((a,r)=>a+(r.out||r.inc||0),0);
    const spent = R.filter(isExp).reduce((a,r)=>a+(r.out||0)-(r.inc||0),0);
    close = Math.round((open+added-spent)*100)/100;
    res={month:k,open,added,spent,left:close};
  }
  return res;
}
function bankBalance(adj){
  const base = adj ? adj.value : 0, after = adj ? adj.afterId : 0;
  return base + ROWS.filter(r=>r.src==='BANK'&&(r.op==='Salary'||r.op==='Withdraw')&&r.id>after).reduce((a,r)=>{
    if(r.op==='Salary') return a+(r.inc||r.out||0);
    if(r.op==='Withdraw') return a+(r.inc||0)-(r.out||0);
    return a+(r.inc||0)-(r.out||0);
  },0);
}
async function renderBalances(){
  const ri=pocketMonth(), home=selfBalance(await getMeta('selfAdj')), bank=bankBalance(await getMeta('bankAdj'));
  $('bPocket').textContent = fmt(ri.left);
  $('bHome').textContent = fmt(home);
  $('bBank').textContent = $('bankBal').textContent = fmt(bank);
}
async function renderSet(){
  await renderBalances();
  $('selfBal').textContent = fmt(selfBalance(await getMeta('selfAdj')))+' دج';
  const ri = pocketMonth();
  $('remainBal').textContent = fmt(ri.left)+' دج';
  $('remainBal').className = 'big '+(ri.left<0?'neg':'pos');
  $('remainNote').textContent = (LANG==='en'?'Opening ':'أول الشهر ')+fmt(ri.open)+' + '+fmt(ri.added)+' − '+fmt(ri.spent);
}
$('lostBtn').onclick = async () => {
  const v=parseFloat($('realPocket').value); if(isNaN(v)) return;
  const diff=Math.round((pocketMonth().left-v)*100)/100;
  if(!diff){ $('realPocket').value=''; return; }
  if(!confirm((LANG==='en'?'Add a LOST entry of ':'إضافة مدخل LOST بمبلغ ')+fmt(diff)+'?')) return;
  await addRow({day:new Date().toLocaleDateString('en-CA'),src:'COUNT',op:'OTHER',prec:'LOST',inc:0,out:diff,obs:T('الرصيد الفعلي')+': '+v});
  $('realPocket').value=''; await reload(); autoBackup(); renderAll();
};
$('bankAdjBtn').onclick = async () => {
  const real=parseFloat($('bankAdj').value); if(isNaN(real)) return;
  const diff=Math.round((real-bankBalance(await getMeta('bankAdj')))*100)/100;
  if(!diff){ alert(T('الرصيد مطابق')); return; }
  if(!confirm(T('تسجيل الفرق كرسوم بنكية؟')+' '+fmt(diff))) return;
  await addRow({day:new Date().toLocaleDateString('en-CA'),src:'BANK',op:'Withdraw',prec:'Expenses',inc:diff,out:0,obs:T('مطابقة البنك')});
  $('bankAdj').value=''; await reload(); autoBackup(); renderSet();
};
$('selfAdjBtn').onclick = async () => {
  const v=parseFloat($('selfAdj').value); if(isNaN(v)) return;
  const maxId = ROWS.reduce((a,r)=>Math.max(a,r.id),0);
  await setMeta('selfAdj',{value:v,afterId:maxId}); $('selfAdj').value=''; renderSet(); selfHint(); autoBackup();
};
const esc = s => '"'+String(s??'').replace(/"/g,'""')+'"';
$('expBtn').onclick = () => {
  if(window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.Filesystem){ autoBackup(); return; }
  const head='DAY,SOURCE,OPERATION,Precision,INCOME,OUTCOME,OBS.';
  const lines = ROWS.slice().sort((a,b)=>a.day.localeCompare(b.day)).map(r=>[r.day,r.src,r.op,r.prec,r.inc||'',r.out||'',r.obs].map(esc).join(','));
  const blob = new Blob(['\ufeff'+head+'\n'+lines.join('\n')],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='expenses_'+new Date().toISOString().slice(0,10)+'.csv'; a.click();
};
$('impBtn').onclick = () => $('impFile').click();
function parseCSV(t){
  const out=[]; let row=[],cur='',q=false;
  for(let i=0;i<t.length;i++){const c=t[i];
    if(q){ if(c==='"'&&t[i+1]==='"'){cur+='"';i++;} else if(c==='"') q=false; else cur+=c; }
    else if(c==='"') q=true; else if(c===','){row.push(cur);cur='';}
    else if(c==='\n'||c==='\r'){ if(c==='\r'&&t[i+1]==='\n') i++; row.push(cur);cur=''; if(row.length>1||row[0]) out.push(row); row=[]; }
    else cur+=c;
  }
  if(cur||row.length){row.push(cur);out.push(row);} return out;
}
function isoDate(v){
  v=(v||'').trim();
  let m=v.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/);
  if(m) return m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0');
  m=v.match(/^(\d{4})[\/.-](\d{1,2})[\/.-](\d{1,2})/);
  return m ? m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0') : v;
}
const num = v => { v=(v||'').replace(/\s/g,''); v=/,\d{1,2}$/.test(v)?v.replace(/\./g,'').replace(',','.'):v.replace(/,/g,''); return parseFloat(v)||0; };
$('impFile').onchange = async e => {
  const f=e.target.files[0]; if(!f) return;
  const buf=await f.arrayBuffer(); let t;
  try{ t=new TextDecoder('utf-8',{fatal:true}).decode(buf); }catch(x){ t=new TextDecoder('windows-1256').decode(buf); }
  const rs=parseCSV(t.replace(/^\ufeff/,'')).slice(1).filter(a=>a.some(v=>v.trim()));
  if(!confirm('سيُستبدل كل ما في التطبيق بـ '+rs.length+' سطر. متأكد؟')) return;
  await new Promise(r=>{const q=tx('rows','readwrite').clear(); q.onsuccess=r;});
  await new Promise(r=>{const tt=db.transaction('rows','readwrite'),s=tt.objectStore('rows');
    const rank=[]; rs.map((a,i)=>({i,day:isoDate(a[0]),src:a[1],n:parseInt(a[7])||i})).sort(cmp2).forEach((x,k)=>rank[x.i]=k+1);
    rs.forEach((a,i)=>s.add({seq:rank[i],chq:(a[8]||'').trim(),day:isoDate(a[0]),src:a[1],op:a[2],prec:a[3],inc:num(a[4]),out:num(a[5]),obs:a[6]||''})); tt.oncomplete=r;});
  await reload(); await normalize();
  const mx = ROWS.reduce((a,r)=>Math.max(a,r.id),0);
  for (const k of ['selfAdj','bankAdj']){ const a=await getMeta(k); if(a) await setMeta(k,{value:a.value,afterId:mx}); }
  $('dbNote').textContent='تم الاستيراد: '+rs.length+' سطر'; renderAll(); autoBackup();
};

document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('nav button').forEach(x=>x.classList.remove('on')); b.classList.add('on');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('on')); $(b.dataset.p).classList.add('on');
  $('ttl').textContent = T({'p-add':'مصروفاتي','p-sum':'ملخص الشهر','p-find':'بحث','p-stat':'الإحصاء','p-set':'الإعدادات'}[b.dataset.p]);
  if(b.dataset.p==='p-sum') renderSummary(); if(b.dataset.p==='p-set'){ renderSet(); $('bCat').innerHTML=[...new Set(ROWS.filter(isCons).map(r=>r.op))].sort().map(o=>`<option>${h(o)}</option>`).join(''); } if(b.dataset.p==='p-find'){ refreshQ(); renderFind(); } if(b.dataset.p==='p-stat') renderStat();
});
function renderAll(){ renderRecent(); renderSummary(); renderSet(); }

/* ===== النسخة الاحتياطية التلقائية (Documents/masrofati-backup.csv) ===== */
const BACKUP_FILE = 'masrofati/masrofati.csv';
function buildCSV(){
  const head='DAY,SOURCE,OPERATION,Precision,INCOME,OUTCOME,OBS.,N,CHEQUE';
  const lines = ROWS.slice().sort(cmp).map((r,i)=>[r.day,r.src,r.op,r.prec,r.inc||'',r.out||'',r.obs,i+1,r.chq||''].map(esc).join(','));
  return '\ufeff'+head+'\n'+lines.join('\n');
}
let backupBusy=false, backupAgain=false;
async function autoBackup(){
  const FS = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.Filesystem;
  if(!FS) return;
  if(backupBusy){ backupAgain=true; return; }
  backupBusy=true;
  try{
    await FS.writeFile({path:bkPath('masrofaty.csv'), data:buildCSV(), directory:bkDir(), encoding:'utf8', recursive:true});
    const n=$('dbNote'); if(n) n.textContent='آخر نسخة احتياطية: '+new Date().toLocaleString('en-GB');
  }catch(e){
    const n=$('dbNote'); if(n) n.textContent='تعذّرت النسخة الاحتياطية: '+(e.message||e);
  }
  backupBusy=false;
  if(backupAgain){ backupAgain=false; autoBackup(); }
}
document.addEventListener('visibilitychange',()=>{ if(document.hidden) autoBackup(); });
if(window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.App){
  Capacitor.Plugins.App.addListener('pause', autoBackup);
  Capacitor.Plugins.App.addListener('backButton', async ()=>{
    const pad=document.getElementById('pad'), home=document.querySelector('nav button[data-p="p-add"]');
    if(pad.classList.contains('on')) return pad.classList.remove('on');
    if(editId!==null) return endEdit();
    if(!document.getElementById('p-sum').classList.contains('on')){ if(!document.getElementById('p-add').classList.contains('on')) return home.click(); }
    else if(path.length) return go(path[path.length-2]||'');
    else return home.click();
    await autoBackup(); Capacitor.Plugins.App.exitApp();
  });
}


const isExp=r=>!NONEXP.includes(r.op)||(r.src==='COUNT'&&r.op==='Lent')||isFee(r);
const isFee=r=>r.src==='BANK'&&r.op==='Withdraw'&&r.prec==='Expenses';
const bk=r=>r.src==='BANK'?0:1;
const cmp=(a,b)=>(a.day||'').localeCompare(b.day||'')||bk(a)-bk(b)||(a.seq??a.id)-(b.seq??b.id);
const cmp2=(a,b)=>a.day.localeCompare(b.day)||bk(a)-bk(b)||a.n-b.n;
const calc=v=>Math.round(((String(v).match(/[+-]?[\d.]+/g)||[]).reduce((a,t)=>a+(parseFloat(t)||0),0))*100)/100;
function amounts(sr,op,k,a){
  if(op==='Withdraw') return {inc:k==='out'?-a:a,out:0};
  if(k==='in'&&sr==='BANK'&&['Lent','Saving','Investment'].includes(op)) return {inc:0,out:-a};
  return {inc:k==='in'?a:0,out:k==='out'?a:0};
}
async function normalize(){
  let n=0;
  for(const r of ROWS){
    if(r.src==='BANK'&&r.op==='POCKET'&&r.prec==='SELF'){ r.prec='BOX'; await putRow(r); n++; }
    if(r.op==='Withdraw'&&r.out>0&&!r.inc){ r.inc=-r.out; r.out=0; }
    else if(r.src==='BANK'&&['Lent','Saving','Investment'].includes(r.op)&&r.inc>0&&!r.out){ r.out=-r.inc; r.inc=0; }
    else continue;
    await putRow(r); n++;
  }
  for(const r of ROWS.filter(isFee)){ const x=ROWS.find(y=>y.link===r.id&&y.op==='POCKET'); if(x){ await delRow(x.id); n++; } }
  if(n) await reload();
}
const store=(k,v)=>{try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v);}catch(e){return null;}};
function initExtras(){
  const L=CATS.BANK.Withdraw; if(L&&!L.includes('Expenses')) L.push('Expenses');
  let busy=false; const doSave=$('saveBtn').onclick;
  $('saveBtn').onclick=async()=>{ if(busy) return; busy=true; $('saveBtn').disabled=true; try{ await doSave(); } finally{ busy=false; $('saveBtn').disabled=false; } };
  $('shareBtn').onclick=async()=>{ const P=(window.Capacitor&&Capacitor.Plugins)||{};
    if(!P.Share||!P.Filesystem){ $('dbNote').textContent=T('المشاركة غير متاحة هنا'); return; }
    try{ store('lastCopy',Date.now()); const f=await P.Filesystem.writeFile({path:'masrofati.csv',data:buildCSV(),directory:'CACHE',encoding:'utf8'}); await P.Share.share({title:'masrofati.csv',files:[f.uri]}); }catch(e){ $('dbNote').textContent=e.message||e; } };
  const App=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;
  if(App) App.addListener('backButton',()=>{
    if($('pad').classList.contains('on')) return $('pad').classList.remove('on');
    if(!$('p-add').classList.contains('on')||editId!==null){ endEdit(); document.querySelector('nav button[data-p="p-add"]').click(); return; }
    App.exitApp(); });
  '1 2 3 4 5 6 7 8 9 0 . + - = ⌫'.split(' ').forEach(k=>{const b=document.createElement('button'); b.textContent=k;
    b.onclick=()=>{const f=$('fAmt'); if(k==='='){ f.value=Math.abs(calc(f.value))||''; $('pad').classList.remove('on'); } else f.value=k==='⌫'?f.value.slice(0,-1):f.value+k;}; $('pad').appendChild(b);});
  $('fAmt').onclick=()=>$('pad').classList.toggle('on');
  const step=d=>{const L=ROWS.slice().sort(cmp); let i=editId===null?L.length:L.findIndex(r=>r.id===editId); i+=d; if(i<0) return; if(i>=L.length) return endEdit(); startEdit(L[i].id);};
  $('prevE').onclick=()=>step(-1); $('nextE').onclick=()=>step(1);
  $('fab').onclick=()=>{ endEdit(); document.querySelector('nav button[data-p="p-add"]').click(); window.scrollTo(0,0); $('pad').classList.add('on'); };
  const mq=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
  const theme=()=>{const v=$('theme').value; document.documentElement.classList.toggle('dark',v==='dark'||(v==='auto'&&!!mq&&mq.matches));};
  const skin=v=>{document.documentElement.dataset.skin=v; $('skin').value=v;}; skin(store('skin')||''); $('skin').onchange=()=>{store('skin',$('skin').value); skin($('skin').value);};
  $('theme').value=store('theme')||'auto'; $('theme').onchange=()=>{store('theme',$('theme').value);theme();}; if(mq&&mq.addEventListener) mq.addEventListener('change',theme); theme();
  let z=parseFloat(store('zoom'))||1; const zoom=d=>{z=Math.min(1.4,Math.max(.8,Math.round((z+d)*10)/10)); document.body.style.zoom=z; store('zoom',z);};
  zoom(0); $('fMinus').onclick=()=>zoom(-.1); $('fPlus').onclick=()=>zoom(.1);
  $('qOp').innerHTML=`<option value="">${T('الكل')}</option>`+[...new Set(ROWS.map(r=>r.op))].sort().map(o=>`<option>${h(o)}</option>`).join('');
  const fillQ=()=>{const op=$('qOp').value; $('qPrec').innerHTML=`<option value="">${T('الكل')}</option>`+[...new Set(ROWS.filter(r=>(!$('qSrc').value||r.src===$('qSrc').value)&&(!op||r.op===op)).map(r=>r.prec).filter(Boolean))].sort().map(v=>`<option>${h(v)}</option>`).join(''); $('qPrec').disabled=!op;};
  window.refreshQ=()=>{const o=$('qOp').value, p=$('qPrec').value; $('qOp').innerHTML=`<option value="">${T('الكل')}</option>`+[...new Set(ROWS.filter(r=>!$('qSrc').value||r.src===$('qSrc').value).map(r=>r.op).filter(Boolean))].sort().map(x=>`<option>${h(x)}</option>`).join(''); $('qOp').value=o; fillQ(); $('qPrec').value=p;};
  refreshQ(); $('qText').oninput=renderFind; $('qPrec').onchange=renderFind; $('qOp').onchange=()=>{fillQ(); renderFind();};
  $('recBtn').onclick=async()=>{const a=Math.abs(calc($('fAmt').value)); if(!a){$('saveNote').textContent=T('اكتب المبلغ');return;}
    const L=(await getMeta('rec'))||[], d=$('fDay').value;
    L.push({id:Date.now(),src,op:$('fOp').value,prec:$('fPrec').value,kind,amt:a,obs:$('fObs').value,dom:+d.slice(8),last:d.slice(0,7)});
    await setMeta('rec',L); $('saveNote').textContent=T('أضيفت إلى المتكررة، احفظها أيضًا إن لم تكن مسجّلة'); renderRec();};
  renderRec();
}
async function addFee(b){ const f=Math.abs(parseFloat($('fFee').value)||0); $('fFee').value='';
  if(!f||b.op!=='Withdraw'||b.prec==='Expenses') return;
  await addRow({day:b.day,src:'BANK',op:'Withdraw',prec:'Expenses',inc:-f,out:0,obs:''}); await reload(); autoBackup(); renderRecent(); }
const isCons=r=>r.src==='COUNT'&&r.op&&isExp(r);
const sumCons=k=>ROWS.filter(r=>isCons(r)&&r.day.startsWith(k)).reduce((a,r)=>a+val(r),0);
let stLen=7, stKey=new Date().toLocaleDateString('en-CA').slice(0,7), stCat='', budgets={};
const shift=(k,d)=>{ if(k.length===4) return String(+k+d); const x=new Date(Date.UTC(+k.slice(0,4),+k.slice(5)-1+d,1)); return x.toISOString().slice(0,7); };
const bar=(v,mx)=>`<div class="two"><i class="re" style="width:${Math.max(0,Math.min(100,v/mx*100))}%"></i></div>`;
function renderStat(){
  const k=stKey.slice(0,stLen), R=ROWS.filter(r=>isCons(r)&&r.day.startsWith(k)), tot=sumCons(k), days=new Set(R.filter(val).map(r=>r.day)).size;
  const pct=p=>{const v=sumCons(p); return v>0?`${tot>=v?'+':''}${Math.round((tot-v)/v*100)}%`:'—';};
  const g={}; R.forEach(r=>{const key=stCat?(r.op===stCat?r.prec||'—':null):r.op; if(key!==null) g[key]=(g[key]||0)+val(r);});
  const list=Object.entries(g).sort((a,b)=>b[1]-a[1]), mx=Math.max(1,...list.map(x=>x[1]));
  let out=`<div class="card"><b>${k?label(k):T('كل الفترة')}</b><div class="big">${fmt(tot)}</div>${line('متوسط المصروف اليومي',days?tot/days:0)}
    ${stLen?`<div class="row"><span>${T('مقارنة بالفترة السابقة')}</span><span class="num">${pct(shift(k,-1))}</span></div>`:''}${stLen===7?`<div class="row"><span>${T('مقارنة بالعام الماضي')}</span><span class="num">${pct((+k.slice(0,4)-1)+k.slice(4))}</span></div>`:''}</div>`;
  out+=`<div class="card"><b>${stCat?h(stCat)+' ✕':T('الأبواب')}</b>${list.map(([n,v])=>{const lim=stLen===7&&!stCat&&budgets[n];
    return `<div data-c="${h(n)}">${line(h(n)+' · '+Math.round(v/(tot||1)*100)+'%'+(lim&&v>=lim*.8?' ⚠️ '+Math.round(v/lim*100)+'%':''),v)}${bar(v,mx)}</div>`;}).join('')}</div>`;
  const parts=!stLen?[...new Set(ROWS.filter(isCons).map(r=>r.day.slice(0,4)))].sort():stLen===4?[...Array(12)].map((_,i)=>k+'-'+String(i+1).padStart(2,'0')):[...Array(new Date(+k.slice(0,4),+k.slice(5),0).getDate())].map((_,i)=>k+'-'+String(i+1).padStart(2,'0'));
  const vals=parts.map(sumCons), top=Math.max(1,...vals);
  out+=`<div class="card"><div class="trend">${vals.map((v,i)=>`<div><i style="height:${Math.max(0,v/top*90)}px"></i>${!stLen?(i%3===0?parts[i].slice(2):''):stLen===4||i%5===0?i+1:''}</div>`).join('')}</div></div>`;
  $('stOut').innerHTML=out;
  $('stOut').querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>{ if(!stCat){stCat=e.dataset.c; renderStat();} });
  const head=$('stOut').querySelectorAll('.card b')[1]; if(head&&stCat) head.onclick=()=>{stCat=''; renderStat();};
}
function warnBudget(b){ const lim=b.src==='COUNT'&&budgets[b.op]; if(!lim) return; const m=b.day.slice(0,7);
  const v=ROWS.filter(r=>isCons(r)&&r.op===b.op&&r.day.startsWith(m)).reduce((a,r)=>a+val(r),0); if(v>=lim*.8) alert(T('تنبيه الميزانية')+': '+b.op+' '+Math.round(v/lim*100)+'%'); }
const pinHash=v=>[...('mz'+v)].reduce((a,c)=>(a*131+c.charCodeAt(0))%2147483647,7)+'';
function lockScreen(){ const saved=store('pin'); if(!saved||document.querySelector('.lock')) return;
  const d=document.createElement('div'); d.className='lock'; d.style.cssText='position:fixed;inset:0;z-index:40;background:#0f4f49;padding:30vh 24px';
  d.innerHTML='<input type="password" inputmode="numeric" maxlength="6" placeholder="PIN" style="text-align:center;font-size:28px">';
  d.firstChild.oninput=e=>{ const v=e.target.value; if(v.length<6) return; if(pinHash(v)===saved) d.remove(); else e.target.value=''; }; document.body.appendChild(d); }
async function initMore(){
  budgets=(await getMeta('budget'))||{};
  const list=()=>{$('bList').innerHTML=Object.entries(budgets).map(([k,v])=>line(h(k),v)).join('');};
  $('bCat').innerHTML=[...new Set(ROWS.filter(isCons).map(r=>r.op))].sort().map(o=>`<option>${h(o)}</option>`).join(''); list();
  $('bSave').onclick=async()=>{const k=$('bCat').value,v=parseFloat($('bAmt').value)||0; if(!k) return; if(v>0) budgets[k]=v; else delete budgets[k]; await setMeta('budget',budgets); $('bAmt').value=''; list();};
  $('stPrev').onclick=()=>{ if(!stLen) return;stKey=shift(stKey.slice(0,stLen),-1)+stKey.slice(stLen); stCat=''; renderStat();};
  $('stNext').onclick=()=>{ if(!stLen) return;stKey=shift(stKey.slice(0,stLen),1)+stKey.slice(stLen); stCat=''; renderStat();};
  $('stMode').onclick=()=>{stLen=stLen===7?4:stLen===4?0:7; if(stKey.length<7) stKey+='-01'; stCat=''; renderStat();};
  $('pinBtn').onclick=()=>{ if(store('pin')){ if(confirm(T('إزالة الرمز؟'))) store('pin',''); return; }
    const a=prompt(T('رمز جديد من 6 أرقام'))||''; if(!/^\d{6}$/.test(a)||prompt(T('أعد كتابة الرمز'))!==a){ if(a) alert(T('لم يُحفظ الرمز')); return; } store('pin',pinHash(a)); };
  lockScreen(); document.addEventListener('visibilitychange',()=>{ if(document.hidden) lockScreen(); });
  if(Date.now()-(+store('lastCopy')||0)>7*864e5) $('remind').innerHTML=`<div class="card">${T('مر أسبوع دون نسخة خارج الهاتف: الإعدادات ← حفظ نسخة إلى…')}</div>`;
}

const bkDir=()=>store('bkDir')||'DOCUMENTS';
const bkPath=f=>(bkDir()==='EXTERNAL_STORAGE'?'Download/':'')+(store('bkName')||'masrofati')+'/'+f;
function kmFills(){return ROWS.filter(r=>r.prec==='Fuel'&&/^\d+ km/.test(r.obs||'')).sort(cmp).map(r=>({km:parseInt(r.obs),cost:val(r)}));}
function kmInfo(){ const on=$('fPrec').value==='Fuel'; $('kmBox').style.display=on?'block':'none'; if(!on) return;
  const f=kmFills(), a=f[f.length-2], b=f[f.length-1];
  $('kmNote').textContent=!b?'':T('آخر عداد')+': '+b.km+(a&&b.km>a.km?' · '+T('المسافة')+': '+(b.km-a.km)+' km · '+(a.cost/(b.km-a.km)).toFixed(2)+' DZD/km':''); }
function applyDetails(d){ for(const [k,x] of Object.entries(d)){ const [sr,op]=k.split('|'); const c=CATS[sr]=CATS[sr]||{};
  c[op]=(c[op]||[]).filter(v=>!x.hide.includes(v)); x.add.forEach(v=>{if(!c[op].includes(v)) c[op].push(v);}); } }
async function fullData(){ const meta={}; for(const k of ['selfAdj','bankAdj','budget','rec','details']){const v=await getMeta(k); if(v) meta[k]=v;}
  const local={}; ['lang','theme','skin','zoom','bkDir','bkName'].forEach(k=>{const v=store(k); if(v) local[k]=v;});
  return JSON.stringify({app:'masrofati',rows:ROWS,meta,local}); }
async function initExtra2(){
  let det=(await getMeta('details'))||{}; applyDetails(det); fillPrec();
  const dKeys=()=>Object.entries(CATS).flatMap(([sr,o])=>Object.keys(o).map(op=>sr+'|'+op));
  const dFill=()=>{const [sr,op]=$('dOp').value.split('|'); $('dPrec').innerHTML=((CATS[sr]||{})[op]||[]).map(v=>`<option>${h(v)}</option>`).join('');};
  $('dOp').innerHTML=dKeys().map(k=>`<option value="${h(k)}">${h(k.replace('|',' · '))}</option>`).join(''); dFill(); $('dOp').onchange=dFill;
  const edit=async(v,add)=>{ if(!v) return; const k=$('dOp').value, x=det[k]=det[k]||{add:[],hide:[]};
    x.add=x.add.filter(y=>y!==v); x.hide=x.hide.filter(y=>y!==v); (add?x.add:x.hide).push(v); await setMeta('details',det); applyDetails(det); dFill(); fillPrec(); };
  $('dAdd').onclick=()=>{edit($('dNew').value.trim(),true); $('dNew').value='';};
  $('dDel').onclick=()=>{ if($('dPrec').value&&confirm(T('حذف التفصيل')+' '+$('dPrec').value+'?')) edit($('dPrec').value,false); };
  $('fPrec').addEventListener('change',kmInfo); $('fOp').addEventListener('change',kmInfo);
  const notes=()=>{const L=[...new Set(ROWS.filter(r=>r.op===$('fOp').value&&r.obs).reverse().map(r=>r.obs))].slice(0,30); $('notes').innerHTML=L.map(v=>`<option value="${h(v)}">`).join('');};
  $('fObs').addEventListener('focus',notes);
  $('qSrc').onchange=()=>{$('qOp').value=''; refreshQ(); renderFind();};
  let timer; const del=$('delBtn').onclick;
  $('delBtn').onclick=async()=>{ const r=ROWS.find(x=>x.id===editId); if(!r) return; const gone=[r,pairOf(r)].filter(Boolean).map(x=>({...x}));
    await del(); if(ROWS.some(x=>x.id===r.id)) return;
    const u=$('undo'); u.style.display='flex'; u.innerHTML=`<span>${T('تم الحذف')}</span><button>${T('تراجع')}</button>`; clearTimeout(timer); timer=setTimeout(()=>u.style.display='none',6000);
    u.querySelector('button').onclick=async()=>{u.style.display='none'; for(const x of gone) await putRow(x); await reload(); autoBackup(); renderAll();}; };
  const notesT=[2000,1000,500,200,100,50,20,10,5];
  $('cash').innerHTML=notesT.map(n=>`<div class="row"><span>${n}</span><input type="number" min="0" inputmode="numeric" data-n="${n}" style="width:90px"></div>`).join('');
  $('cash').oninput=async()=>{const t=[...$('cash').querySelectorAll('input')].reduce((a,i)=>a+i.dataset.n*(+i.value||0),0); $('cashSum').textContent=fmt(t); $('cashDiff').textContent=fmt(t-selfBalance(await getMeta('selfAdj')));};
  $('bkDir').value=bkDir(); $('bkName').value=store('bkName')||'masrofati';
  $('bkSave').onclick=async()=>{ store('bkDir',$('bkDir').value); store('bkName',$('bkName').value.replace(/[\\/:*?"<>|.]/g,'').trim()||'masrofati'); $('bkName').value=store('bkName'); await autoBackup(); alert(T('تم حفظ المجلد')); };
  $('fullBtn').onclick=async()=>{ const data=await fullData(), P=(window.Capacitor&&Capacitor.Plugins)||{};
    try{ if(P.Filesystem){ const o={path:'masrofati-full.json',data,directory:'CACHE',encoding:'utf8'}; const f=await P.Filesystem.writeFile(o);
        await P.Filesystem.writeFile({...o,path:bkPath(o.path),directory:bkDir(),recursive:true}); store('lastCopy',Date.now()); await P.Share.share({files:[f.uri]}); }
      else { const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([data])); a.download='masrofati-full.json'; a.click(); } }catch(e){ alert(e.message||e); } };
  $('fullFile').onchange=async e=>{ const f=e.target.files[0]; e.target.value=''; if(!f) return; let d; try{d=JSON.parse(await f.text());}catch(x){}
    if(!d||d.app!=='masrofati'||!Array.isArray(d.rows)){ alert(T('ملف غير صالح')); return; }
    if(!confirm(T('سيُستبدل كل ما في التطبيق. متأكد؟'))) return;
    await new Promise(r=>{const q=tx('rows','readwrite').clear(); q.onsuccess=r;});
    for(const r of d.rows) await putRow(r);
    for(const k of ['selfAdj','bankAdj','budget','rec','details']) await setMeta(k,d.meta[k]||null);
    Object.entries(d.local||{}).forEach(([k,v])=>store(k,v)); location.reload(); };
  const nav=document.querySelector('nav'), tabs=[...nav.querySelectorAll('button')];
  const centre=()=>{const b=nav.querySelector('.on'); if(b&&b.scrollIntoView) b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});};
  tabs.forEach(b=>b.addEventListener('click',centre)); centre();
  let x0=null,y0=0;
  document.addEventListener('touchstart',e=>{ x0=e.target.closest('nav,input,select,.drag,.trend,.pad,.modal,.lock')?null:e.touches[0].clientX; y0=e.touches[0].clientY; },{passive:true});
  document.addEventListener('touchend',e=>{ if(x0===null) return; const dx=e.changedTouches[0].clientX-x0, dy=e.changedTouches[0].clientY-y0; x0=null;
    if(Math.abs(dx)<80||Math.abs(dy)>50) return; const dir=document.documentElement.dir==='rtl'?-1:1, i=tabs.findIndex(b=>b.classList.contains('on'))+(dx<0?dir:-dir);
    if(tabs[i]) tabs[i].click(); },{passive:true});
  translate();
}
function renderFind(){
  const sr=$('qSrc').value, q=$('qText').value.trim().toLowerCase(), op=$('qOp').value, pr=$('qPrec').value;
  const R=ROWS.filter(r=>(!sr||r.src===sr)&&(!op||r.op===op)&&(!pr||r.prec===pr)&&(!q||(String(r.obs||'')+' '+(r.chq||'')).toLowerCase().includes(q))).sort(cmp).reverse();
  $('qOut').innerHTML=line('عدد العمليات',R.length)+line('مجموع المصروف',R.reduce((a,r)=>a+(r.out||0),0))+line('مجموع الدخل',R.reduce((a,r)=>a+(r.inc||0),0))+
    R.slice(0,200).map(r=>`<div class="item" onclick="startEdit(${r.id})"><div>${h(r.op)} · ${h(r.prec)}<small>${r.day} · ${h(r.src)} · ${h(r.obs)} ${h(r.chq)}</small></div><div class="num">${fmt(r.inc||r.out)}</div></div>`).join('');
}
let dueNow=null;
async function renderRec(){
  const L=(await getMeta('rec'))||[], today=new Date().toLocaleDateString('en-CA');
  const due=L.filter(x=>x.last<today.slice(0,7)&&+today.slice(8)>=Math.min(x.dom,28));
  $('due').innerHTML=due.map(x=>`<div class="card">${T('مستحقة')}: ${h(x.op)} · ${h(x.prec)} · ${fmt(x.amt)}<button class="btn" data-due="${x.id}">${T('مراجعة وتأكيد')}</button></div>`).join('');
  $('due').querySelectorAll('[data-due]').forEach(b=>b.onclick=()=>{const x=L.find(y=>y.id==b.dataset.due); endEdit(); dueNow=x.id; $('fDay').value=today;
    document.querySelector(`#fSrc [data-v="${x.src}"]`).click(); $('fOp').value=x.op; fillPrec(); $('fPrec').value=x.prec; document.querySelector(`#fKind [data-v="${x.kind}"]`).click(); $('fAmt').value=x.amt; $('fObs').value=x.obs;});
  $('recList').innerHTML=L.map(x=>`<div class="row"><span>${h(x.op)} · ${h(x.prec)} · ${fmt(x.amt)}</span><button class="small" data-del="${x.id}">✕</button></div>`).join('');
  $('recList').querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{ if(!confirm(T('حذف العملية المتكررة؟'))) return; await setMeta('rec',L.filter(y=>y.id!=b.dataset.del)); renderRec(); });
}
async function doneDue(){ if(!dueNow) return; const L=(await getMeta('rec'))||[]; const x=L.find(y=>y.id===dueNow); if(x) x.last=$('fDay').value.slice(0,7); dueNow=null; await setMeta('rec',L); renderRec(); }
document.addEventListener('pointerdown',e=>{
  const handle=e.target.closest&&e.target.closest('.drag'); if(!handle) return;
  const el=handle.closest('.di'), items=[...el.parentNode.children].filter(x=>x.dataset.src===el.dataset.src);
  const from=items.indexOf(el), z=parseFloat(document.body.style.zoom)||1, rects=items.map(x=>x.getBoundingClientRect());
  const s0=window.scrollY, y0=e.clientY+s0, hgt=rects[from].height; let to=from, y=e.clientY;
  e.preventDefault(); el.classList.add('lift'); items.forEach(x=>x!==el&&x.classList.add('slide'));
  const stop=ev=>ev.preventDefault(); document.addEventListener('touchmove',stop,{passive:false});
  const paint=()=>{
    const low=rects[0].top-rects[from].top, high=rects[rects.length-1].bottom-rects[from].bottom;
    const dy=Math.max(low,Math.min(high,y+window.scrollY-y0)), mid=rects[from].top+hgt/2+dy;
    el.style.transform=`translateY(${dy/z}px)`; to=from;
    items.forEach((x,i)=>{ if(i===from) return; const c=rects[i].top+rects[i].height/2; let m=0;
      if(i>from&&mid>=c-1){m=-hgt; to=Math.max(to,i);} if(i<from&&mid<=c+1){m=hgt; to=Math.min(to,i);} x.style.transform=m?`translateY(${m/z}px)`:''; });
  };
  const timer=setInterval(()=>{ const d=y<90?-12:y>innerHeight-110?12:0; if(d){ window.scrollBy(0,d); paint(); } },30);
  const move=ev=>{ y=ev.clientY; paint(); };
  const end=async ev=>{
    clearInterval(timer); document.removeEventListener('pointermove',move); document.removeEventListener('pointerup',end); document.removeEventListener('pointercancel',end); document.removeEventListener('touchmove',stop);
    if(ev.type==='pointerup'&&to!==from){
      const rows=items.map(x=>ROWS.find(r=>r.id==x.dataset.id)), keys=rows.map(r=>r.seq??r.id).sort((a,b)=>a-b);
      rows.splice(to,0,rows.splice(from,1)[0]);
      for(let i=0;i<rows.length;i++){ rows[i].seq=keys[i]; await putRow(rows[i]); }
      await reload(); autoBackup();
    }
    renderSummary();
  };
  document.addEventListener('pointermove',move); document.addEventListener('pointerup',end); document.addEventListener('pointercancel',end);
});

setTimeout(()=>{const e=document.getElementById('splash'); if(e) e.remove();},5000);
(async()=>{
  $('fDay').value = new Date().toISOString().slice(0,10);
  db = await openDB(); await reload(); await normalize();
  const autoKind=()=>{ kind=$('fOp').value==='Salary'?'in':'out'; $('fKind').querySelectorAll('button').forEach(b=>b.classList.toggle('on', b.dataset.v===kind)); };
  $('fOp').addEventListener('change',autoKind); $('fSrc').addEventListener('click',autoKind);
  $('fAmt').addEventListener('keydown',e=>{ if(['e','E','+','-'].includes(e.key)) e.preventDefault(); });
  fillOps(); autoKind(); initExtras(); await initMore(); await initExtra2(); setTimeout(()=>$('splash')&&$('splash').remove(),900); translate(); renderAll(); autoBackup();
  $('langBtn').textContent = LANG==='en'?'العربية':'English';
  $('langBtn').onclick = ()=>setLang(LANG==='en'?'ar':'en');
  if(!LANG){
    const d=document.createElement('div');
    d.style.cssText='position:fixed;inset:0;background:#f1f5f4;z-index:20;padding:30vh 24px';
    d.innerHTML='<button class="btn">العربية</button><button class="btn alt">English</button>';
    d.children[0].onclick=()=>setLang('ar'); d.children[1].onclick=()=>setLang('en');
    document.body.appendChild(d);
  }
})();
