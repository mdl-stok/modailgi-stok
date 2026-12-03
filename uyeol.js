(function () {
if (window.__duoWa) return; window.__duoWa = 1;
var ANAHTAR = 'duo_wa_izin', SURE = 15 * 60 * 1000;
var KIP = [
['cbIletisimIzin', 'Kampanya, duyuru ve bilgilendirmelerden e-posta, <b>SMS</b> ve <b>WhatsApp</b> ile haberdar olmak istiyorum.'],
['cbSmsIzin', 'Kampanya, duyuru ve bilgilendirmelerden <b>SMS</b> ve <b>WhatsApp</b> ile haberdar olmak istiyorum.']];
function kutu() { for (var i = 0; i < KIP.length; i++) { var c = document.getElementById(KIP[i][0]); if (c) return { c: c, m: KIP[i][1], id: KIP[i][0] }; } return null; }

function tel(v) { var d = String(v || '').replace(/\D/g, '').slice(-10); return /^5\d{9}$/.test(d) ? '+90' + d : ''; }

// 1\u20132: \u00dcye ol sayfas\u0131
if (/^\/uyeol/i.test(location.pathname)) {
var n = 0, t = setInterval(function () {
var k = kutu(), l = k && document.querySelector('label.newSocialChkSozlesmeTranslate[for=' + k.id + ']');
if (l && l.textContent.trim()) { l.innerHTML = k.m; l.querySelectorAll('b').forEach(function (b) { b.style.fontWeight = '700'; }); clearInterval(t); }
else if (++n > 50) clearInterval(t);
}, 200);
document.addEventListener('click', function (e) {
if (!e.target.closest || !e.target.closest('#btnSave')) return;
var cb = (kutu() || {}).c, p = tel((document.getElementById('txtCepTelefon') || {}).value);
try { if (cb && cb.checked && p) sessionStorage.setItem(ANAHTAR, JSON.stringify({ p: p, z: Date.now() })); else sessionStorage.removeItem(ANAHTAR); } catch (x) {}
}, true);
return;
}

// 3: \u00dcyelik sonras\u0131 ilk sayfa
var k; try { k = JSON.parse(sessionStorage.getItem(ANAHTAR) || 'null'); } catch (x) {}
if (!k || Date.now() - k.z > SURE) { try { sessionStorage.removeItem(ANAHTAR); } catch (x) {} return; }
var deneme = 0, s = setInterval(function () {
var io = window.insider_object, I = window.Insider;
// Insider \u00e7erez onay\u0131ndan sonra y\u00fcklenir: 2 dk bekle; olmazsa anahtar kal\u0131r, 15 dk i\u00e7inde sonraki sayfada yeniden dener.
if (!io || !I || !I.eventManager) { if (++deneme > 480) clearInterval(s); return; }
clearInterval(s);
io.user = io.user || {};
if (!io.user.phone_number) io.user.phone_number = k.p;
io.user.gdpr_optin = true; io.user.whatsapp_optin = true;
try { I.eventManager.dispatch('init-manager:re-initialize'); } catch (x) {}
try { sessionStorage.removeItem(ANAHTAR); } catch (x) {}
}, 250);
})();
