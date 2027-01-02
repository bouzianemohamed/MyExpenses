/* ===== Categories & constants ===== */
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
if (!CATS.BANK.Withdraw.includes('Expenses')) CATS.BANK.Withdraw.push('Expenses');

const NONEXP = ['POCKET','Lent','Withdraw','Salary','Saving','Investment'];
const PIN_GRACE_MS = 45000;
const PIN_MAX_FAILS = 5;
const PIN_COOLDOWN_MS = 30000;
const DENOMS = [2000, 1000, 500, 200, 100, 50, 20, 10, 5];
const MAX_DAILY_SNAPS = 7;

/* ===== Localization ===== */
const EN = {
  'عداد الكيلومتر':'Odometer (km)',
  'مجلد النسخة الاحتياطية':'Backup folder',
  'نسخة كاملة':'Full backup',
  'حفظ نسخة كاملة':'Save full backup',
  'استرجاع من ملف':'Restore from file',
  'استرجاع نسخة ما قبل الاستيراد':'Restore pre-import backup',
  'عدّ النقود':'Cash counter',
  'إخفاء عدّ النقود':'Hide cash counter',
  'استخدام المجموع':'Use total',
  'تم استخدام المجموع':'Total applied',
  'تصفير':'Clear',
  'المجموع':'Total',
  'الفرق عن الجيب':'Difference from pocket',
  'الفرق عن الحصالة':'Difference from money box',
  'تفاصيل العمليات':'Operation details',
  'حذف التفصيل':'Remove detail',
  'تفصيل جديد':'New detail',
  'إضافة':'Add',
  'شهر | سنة | الكل':'Month | Year | All',
  'كل الفترة':'All period',
  'الرصيد الفعلي':'Real cash',
  'آخر عداد':'Last reading',
  'المسافة':'Distance',
  'تراجع':'Undo',
  'تم حفظ المجلد':'Folder saved',
  'ملف غير صالح':'Not a valid backup file',
  'سيُستبدل كل ما في التطبيق. متأكد؟':'Everything in the app will be replaced. Continue?',
  'مدخرات الحصالة':'Money box savings',
  'رسوم السحب (اختياري)':'Withdrawal fee (optional)',
  'تأمين الدخول إلى التطبيق':'App lock',
  'تعيين أو إزالة الرمز (6 أرقام)':'Set or remove PIN (6 digits)',
  'الميزانية الشهرية':'Monthly budget',
  'الحد (0 للإزالة)':'Limit (0 to remove)',
  'حفظ الحد':'Save limit',
  'إحصاء':'Stats',
  'الإحصاء':'Statistics',
  'الرصيد مطابق':'The balance matches',
  'تسجيل الفرق كرسوم بنكية؟':'Record the difference as a bank fee?',
  'مطابقة البنك':'Bank reconciliation',
  'مطابقة: يُسجَّل الفرق كرسوم':'Reconcile: the difference is recorded as a fee',
  'مقارنة بالفترة السابقة':'Vs previous period',
  'مقارنة بالعام الماضي':'Vs same month last year',
  'الأبواب':'Categories',
  'تنبيه الميزانية':'Budget warning',
  'إزالة الرمز؟':'Remove the PIN?',
  'رمز جديد من 6 أرقام':'New 6-digit PIN',
  'أعد كتابة الرمز':'Repeat the PIN',
  'لم يُحفظ الرمز':'PIN not saved',
  'الرمزان غير متطابقين':'PINs do not match',
  'تم تعيين الرمز':'PIN saved',
  'تمت إزالة الرمز':'PIN removed',
  'أدخل رمز PIN':'Enter PIN',
  'رمز غير صحيح':'Wrong PIN',
  'تم القفل مؤقتًا. حاول بعد':'Temporarily locked. Try again in',
  'ثانية':'s',
  'مر أسبوع دون نسخة خارج الهاتف: الإعدادات ← حفظ نسخة إلى…':'No copy outside the phone for a week: Settings → Save a copy to…',
  'رقم الشيك':'Cheque number',
  'شيك ملغى (Barré)':'Cancelled cheque (Barré)',
  'حفظ نسخة إلى…':'Save a copy to…',
  'المشاركة غير متاحة هنا':'Sharing is not available here',
  '— عمولات البنك':'— Bank fees',
  'عمولات البنك':'Bank fees',
  'بحث':'Search',
  'ابحث في الملاحظات':'Search notes',
  'الكل':'All',
  'المظهر':'Appearance',
  'حسب الهاتف':'Follow phone',
  'نهاري':'Light',
  'ليلي':'Dark',
  'حجم الخط':'Text size',
  'العمليات المتكررة':'Recurring entries',
  'حفظ كعملية متكررة شهريًا':'Save as monthly recurring',
  '— الاستهلاك':'— Consumption',
  '— الممتلكات':'— Assets',
  'الجيب':'Pocket',
  'البنك':'Bank',
  'توزيع المصروف':'Spending shares',
  'اتجاه المصروف (12 شهرًا)':'Spending trend (12 months)',
  'اتجاه المصروف':'Spending trend',
  'اضغط على أي عمود لعرض المبلغ':'Tap any bar to see the amount',
  'عدد العمليات':'Entries',
  'مجموع المصروف':'Total out',
  'مجموع الدخل':'Total in',
  'مستحقة':'Due',
  'مراجعة وتأكيد':'Review and confirm',
  'حذف العملية المتكررة؟':'Delete this recurring entry?',
  'أضيفت إلى المتكررة، احفظها أيضًا إن لم تكن مسجّلة':'Added to recurring. Also save it if not yet recorded',
  'المال من / إلى':'Money from / to',
  'الحصالة (نقدًا)':'Money box (cash)',
  'حساب البنك':'Bank account',
  'كل السنوات':'All years',
  'الدخل':'Income',
  'الحاصل':'Result',
  'أين الحاصل':'Where it went',
  'المدخرات':'Savings',
  'الحصالة':'Money box',
  'الممتلكات':'Assets',
  'البنك والجيب':'Bank and pocket',
  'المصروف مقارنة بـ':'Spending vs',
  'متوسط المصروف اليومي':'Daily average',
  'السنوات':'Years',
  'الأشهر':'Months',
  'الأيام':'Days',
  'أكبر أبواب المصروف':'Top spending',
  'السلف حسب الشخص':'Loans by person',
  'إرجاع':'Returned',
  'منذ':'since',
  'أعطيت':'lent',
  'رجع':'returned',
  'الشراء':'bought',
  'البيع':'sold',
  'الفرق':'difference',
  'رصيد الجيب أول الشهر':'Pocket at start of month',
  'المضاف إلى الجيب':'Added to pocket',
  'مصروف الجيب':'Pocket spending',
  'الباقي آخر الشهر':'Left at end of month',
  'المبلغ الموجود فعلاً في الجيب':'Actual cash in pocket',
  'معادلة الرصيد (LOST)':'Balance it (LOST)',
  'الباقي في الحصالة':'Left in money box',
  'رصيد BOX (مدخرات الحصالة)':'Money box savings (BOX)',
  'الرصيد الحقيقي في الحصالة':'Actual cash in money box',
  'الجدول الشهري':'Monthly table',
  'الشهر':'Month',
  'المصروف':'Spending',
  'الراتب':'Salary',
  'السلف':'Lent',
  'عمليات الشهر':'Month entries',
  'مصروفي':'My Expenses',
  'ملخص الشهر':'Monthly summary',
  'الإعدادات':'Settings',
  'التاريخ':'Date',
  'اليوم':'Today',
  'أمس':'Yesterday',
  'المصدر':'Source',
  'الحساب (COUNT)':'Account (COUNT)',
  'البنك (BANK)':'Bank (BANK)',
  'العملية':'Operation',
  'التفصيل':'Detail',
  'النوع':'Type',
  'مصروف':'Expense',
  'دخل':'Income',
  'المبلغ (دج)':'Amount (DZD)',
  'ملاحظة (اختياري)':'Note (optional)',
  'أنت تعدّل عملية مسجّلة':'Editing a saved entry',
  'حفظ':'Save',
  'بدون صرف':'No spending',
  'حفظ التعديل':'Save changes',
  'حذف هذه العملية':'Delete this entry',
  'إلغاء التعديل':'Cancel edit',
  'آخر ما سجّلته':'Latest entries',
  '(اضغط على عملية لتعديلها أو حذفها)':'(tap an entry to edit or delete it)',
  'عرض كل العمليات':'Show all entries',
  'عرض الأقل':'Show fewer',
  'مستهلكات الشهر':'Month spending',
  'الأرصدة الحالية':'Current balances',
  'الباقي في الجيب':'Left in pocket',
  'الباقي في البنك':'Left in bank',
  'الباقي في الجيب (Remain)':'Left in pocket (Remain)',
  'رصيد البنك':'Bank balance',
  'تعديل يدوي للرصيد':'Set balance manually',
  'الرصيد الحقيقي في البنك':'Actual bank balance',
  'اللغة':'Language',
  'حفظ البيانات':'Data',
  'حفظ CSV':'Export CSV',
  'استيراد CSV':'Import CSV',
  'نسخة تلقائية في Documents/masrofati':'Auto backup in Documents/masrofati',
  'إدخال':'Add',
  'الملخص':'Summary',
  'اكتب المبلغ':'Enter an amount',
  'اكتب المبلغ أو استخدم "بدون صرف"':'Enter an amount or tap "No spending"',
  'تم الحفظ':'Saved',
  'تم الحذف':'Deleted',
  'تم حفظ التعديل':'Changes saved',
  'حذف هذه العملية نهائياً؟':'Delete this entry permanently?',
  'اكتب التفصيل الجديد':'New detail',
  '+ تفصيل جديد…':'+ New detail…',
  'إلغاء':'Cancel',
  'تأكيد':'Confirm',
  'حسنًا':'OK',
  'آخر نسخة احتياطية':'Last backup',
  'تعذّرت النسخة الاحتياطية':'Backup failed',
  'تم الاستيراد':'Imported',
  'سطر':'rows',
  'معاينة الاستيراد':'Import preview',
  'الفترة':'Date range',
  'سيتم حفظ نسخة أمان تلقائيًا قبل الاستبدال.':'A safety snapshot will be saved automatically before replacing.',
  'المتبقي':'Remaining',
  'متبقي يوميًا':'Left/day',
  'تجاوز الميزانية بـ':'Over budget by',
  'إضافة مدخل LOST بمبلغ':'Add a LOST entry of',
  'الباقي في مدخرات الحصالة':'Money box savings left',
  'أول الشهر':'Opening',
  'تم استرجاع النسخة السابقة':'Previous backup restored',
  'العملية السابقة':'Previous entry',
  'العملية التالية':'Next entry',
  'الفترة السابقة':'Previous period',
  'الفترة التالية':'Next period',
  'تصغير الخط':'Decrease text size',
  'تكبير الخط':'Increase text size',
  'التنقل الرئيسي':'Main navigation',
  'إضافة عملية':'Add entry',
  'لا توجد بيانات':'No data',
  'لا توجد مصاريف مسجلة':'No spending recorded',
  'سُجِّل إرجاع السلفة — راجع واحفظ':'Loan repayment pre-filled — review and save'
};

const store = (k, v) => {
  try {
    if (v === undefined) return localStorage.getItem(k);
    localStorage.setItem(k, v);
  } catch (e) { return null; }
};

