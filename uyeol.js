(function () {
if (window.__duoWa) return; window.__duoWa = 1;
var ANAHTAR = 'duo_wa_izin', SURE = 2 * 60 * 60 * 1000;
var KIP = [
['cbIletisimIzin', 'Kampanya, duyuru ve bilgilendirmelerden e-posta, <b>SMS</b> ve <b>WhatsApp</b> ile haberdar olmak istiyorum.'],
['cbSmsIzin', 'Kampanya, duyuru ve bilgilendirmelerden <b>SMS</b> ve <b>WhatsApp</b> ile haberdar olmak istiyorum.']];
function kutu() { for (var i = 0; i < KIP.length; i++) { var c = document.getElementById(KIP[i][0]); if (c) return { c: c, m: KIP[i][1], id: KIP[i][0] }; } return null; }

function tel(v) { var d = String(v || '').replace(/\D/g, '').slice(-10); return /^5\d{9}$/.test(d) ? '+90' + d : ''; }
function oku() { var k; try { k = JSON.parse(sessionStorage.getItem(ANAHTAR) || 'null'); } catch (x) {} return k && Date.now() - k.z <= SURE ? k : null; }
function sil() { try { sessionStorage.removeItem(ANAHTAR); } catch (x) {} }
// Insider'a izin yaz. ek: kimlik alanlar\u0131 (yaln\u0131z bo\u015fsa doldurulur). Ba\u015far\u0131l\u0131ysa true.
function gonder(k, ek) {
var io = window.insider_object, I = window.Insider;
if (!io || !I || !I.eventManager) return false;
io.user = io.user || {};
for (var a in ek) if (ek[a] && !io.user[a]) io.user[a] = ek[a];
if (!io.user.phone_number) io.user.phone_number = k.p;
io.user.gdpr_optin = true; io.user.whatsapp_optin = true;
try { I.eventManager.dispatch('init-manager:re-initialize'); } catch (x) { return false; }
return true;
}

// 1\u20132: \u00dcye ol sayfas\u0131
if (/^\/uyeol/i.test(location.pathname)) {
var n = 0, t = setInterval(function () {
var k = kutu(), l = k && document.querySelector('label.newSocialChkSozlesmeTranslate[for=' + k.id + ']');
if (l && l.textContent.trim()) { l.innerHTML = k.m; l.querySelectorAll('b').forEach(function (b) { b.style.fontWeight = '700'; }); clearInterval(t); }
else if (++n > 50) clearInterval(t);
}, 200);
// Do\u011fum tarihi: \u00fcst\u00fcne ba\u015fl\u0131k, "G\u00fcn/Ay/Y\u0131l" k\u0131sa adlar; telefonda \u00fc\u00e7 kutu yan yana (Ticimax alt alta diziyor).
// Alan formdan kald\u0131r\u0131l\u0131rsa 10 sn arar, bulamazsa sessizce durur.
var st = document.createElement('style');
st.textContent = '.duo-dg-b{font-family:inherit;font-size:14px;font-weight:600;color:#15284b;margin:6px 0 8px 2px;letter-spacing:.01em}.duo-dg-b small{font-weight:400;font-size:12px;opacity:.65;margin-left:6px}' +
'@media (max-width:767px){.dogumGunuRow{grid-template-columns:repeat(3,minmax(0,1fr))!important;column-gap:8px!important}.dogumGunuRow .newUserWrapper{min-width:0}.dogumGunuRow select{padding-left:12px!important;padding-right:22px!important;background-position:right 6px center!important}.dogumGunuRow .placeholderLabel{left:12px!important}}';
document.head.appendChild(st);
var m = 0, d = setInterval(function () {
var row = document.querySelector('.dogumGunuRow'), sl = row && row.querySelectorAll('select');
if (row && sl.length === 3 && sl[2].options.length > 1) {
clearInterval(d);
if (!row.previousElementSibling || row.previousElementSibling.className !== 'duo-dg-b') { var b = document.createElement('div'); b.className = 'duo-dg-b'; b.innerHTML = 'Do\u011fum Tarihiniz<small>(iste\u011fe ba\u011fl\u0131)</small>'; row.parentNode.insertBefore(b, row); }
var lb = row.querySelectorAll('.placeholderLabel');
['G\u00fcn', 'Ay', 'Y\u0131l'].forEach(function (x, i) { if (sl[i].options[0]) sl[i].options[0].textContent = x; if (lb[i]) lb[i].textContent = x; });
} else if (++m > 50) clearInterval(d);
}, 200);
document.addEventListener('click', function (e) {
if (!e.target.closest || !e.target.closest('#btnSave')) return;
var cb = (kutu() || {}).c, p = tel((document.getElementById('txtCepTelefon') || {}).value);
try { if (cb && cb.checked && p) sessionStorage.setItem(ANAHTAR, JSON.stringify({ p: p, z: Date.now() })); else sessionStorage.removeItem(ANAHTAR); } catch (x) {}
}, true);
// 2b: kay\u0131t iste\u011finin yan\u0131t\u0131n\u0131 dinle. Dinleyici send() i\u00e7inde eklenir; Ticimax'in onreadystatechange'i
// send()'den sonra atand\u0131\u011f\u0131 i\u00e7in bizimki \u00f6nce \u00e7al\u0131\u015f\u0131r (y\u00f6nlendirmeden \u00f6nce).
var X = window.XMLHttpRequest && XMLHttpRequest.prototype;
if (X && !X.__duoWa) {
X.__duoWa = 1;
var acik = X.open, gnd = X.send;
X.open = function (yon, url) { this.__duoKayit = /\/api\/member\/SaveMemberAndLogin/i.test(String(url || '')); return acik.apply(this, arguments); };
X.send = function () {
var r = this;
if (r.__duoKayit) r.addEventListener('readystatechange', function () {
if (r.readyState !== 4 || r.status !== 200) return;
var k = oku(); if (!k) return;
var y; try { y = JSON.parse(r.responseText); } catch (x) { return; }
if (!y || y.isError) return;
var ep = ((document.getElementById('txtMailAdres') || {}).value || '').trim().toLowerCase();
var id = y.memberId || y.MemberId || y.uyeId || y.UyeID || '';
gonder(k, { email: ep, uuid: id ? String(id) : '' }); // anahtar silinmez: y\u00f6nlendirme iste\u011fi keserse yedek yol (3) tekrar g\u00f6nderir, iki kez yazmak zarars\u0131z
});
return gnd.apply(this, arguments);
};
}
return;
}

// 3: \u00dcyelik sonras\u0131 ilk sayfa (yedek yol)
var k = oku();
if (!k) { sil(); return; }
var deneme = 0, s = setInterval(function () {
var io = window.insider_object, I = window.Insider;
// Insider \u00e7erez onay\u0131ndan sonra y\u00fcklenir: 2 dk bekle; olmazsa anahtar kal\u0131r, s\u00fcre i\u00e7inde sonraki sayfada yeniden dener.
if (!io || !I || !I.eventManager) { if (++deneme > 480) clearInterval(s); return; }
clearInterval(s);
// Yaln\u0131z \u00fcyelik ger\u00e7ekten tamamland\u0131ysa (Ticimax oturumu a\u00e7t\u0131: insider_object.user'da e-posta/uuid var) g\u00f6nder.
// Kay\u0131t ba\u015far\u0131s\u0131z olduysa (\u00f6r. e-posta zaten kay\u0131tl\u0131) misafire izin yaz\u0131lmaz; anahtar s\u00fcre dolunca d\u00fc\u015fer.
if (!io.user || !(io.user.email || io.user.uuid)) return;
if (gonder(k, {})) sil();
}, 250);
})();
