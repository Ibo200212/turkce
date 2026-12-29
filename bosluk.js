// Türkçe Öğreniyorum: ek alıştırma (Boşluk doldur). index.html dosyasının sonunda yüklenir.
// Telefon "elli beş" sözünü çoğu zaman 55 diye yazar; karşılaştırmadan önce yazıya çevrilir
function sayiYaz(n) {
  const b = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'], o = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
  if (n === 0) return 'sıfır';
  const y = x => [x >= 200 ? b[Math.floor(x / 100)] : '', x >= 100 ? 'yüz' : '', o[Math.floor(x % 100 / 10)], b[x % 10]].filter(Boolean).join(' ');
  return [n >= 2000 ? y(Math.floor(n / 1000)) : '', n >= 1000 ? 'bin' : '', y(n % 1000)].filter(Boolean).join(' ');
}
function rakamlariYaz(s) {
  return String(s).replace(/₺\s*(\d[\d.]*)/g, '$1 lira').replace(/(\d)\s*(₺|TL\b)/gi, '$1 lira').replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2').replace(/\d+/g, x => x.length > 6 ? x : ' ' + sayiYaz(+x) + ' ');
}
// 5) Boşluk doldur
// Tablodaki Not sütununa "boşluk: kelime" yazılırsa o kelime gizlenir; yazılmazsa cümleden bir kelime seçilir.
function boslukAyir(k) {
  const m = /boşluk:\s*([^;|]+)[;|]?\s*/i.exec(k.not || '');
  if (m) { k.bos = m[1].trim(); k.not = k.not.replace(m[0], '').trim(); }
  return k;
}
function kelimeleri(s) { return String(s).split(/\s+/).map(x => x.replace(/^[.,!?;:"“”…()]+|[.,!?;:"“”…()]+$/g, '')).filter(Boolean); }
function boslukluMu(k) { return kelimeleri(k.tr).length >= 2; }
function boslukKelime(k) {
  const hepsi = kelimeleri(k.tr);
  if (k.bos && hepsi.includes(k.bos)) return k.bos;
  const uzun = hepsi.filter(x => x.length > 2);
  return karistir(uzun.length ? uzun : hepsi)[0];
}
function boslukGoster(k, alan) {
  const cevap = boslukKelime(k), kucuk = x => x.toLocaleLowerCase('tr-TR');
  const parcalar = k.tr.split(/(\s+)/); // kelimeyi bütün olarak bul
  let yer = parcalar.findIndex(p => kelimeleri(p)[0] === cevap);
  const p = parcalar[yer], bas = p.indexOf(cevap);
  const once = parcalar.slice(0, yer).join('') + p.slice(0, bas), sonra = p.slice(bas + cevap.length) + parcalar.slice(yer + 1).join('');
  const orta = el('span', { text: '_____', style: 'font-weight:700' });
  alan.appendChild(el('div', { class: 'kk', style: 'text-align:center;margin-bottom:8px', text: 'Eksik kelimeyi seç / Жетіспейтін сөзді таңда' }));
  alan.appendChild(el('div', { class: 'kelime', style: 'font-size:26px;line-height:1.35' }, once, orta, sonra));
  alan.appendChild(el('div', { class: 'anlam', style: 'margin-bottom:12px', text: k.kk }));
  const cumlede = kelimeleri(k.tr).map(kucuk), secilen = new Set([kucuk(cevap)]);
  const ekle = (liste) => karistir(liste).forEach(x => { const a = kucuk(x); if (secilen.size < 4 && !cumlede.includes(a)) secilen.add(a); });
  const cumleler = durum.konu.kelimeler.filter(boslukluMu);
  ekle(cumleler.filter(x => x.bos).map(x => x.bos));
  ekle(cumleler.flatMap(x => kelimeleri(x.tr)).filter(x => x.length > 1));
  ekle(durum.kelimeler.flatMap(x => kelimeleri(x.tr)).filter(x => x.length > 1));
  let cevaplandi = false;
  karistir([...secilen]).forEach(s => {
    const b = el('button', { class: 'secenek', type: 'button', text: s, onclick: () => {
      if (cevaplandi) return; cevaplandi = true;
      const dogruMu = s === kucuk(cevap);
      b.classList.add(dogruMu ? 'dogru' : 'yanlis');
      alan.querySelectorAll('.secenek').forEach(x => { if (x.textContent === kucuk(cevap)) x.classList.add('dogru'); });
      orta.textContent = cevap; orta.style.textDecoration = 'underline';
      sonucIsle(k, dogruMu ? 'DOĞRU' : 'YANLIŞ', s);
      if (!dogruMu) durum.sira.push(k);
      oku(k.tr);
      alan.appendChild(donut(dogruMu ? 'dogru' : 'yanlis', el('b', { text: dogruMu ? '✅ Doğru! / Дұрыс!' : '❌ Doğrusu: ' + cevap }),
        el('div', { text: 'Şimdi sesli tekrar et. / Енді дауыстап қайтала.' }), k.not ? el('div', { text: '💡 ' + k.not }) : null));
      alan.appendChild(el('button', { class: 'ses', type: 'button', text: '🔊', onclick: () => oku(k.tr) }));
      ileriButonu(alan);
    }});
    alan.appendChild(b);
  });
}

// Uygulamaya bağla
const eskiTemizle = temizle, eskiKonular = konulariGoster, eskiKonuSec = konuSec, eskiBaslat = baslat, eskiSiradaki = siradaki;
temizle = (s) => eskiTemizle(durum.alistirma === 'Soyle' ? rakamlariYaz(s) : s);
konulariGoster = () => { durum.kelimeler.forEach(boslukAyir); eskiKonular(); };
$('geriKonular').onclick = () => konulariGoster();
const boslukBtn = el('button', { class: 'btn btn-ikincil', type: 'button', style: 'grid-column:1/-1', text: '🧩 Boşluk doldur', onclick: () => baslat('Bosluk', durum.konu.kelimeler) });
boslukBtn.id = 'boslukBtn';
boslukBtn.appendChild(el('small', { text: 'Бос орынды толтыр' }));
document.querySelector('[data-alistirma="Soyle"]').parentNode.appendChild(boslukBtn);
konuSec = (g) => { eskiKonuSec(g); boslukBtn.classList.toggle('gizli', !g.kelimeler.some(boslukluMu)); };
baslat = (tur, kelimeler) => eskiBaslat(tur, tur === 'Bosluk' ? kelimeler.filter(boslukluMu) : kelimeler);
siradaki = () => {
  if (durum.alistirma !== 'Bosluk' || durum.i >= durum.sira.length) return eskiSiradaki();
  tanimaDurdur();
  $('sayac').textContent = (durum.i + 1) + ' / ' + durum.sira.length;
  const alan = $('alistirmaAlani'); alan.textContent = '';
  boslukGoster(durum.sira[durum.i], alan);
};