let LANG = store('lang');
const T = a => (LANG === 'en' ? (EN[a] || a) : a);
const cur = () => (LANG === 'en' ? ' DZD' : ' دج');
const fmt = n => Math.round(n).toLocaleString('en-US');
const h = v => String(v ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = id => document.getElementById(id);

function translate() {
  document.documentElement.lang = LANG === 'en' ? 'en' : 'ar';
  document.documentElement.dir = LANG === 'en' ? 'ltr' : 'rtl';
  document.title = T('مصروفي');
  if (LANG !== 'en') return;
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    if (n.parentElement && n.parentElement.closest('svg')) continue;
    const k = n.nodeValue.trim();
    if (EN[k]) n.nodeValue = EN[k];
  }
  document.querySelectorAll('[placeholder]').forEach(e => { e.placeholder = T(e.placeholder); });
  document.querySelectorAll('[aria-label]').forEach(e => { e.setAttribute('aria-label', T(e.getAttribute('aria-label'))); });
}
function setLang(l) { store('lang', l); location.reload(); }

/* ===== Date helpers (local timezone) ===== */
const todayLocal = () => new Date().toLocaleDateString('en-CA');
function shiftDays(iso, delta) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + delta));
  return dt.toISOString().slice(0, 10);
}
const shiftPeriod = (k, d) => {
  if (k.length === 4) return String(+k + d);
  const x = new Date(Date.UTC(+k.slice(0, 4), +k.slice(5) - 1 + d, 1));
  return x.toISOString().slice(0, 7);
};
const label = k => (k.length === 4 ? k : k.length === 7 ? new Date(k + '-15').toLocaleDateString(LANG === 'en' ? 'en-GB' : 'ar-DZ', { month: 'long', year: 'numeric' }) : k);

/* ===== Toast & in-app modals ===== */
let toastTimer;
function uiToast(msg, ms = 2200) {
  const el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), ms);
}

let activeModalCancel = null;
function uiModal({ title = '', message = '', input = null, confirmText = T('تأكيد'), cancelText = T('إلغاء'), showCancel = true, danger = false }) {
  return new Promise(resolve => {
    const root = $('modalRoot');
    root.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'modal-box';

    if (title) {
      const t = document.createElement('div');
      t.className = 'modal-title';
      t.textContent = title;
      box.appendChild(t);
    }
    if (message) {
      const m = document.createElement('div');
      m.className = 'modal-msg';
      m.textContent = message;
      box.appendChild(m);
    }
    let inp = null;
    if (input) {
      inp = document.createElement('input');
      inp.type = input.type || 'text';
      inp.placeholder = input.placeholder || '';
      inp.value = input.value || '';
      if (input.inputmode) inp.setAttribute('inputmode', input.inputmode);
      if (input.maxlength) inp.maxLength = input.maxlength;
      if (input.style) inp.style.cssText = input.style;
      box.appendChild(inp);
    }
    const actions = document.createElement('div');
    actions.className = 'modal-actions';

    const finish = val => {
      activeModalCancel = null;
      root.style.display = 'none';
      root.innerHTML = '';
      document.removeEventListener('keydown', onKey);
      resolve(val);
    };
    const onKey = e => {
      if (e.key === 'Escape') finish(input ? null : false);
      if (e.key === 'Enter' && inp) finish(inp.value);
    };

    if (showCancel) {
      const cBtn = document.createElement('button');
      cBtn.type = 'button';
      cBtn.className = 'btn alt';
      cBtn.textContent = cancelText;
      cBtn.onclick = () => finish(input ? null : false);
      actions.appendChild(cBtn);
    }
    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'btn' + (danger ? ' del' : '');
    okBtn.textContent = confirmText;
    okBtn.onclick = () => finish(inp ? inp.value : true);
    actions.appendChild(okBtn);

    box.appendChild(actions);
    root.appendChild(box);
    root.style.display = 'flex';
    root.onclick = e => { if (e.target === root && showCancel) finish(input ? null : false); };
    activeModalCancel = () => finish(input ? null : false);
    document.addEventListener('keydown', onKey);
    if (inp) setTimeout(() => inp.focus(), 40);
  });
}
const uiAlert = (message, title = '') => uiModal({ title, message, confirmText: T('حسنًا'), showCancel: false });
const uiConfirm = (message, opts = {}) => uiModal({ message, ...opts });
const uiPrompt = (message, inputOpts = {}, title = '') => uiModal({ title, message, input: inputOpts });

/* ===== Database ===== */
let db, ROWS = [];
function openDB() {
  return new Promise((res, rej) => {
    const q = indexedDB.open('expenses', 1);
    q.onupgradeneeded = e => {
      e.target.result.createObjectStore('rows', { keyPath: 'id', autoIncrement: true });
      e.target.result.createObjectStore('meta');
    };
    q.onsuccess = e => res(e.target.result);
    q.onerror = rej;
  });
}
const tx = (st, mode = 'readonly') => db.transaction(st, mode).objectStore(st);
const getAll = () => new Promise(r => { const q = tx('rows').getAll(); q.onsuccess = () => r(q.result); });
const addRow = o => new Promise(r => { o.seq = o.seq || Date.now(); const q = tx('rows', 'readwrite').add(o); q.onsuccess = () => r(q.result); });
const putRow = o => new Promise(r => { const q = tx('rows', 'readwrite').put(o); q.onsuccess = () => r(q.result); });
const delRow = id => new Promise(r => { const q = tx('rows', 'readwrite').delete(id); q.onsuccess = () => r(); });
const getMeta = k => new Promise(r => { const q = tx('meta').get(k); q.onsuccess = () => r(q.result); });
const setMeta = (k, v) => new Promise(r => { const q = tx('meta', 'readwrite').put(v, k); q.onsuccess = () => r(); });
async function reload() { ROWS = await getAll(); }

/* ===== Finance rules & helpers ===== */
const isFee = r => r.src === 'BANK' && r.op === 'Withdraw' && r.prec === 'Expenses';
const isExp = r => !NONEXP.includes(r.op) || (r.src === 'COUNT' && r.op === 'Lent') || isFee(r);
const isCons = r => r.src === 'COUNT' && r.op && isExp(r);
const val = r => (r.out || 0) - (r.inc || 0);
const bk = r => (r.src === 'BANK' ? 0 : 1);
const cmp = (a, b) => (a.day || '').localeCompare(b.day || '') || bk(a) - bk(b) || (a.seq ?? a.id) - (b.seq ?? b.id);
const cmp2 = (a, b) => a.day.localeCompare(b.day) || bk(a) - bk(b) || a.n - b.n;

const calc = v => Math.round(((String(v).match(/[+-]?[\d.]+/g) || []).reduce((a, t) => a + (parseFloat(t) || 0), 0)) * 100) / 100;
function amounts(sr, op, k, a) {
  if (op === 'Withdraw') return { inc: k === 'out' ? -a : a, out: 0 };
  if (k === 'in' && sr === 'BANK' && ['Lent', 'Saving', 'Investment'].includes(op)) return { inc: 0, out: -a };
  return { inc: k === 'in' ? a : 0, out: k === 'out' ? a : 0 };
}
function boxSign(w) {
  if (!w) return 0;
  if (w.src === 'BANK' && w.op && !['Salary', 'Withdraw', 'POCKET'].includes(w.op)) {
    return (w.out || 0) - (w.inc || 0) < 0 ? 1 : -1;
  }
  if (w.src === 'BANK' && w.op === 'Withdraw' && w.prec !== 'Expenses') {
    return w.inc > 0 ? -1 : 1;
  }
  if (w.src === 'COUNT' && w.op === 'POCKET' && w.prec === 'Expenses') return -1;
  return 0;
}
function pairOf(w) {
  const sg = boxSign(w);
  if (!sg) return null;
  const c = ROWS.filter(r => r.src === 'BANK' && r.op === 'POCKET' && r.prec === 'BOX');
  return c.find(r => r.link === w.id)
    || c.find(r => !r.link && (w.op === 'Withdraw' || w.op === 'POCKET' || Math.abs(r.id - w.id) === 1) && r.day === w.day && r.out === sg * Math.abs(w.out || w.inc))
    || null;
}

function makeAdjAnchor(value) {
  const today = todayLocal();
  const maxId = ROWS.reduce((a, r) => Math.max(a, r.id), 0);
  const maxSeqToday = ROWS.filter(r => r.day === today).reduce((a, r) => Math.max(a, r.seq ?? r.id ?? 0), 0);
  return { value, afterId: maxId, afterDay: today, afterSeq: maxSeqToday };
}
function isAfterAdj(r, adj) {
  if (!adj) return true;
  if (adj.afterDay) {
    const d = r.day || '';
    if (d > adj.afterDay) return true;
    if (d < adj.afterDay) return false;
    return (r.seq ?? r.id ?? 0) > (adj.afterSeq ?? 0);
  }
  return r.id > (adj.afterId || 0);
}

async function normalize() {
  let n = 0;
  for (const r of ROWS) {
    if (r.src === 'BANK' && r.op === 'POCKET' && r.prec === 'SELF') {
      r.prec = 'BOX';
      await putRow(r);
      n++;
    }
    if (r.op === 'Withdraw' && r.out > 0 && !r.inc) {
      r.inc = -r.out;
      r.out = 0;
      await putRow(r);
      n++;
    } else if (r.src === 'BANK' && ['Lent', 'Saving', 'Investment'].includes(r.op) && r.inc > 0 && !r.out) {
      r.out = -r.inc;
      r.inc = 0;
      await putRow(r);
      n++;
    }
  }
  for (const r of ROWS.filter(isFee)) {
    const x = ROWS.find(y => y.link === r.id && y.op === 'POCKET');
    if (x) { await delRow(x.id); n++; }
  }
  if (n) await reload();
}

function selfBalance(adj) {
  const base = adj ? adj.value : 0;
  return base + ROWS.filter(r => r.src === 'BANK' && r.op === 'POCKET' && r.prec === 'BOX' && isAfterAdj(r, adj)).reduce((a, r) => a + (r.out || 0), 0);
}
function bankBalance(adj) {
  const base = adj ? adj.value : 0;
  return base + ROWS.filter(r => r.src === 'BANK' && (r.op === 'Salary' || r.op === 'Withdraw') && isAfterAdj(r, adj)).reduce((a, r) => {
    if (r.op === 'Salary') return a + (r.inc || r.out || 0);
    return a + (r.inc || 0) - (r.out || 0);
  }, 0);
}
function pocketMonth(month) {
  const curM = month || todayLocal().slice(0, 7);
  const by = {};
  ROWS.forEach(r => {
    if (r.src !== 'COUNT' || !r.day) return;
    const k = r.day.slice(0, 7);
    (by[k] = by[k] || []).push(r);
  });
  const months = [...new Set([...Object.keys(by), curM])].sort().filter(k => k <= curM);
  let close = 0, res = { month: curM, open: 0, added: 0, spent: 0, left: 0 };
  for (const k of months) {
    const R = by[k] || [];
    const rec = R.filter(r => r.op === 'POCKET' && r.prec === 'Remain' && (r.out || r.inc) > 0).sort((a, b) => a.day.localeCompare(b.day) || a.id - b.id)[0];
    const open = rec ? (rec.out || rec.inc) : close;
    const added = R.filter(r => r.op === 'POCKET' && r.prec !== 'Remain').reduce((a, r) => a + (r.out || r.inc || 0), 0);
    const spent = R.filter(isExp).reduce((a, r) => a + (r.out || 0) - (r.inc || 0), 0);
    close = Math.round((open + added - spent) * 100) / 100;
    res = { month: k, open, added, spent, left: close };
  }
  return res;
}

