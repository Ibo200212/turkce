// Türkçe Öğreniyorum: ders ders görünüm. bosluk.js dosyasından sonra yüklenir.
const DERSLER = [null, ['Tanışma', 'Танысу'], ['Alışveriş ve sayılar', 'Сауда және сандар'], ['Aile ve yaş', 'Отбасы және жас'], ['Saat ve günler', 'Сағат пен күндер'],
  ['Yol ve ulaşım', 'Жол және көлік'], ['Sağlık ve acil durum', 'Денсаулық және жедел көмек'], ['Resmî işler', 'Ресми істер'], ['Otelde iş', 'Қонақүйдегі жұмыс'], ['Müşteriyle konuşma', 'Қонақпен сөйлесу']];
const dersNo = (konu) => { const m = /^(\d+)\.\s*Ders:?\s*/.exec(konu); return m ? +m[1] : 0; };
const konuAdi = (konu) => konu.replace(/^\d+\.\s*Ders:?\s*/, '');
const bilinenSayi = (g) => { const b = depo.al(ilerlemeAnahtari(g.konu), {}); return g.kelimeler.filter(k => b[k.tr]).length; };
const yuzdesi = (l) => { const t = l.reduce((a, g) => a + g.kelimeler.length, 0); return t ? Math.floor(100 * l.reduce((a, g) => a + bilinenSayi(g), 0) / t) : 0; };
const cubukYap = (y) => el('div', { class: 'ilerleme' }, el('div', { style: 'width:' + y + '%' }));

// Giriş ekranının üstü
$('ekranGiris').prepend(el('div', { class: 'karsila' }, el('div', { class: 'balon tr', text: 'Merhaba!' }), el('div', { class: 'balon kz', text: 'Сәлеметсіз бе!' }),
  el('h2', { text: 'Türkçe Öğreniyorum' }), el('p', { text: 'Мен түрікше үйренемін' })));
document.querySelector('header h1').textContent = 'Türkçe Öğreniyorum';
document.querySelectorAll('#ekranSec .izgara .btn').forEach(b => { const d = b.firstChild; if (d.nodeType === 3) d.textContent = d.textContent.replace(/^[^A-Za-zÇĞİÖŞÜçğıöşü]+/, ''); });

const dersEkrani = el('section', { id: 'ekranDers', class: 'gizli' });
$('ekranKonular').after(dersEkrani);
$('sayac').before(el('div', { id: 'cubuk' }, el('div')));

const eskiEkran = ekran, eskiSec = konuSec, eskiSira = siradaki;
ekran = (ad) => { eskiEkran(ad); dersEkrani.classList.toggle('gizli', ad !== 'ekranDers'); document.body.classList.toggle('giris', ad === 'ekranGiris'); };
document.body.classList.add('giris');

function konuGruplari() {
  const g = {};
  durum.kelimeler.forEach(k => { boslukAyir(k); (g[k.konu] = g[k.konu] || { hafta: k.hafta, konu: k.konu, ders: dersNo(k.konu), kelimeler: [] }).kelimeler.push(k); });
  return Object.values(g);
}
function konuSatirlari(liste) {
  return el('div', { class: 'konular' }, ...liste.map(g => { const y = yuzdesi([g]);
    return el('button', { type: 'button', class: 'konu', onclick: () => konuSec(g) }, el('div', {}, el('div', { class: 'baslik', text: konuAdi(g.konu) }), el('div', { class: 'kk', text: g.kelimeler.length + ' kelime' })),
      el('span', { class: 'yuzde' + (y === 100 ? ' tam' : ''), text: y === 100 ? '✓' : y ? '%' + y : '' }), el('span', { class: 'ok' })); }));
}
konulariGoster = () => {
  $('selam').textContent = 'Merhaba, ' + durum.ad.split(' ')[0] + '!';
  const kap = $('konuListesi'), hepsi = konuGruplari(); kap.textContent = '';
  const son = hepsi.find(g => g.konu === depo.al('sonKonu_' + durum.ad, ''));
  if (son && yuzdesi([son]) < 100) kap.appendChild(el('button', { type: 'button', class: 'devam', onclick: () => konuSec(son) },
    el('div', {}, el('div', { class: 'kk', text: 'Devam et / Жалғастыр' }), el('div', { class: 'baslik', text: konuAdi(son.konu) })), el('span', { class: 'ok' })));
  for (let n = 1; n < DERSLER.length; n++) {
    const l = hepsi.filter(g => g.ders === n), y = yuzdesi(l), acik = l.length > 0;
    const ic = el('div', {}, el('div', { class: 'baslik', text: DERSLER[n][0] }), el('div', { class: 'kk', text: DERSLER[n][1] }), acik ? cubukYap(y) : null);
    kap.appendChild(acik ? el('button', { type: 'button', class: 'ders' + (y === 100 ? ' bitti' : ''), onclick: () => dersAc(n) }, el('span', { class: 'no', text: String(n) }), ic, el('span', { class: 'ok' }))
      : el('div', { class: 'ders kilitli' }, el('span', { class: 'no', text: String(n) }), ic, el('span', { class: 'ok kilit' })));
  }
  const ek = hepsi.filter(g => !DERSLER[g.ders]);
  if (ek.length) { kap.appendChild(el('div', { class: 'bolum', text: 'Ek alıştırmalar / Қосымша' })); kap.appendChild(konuSatirlari(ek)); }
  ekran('ekranKonular');
};
function dersAc(n) {
  const l = konuGruplari().filter(g => g.ders === n), y = yuzdesi(l);
  dersEkrani.textContent = '';
  dersEkrani.append(el('div', { class: 'dersbas' }, el('div', { class: 'kk', text: n + '. ders · %' + y + ' öğrenildi' }), el('div', { class: 'baslik', text: DERSLER[n][0] }), el('div', { class: 'kk', text: DERSLER[n][1] }), cubukYap(y)),
    konuSatirlari(l), el('button', { type: 'button', class: 'btn btn-ikincil', text: '← Dersler / Сабақтар', onclick: () => konulariGoster() }));
  ekran('ekranDers');
}
konuSec = (g) => {
  eskiSec(g); depo.koy('sonKonu_' + durum.ad, g.konu);
  $('secKonu').textContent = konuAdi(g.konu);
  $('secHafta').textContent = DERSLER[g.ders] ? g.ders + '. ders · ' + DERSLER[g.ders][0] : 'Ek alıştırma / Қосымша';
  $('secSayi').textContent = g.kelimeler.length + ' kelime · %' + yuzdesi([g]) + ' öğrenildi';
};
$('geriKonular').textContent = '← Konular / Тақырыптар';
$('geriKonular').onclick = () => durum.konu && DERSLER[durum.konu.ders] ? dersAc(durum.konu.ders) : konulariGoster();
siradaki = () => { eskiSira(); const w = document.querySelector('#alistirmaAlani .kelime'); if (w && w.textContent.length > 18) w.classList.add('uzun'); $('cubuk').firstChild.style.width = Math.round(100 * Math.min(durum.i + 1, durum.sira.length) / (durum.sira.length || 1)) + '%'; };
// Kartlar alıştırmasının görünen adı (kayıtlardaki adı "Kart" olarak kalır)
document.querySelector('[data-alistirma="Kart"]').replaceChildren('Öğren', el('small', { text: 'Үйрен' }));
if (durum.ad) konulariGoster(); // sayfa yavaş yüklenirse yeni görünümü çiz
