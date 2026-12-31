/* ryandestler.com site script, loaded by the Lofty Custom Script box (Site Settings > Tools > Custom Style & Script).
   Source of truth: Website repo rd-site-script/rd-site.js. Build 20261231a. */
(function () {
/* Ad click IDs: keep msclkid (Bing) and gclid (Google) for 90 days in localStorage */
(function () {
if (window.__rdClickIds) { return; }
window.__rdClickIds = true;
try {
var now = new Date().getTime(), qs = new URLSearchParams(location.search);
var get = function (k) { return String(qs.get(k) || '').replace(/^\s+|\s+$/g, '').slice(0, 300); };
var keep = function (key, v) {
try {
if (v) { localStorage.setItem(key, JSON.stringify({ v: v, t: now })); return; }
var raw = localStorage.getItem(key), o = null;
if (raw === null) { return; }
try { o = JSON.parse(raw); } catch (e1) {}
if (!o || !o.v || !(now - o.t < 7776000000)) { localStorage.removeItem(key); }
} catch (e2) {}
};
var ms = get('msclkid');
if (!ms && /^(bing|microsoft)/i.test(get('utm_source')) && /^[0-9a-f]{32}$/i.test(get('utm_content'))) { ms = get('utm_content'); }
keep('rd_msclkid', ms);
keep('rd_gclid_ls', get('gclid'));
} catch (e3) {}
})();

/* Home value address capture -> n8n (abandoned address leads) */
(function () {
if (window.__rdAddrCap) { return; }
window.__rdAddrCap = true;
var HOOK = 'https://n8n.srv1881019.hstgr.cloud/webhook/rd-home-value-address';
var addr = '', started = false, done = false, sent = false, timer = null;
try { var q = new URLSearchParams(location.search); if (q.get('address')) { addr = q.get('address'); } } catch (e1) {}
var attr = {};
try {
var qs = new URLSearchParams(location.search);
['gclid', 'utm_source', 'utm_campaign', 'utm_medium', 'utm_term', 'utm_content'].forEach(function (k) {
if (qs.get(k)) { sessionStorage.setItem('rd_' + k, qs.get(k)); }
attr[k] = sessionStorage.getItem('rd_' + k) || '';
});
} catch (e2) {}
function gclFromCookie() {
var m = document.cookie.match(/(?:^|;\s*)_gcl_aw=([^;]+)/);
return m ? decodeURIComponent(m[1]).split('.').slice(2).join('.') : '';
}
function msclkid() {
var v = '';
try { v = new URLSearchParams(location.search).get('msclkid') || ''; } catch (e8) {}
if (!v) { try { var o = JSON.parse(localStorage.getItem('rd_msclkid') || 'null'); if (o && o.v && new Date().getTime() - o.t < 7776000000) { v = String(o.v); } } catch (e7) {} }
return v;
}
function setAddr(v) {
v = String(v || '').replace(/\s+/g, ' ').trim();
if (v.length < 6) { return; }
if (addr.indexOf(',') > -1 && v.indexOf(',') === -1) { return; }
addr = v;
}
function box() { return document.querySelector('.md-evaluation-banner'); }
function shown(el) { return !!(el && (el.offsetWidth || el.offsetHeight)); }
function emailField(r) {
var ins = r ? r.querySelectorAll('input') : [];
for (var i = 0; i < ins.length; i++) { if (/email/i.test(ins[i].placeholder || '')) { return ins[i]; } }
return null;
}
function readStep1(r) { var s1 = r && r.querySelector('input.input'); if (s1) { setAddr(s1.value); } }
function oaF() { if (oaF.d) { return; } oaF.d = 1; try { oaiq("measure", "registration_completed", { type: "customer_action" }); uetq.push("event","full_lead",{}); } catch (e6) {} }
function send() {
if (sent || done || !started || !addr) { return; }
sent = true;
try { oaiq("measure", "lead_created", { type: "customer_action" }); uetq.push("event","address_lead",{}); } catch (e5) {}
if (timer) { clearTimeout(timer); }
var p = new URLSearchParams({
address: addr, page: location.pathname,
gclid: attr.gclid || gclFromCookie() || '',
utm_source: attr.utm_source || '', utm_campaign: attr.utm_campaign || ''
});
try {
var ex = [['msclkid', msclkid()], ['utm_medium', attr.utm_medium], ['utm_term', attr.utm_term], ['utm_content', attr.utm_content]];
for (var xi = 0; xi < ex.length; xi++) { if (ex[xi][1]) { p.append(ex[xi][0], ex[xi][1]); } }
} catch (e9) {}
var beacon = function () { try { navigator.sendBeacon(HOOK, p); } catch (e3) {} };
try {
fetch(HOOK, { method: 'POST', body: p, keepalive: true, mode: 'no-cors' }).then(null, beacon);
} catch (e4) { beacon(); }
}
function pick(e) {
var li = e.target && e.target.closest && e.target.closest('ul.autocomplete li');
if (li) { setAddr(li.innerText); }
}
document.addEventListener('mousedown', pick, true);
document.addEventListener('touchstart', pick, true);
document.addEventListener('keydown', function (e) {
if (e.key !== 'Enter') { return; }
var sel = document.querySelector('ul.autocomplete li.selected');
if (sel) { setAddr(sel.innerText); } else { readStep1(box()); }
}, true);
document.addEventListener('click', function (e) {
pick(e);
var r = box();
if (!r || !e.target.closest) { return; }
if (!e.target.closest('.md-evaluation-banner .submit-btn, .md-evaluation-banner .submit')) { return; }
readStep1(r);
var em = emailField(r);
if (em && shown(em) && /.+@.+\..+/.test(em.value)) { done = true; oaF(); }
}, true);
setInterval(function () {
var sa = /seller-appointment/.test(location.pathname) && document.getElementById('rd-address');
if (sa) {
if (!sa.__rdHooked) {
sa.__rdHooked = true;
if (addr && !sa.value) { sa.value = addr; }
var sf = sa.closest('form');
if (sf) { sf.addEventListener('submit', function () { done = true; oaF(); }, true); }
if (addr && !started) { started = true; timer = setTimeout(send, 600000); }
}
setAddr(sa.value);
return;
}
var r = box();
if (!r) { return; }
var s1 = r.querySelector('input.input');
if (!started && shown(s1)) { setAddr(s1.value); }
var em = emailField(r);
if (em && shown(em)) {
if (!started) { started = true; readStep1(r); timer = setTimeout(send, 600000); }
} else if (started && !done && !shown(s1)) { done = true; }
}, 500);
window.addEventListener('pagehide', send);
document.addEventListener('visibilitychange', function () {
if (document.visibilityState === 'hidden') { send(); }
});
})();

/* Conversion events -> Bing UET + Google Analytics (shared by the blocks below) */
(function () {
if (window.__rdFire) { return; }
var last = {};
window.__rdFire = function (name, gap) {
try {
var now = new Date().getTime(), path = location.pathname, k = name + ' ' + path;
if (last[k] && now - last[k] < gap) { return false; }
last[k] = now;
try { window.uetq = window.uetq || []; window.uetq.push('event', name, { event_category: 'lead', event_label: path }); } catch (e1) {}
try { if (typeof window.gtag === 'function') { window.gtag('event', name, { page_path: path }); } } catch (e2) {}
return true;
} catch (e3) { return false; }
};
})();

/* Lofty sign-ups and Lofty forms: read Lofty's own requests (passive, never changes them) -> lofty_signup / form_lead */
(function () {
if (window.__rdLeadEv) { return; }
window.__rdLeadEv = true;
var PATHS = { 'leadregister': 1, 'auto/leadregister': 1, 'unrestricted/leadregister': 1, 'third-party/register': 1, 'third-party/login/googleautoregister': 1, 'leavemsg': 2 };
var act = null;
function fire(n) { try { if (window.__rdFire) { window.__rdFire(n, 10000); } } catch (e) {} }
function el1(n) { while (n && n.nodeType !== 1) { n = n.parentNode; } return n; }
function inside(n, sel) { try { n = el1(n); return !!(n && n.closest && n.closest(sel)); } catch (e) { return false; } }
function onAct(e) { try { act = { t: new Date().getTime(), el: e.target }; } catch (e1) {} }
function where() {
var a = act;
if (!a || new Date().getTime() - a.t > 120000) { return ''; }
if (inside(a.el, '.md-evaluation-banner')) { return 'eval'; }
if (inside(a.el, '.md-form')) { return 'form'; }
return '';
}
function kindOf(m, u) {
try {
if (String(m || 'GET').toUpperCase() !== 'POST') { return 0; }
var p = String(u || '');
try { p = new URL(p, location.href).pathname; } catch (e1) { p = p.split(/[?#]/)[0]; }
var i = p.indexOf('/api-site/');
if (i < 0) { return 0; }
p = p.slice(i + 10).replace(/\/+$/, '').toLowerCase();
return PATHS.hasOwnProperty(p) ? PATHS[p] : 0;
} catch (e2) { return 0; }
}
function parse(t) { if (t && typeof t === 'object') { return t; } try { return JSON.parse(String(t)); } catch (e) { return null; } }
function hasId(u) { return !!(u && typeof u === 'object' && u.id !== undefined && u.id !== null && u.id !== '' && u.id !== 0); }
function msgOk(b) {
if (!b || typeof b !== 'object') { return true; }
if (b.success === false) { return false; }
var c = b.code, num = typeof c === 'number' || (typeof c === 'string' && /^\s*-?\d+\s*$/.test(c));
if (num && +c !== 0 && +c !== 200 && (b.message || b.msg || b.errorMsg || b.error)) { return false; }
return true;
}
/* one lead = one conversion: a register + leaveMsg pair from the same submit (e.g. a listing inquiry) must not count as lofty_signup AND form_lead */
var lastOk = 0;
function judge(kind, at, status, b) {
try {
if (!(status >= 200 && status < 300)) { return; }
if (kind === 2 ? !msgOk(b) : !(b && (hasId(b.user) || (b.data && hasId(b.data.user))))) { return; }
var now = new Date().getTime(), dup = now - lastOk < 10000;
lastOk = now;
if (dup || at === 'eval') { return; }
fire(at === 'form' || kind === 2 ? 'form_lead' : 'lofty_signup');
} catch (e) {}
}
try { document.addEventListener('click', onAct, true); document.addEventListener('submit', onAct, true); } catch (e0) {}
try {
var XP = window.XMLHttpRequest && window.XMLHttpRequest.prototype;
if (XP && typeof XP.open === 'function' && typeof XP.send === 'function') {
var oOpen = XP.open, oSend = XP.send;
XP.open = function (m, u) {
try { this.__rdReq = [m, u]; } catch (e1) {}
return oOpen.apply(this, arguments);
};
XP.send = function () {
try {
var x = this, r = x.__rdReq, kind = r ? kindOf(r[0], r[1]) : 0;
if (kind) {
var at = where();
var h = function () {
try {
x.removeEventListener('loadend', h);
var rt = x.responseType, b = null;
if (rt === 'json') { b = x.response; } else if (!rt || rt === 'text') { b = parse(x.responseText); }
judge(kind, at, x.status, b);
} catch (e2) {}
};
x.addEventListener('loadend', h);
}
} catch (e3) {}
return oSend.apply(this, arguments);
};
}
} catch (e4) {}
try {
var oFetch = window.fetch;
if (typeof oFetch === 'function') {
window.fetch = function (input, init) {
var pr = oFetch.apply(this, arguments);
try {
var kind = kindOf((init && init.method) || (input && input.method) || 'GET', (input && input.url) || input);
if (kind && pr && typeof pr.then === 'function') {
var at = where();
pr.then(function (res) {
try {
if (!res || !(res.status >= 200 && res.status < 300)) { return; }
res.clone().text().then(function (t) { judge(kind, at, res.status, parse(t)); }, function () {});
} catch (e5) {}
}, function () {});
}
} catch (e6) {}
return pr;
};
}
} catch (e7) {}
})();

/* Calendly booking -> appointment_booked */
(function () {
if (window.__rdCal) { return; }
window.__rdCal = true;
try {
window.addEventListener('message', function (e) {
try {
var h = String(e.origin || '').replace(/^[a-z]+:\/\//i, '').replace(/:\d+$/, '').toLowerCase();
if (h !== 'calendly.com' && !/\.calendly\.com$/.test(h)) { return; }
var d = e.data;
if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e1) { return; } }
if (d && d.event === 'calendly.event_scheduled' && window.__rdFire) { window.__rdFire('appointment_booked', 1e13); }
} catch (e2) {}
});
} catch (e3) {}
})();

/* Call and text taps -> phone_tap / text_tap */
(function () {
if (window.__rdTaps) { return; }
window.__rdTaps = true;
try {
document.addEventListener('click', function (e) {
try {
var a = e.target;
while (a && a.nodeType !== 1) { a = a.parentNode; }
a = a && a.closest ? a.closest('a[href]') : null;
if (!a || !window.__rdFire) { return; }
var h = String(a.getAttribute('href') || '').replace(/^\s+/, '').toLowerCase();
if (h.indexOf('tel:') === 0) { window.__rdFire('phone_tap', 3000); } else if (h.indexOf('sms:') === 0) { window.__rdFire('text_tap', 3000); }
} catch (e1) {}
}, true);
} catch (e2) {}
})();

/* FormSubmit thank-you page -> Google generate_lead once per session (Bing counts this page with a destination goal) */
(function () {
if (window.__rdTy) { return; }
window.__rdTy = true;
var tries = 0, sent = false;
function go() {
try {
if (sent || !/^\/thank-you/i.test(location.pathname)) { return; }
try { if (sessionStorage.getItem('rd_ty_lead')) { return; } } catch (e1) {}
if (typeof window.gtag !== 'function') { if (++tries <= 20) { setTimeout(go, 500); } return; }
sent = true;
try { sessionStorage.setItem('rd_ty_lead', '1'); } catch (e2) {}
window.gtag('event', 'generate_lead', { form_type: 'formsubmit' });
} catch (e3) {}
}
go();
})();

/* Listing-alert buttons: [data-rd-alerts] opens Lofty's own sign-up pop with its own heading */
(function () {
if (window.__rdAlerts) { return; }
window.__rdAlerts = true;
var saved = [], watch = null, poll = null;
var SKIP = 'button, a, label, input, select, textarea, option, [class*="btn"], [class*="icon"]';
var ACCT = '.md-header .item-account, .md-header .item-user, .md-header .item-logout, .md-header .head-account .avatar';
function el1(n) { while (n && n.nodeType !== 1) { n = n.parentNode; } return n; }
function txt(n) { return String((n && n.textContent) || '').replace(/\s+/g, ' ').replace(/^ | $/g, ''); }
function shown(n) { try { return !!(n && (n.offsetWidth || n.offsetHeight) && getComputedStyle(n).visibility !== 'hidden'); } catch (e) { return false; } }
function firstShown(list) { for (var i = 0; i < list.length; i++) { if (shown(list[i])) { return list[i]; } } return null; }
function regTarget() {
var lis = document.querySelectorAll('li.item-regist'), li = firstShown(lis) || lis[0], i, j;
if (li) {
var sp = li.querySelectorAll('span');
for (i = 0; i < sp.length; i++) { if (txt(sp[i])) { return sp[i]; } }
return sp[0] || li;
}
var all = document.querySelectorAll('.md-header *'), hits = [];
for (i = 0; i < all.length; i++) {
if (txt(all[i]).toUpperCase() !== 'REGISTER') { continue; }
var deeper = false, kids = all[i].children || [];
for (j = 0; j < kids.length; j++) { if (txt(kids[j]).toUpperCase() === 'REGISTER') { deeper = true; break; } }
if (!deeper) { hits.push(all[i]); }
}
return firstShown(hits) || hits[0] || null;
}
function signedIn(t) { return !t || (!shown(t) && !!firstShown(document.querySelectorAll(ACCT))); }
function press(t) {
var types = ['mousedown', 'mouseup', 'click'];
for (var i = 0; i < types.length; i++) {
try {
var ev;
try { ev = new MouseEvent(types[i], { bubbles: true, cancelable: true, view: window }); } catch (e1) { ev = document.createEvent('MouseEvents'); ev.initMouseEvent(types[i], true, true, window, 1, 0, 0, 0, 0, false, false, false, false, 0, null); }
t.dispatchEvent(ev);
} catch (e2) {}
}
}
function toListings(b, mayGo) {
var blk = firstShown(document.querySelectorAll('.md-house, .md-search-result')) || firstShown(document.querySelectorAll('.md-search'));
if (blk) {
var y = blk.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - 80;
try { window.scrollTo({ top: y, behavior: 'smooth' }); } catch (e1) { window.scrollTo(0, y); }
return;
}
var a = mayGo && b.closest ? b.closest('a[href]') : null, h = a ? a.getAttribute('href') || '' : '';
if (h && !/^\s*(#|javascript:)/i.test(h)) { location.href = a.href; }
}
function own(n) {
var s = '', c = n.childNodes;
for (var i = 0; i < c.length; i++) { if (c[i].nodeType === 3) { s += c[i].nodeValue; } }
return s.replace(/\s+/g, ' ').replace(/^ | $/g, '');
}
function size(n) { try { return parseFloat(getComputedStyle(n).fontSize) || 0; } catch (e) { return 0; } }
function setText(n, v) {
var w = document.createTreeWalker(n, 4, null, false), t, list = [], i;
while ((t = w.nextNode())) { if (/\S/.test(t.nodeValue)) { list.push(t); } }
for (i = 0; i < list.length; i++) { var nv = i ? '' : v; saved.push([list[i], list[i].nodeValue, nv]); list[i].nodeValue = nv; }
}
function restore() {
if (watch) { clearInterval(watch); watch = null; }
for (var i = 0; i < saved.length; i++) { try { if (saved[i][0].nodeValue === saved[i][2]) { saved[i][0].nodeValue = saved[i][1]; } } catch (e) {} }
saved = [];
}
function skipped(n, pop) { var c = n.closest ? n.closest(SKIP) : null; return !!(c && c !== pop && pop.contains(c)); }
/* a heading split over inline spans (<h3><span>See Every</span> <em>Photo</em></h3>) is rewritten as a whole */
function blockOf(n, pop) {
try {
while (n.parentNode && n.parentNode !== pop && pop.contains(n.parentNode) && getComputedStyle(n).display === 'inline' && !own(n.parentNode) && !skipped(n.parentNode, pop)) { n = n.parentNode; }
} catch (e) {}
return n;
}
/* the pop's current Lofty text, matched first; the font-size heuristic is only the fallback */
function known(pop, re, after) {
var all = pop.getElementsByTagName('*'), hit = null;
for (var i = 0; i < all.length; i++) {
var n = all[i];
if (after && (n === after || after.contains(n) || n.contains(after) || !(after.compareDocumentPosition(n) & 4))) { continue; }
if (re.test(txt(n)) && shown(n) && !skipped(n, pop)) { hit = n; }
}
return hit;
}
function apply(pop, head, sub) {
if (!head && !sub) { return true; }
var all = pop.getElementsByTagName('*'), bl = [], i, h = known(pop, /^see every photo\s*(&|and)\s*details?$/i, null), hs = -1, para = null;
if (!h) {
for (i = 0; i < all.length; i++) {
var n = all[i], t = own(n);
if (t.length >= 3 && /[a-z]/i.test(t) && shown(n) && !skipped(n, pop)) { bl.push(n); }
}
for (i = 0; i < bl.length; i++) { var s = size(bl[i]); if (s > hs) { h = bl[i]; hs = s; } }
if (!h) { return false; }
h = blockOf(h, pop);
}
para = known(pop, /^free account/i, h);
if (!para) {
if (!bl.length) {
for (i = 0; i < all.length; i++) { var m = all[i], mt = own(m); if (mt.length >= 3 && /[a-z]/i.test(mt) && shown(m) && !skipped(m, pop)) { bl.push(m); } }
}
for (i = 0; i < bl.length; i++) {
if (bl[i] === h || h.contains(bl[i]) || bl[i].contains(h) || !(h.compareDocumentPosition(bl[i]) & 4)) { continue; }
if (own(bl[i]).length >= 20) { para = blockOf(bl[i], pop); break; }
}
}
if (head) { setText(h, head); }
if (sub && para) { setText(para, sub); }
if (watch) { clearInterval(watch); }
watch = setInterval(function () { try { if (!shown(pop)) { restore(); } } catch (e) { restore(); } }, 400);
return true;
}
function stop() { if (poll) { clearInterval(poll); poll = null; } }
function open(b, head, sub) {
try {
var t = regTarget();
if (signedIn(t)) { toListings(b, true); return; }
stop();
restore();
if (!firstShown(document.querySelectorAll('.pop.sign-log'))) { press(t); }
var n = 0;
poll = setInterval(function () {
try {
var pop = firstShown(document.querySelectorAll('.pop.sign-log'));
if (pop && apply(pop, head, sub)) { stop(); return; }
if (++n >= 30) { stop(); if (!pop) { toListings(b, false); } }
} catch (e1) { stop(); }
}, 100);
} catch (e2) {}
}
try {
document.addEventListener('click', function (e) {
try {
var t = el1(e.target), b = t && t.closest ? t.closest('[data-rd-alerts]') : null;
if (!b) { return; }
e.preventDefault();
var head = b.getAttribute('data-rd-alerts') || '', sub = b.getAttribute('data-rd-alerts-sub') || '';
setTimeout(function () { open(b, head, sub); }, 0);
} catch (e1) {}
}, true);
/* the buttons are role="button" links, so Space opens them too (Enter already fires a click) */
document.addEventListener('keydown', function (e) {
try {
if (e.key !== ' ' && e.key !== 'Spacebar' && e.keyCode !== 32) { return; }
var t = el1(e.target), b = t && t.closest ? t.closest('[data-rd-alerts]') : null;
if (!b) { return; }
e.preventDefault();
var head = b.getAttribute('data-rd-alerts') || '', sub = b.getAttribute('data-rd-alerts-sub') || '';
setTimeout(function () { open(b, head, sub); }, 0);
} catch (e1) {}
}, true);
} catch (e2) {}
})();

/* Privacy Policy link in the footer of every page (31 Dec 2026). The Microsoft Advertising
   agreement asks for a prominent privacy policy link on every page an ad sends people to.
   Lofty's footer only links to its generic /site/privacy-terms, and its Custom Content box
   did not save a link, so the link is added here, under the address in the footer's contact
   column. Lofty renders that column more than once (desktop and phone copies), so every copy
   gets one. Re-checked for 20 s in case Lofty redraws the footer. */
(function () {
if (window.__rdPrivacyLink) { return; }
window.__rdPrivacyLink = true;
var HREF = 'https://ryandestler.com/privacy', tries = 0, timer = null;
function has(n) {
var as = n.getElementsByTagName('a');
for (var i = 0; i < as.length; i++) { if (/^(https?:\/\/(www\.)?ryandestler\.com)?\/privacy\/?$/i.test(as[i].getAttribute('href') || '')) { return true; } }
return false;
}
function link() {
var a = document.createElement('a');
a.href = HREF;
a.className = 'rd-privacy-link';
a.textContent = 'Privacy Policy';
a.style.cssText = 'color:inherit;text-decoration:underline;text-underline-offset:3px';
return a;
}
function addTo(f) {
try {
var cs = f.querySelectorAll('.custom-content'), i;
if (cs.length) {
for (i = 0; i < cs.length; i++) { if (!has(cs[i])) { (cs[i].querySelector('p') || cs[i]).appendChild(link()); } }
return;
}
if (has(f)) { return; }
var t = f.querySelector('a[href*="privacy-terms"]');
if (t && t.parentNode) {
var sep = document.createTextNode(' | ');
t.parentNode.insertBefore(sep, t);
t.parentNode.insertBefore(link(), sep);
return;
}
var d = document.createElement('p');
d.style.cssText = 'margin:8px 0 0;font-size:12px';
d.appendChild(link());
f.appendChild(d);
} catch (e) {}
}
function add() {
try {
var fs = document.querySelectorAll('.md-footer');
for (var i = 0; i < fs.length; i++) { addTo(fs[i]); }
} catch (e) {}
}
function tick() { add(); if (++tries >= 40 && timer) { clearInterval(timer); timer = null; } }
add();
try { timer = setInterval(tick, 500); } catch (e2) {}
})();
})();