/* ===== Form state & keypad ===== */
let src = 'COUNT', kind = 'out', editId = null, dueNow = null, saveBusy = false;
let showAll = false, budgets = {}, path = [];
let stLen = 7, stKey = todayLocal().slice(0, 7), stCat = '';

function setSeg(id, val_) {
  $(id).querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === val_));
}
function seg(id, cb) {
  $(id).querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      setSeg(id, b.dataset.v);
      cb(b.dataset.v);
    };
  });
}
function autoKind() {
  if (editId !== null) return;
  kind = $('fOp').value === 'Salary' ? 'in' : 'out';
  setSeg('fKind', kind);
}
function fillOps() {
  $('fOp').innerHTML = Object.keys(CATS[src] || {}).map(o => `<option>${h(o)}</option>`).join('');
  fillPrec();
}
function fillPrec() {
  const list = (CATS[src] || {})[$('fOp').value] || [];
  $('fPrec').innerHTML = list.map(p => `<option>${h(p)}</option>`).join('') + `<option value="__new">${h(T('+ تفصيل جديد…'))}</option>`;
  selfHint();
}
function kmFills() {
  return ROWS.filter(r => r.prec === 'Fuel' && /^\d+\s*km\b/i.test(r.obs || '')).sort(cmp).map(r => ({ km: parseInt(r.obs, 10), cost: val(r) }));
}
function kmInfo() {
  const on = $('fPrec').value === 'Fuel';
  $('kmBox').style.display = on ? 'block' : 'none';
  if (!on) return;
  const f = kmFills(), a = f[f.length - 2], b = f[f.length - 1];
  $('kmNote').textContent = !b ? '' : T('آخر عداد') + ': ' + b.km + (a && b.km > a.km ? ' · ' + T('المسافة') + ': ' + (b.km - a.km) + ' km · ' + (a.cost / (b.km - a.km)).toFixed(2) + ' DZD/km' : '');
}
async function selfHint() {
  kmInfo();
  $('chqBox').style.display = src === 'BANK' && $('fOp').value === 'Withdraw' ? 'block' : 'none';
  const el = $('selfHint');
  if ($('fPrec').value === 'BOX') {
    el.style.display = 'block';
    el.textContent = T('الباقي في مدخرات الحصالة') + ': ' + fmt(selfBalance(await getMeta('selfAdj'))) + cur();
  } else {
    el.style.display = 'none';
  }
}

function updateAmtPreview() {
  const expr = $('fAmt').value.trim();
  const pv = $('amtPreview');
  if (!pv) return;
  if (/[+-]/.test(expr.slice(1)) && /\d/.test(expr)) {
    pv.style.display = 'block';
    pv.textContent = '= ' + fmt(Math.abs(calc(expr))) + cur();
  } else {
    pv.style.display = 'none';
  }
}
function appendKeypad(k) {
  const f = $('fAmt');
  let v = f.value || '';
  if (k === 'C') {
    f.value = '';
    updateAmtPreview();
    return;
  }
  if (k === '⌫') {
    f.value = v.slice(0, -1);
    updateAmtPreview();
    return;
  }
  if (k === '=') {
    const r = Math.abs(calc(v));
    f.value = r ? String(r) : '';
    updateAmtPreview();
    $('pad').classList.remove('on');
    return;
  }
  if (k === '.') {
    const lastNum = v.split(/[+-]/).pop() || '';
    if (lastNum.includes('.')) return;
    f.value = v + (lastNum === '' ? '0.' : '.');
    updateAmtPreview();
    return;
  }
  if (k === '+' || k === '-') {
    if (!v) return;
    if (/[+-]$/.test(v)) {
      f.value = v.slice(0, -1) + k;
    } else {
      f.value = v + k;
    }
    updateAmtPreview();
    return;
  }
  if (k === '00' || k === '000') {
    const lastNum = v.split(/[+-]/).pop() || '';
    if (!lastNum || lastNum === '0') return;
    f.value = v + k;
    updateAmtPreview();
    return;
  }
  f.value = v + k;
  updateAmtPreview();
}
function buildKeypad() {
  const keys = [
    ['7',''], ['8',''], ['9',''], ['⌫','op'],
    ['4',''], ['5',''], ['6',''], ['+','op'],
    ['1',''], ['2',''], ['3',''], ['-','op'],
    ['0',''], ['00',''], ['000',''], ['.','op'],
    ['C','clr'], ['=','eq']
  ];
  const pad = $('pad');
  pad.innerHTML = '';
  keys.forEach(([label_, cls]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label_;
    if (cls) b.className = cls;
    b.onclick = () => appendKeypad(label_);
    pad.appendChild(b);
  });
}

function setEditUI(on) {
  $('editBar').style.display = on ? 'block' : 'none';
  $('delBtn').style.display = on ? 'block' : 'none';
  $('cancelEditBtn').style.display = on ? 'block' : 'none';
  $('noSpendBtn').style.display = on ? 'none' : 'block';
  $('saveBtn').textContent = T(on ? 'حفظ التعديل' : 'حفظ');
}
function resetFormFields() {
  $('fChq').value = '';
  $('fFee').value = '';
  $('fKm').value = '';
  $('fBarre').checked = false;
  $('fAmt').value = '';
  $('fObs').value = '';
  updateAmtPreview();
}
function startEdit(id) {
  const r = ROWS.find(x => x.id === id);
  if (!r) return;
  editId = id;
  dueNow = null;
  setEditUI(true);
  $('fDay').value = r.day || todayLocal();
  src = r.src;
  setSeg('fSrc', src);
  fillOps();
  $('fOp').value = r.op;
  fillPrec();
  if (r.prec && ![...$('fPrec').options].some(o => o.value === r.prec)) {
    const o = document.createElement('option');
    o.textContent = r.prec;
    o.value = r.prec;
    $('fPrec').insertBefore(o, $('fPrec').firstChild);
  }
  $('fPrec').value = r.prec || '';
  kind = r.op === 'Withdraw'
    ? (r.inc > 0 ? 'in' : 'out')
    : (r.inc || (r.out < 0 && ['Lent', 'Saving', 'Investment'].includes(r.op))) ? 'in' : 'out';
  setSeg('fKind', kind);
  $('fChq').value = r.chq || '';
  $('fFee').value = '';
  $('fBarre').checked = r.obs === 'Barré';
  $('fFrom').value = r.op === 'Saving' && !pairOf(r) ? 'bank' : 'box';
  $('fAmt').value = Math.abs(r.inc || r.out) || '';
  updateAmtPreview();

  const rawObs = r.obs || '';
  const kmMatch = r.prec === 'Fuel' ? rawObs.match(/^(\d+)\s*km\s*(.*)$/i) : null;
  if (kmMatch) {
    $('fKm').value = kmMatch[1];
    $('fObs').value = kmMatch[2] || '';
  } else {
    $('fKm').value = '';
    $('fObs').value = rawObs;
  }

  selfHint();
  openTab('p-add');
  window.scrollTo(0, 0);
}
function endEdit() {
  editId = null;
  dueNow = null;
  setEditUI(false);
  resetFormFields();
  selfHint();
}

async function addFee(b) {
  const f = Math.abs(parseFloat($('fFee').value) || 0);
  $('fFee').value = '';
  if (!f || b.op !== 'Withdraw' || b.prec === 'Expenses') return;
  await addRow({ day: b.day, src: 'BANK', op: 'Withdraw', prec: 'Expenses', inc: -f, out: 0, obs: '' });
  await reload();
  autoBackup();
  renderRecent();
}
function warnBudget(b) {
  const lim = b.src === 'COUNT' && budgets[b.op];
  if (!lim) return;
  const m = b.day.slice(0, 7);
  const v = ROWS.filter(r => isCons(r) && r.op === b.op && r.day.startsWith(m)).reduce((a, r) => a + val(r), 0);
  if (v >= lim * 0.8) uiToast(T('تنبيه الميزانية') + ': ' + b.op + ' ' + Math.round(v / lim * 100) + '%', 3500);
}

async function saveEntry(forceNoSpend = false) {
  if (saveBusy) return;
  saveBusy = true;
  $('saveBtn').disabled = true;
  $('noSpendBtn').disabled = true;
  try {
    let amt = Math.abs(calc($('fAmt').value));
    const barre = !forceNoSpend && $('fBarre').checked && src === 'BANK' && $('fOp').value === 'Withdraw';
    if (barre || forceNoSpend) amt = 0;

    if (!amt && !barre && !forceNoSpend) {
      uiToast(T('اكتب المبلغ أو استخدم "بدون صرف"'));
      return;
    }

    const prev = ROWS.find(x => x.id === editId);
    if (prev && prev.op !== 'Withdraw' && (prev.out < 0 || prev.inc < 0) && kind === (prev.inc ? 'in' : 'out')) {
      amt = -amt;
    }
    const base = {
      day: $('fDay').value || todayLocal(),
      src,
      op: $('fOp').value,
      prec: $('fPrec').value === '__new' ? '' : $('fPrec').value,
      ...amounts(src, $('fOp').value, kind, amt),
      obs: $('fObs').value.trim()
    };
    if (base.prec === 'Fuel' && $('fKm').value.trim()) {
      base.obs = ($('fKm').value.trim() + ' km ' + base.obs.replace(/^\d+\s*km\s*/i, '')).trim();
    }
    base.chq = base.src === 'BANK' && base.op === 'Withdraw' ? $('fChq').value.trim() : '';
    if (barre) base.obs = base.obs || 'Barré';
    if (forceNoSpend) Object.assign(base, { op: '', prec: '', inc: 0, out: 0, chq: '', obs: base.obs || T('بدون صرف') });

    if (editId !== null) {
      base.id = editId;
      base.seq = prev && prev.seq;
      const oldPair = pairOf(prev);
      await putRow(base);
      if (amt && boxSign(base)) {
        const pr = { day: base.day, src: 'BANK', op: 'POCKET', prec: 'BOX', inc: 0, out: boxSign(base) * Math.abs(amt), obs: '', link: base.id };
        if (oldPair) await putRow({ ...pr, id: oldPair.id, seq: oldPair.seq });
        else await addRow(pr);
      } else if (oldPair) {
        await delRow(oldPair.id);
      }
      endEdit();
      await reload();
      autoBackup();
      renderAll();
      uiToast(T('تم حفظ التعديل'));
      return;
    }

    const newId = await addRow(base);
    if (amt && boxSign(base)) {
      await addRow({ day: base.day, src: 'BANK', op: 'POCKET', prec: 'BOX', inc: 0, out: boxSign(base) * Math.abs(amt), obs: '', link: newId });
    }
    await reload();
    autoBackup();
    await doneDue();
    await addFee(base);
    warnBudget(base);
    $('pad').classList.remove('on');
    resetFormFields();
    // Keep fDay sticky for fast batch receipt entry
    uiToast(T('تم الحفظ'));
    renderRecent();
    renderSet();
    selfHint();
  } finally {
    saveBusy = false;
    $('saveBtn').disabled = false;
    $('noSpendBtn').disabled = false;
  }
}

let undoTimer;
async function deleteCurrent() {
  if (editId === null) return;
  const r = ROWS.find(x => x.id === editId);
  if (!r) return;
  const ok = await uiConfirm(T('حذف هذه العملية نهائياً؟'), { danger: true, confirmText: T('حذف هذه العملية') });
  if (!ok) return;
  const pair = pairOf(r);
  const gone = [r, pair].filter(Boolean).map(x => ({ ...x }));
  await delRow(editId);
  if (pair) await delRow(pair.id);
  endEdit();
  await reload();
  autoBackup();
  renderAll();

  const u = $('undo');
  u.style.display = 'flex';
  u.innerHTML = `<span>${h(T('تم الحذف'))}</span><button type="button">${h(T('تراجع'))}</button>`;
  clearTimeout(undoTimer);
  undoTimer = setTimeout(() => { u.style.display = 'none'; }, 6000);
  u.querySelector('button').onclick = async () => {
    u.style.display = 'none';
    clearTimeout(undoTimer);
    for (const x of gone) await putRow(x);
    await reload();
    autoBackup();
    renderAll();
  };
}

function renderRecent() {
  const last = ROWS.slice().sort((a, b) => b.id - a.id).slice(0, showAll ? ROWS.length : 6);
  $('recent').innerHTML = last.map(r => `<div class="item" onclick="startEdit(${r.id})"><div>${h(r.op || '—')} · ${h(r.prec || '-')}<small>${h(r.day)}${r.obs ? ' · ' + h(r.obs) : ''}</small></div><div class="num ${r.inc > 0 ? 'pos' : ''}">${fmt(r.inc || r.out)}</div></div>`).join('')
    || `<div class="note">${h(T('لا توجد بيانات'))}</div>`;
  $('allBtn').textContent = T(showAll ? 'عرض الأقل' : 'عرض كل العمليات');
}

/* ===== Shared UI helpers: budgets & interactive trend chart ===== */
const line = (l, v, c) => `<div class="row"><span>${h(T(l))}</span><span class="num ${c || ''}">${fmt(Math.round(v))}</span></div>`;

function budgetItemsHTML(month, removable = false) {
  const entries = Object.entries(budgets).sort((a, b) => a[0].localeCompare(b[0]));
  if (!entries.length) return '';
  const today = todayLocal();
  const curM = today.slice(0, 7);
  const daysInMonth = new Date(+month.slice(0, 4), +month.slice(5, 7), 0).getDate();
  const daysLeft = month === curM ? Math.max(1, daysInMonth - (+today.slice(8, 10)) + 1) : 0;

  return entries.map(([cat, lim]) => {
    const spent = ROWS.filter(r => isCons(r) && r.op === cat && r.day.startsWith(month)).reduce((a, r) => a + val(r), 0);
    const pct = Math.round(spent / lim * 100);
    const rem = lim - spent;
    const barCls = pct >= 100 ? 're' : pct >= 80 ? 'am' : 'gi';
    const metaRight = rem >= 0
      ? `${T('المتبقي')}: ${fmt(rem)}${daysLeft ? ' · ' + T('متبقي يوميًا') + ': ' + fmt(rem / daysLeft) : ''}`
      : `${T('تجاوز الميزانية بـ')} ${fmt(-rem)}`;
    return `<div class="b-item">
      <div class="b-head">
        <span><b>${h(cat)}</b></span>
        <span class="num ${pct >= 100 ? 'neg' : pct >= 80 ? 'warn-txt' : ''}">${fmt(spent)} / ${fmt(lim)} (${pct}%) ${removable ? `<button type="button" class="small" data-bdel="${h(cat)}" aria-label="${h(T('حذف التفصيل'))}">✕</button>` : ''}</span>
      </div>
      <div class="two"><i class="${barCls}" style="width:${Math.min(100, Math.max(0, pct))}%"></i></div>
      <div class="b-meta"><span>${h(metaRight)}</span><span>${month}</span></div>
    </div>`;
  }).join('');
}

function trendHTML(items, title, labelFn) {
  const mx = Math.max(1, ...items.map(x => x[1]));
  return `<div class="card" data-trend="1">
    <b>${h(title)}</b>
    <div class="trend">${items.map(([k, v], i) => {
      const shortLbl = labelFn ? labelFn(k, i) : k.slice(5);
      return `<div data-lbl="${h(label(k))}" data-val="${h(fmt(v) + cur())}"><i style="height:${Math.max(0, v / mx * 88)}px"></i>${h(shortLbl)}</div>`;
    }).join('')}</div>
    <div class="trend-tip">${h(T('اضغط على أي عمود لعرض المبلغ'))}</div>
  </div>`;
}

function bindTrends(root) {
  root.querySelectorAll('[data-trend]').forEach(card => {
    const tip = card.querySelector('.trend-tip');
    const bars = [...card.querySelectorAll('.trend > div')];
    bars.forEach(bar => {
      bar.onclick = () => {
        bars.forEach(x => x.classList.remove('sel'));
        bar.classList.add('sel');
        tip.textContent = bar.dataset.lbl + ' · ' + bar.dataset.val;
      };
    });
  });
}

/* ===== Summary & Drill-down ===== */
function totals(R) {
  const t = { inc: 0, exp: 0, sav: 0, box: 0, lent: 0, inv: 0, pk: 0 };
  for (const r of R) {
    const v = val(r);
    if (r.src === 'COUNT') t.pk += r.op === 'POCKET' ? (r.prec === 'Remain' ? 0 : (r.out || r.inc || 0)) : isExp(r) ? -v : 0;
    if (r.op === 'Salary') t.inc += r.inc || r.out || 0;
    else if (r.op === 'Saving') t.sav += v;
    else if (r.op === 'Investment') { if (v > 0) { t.inv += v; t.exp += v; } else t.inc -= v; }
    else if (isExp(r)) t.exp += v;
    else if (r.op === 'Lent') t.lent += v;
    else if (r.op === 'POCKET' && r.src === 'BANK' && r.prec === 'BOX') t.box += r.out || 0;
  }
  return t;
}
function go(k) {
  path = k ? [k.slice(0, 4), k.slice(0, 7), k].slice(0, k.length === 4 ? 1 : k.length === 7 ? 2 : 3) : [];
  renderSummary();
  window.scrollTo(0, 0);
}
function renderSummary() {
  const key = path[path.length - 1] || '';
  const all = ROWS.filter(r => r.day);
  const R = all.filter(r => r.day.startsWith(key));
  const t = totals(R), res = t.inc - t.exp;
  let out = `<div class="card crumb"><a onclick="go('')">${h(T('كل السنوات'))}</a>${path.map(k => ` ‹ <a onclick="go('${k}')">${h(label(k))}</a>`).join('')}</div>`;
  if (key.length < 10) {
    out += `<div class="card">${line('الدخل', t.inc)}${line('المصروف', t.exp)}${line('— الاستهلاك', t.exp - t.inv)}${line('— الممتلكات', t.inv)}${line('— عمولات البنك', R.filter(isFee).reduce((a, r) => a + val(r), 0))}<b>${line('الحاصل', res, res < 0 ? 'neg' : 'pos')}</b>
      <div class="note">${h(T('أين الحاصل'))}</div>${line('المدخرات', t.sav)}${line('الحصالة', t.box)}${line('السلف', t.lent)}${line('الجيب', t.pk)}${line('البنك', R.filter(r => r.src === 'BANK' && (r.op === 'Salary' || r.op === 'Withdraw')).reduce((a, r) => a + (r.op === 'Salary' ? (r.inc || r.out || 0) : (r.inc || 0) - (r.out || 0)), 0))}`;
    if (key) {
      const keys = [...new Set(all.map(r => r.day.slice(0, key.length)))].sort();
      const prev = keys[keys.indexOf(key) - 1];
      if (prev) {
        const pe = totals(all.filter(r => r.day.startsWith(prev))).exp;
        if (pe > 0) out += `<div class="note">${h(T('المصروف مقارنة بـ'))} ${h(label(prev))}: ${t.exp >= pe ? '+' : ''}${Math.round((t.exp - pe) / pe * 100)}%</div>`;
      }
    }
    if (key.length === 7) {
      const p = pocketMonth(key), days = new Set(R.filter(r => isExp(r) && val(r)).map(r => r.day)).size;
      out += line('متوسط المصروف اليومي', days ? (t.exp - t.inv) / days : 0);
      if (p && p.month === key) out += line('رصيد الجيب أول الشهر', p.open) + line('المضاف إلى الجيب', p.added) + line('الباقي آخر الشهر', p.left);
    }
    out += '</div>';

    if (key.length === 7 && Object.keys(budgets).length) {
      out += `<div class="card"><b>${h(T('الميزانية الشهرية'))}</b>${budgetItemsHTML(key, false)}</div>`;
    }

    const len = key.length === 0 ? 4 : key.length === 4 ? 7 : 10, g = {};
    R.forEach(r => (g[r.day.slice(0, len)] = g[r.day.slice(0, len)] || []).push(r));
    const list = Object.keys(g).sort().reverse().map(k => [k, totals(g[k])]);
    const max = Math.max(1, ...list.map(x => Math.max(x[1].exp, x[1].inc)));
    out += `<div class="card"><b>${h(T(len === 4 ? 'السنوات' : len === 7 ? 'الأشهر' : 'الأيام'))}</b>` +
      list.map(([k, x]) => `<div class="item" onclick="go('${k}')"><div style="flex:1">${h(label(k))}<small>${h(T('المصروف'))} ${fmt(Math.round(x.exp))}${len < 10 ? ' · ' + h(T('الحاصل')) + ' ' + fmt(Math.round(x.inc - x.exp)) : ''}</small><div class="two"><i class="gi" style="width:${Math.max(0, x.inc / max * 100)}%"></i></div><div class="two"><i class="re" style="width:${Math.max(0, x.exp / max * 100)}%"></i></div></div></div>`).join('') + '</div>';

    const c = {};
    R.filter(r => isExp(r) && r.op).forEach(r => { const k = isFee(r) ? T('عمولات البنك') : r.op; c[k] = (c[k] || 0) + val(r); });
    const tot = Object.values(c).reduce((x, y) => x + Math.max(0, y), 0) || 1;
    out += `<div class="card"><b>${h(T('توزيع المصروف'))}</b>${Object.entries(c).sort((x, y) => y[1] - x[1]).map(([k, v]) => `${line(k + ' · ' + Math.round(v / tot * 100) + '%', v)}<div class="two"><i class="re" style="width:${Math.max(0, v / tot * 100)}%"></i></div>`).join('') || `<div class="note">${h(T('لا توجد مصاريف مسجلة'))}</div>`}</div>`;

    if (key.length < 7) {
      const g2 = {};
      all.filter(r => !key || r.day <= key + '~').forEach(r => (g2[r.day.slice(0, 7)] = g2[r.day.slice(0, 7)] || []).push(r));
      const m = Object.keys(g2).sort().slice(-12).map(k => [k, totals(g2[k]).exp]);
      if (m.length) out += trendHTML(m, T('اتجاه المصروف (12 شهرًا)'));
    }
  } else {
    out += `<div class="card">${line('المصروف', t.exp)}<div class="dlist">${R.slice().sort(cmp).map(r => `<div class="item di" data-id="${r.id}" data-src="${r.src}" onclick="startEdit(${r.id})"><span class="drag" aria-label="reorder" onclick="event.stopPropagation()">☰</span><div style="flex:1">${h(r.op || '—')} · ${h(r.prec)}<small>${h(r.src)} · ${h(r.obs)}</small></div><div class="num ${r.inc > 0 ? 'pos' : ''}">${fmt(r.inc || r.out)}</div></div>`).join('')}</div></div>`;
  }
  if (!key) out += extras(all);
  $('drill').innerHTML = out;
  bindTrends($('drill'));
  $('drill').querySelectorAll('[data-ret-p]').forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      prefillLoanReturn(btn.dataset.retP, parseFloat(btn.dataset.retA) || 0);
    };
  });
}

function prefillLoanReturn(person, amt) {
  endEdit();
  $('fDay').value = todayLocal();
  src = 'BANK';
  setSeg('fSrc', src);
  fillOps();
  $('fOp').value = 'Lent';
  fillPrec();
  if (person && ![...$('fPrec').options].some(o => o.value === person)) {
    const o = document.createElement('option');
    o.value = person;
    o.textContent = person;
    $('fPrec').insertBefore(o, $('fPrec').firstChild);
  }
  $('fPrec').value = person;
  kind = 'in';
  setSeg('fKind', kind);
  $('fAmt').value = Math.abs(amt) || '';
  updateAmtPreview();
  selfHint();
  openTab('p-add');
  window.scrollTo(0, 0);
  uiToast(T('سُجِّل إرجاع السلفة — راجع واحفظ'), 2800);
}

function extras(all) {
  const group = op => {
    const g = {};
    all.filter(r => r.op === op).sort((a, b) => a.day.localeCompare(b.day) || a.id - b.id).forEach(r => {
      const n = (r.prec || r.obs || '?').trim(), k = n.toUpperCase();
      const x = g[k] = g[k] || { n, bal: 0, buy: 0, sell: 0, since: '' }, v = val(r);
      if (Math.abs(x.bal) < 0.01 && v) x.since = r.day;
      x.bal += v;
      if (v > 0) x.buy += v; else x.sell -= v;
    });
    return Object.values(g);
  };
  const loans = group('Lent').filter(x => Math.abs(x.bal) >= 1).sort((a, b) => b.bal - a.bal);
  return `<div class="card"><b>${h(T('السلف حسب الشخص'))}</b>${loans.map(x => `<div class="item">
      <div style="flex:1">${h(x.n)}<small>${h(T('منذ'))} ${h(x.since)} · ${h(T('أعطيت'))} ${fmt(x.buy)} · ${h(T('رجع'))} ${fmt(x.sell)}</small></div>
      ${x.bal > 0 ? `<button type="button" class="chip-btn" data-ret-p="${h(x.n)}" data-ret-a="${x.bal}">${h(T('إرجاع'))}</button>` : ''}
      <div class="num ${x.bal < 0 ? 'neg' : ''}">${fmt(x.bal)}</div>
    </div>`).join('') || `<div class="note">${h(T('لا توجد بيانات'))}</div>`}</div>
    <div class="card"><b>${h(T('الممتلكات'))}</b>${group('Investment').map(x => `<div class="item"><div>${h(x.n)}<small>${h(T('الشراء'))} ${fmt(x.buy)}${x.sell ? ' · ' + h(T('البيع')) + ' ' + fmt(x.sell) + ' · ' + h(T('الفرق')) + ' ' + fmt(x.sell - x.buy) : ''}</small></div></div>`).join('') || `<div class="note">${h(T('لا توجد بيانات'))}</div>`}</div>`;
}

async function renderBalances() {
  const ri = pocketMonth();
  const home = selfBalance(await getMeta('selfAdj'));
  const bank = bankBalance(await getMeta('bankAdj'));
  $('bPocket').textContent = fmt(ri.left);
  $('bHome').textContent = fmt(home);
  $('bBank').textContent = $('bankBal').textContent = fmt(bank);
}
function renderBudgetList() {
  const m = todayLocal().slice(0, 7);
  $('bList').innerHTML = budgetItemsHTML(m, true) || `<div class="note">${h(T('لا توجد بيانات'))}</div>`;
  $('bList').querySelectorAll('[data-bdel]').forEach(btn => {
    btn.onclick = async () => {
      delete budgets[btn.dataset.bdel];
      await setMeta('budget', budgets);
      renderBudgetList();
    };
  });
}
/* ===== Shared collapsible cash / pocket counter ===== */
const activeCounters = [];
function calcDenoms(container) {
  let total = 0;
  container.querySelectorAll('input[data-n]').forEach(inp => {
    const qty = Math.max(0, parseInt(inp.value, 10) || 0);
    const sub = (+inp.dataset.n) * qty;
    total += sub;
    const subEl = inp.parentElement.querySelector('.denom-sub');
    if (subEl) subEl.textContent = sub ? fmt(sub) : '0';
  });
  return total;
}
function mountCounter(btnId, boxId, { getTarget, applyInputId, diffLabel }) {
  const btn = $(btnId), box = $(boxId);
  if (!btn || !box) return;

  box.innerHTML = DENOMS.map(n =>
    `<div class="denom-row"><span class="num">${n}</span><input type="number" min="0" inputmode="numeric" data-n="${n}" placeholder="0" aria-label="${n}"><span class="denom-sub">0</span></div>`
  ).join('') +
    `<div class="row"><span>${h(T('المجموع'))}</span><span class="num" data-sum>0</span></div>` +
    `<div class="row"><span>${h(T(diffLabel))}</span><span class="num" data-diff>—</span></div>` +
    `<div class="counter-actions"><button type="button" class="btn alt" data-clear>${h(T('تصفير'))}</button><button type="button" class="btn" data-use>${h(T('استخدام المجموع'))}</button></div>`;

  const sumEl = box.querySelector('[data-sum]');
  const diffEl = box.querySelector('[data-diff]');
  const updateLabel = open => {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = (open ? T('إخفاء عدّ النقود') + ' ▴' : T('عدّ النقود') + ' ▾');
  };
  const refresh = async () => {
    const total = calcDenoms(box);
    sumEl.textContent = fmt(total);
    const target = await getTarget();
    const diff = Math.round((total - target) * 100) / 100;
    diffEl.textContent = (diff > 0 ? '+' : '') + fmt(diff);
    diffEl.className = 'num ' + (diff === 0 ? 'pos' : 'neg');
    return total;
  };
  const setOpen = open => {
    box.style.display = open ? 'block' : 'none';
    updateLabel(open);
    if (open) refresh();
  };

  box.oninput = refresh;
  box.querySelector('[data-clear]').onclick = () => {
    box.querySelectorAll('input[data-n]').forEach(i => { i.value = ''; });
    refresh();
  };
  box.querySelector('[data-use]').onclick = async () => {
    const total = await refresh();
    $(applyInputId).value = total;
    setOpen(false);
    uiToast(T('تم استخدام المجموع') + ': ' + fmt(total) + cur(), 1800);
  };
  btn.onclick = () => setOpen(box.style.display === 'none');

  updateLabel(false);
  activeCounters.push({ refresh, setOpen });
}
function refreshCounters() {
  activeCounters.forEach(c => c.refresh());
}

async function renderSet() {
  await renderBalances();
  $('selfBal').textContent = fmt(selfBalance(await getMeta('selfAdj'))) + cur();
  const ri = pocketMonth();
  $('remainBal').textContent = fmt(ri.left) + cur();
  $('remainBal').className = 'big ' + (ri.left < 0 ? 'neg' : 'pos');
  $('remainNote').textContent = T('أول الشهر') + ' ' + fmt(ri.open) + ' + ' + fmt(ri.added) + ' − ' + fmt(ri.spent);
  $('restorePreBtn').style.display = (await getMeta('preImportBackup')) ? 'block' : 'none';
  renderBudgetList();
  refreshCounters();
}

/* ===== Search ===== */
function fillQ() {
  const op = $('qOp').value;
  $('qPrec').innerHTML = `<option value="">${h(T('الكل'))}</option>` +
    [...new Set(ROWS.filter(r => (!$('qSrc').value || r.src === $('qSrc').value) && (!op || r.op === op)).map(r => r.prec).filter(Boolean))].sort().map(v => `<option>${h(v)}</option>`).join('');
  $('qPrec').disabled = !op;
}
function refreshQ() {
  const o = $('qOp').value, p = $('qPrec').value;
  $('qOp').innerHTML = `<option value="">${h(T('الكل'))}</option>` +
    [...new Set(ROWS.filter(r => !$('qSrc').value || r.src === $('qSrc').value).map(r => r.op).filter(Boolean))].sort().map(x => `<option>${h(x)}</option>`).join('');
  $('qOp').value = o;
  fillQ();
  $('qPrec').value = p;
}
function renderFind() {
  const sr = $('qSrc').value, q = $('qText').value.trim().toLowerCase(), op = $('qOp').value, pr = $('qPrec').value;
  const R = ROWS.filter(r => (!sr || r.src === sr) && (!op || r.op === op) && (!pr || r.prec === pr) && (!q || (String(r.obs || '') + ' ' + (r.chq || '')).toLowerCase().includes(q))).sort(cmp).reverse();
  $('qOut').innerHTML = line('عدد العمليات', R.length) +
    line('مجموع المصروف', R.reduce((a, r) => a + (r.out || 0), 0)) +
    line('مجموع الدخل', R.reduce((a, r) => a + (r.inc || 0), 0)) +
    R.slice(0, 200).map(r => `<div class="item" onclick="startEdit(${r.id})"><div>${h(r.op || '—')} · ${h(r.prec)}<small>${h(r.day)} · ${h(r.src)} · ${h(r.obs)} ${h(r.chq)}</small></div><div class="num">${fmt(r.inc || r.out)}</div></div>`).join('');
}

/* ===== Stats (with category-filtered interactive trend) ===== */
const sumCons = (k, cat = '') => ROWS.filter(r => isCons(r) && (!cat || r.op === cat) && r.day.startsWith(k)).reduce((a, r) => a + val(r), 0);
function renderStat() {
  const k = stKey.slice(0, stLen);
  const R = ROWS.filter(r => isCons(r) && (!stCat || r.op === stCat) && r.day.startsWith(k));
  const tot = sumCons(k, stCat);
  const days = new Set(R.filter(val).map(r => r.day)).size;
  const pct = p => { const v = sumCons(p, stCat); return v > 0 ? `${tot >= v ? '+' : ''}${Math.round((tot - v) / v * 100)}%` : '—'; };

  const g = {};
  R.forEach(r => {
    const key = stCat ? (r.prec || '—') : r.op;
    g[key] = (g[key] || 0) + val(r);
  });
  const list = Object.entries(g).sort((a, b) => b[1] - a[1]);
  const mx = Math.max(1, ...list.map(x => x[1]));

  let out = `<div class="card"><b>${h(k ? label(k) : T('كل الفترة'))}${stCat ? ' · ' + h(stCat) : ''}</b><div class="big">${fmt(tot)}</div>${line('متوسط المصروف اليومي', days ? tot / days : 0)}
    ${stLen ? `<div class="row"><span>${h(T('مقارنة بالفترة السابقة'))}</span><span class="num">${pct(shiftPeriod(k, -1))}</span></div>` : ''}
    ${stLen === 7 ? `<div class="row"><span>${h(T('مقارنة بالعام الماضي'))}</span><span class="num">${pct((+k.slice(0, 4) - 1) + k.slice(4))}</span></div>` : ''}</div>`;

  out += `<div class="card"><b id="stCatHead">${stCat ? h(stCat) + ' ✕' : h(T('الأبواب'))}</b>${list.map(([n, v]) => {
    const lim = stLen === 7 && !stCat && budgets[n];
    const barCls = lim && v >= lim ? 're' : lim && v >= lim * 0.8 ? 'am' : 're';
    return `<div data-c="${h(n)}" style="${!stCat ? 'cursor:pointer' : ''}">${line(n + ' · ' + Math.round(v / (tot || 1) * 100) + '%' + (lim && v >= lim * 0.8 ? ' ⚠️ ' + Math.round(v / lim * 100) + '%' : ''), v)}<div class="two"><i class="${barCls}" style="width:${Math.max(0, Math.min(100, v / mx * 100))}%"></i></div></div>`;
  }).join('') || `<div class="note">${h(T('لا توجد مصاريف مسجلة'))}</div>`}</div>`;

  const parts = !stLen
    ? [...new Set(ROWS.filter(isCons).map(r => r.day.slice(0, 4)))].sort()
    : stLen === 4
      ? [...Array(12)].map((_, i) => k + '-' + String(i + 1).padStart(2, '0'))
      : [...Array(new Date(+k.slice(0, 4), +k.slice(5), 0).getDate())].map((_, i) => k + '-' + String(i + 1).padStart(2, '0'));
  const trendItems = parts.map(p => [p, sumCons(p, stCat)]);
  const trendTitle = stCat ? T('اتجاه المصروف') + ': ' + stCat : T('اتجاه المصروف');
  if (trendItems.length) {
    out += trendHTML(trendItems, trendTitle, (pk, i) => (!stLen ? (i % 3 === 0 ? pk.slice(2) : '') : (stLen === 4 || i % 5 === 0 ? String(i + 1) : '')));
  }

  $('stOut').innerHTML = out;
  bindTrends($('stOut'));
  $('stOut').querySelectorAll('[data-c]').forEach(e => {
    e.onclick = () => { if (!stCat) { stCat = e.dataset.c; renderStat(); } };
  });
  const head = $('stCatHead');
  if (head && stCat) {
    head.style.cursor = 'pointer';
    head.onclick = () => { stCat = ''; renderStat(); };
  }
}

/* ===== Recurring entries ===== */
async function renderRec() {
  const L = (await getMeta('rec')) || [], today = todayLocal();
  const due = L.filter(x => x.last < today.slice(0, 7) && +today.slice(8) >= Math.min(x.dom, 28));
  $('due').innerHTML = due.map(x => `<div class="card">${h(T('مستحقة'))}: ${h(x.op)} · ${h(x.prec)} · ${fmt(x.amt)}<button type="button" class="btn" data-due="${x.id}">${h(T('مراجعة وتأكيد'))}</button></div>`).join('');
  $('due').querySelectorAll('[data-due]').forEach(b => {
    b.onclick = () => {
      const x = L.find(y => y.id == b.dataset.due);
      endEdit();
      dueNow = x.id;
      $('fDay').value = today;
      src = x.src;
      setSeg('fSrc', src);
      fillOps();
      $('fOp').value = x.op;
      fillPrec();
      $('fPrec').value = x.prec;
      kind = x.kind;
      setSeg('fKind', kind);
      $('fAmt').value = x.amt;
      $('fObs').value = x.obs || '';
      updateAmtPreview();
      selfHint();
    };
  });
  $('recList').innerHTML = L.map(x => `<div class="row"><span>${h(x.op)} · ${h(x.prec)} · ${fmt(x.amt)}</span><button type="button" class="small" data-del="${x.id}" aria-label="delete">✕</button></div>`).join('')
    || `<div class="note">${h(T('لا توجد بيانات'))}</div>`;
  $('recList').querySelectorAll('[data-del]').forEach(b => {
    b.onclick = async () => {
      if (!(await uiConfirm(T('حذف العملية المتكررة؟'), { danger: true }))) return;
      await setMeta('rec', L.filter(y => y.id != b.dataset.del));
      renderRec();
    };
  });
}
async function doneDue() {
  if (!dueNow) return;
  const L = (await getMeta('rec')) || [];
  const x = L.find(y => y.id === dueNow);
  if (x) x.last = $('fDay').value.slice(0, 7);
  dueNow = null;
  await setMeta('rec', L);
  renderRec();
}

/* ===== Backups, Export & Import with preview + safety snapshot ===== */
const esc = s => '"' + String(s ?? '').replace(/"/g, '""') + '"';
const bkDir = () => store('bkDir') || 'DOCUMENTS';
const bkPath = f => (bkDir() === 'EXTERNAL_STORAGE' ? 'Download/' : '') + (store('bkName') || 'masrofati') + '/' + f;

function buildCSV() {
  const head = 'DAY,SOURCE,OPERATION,Precision,INCOME,OUTCOME,OBS.,N,CHEQUE';
  const lines = ROWS.slice().sort(cmp).map((r, i) => [r.day, r.src, r.op, r.prec, r.inc || '', r.out || '', r.obs, i + 1, r.chq || ''].map(esc).join(','));
  return '\ufeff' + head + '\n' + lines.join('\n');
}
async function fullData() {
  const meta = {};
  for (const k of ['selfAdj', 'bankAdj', 'budget', 'rec', 'details']) {
    const v = await getMeta(k);
    if (v) meta[k] = v;
  }
  const local = {};
  ['lang', 'theme', 'skin', 'zoom', 'bkDir', 'bkName'].forEach(k => {
    const v = store(k);
    if (v) local[k] = v;
  });
  return JSON.stringify({ app: 'masrofati', rows: ROWS, meta, local });
}
async function savePreImportSnapshot() {
  try {
    const snap = await fullData();
    await setMeta('preImportBackup', snap);
  } catch (e) {
    // Non-fatal if storage quota is tight
  }
}

let backupBusy = false, backupAgain = false;
async function rotateSnapshots(FS, csvData) {
  const today = todayLocal();
  if (store('lastDailySnap') === today) return;
  try {
    const folder = bkPath('backups');
    await FS.writeFile({ path: folder + '/masrofati-' + today + '.csv', data: csvData, directory: bkDir(), encoding: 'utf8', recursive: true });
    store('lastDailySnap', today);
    const listed = await FS.readdir({ path: folder, directory: bkDir() });
    const files = (listed.files || [])
      .map(f => (typeof f === 'string' ? f : f.name))
      .filter(n => /^masrofati-\d{4}-\d{2}-\d{2}\.csv$/.test(n))
      .sort();
    while (files.length > MAX_DAILY_SNAPS) {
      const old = files.shift();
      await FS.deleteFile({ path: folder + '/' + old, directory: bkDir() });
    }
  } catch (e) {
    // Keep main backup healthy even if snapshot pruning is unsupported
  }
}
async function autoBackup() {
  const FS = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.Filesystem;
  if (!FS) return;
  if (backupBusy) { backupAgain = true; return; }
  backupBusy = true;
  try {
    const csvData = buildCSV();
    await FS.writeFile({ path: bkPath('masrofati.csv'), data: csvData, directory: bkDir(), encoding: 'utf8', recursive: true });
    await rotateSnapshots(FS, csvData);
    const n = $('dbNote');
    if (n) n.textContent = T('آخر نسخة احتياطية') + ': ' + new Date().toLocaleString('en-GB');
  } catch (e) {
    const n = $('dbNote');
    if (n) n.textContent = T('تعذّرت النسخة الاحتياطية') + ': ' + (e.message || e);
  }
  backupBusy = false;
  if (backupAgain) { backupAgain = false; autoBackup(); }
}

function parseCSV(t) {
  const out = [];
  let row = [], cur_ = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) {
      if (c === '"' && t[i + 1] === '"') { cur_ += '"'; i++; }
      else if (c === '"') q = false;
      else cur_ += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cur_); cur_ = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && t[i + 1] === '\n') i++;
      row.push(cur_); cur_ = '';
      if (row.length > 1 || row[0]) out.push(row);
      row = [];
    } else cur_ += c;
  }
  if (cur_ || row.length) { row.push(cur_); out.push(row); }
  return out;
}
function isoDate(v) {
  v = (v || '').trim();
  let m = v.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/);
  if (m) return m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
  m = v.match(/^(\d{4})[\/.-](\d{1,2})[\/.-](\d{1,2})/);
  return m ? m[1] + '-' + m[2].padStart(2, '0') + '-' + m[3].padStart(2, '0') : v;
}
const num = v => {
  v = (v || '').replace(/\s/g, '');
  v = /,\d{1,2}$/.test(v) ? v.replace(/\./g, '').replace(',', '.') : v.replace(/,/g, '');
  return parseFloat(v) || 0;
};
function previewText(days, totalIn, totalOut, count) {
  const valid = days.filter(Boolean).sort();
  const range = valid.length ? `${valid[0]} → ${valid[valid.length - 1]}` : '—';
  return `${T('عدد العمليات')}: ${count}\n${T('الفترة')}: ${range}\n${T('مجموع الدخل')}: ${fmt(totalIn)}${cur()}\n${T('مجموع المصروف')}: ${fmt(totalOut)}${cur()}\n\n${T('سيتم حفظ نسخة أمان تلقائيًا قبل الاستبدال.')}`;
}

/* ===== Security: salted SHA-256 PIN lock with grace period & cooldown ===== */
const legacyPinHash = v => [...('mz' + v)].reduce((a, c) => (a * 131 + c.charCodeAt(0)) % 2147483647, 7) + '';
async function sha256Hex(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function hashPin(pin) {
  if (!window.crypto || !crypto.subtle) return legacyPinHash(pin);
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  const salt = [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
  return 'sha256$' + salt + '$' + (await sha256Hex(salt + ':' + pin));
}
async function verifyPin(pin, saved) {
  if (!saved) return false;
  if (saved.startsWith('sha256$') && window.crypto && crypto.subtle) {
    const [, salt, expected] = saved.split('$');
    return (await sha256Hex(salt + ':' + pin)) === expected;
  }
  const ok = legacyPinHash(pin) === saved;
  if (ok && window.crypto && crypto.subtle) {
    store('pin', await hashPin(pin));
  }
  return ok;
}

function lockScreen() {
  const saved = store('pin');
  if (!saved || document.querySelector('.lock')) return;
  const d = document.createElement('div');
  d.className = 'lock';
  const msg = document.createElement('div');
  msg.className = 'note';
  msg.textContent = T('أدخل رمز PIN');
  const inp = document.createElement('input');
  inp.type = 'password';
  inp.setAttribute('inputmode', 'numeric');
  inp.maxLength = 6;
  inp.placeholder = '••••••';

  const checkCooldown = () => {
    const until = +store('pinLockUntil') || 0;
    const left = Math.ceil((until - Date.now()) / 1000);
    if (left > 0) {
      msg.textContent = `${T('تم القفل مؤقتًا. حاول بعد')} ${left} ${T('ثانية')}`;
      inp.disabled = true;
      setTimeout(checkCooldown, 1000);
      return true;
    }
    inp.disabled = false;
    msg.textContent = T('أدخل رمز PIN');
    return false;
  };
  checkCooldown();

  inp.oninput = async () => {
    const v = inp.value;
    if (v.length < 6) return;
    if (await verifyPin(v, store('pin'))) {
      store('pinFails', '0');
      store('pinLockUntil', '0');
      d.remove();
    } else {
      inp.value = '';
      const fails = (+store('pinFails') || 0) + 1;
      store('pinFails', String(fails));
      if (fails >= PIN_MAX_FAILS) {
        store('pinFails', '0');
        store('pinLockUntil', String(Date.now() + PIN_COOLDOWN_MS));
        checkCooldown();
      } else {
        msg.textContent = `${T('رمز غير صحيح')} (${fails}/${PIN_MAX_FAILS})`;
      }
    }
  };
  d.appendChild(msg);
  d.appendChild(inp);
  document.body.appendChild(d);
  setTimeout(() => !inp.disabled && inp.focus(), 60);
}

/* ===== Details customization ===== */
function applyDetails(d) {
  for (const [k, x] of Object.entries(d || {})) {
    const [sr, op] = k.split('|');
    const c = CATS[sr] = CATS[sr] || {};
    c[op] = (c[op] || []).filter(v => !x.hide.includes(v));
    x.add.forEach(v => { if (!c[op].includes(v)) c[op].push(v); });
  }
}

/* ===== Navigation ===== */
function openTab(pageId) {
  document.querySelectorAll('nav button').forEach(x => x.classList.toggle('on', x.dataset.p === pageId));
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('on', p.id === pageId));
  $('ttl').textContent = T({ 'p-add': 'مصروفي', 'p-sum': 'ملخص الشهر', 'p-find': 'بحث', 'p-stat': 'الإحصاء', 'p-set': 'الإعدادات' }[pageId]);
  if (pageId === 'p-sum') renderSummary();
  if (pageId === 'p-set') {
    renderSet();
    $('bCat').innerHTML = [...new Set(ROWS.filter(isCons).map(r => r.op))].sort().map(o => `<option>${h(o)}</option>`).join('');
  }
  if (pageId === 'p-find') { refreshQ(); renderFind(); }
  if (pageId === 'p-stat') renderStat();
}

function renderAll() {
  renderRecent();
  renderSummary();
  renderSet();
}

/* ===== Drag-to-reorder day entries ===== */
document.addEventListener('pointerdown', e => {
  const handle = e.target.closest && e.target.closest('.drag');
  if (!handle) return;
  const el = handle.closest('.di');
  const items = [...el.parentNode.children].filter(x => x.dataset.src === el.dataset.src);
  const from = items.indexOf(el), z = parseFloat(document.body.style.zoom) || 1;
  const rects = items.map(x => x.getBoundingClientRect());
  const y0 = e.clientY + window.scrollY, hgt = rects[from].height;
  let to = from, y = e.clientY;
  e.preventDefault();
  el.classList.add('lift');
  items.forEach(x => x !== el && x.classList.add('slide'));
  const stop = ev => ev.preventDefault();
  document.addEventListener('touchmove', stop, { passive: false });
  const paint = () => {
    const low = rects[0].top - rects[from].top, high = rects[rects.length - 1].bottom - rects[from].bottom;
    const dy = Math.max(low, Math.min(high, y + window.scrollY - y0)), mid = rects[from].top + hgt / 2 + dy;
    el.style.transform = `translateY(${dy / z}px)`;
    to = from;
    items.forEach((x, i) => {
      if (i === from) return;
      const c = rects[i].top + rects[i].height / 2;
      let m = 0;
      if (i > from && mid >= c - 1) { m = -hgt; to = Math.max(to, i); }
      if (i < from && mid <= c + 1) { m = hgt; to = Math.min(to, i); }
      x.style.transform = m ? `translateY(${m / z}px)` : '';
    });
  };
  const timer = setInterval(() => {
    const d = y < 90 ? -12 : y > innerHeight - 110 ? 12 : 0;
    if (d) { window.scrollBy(0, d); paint(); }
  }, 30);
  const move = ev => { y = ev.clientY; paint(); };
  const end = async ev => {
    clearInterval(timer);
    document.removeEventListener('pointermove', move);
    document.removeEventListener('pointerup', end);
    document.removeEventListener('pointercancel', end);
    document.removeEventListener('touchmove', stop);
    if (ev.type === 'pointerup' && to !== from) {
      const rows = items.map(x => ROWS.find(r => r.id == x.dataset.id));
      const keys = rows.map(r => r.seq ?? r.id).sort((a, b) => a - b);
      rows.splice(to, 0, rows.splice(from, 1)[0]);
      for (let i = 0; i < rows.length; i++) { rows[i].seq = keys[i]; await putRow(rows[i]); }
      await reload();
      autoBackup();
    }
    renderSummary();
  };
  document.addEventListener('pointermove', move);
  document.addEventListener('pointerup', end);
  document.addEventListener('pointercancel', end);
});

/* ===== App initialization ===== */
function hideSplash() {
  const s = $('splash');
  if (!s || s.classList.contains('hide')) return;
  s.classList.add('hide');
  setTimeout(() => s.remove(), 350);
}
setTimeout(hideSplash, 4500);

function bindEvents() {
  // Entry form
  $('fOp').onchange = () => { fillPrec(); autoKind(); };
  $('fPrec').onchange = async () => {
    if ($('fPrec').value === '__new') {
      const v = await uiPrompt(T('اكتب التفصيل الجديد'), { placeholder: T('تفصيل جديد') });
      if (v && v.trim()) {
        const o = $('fOp').value;
        CATS[src][o].unshift(v.trim());
        fillPrec();
        $('fPrec').value = v.trim();
      } else {
        $('fPrec').selectedIndex = 0;
      }
    }
    selfHint();
  };
  seg('fSrc', v => { src = v; fillOps(); autoKind(); });
  seg('fKind', v => { kind = v; });

  $('dayToday').onclick = () => { $('fDay').value = todayLocal(); };
  $('dayYest').onclick = () => { $('fDay').value = shiftDays(todayLocal(), -1); };

  buildKeypad();
  $('fAmt').onclick = () => $('pad').classList.toggle('on');
  $('fAmt').addEventListener('keydown', e => { if (['e', 'E', '+', '-'].includes(e.key)) e.preventDefault(); });

  $('saveBtn').onclick = () => saveEntry(false);
  $('noSpendBtn').onclick = () => saveEntry(true);
  $('cancelEditBtn').onclick = endEdit;
  $('delBtn').onclick = deleteCurrent;
  $('allBtn').onclick = () => { showAll = !showAll; renderRecent(); };

  const step = d => {
    const L = ROWS.slice().sort(cmp);
    let i = editId === null ? L.length : L.findIndex(r => r.id === editId);
    i += d;
    if (i < 0) return;
    if (i >= L.length) return endEdit();
    startEdit(L[i].id);
  };
  $('prevE').onclick = () => step(-1);
  $('nextE').onclick = () => step(1);

  $('fObs').addEventListener('focus', () => {
    const L = [...new Set(ROWS.filter(r => r.op === $('fOp').value && r.obs).reverse().map(r => r.obs))].slice(0, 30);
    $('notes').innerHTML = L.map(v => `<option value="${h(v)}">`).join('');
  });

  $('recBtn').onclick = async () => {
    const a = Math.abs(calc($('fAmt').value));
    if (!a) { uiToast(T('اكتب المبلغ')); return; }
    const L = (await getMeta('rec')) || [], d = $('fDay').value || todayLocal();
    L.push({ id: Date.now(), src, op: $('fOp').value, prec: $('fPrec').value, kind, amt: a, obs: $('fObs').value, dom: +d.slice(8), last: d.slice(0, 7) });
    await setMeta('rec', L);
    uiToast(T('أضيفت إلى المتكررة، احفظها أيضًا إن لم تكن مسجّلة'), 3200);
    renderRec();
  };

  // FAB & nav
  $('fab').onclick = () => {
    endEdit();
    openTab('p-add');
    window.scrollTo(0, 0);
    $('pad').classList.add('on');
  };
  document.querySelectorAll('nav button').forEach(b => { b.onclick = () => openTab(b.dataset.p); });

  // Swipe between tabs
  const tabs = [...document.querySelectorAll('nav button')];
  let x0 = null, y0 = 0;
  document.addEventListener('touchstart', e => {
    x0 = e.target.closest('nav,input,select,.drag,.trend,.pad,.modal,.lock') ? null : e.touches[0].clientX;
    y0 = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) < 80 || Math.abs(dy) > 50) return;
    const dir = document.documentElement.dir === 'rtl' ? -1 : 1;
    const i = tabs.findIndex(b => b.classList.contains('on')) + (dx < 0 ? dir : -dir);
    if (tabs[i]) tabs[i].click();
  }, { passive: true });

  // Search
  $('qSrc').onchange = () => { $('qOp').value = ''; refreshQ(); renderFind(); };
  $('qOp').onchange = () => { fillQ(); renderFind(); };
  $('qPrec').onchange = renderFind;
  $('qText').oninput = renderFind;

  // Stats
  $('stPrev').onclick = () => { if (!stLen) return; stKey = shiftPeriod(stKey.slice(0, stLen), -1) + stKey.slice(stLen); stCat = ''; renderStat(); };
  $('stNext').onclick = () => { if (!stLen) return; stKey = shiftPeriod(stKey.slice(0, stLen), 1) + stKey.slice(stLen); stCat = ''; renderStat(); };
  $('stMode').onclick = () => { stLen = stLen === 7 ? 4 : stLen === 4 ? 0 : 7; if (stKey.length < 7) stKey += '-01'; stCat = ''; renderStat(); };

  // Appearance
  const mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  const applyTheme = () => {
    const v = $('theme').value;
    document.documentElement.classList.toggle('dark', v === 'dark' || (v === 'auto' && !!mq && mq.matches));
  };
  const applySkin = v => { document.documentElement.dataset.skin = v; $('skin').value = v; };
  applySkin(store('skin') || '');
  $('skin').onchange = () => { store('skin', $('skin').value); applySkin($('skin').value); };
  $('theme').value = store('theme') || 'auto';
  $('theme').onchange = () => { store('theme', $('theme').value); applyTheme(); };
  if (mq && mq.addEventListener) mq.addEventListener('change', applyTheme);
  applyTheme();

  let z = parseFloat(store('zoom')) || 1;
  const zoom = d => { z = Math.min(1.4, Math.max(0.8, Math.round((z + d) * 10) / 10)); document.body.style.zoom = z; store('zoom', z); };
  zoom(0);
  $('fMinus').onclick = () => zoom(-0.1);
  $('fPlus').onclick = () => zoom(0.1);

  // Language
  $('langBtn').textContent = LANG === 'en' ? 'العربية' : 'English';
  $('langBtn').onclick = () => setLang(LANG === 'en' ? 'ar' : 'en');

  // Reconciliation
  $('lostBtn').onclick = async () => {
    const v = parseFloat($('realPocket').value);
    if (isNaN(v)) return;
    const diff = Math.round((pocketMonth().left - v) * 100) / 100;
    if (!diff) { $('realPocket').value = ''; uiToast(T('الرصيد مطابق')); return; }
    if (!(await uiConfirm(`${T('إضافة مدخل LOST بمبلغ')} ${fmt(diff)}${cur()}?`))) return;
    await addRow({ day: todayLocal(), src: 'COUNT', op: 'OTHER', prec: 'LOST', inc: 0, out: diff, obs: T('الرصيد الفعلي') + ': ' + v });
    $('realPocket').value = '';
    await reload();
    autoBackup();
    renderAll();
  };
  $('bankAdjBtn').onclick = async () => {
    const real = parseFloat($('bankAdj').value);
    if (isNaN(real)) return;
    const diff = Math.round((real - bankBalance(await getMeta('bankAdj'))) * 100) / 100;
    if (!diff) { await uiAlert(T('الرصيد مطابق')); return; }
    if (!(await uiConfirm(`${T('تسجيل الفرق كرسوم بنكية؟')} ${fmt(diff)}${cur()}`))) return;
    await addRow({ day: todayLocal(), src: 'BANK', op: 'Withdraw', prec: 'Expenses', inc: diff, out: 0, obs: T('مطابقة البنك') });
    $('bankAdj').value = '';
    await reload();
    autoBackup();
    renderSet();
  };
  $('selfAdjBtn').onclick = async () => {
    const v = parseFloat($('selfAdj').value);
    if (isNaN(v)) return;
    await setMeta('selfAdj', makeAdjAnchor(v));
    $('selfAdj').value = '';
    renderSet();
    selfHint();
    autoBackup();
    uiToast(T('تم الحفظ'));
  };

  // Budgets
  $('bSave').onclick = async () => {
    const k = $('bCat').value, v = parseFloat($('bAmt').value) || 0;
    if (!k) return;
    if (v > 0) budgets[k] = v; else delete budgets[k];
    await setMeta('budget', budgets);
    $('bAmt').value = '';
    renderBudgetList();
    uiToast(T('تم الحفظ'));
  };

  // PIN lock setup
  $('pinBtn').onclick = async () => {
    if (store('pin')) {
      if (await uiConfirm(T('إزالة الرمز؟'), { danger: true })) {
        store('pin', '');
        store('pinFails', '0');
        store('pinLockUntil', '0');
        uiToast(T('تمت إزالة الرمز'));
      }
      return;
    }
    const a = await uiPrompt(T('رمز جديد من 6 أرقام'), { type: 'password', inputmode: 'numeric', maxlength: 6, style: 'text-align:center;font-size:24px;letter-spacing:6px' });
    if (a === null) return;
    if (!/^\d{6}$/.test(a)) { await uiAlert(T('لم يُحفظ الرمز')); return; }
    const b = await uiPrompt(T('أعد كتابة الرمز'), { type: 'password', inputmode: 'numeric', maxlength: 6, style: 'text-align:center;font-size:24px;letter-spacing:6px' });
    if (b !== a) { await uiAlert(T('الرمزان غير متطابقين')); return; }
    store('pin', await hashPin(a));
    uiToast(T('تم تعيين الرمز'));
  };

  // Shared collapsible cash & pocket counters (same calculation method)
  mountCounter('pocketCountBtn', 'pocketCountBox', {
    getTarget: () => pocketMonth().left,
    applyInputId: 'realPocket',
    diffLabel: 'الفرق عن الجيب'
  });
  mountCounter('boxCountBtn', 'boxCountBox', {
    getTarget: async () => selfBalance(await getMeta('selfAdj')),
    applyInputId: 'selfAdj',
    diffLabel: 'الفرق عن الحصالة'
  });

  // Backup folder & exports/imports
  $('bkDir').value = bkDir();
  $('bkName').value = store('bkName') || 'masrofati';
  $('bkSave').onclick = async () => {
    store('bkDir', $('bkDir').value);
    store('bkName', $('bkName').value.replace(/[\\/:*?"<>|.]/g, '').trim() || 'masrofati');
    $('bkName').value = store('bkName');
    await autoBackup();
    uiToast(T('تم حفظ المجلد'));
  };
  $('shareBtn').onclick = async () => {
    const P = (window.Capacitor && Capacitor.Plugins) || {};
    if (!P.Share || !P.Filesystem) { $('dbNote').textContent = T('المشاركة غير متاحة هنا'); return; }
    try {
      store('lastCopy', Date.now());
      const f = await P.Filesystem.writeFile({ path: 'masrofati.csv', data: buildCSV(), directory: 'CACHE', encoding: 'utf8' });
      await P.Share.share({ title: 'masrofati.csv', files: [f.uri] });
    } catch (e) { $('dbNote').textContent = e.message || e; }
  };
  $('expBtn').onclick = () => {
    if (window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.Filesystem) { autoBackup(); return; }
    const blob = new Blob([buildCSV()], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'masrofati_' + todayLocal() + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  };
  $('impBtn').onclick = () => $('impFile').click();
  $('impFile').onchange = async e => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    const buf = await f.arrayBuffer();
    let t;
    try { t = new TextDecoder('utf-8', { fatal: true }).decode(buf); }
    catch (x) { t = new TextDecoder('windows-1256').decode(buf); }
    const rs = parseCSV(t.replace(/^\ufeff/, '')).slice(1).filter(a => a.some(v => v.trim()));
    if (!rs.length) { await uiAlert(T('ملف غير صالح')); return; }

    const days = rs.map(a => isoDate(a[0]));
    const totalIn = rs.reduce((s, a) => s + num(a[4]), 0);
    const totalOut = rs.reduce((s, a) => s + num(a[5]), 0);
    const ok = await uiConfirm(previewText(days, totalIn, totalOut, rs.length), { title: T('معاينة الاستيراد'), danger: true });
    if (!ok) return;

    await savePreImportSnapshot();
    await new Promise(r => { const q = tx('rows', 'readwrite').clear(); q.onsuccess = r; });
    await new Promise(r => {
      const tt = db.transaction('rows', 'readwrite'), s = tt.objectStore('rows');
      const rank = [];
      rs.map((a, i) => ({ i, day: isoDate(a[0]), src: a[1], n: parseInt(a[7], 10) || i })).sort(cmp2).forEach((x, k) => { rank[x.i] = k + 1; });
      rs.forEach((a, i) => s.add({ seq: rank[i], chq: (a[8] || '').trim(), day: isoDate(a[0]), src: a[1], op: a[2], prec: a[3], inc: num(a[4]), out: num(a[5]), obs: a[6] || '' }));
      tt.oncomplete = r;
    });
    await reload();
    await normalize();
    for (const k of ['selfAdj', 'bankAdj']) {
      const a = await getMeta(k);
      if (a) await setMeta(k, makeAdjAnchor(a.value));
    }
    $('dbNote').textContent = `${T('تم الاستيراد')}: ${rs.length} ${T('سطر')}`;
    renderAll();
    autoBackup();
  };

  $('fullBtn').onclick = async () => {
    const data = await fullData(), P = (window.Capacitor && Capacitor.Plugins) || {};
    try {
      if (P.Filesystem) {
        const o = { path: 'masrofati-full.json', data, directory: 'CACHE', encoding: 'utf8' };
        const f = await P.Filesystem.writeFile(o);
        await P.Filesystem.writeFile({ ...o, path: bkPath(o.path), directory: bkDir(), recursive: true });
        store('lastCopy', Date.now());
        await P.Share.share({ files: [f.uri] });
      } else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
        a.download = 'masrofati-full.json';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      }
    } catch (e) { await uiAlert(e.message || String(e)); }
  };

  const restoreFromJSON = async raw => {
    let d;
    try { d = JSON.parse(raw); } catch (x) { /* invalid */ }
    if (!d || d.app !== 'masrofati' || !Array.isArray(d.rows)) { await uiAlert(T('ملف غير صالح')); return; }
    const days = d.rows.map(r => r.day);
    const totalIn = d.rows.reduce((s, r) => s + (r.inc || 0), 0);
    const totalOut = d.rows.reduce((s, r) => s + (r.out || 0), 0);
    const ok = await uiConfirm(previewText(days, totalIn, totalOut, d.rows.length), { title: T('معاينة الاستيراد'), danger: true });
    if (!ok) return;

    await savePreImportSnapshot();
    await new Promise(r => { const q = tx('rows', 'readwrite').clear(); q.onsuccess = r; });
    for (const r of d.rows) await putRow(r);
    const meta = d.meta || {};
    for (const k of ['selfAdj', 'bankAdj', 'budget', 'rec', 'details']) await setMeta(k, meta[k] || null);
    Object.entries(d.local || {}).forEach(([k, v]) => store(k, v));
    location.reload();
  };

  $('fullFile').onchange = async e => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    await restoreFromJSON(await f.text());
  };
  $('restorePreBtn').onclick = async () => {
    const raw = await getMeta('preImportBackup');
    if (!raw) return;
    await restoreFromJSON(raw);
  };

  // Visibility & Capacitor lifecycle (single backButton handler!)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      store('hiddenAt', String(Date.now()));
      autoBackup();
    } else {
      const hiddenAt = +store('hiddenAt') || 0;
      if (hiddenAt && Date.now() - hiddenAt >= PIN_GRACE_MS) lockScreen();
      store('hiddenAt', '0');
    }
  });

  const App = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.App;
  if (App) {
    App.addListener('pause', () => {
      store('hiddenAt', String(Date.now()));
      autoBackup();
    });
    App.addListener('backButton', async () => {
      if (activeModalCancel) return activeModalCancel();
      if ($('pad').classList.contains('on')) return $('pad').classList.remove('on');
      if (editId !== null) return endEdit();
      if ($('p-sum').classList.contains('on') && path.length) return go(path[path.length - 2] || '');
      if (!$('p-add').classList.contains('on')) return openTab('p-add');
      await autoBackup();
      App.exitApp();
    });
  }
}

async function initDetailsEditor() {
  const det = (await getMeta('details')) || {};
  applyDetails(det);
  fillPrec();
  const dKeys = () => Object.entries(CATS).flatMap(([sr, o]) => Object.keys(o).map(op => sr + '|' + op));
  const dFill = () => {
    const [sr, op] = $('dOp').value.split('|');
    $('dPrec').innerHTML = ((CATS[sr] || {})[op] || []).map(v => `<option>${h(v)}</option>`).join('');
  };
  $('dOp').innerHTML = dKeys().map(k => `<option value="${h(k)}">${h(k.replace('|', ' · '))}</option>`).join('');
  dFill();
  $('dOp').onchange = dFill;
  const editDet = async (v, add) => {
    if (!v) return;
    const k = $('dOp').value, x = det[k] = det[k] || { add: [], hide: [] };
    x.add = x.add.filter(y => y !== v);
    x.hide = x.hide.filter(y => y !== v);
    (add ? x.add : x.hide).push(v);
    await setMeta('details', det);
    applyDetails(det);
    dFill();
    fillPrec();
  };
  $('dAdd').onclick = () => { editDet($('dNew').value.trim(), true); $('dNew').value = ''; };
  $('dDel').onclick = async () => {
    const v = $('dPrec').value;
    if (v && (await uiConfirm(`${T('حذف التفصيل')} ${v}?`, { danger: true }))) editDet(v, false);
  };
}

(async () => {
  $('fDay').value = todayLocal();
  db = await openDB();
  await reload();
  await normalize();
  budgets = (await getMeta('budget')) || {};
  fillOps();
  autoKind();
  await initDetailsEditor();
  bindEvents();
  refreshQ();
  $('bCat').innerHTML = [...new Set(ROWS.filter(isCons).map(r => r.op))].sort().map(o => `<option>${h(o)}</option>`).join('');
  await renderRec();
  lockScreen();
  if (Date.now() - (+store('lastCopy') || 0) > 7 * 864e5) {
    $('remind').innerHTML = `<div class="card">${h(T('مر أسبوع دون نسخة خارج الهاتف: الإعدادات ← حفظ نسخة إلى…'))}</div>`;
  }
  translate();
  renderAll();
  autoBackup();
  setTimeout(hideSplash, 700);

  if (!LANG) {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;background:var(--bg);z-index:20;display:flex;flex-direction:column;justify-content:center;padding:24px';
    d.innerHTML = '<button type="button" class="btn">العربية</button><button type="button" class="btn alt">English</button>';
    d.children[0].onclick = () => setLang('ar');
    d.children[1].onclick = () => setLang('en');
    document.body.appendChild(d);
  }
})();

// open each tab at the top
document.querySelectorAll('nav button[data-p]').forEach(b => b.addEventListener('click', () => window.scrollTo(0, 0)));
