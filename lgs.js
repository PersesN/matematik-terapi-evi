// LGS net hesabı ve yorumlama.
// Soru sayıları ve net formülü (doğru - yanlış/3) son resmî LGS modeline göredir.
const SUBJECTS = [
  { key: 'turkce', name: 'Türkçe', total: 20 },
  { key: 'mat', name: 'Matematik', total: 20 },
  { key: 'fen', name: 'Fen Bilimleri', total: 20 },
  { key: 'ink', name: 'T.C. İnkılap Tarihi', total: 10 },
  { key: 'din', name: 'Din Kültürü', total: 10 },
  { key: 'ing', name: 'İngilizce', total: 10 },
];

const round2 = (n) => Math.round(n * 100) / 100;
const net = (d, y) => round2(d - y / 3);
const fmt = (n) => n.toLocaleString('tr-TR', { maximumFractionDigits: 2 });

// Boş alan 0 sayılır, sayı değilse NaN döner.
function toInt(v) {
  const s = String(v ?? '').trim();
  if (s === '') return 0;
  return /^\d{1,3}$/.test(s) ? Number(s) : NaN;
}

function parse(body) {
  const v = {}, e = {}, rows = [];
  for (const s of SUBJECTS) {
    v[s.key + '_d'] = String(body[s.key + '_d'] ?? '').trim();
    v[s.key + '_y'] = String(body[s.key + '_y'] ?? '').trim();
    const d = toInt(v[s.key + '_d']), y = toInt(v[s.key + '_y']);
    if (Number.isNaN(d) || Number.isNaN(y)) e[s.key] = `${s.name}: doğru ve yanlış için tam sayı yazın.`;
    else if (d + y > s.total) e[s.key] = `${s.name}: doğru ve yanlış toplamı ${s.total} soruyu geçemez.`;
    else rows.push({ ...s, d, y, b: s.total - d - y, net: net(d, y) });
  }
  v.hedef = String(body.hedef ?? '').trim();
  v.hafta = String(body.hafta ?? '').trim();
  let hedef = null, hafta = null;
  if (v.hedef) {
    hedef = Number(v.hedef.replace(',', '.'));
    if (!(hedef >= 0 && hedef <= 20)) e.hedef = 'Hedef matematik neti 0 ile 20 arasında olmalı.';
  }
  if (v.hafta) {
    hafta = Number(v.hafta);
    if (!Number.isInteger(hafta) || hafta < 1 || hafta > 52) e.hafta = 'Kalan hafta 1 ile 52 arasında bir sayı olmalı.';
  }
  return { v, e, rows, hedef, hafta };
}

function analyze(rows, hedef, hafta) {
  const totalNet = round2(rows.reduce((a, r) => a + r.net, 0));
  const mat = rows.find((r) => r.key === 'mat');
  const attempted = rows.filter((r) => r.d + r.y > 0);
  const weakest = attempted.length > 1 ? attempted.reduce((a, r) => (r.net / r.total < a.net / a.total ? r : a)) : null;

  // Matematikte boş ve yanlışların ne anlattığı
  const insights = [];
  if (mat.d + mat.y === 0) {
    insights.push({ title: 'Matematik boş görünüyor', text: 'Matematik için doğru ya da yanlış girilmemiş. Değerleri kontrol edip tekrar deneyebilirsin.' });
  } else {
    if (mat.b >= 5) {
      insights.push({
        title: `${mat.b} boş: çekingenlik mi, bilgi eksiği mi?`,
        text: 'Bu soruları sınavdan sonra ikiye ayır: konuyu bilmediği için boş bıraktıkların ve "yanlış yaparım" diye çekindiklerin. İkinci grup varsa çalışılacak şey konu değil, cesaret ve şık eleme stratejisidir. Aşağıdaki hesap bunda yardımcı olur.',
      });
    }
    if (mat.y >= 4) {
      insights.push({
        title: `${mat.y} yanlış: ${fmt(round2(mat.y / 3))} net kaybı`,
        text: 'Her 3 yanlış, 1 doğruyu götürür. Yanlışlarının nedenini ayır: konu eksiği, işlem hatası, soruyu yanlış okuma ya da süre. İşlem hatası ve yanlış okuma çoğu zaman bilgi değil, dikkat ve kontrol alışkanlığı meselesidir.',
      });
    }
    if (!insights.length) {
      insights.push(mat.d >= 17
        ? { title: 'Dengeli ve güçlü bir tablo', text: 'Boş ve yanlış sayıların düşük. Bundan sonraki hedef tutarlılık: aynı performansı farklı denemelerde tekrarlayabilmek ve süreyi iyi kullanmak.' }
        : { title: 'Boş ve yanlışların dengeli', text: 'Net artırmanın en kısa yolu, yanlış ve boşların hangi bir iki konuda toplandığını bulmak. Önce o konulara odaklanmak, hepsini birden çalışmaktan daha verimlidir.' });
    }
  }

  // Hedef ve haftalık adım
  let goal = null;
  if (hedef !== null) {
    const gap = round2(hedef - mat.net);
    if (gap <= 0) {
      goal = `Matematik hedefin olan ${fmt(hedef)} nete ulaşmış görünüyorsun. Bundan sonraki iş, bu seviyeyi farklı denemelerde koruyabilmek.`;
    } else if (hafta) {
      const per = round2(gap / hafta);
      goal = `Hedefine ${fmt(gap)} net var. ${hafta} haftada bu, haftada ortalama ${fmt(per)} net artış demek. ` +
        (per > 1 ? 'Bu hızlı bir tempo; hedefi aşamalara bölmek daha sürdürülebilir olabilir.' : 'Bu, küçük ve düzenli adımlarla planlanabilecek bir tempo.');
    } else {
      goal = `Hedefine ${fmt(gap)} net var. Kalan hafta sayısını da yazarsan haftalık bir hedef çıkarabiliriz.`;
    }
  }
  return { rows, totalNet, maxTotal: 90, weakest, mat, insights, goal };
}

// Net analizi sonucundan görüşme talebi formuna aktarılan hazır mesaj.
function matMessage(q) {
  if (!/^\d{1,2}$/.test(String(q.d ?? '')) || !/^\d{1,2}$/.test(String(q.y ?? ''))) return '';
  const d = Number(q.d), y = Number(q.y);
  if (d + y > 20) return '';
  return `LGS matematik deneme sonucu: ${d} doğru, ${y} yanlış, ${20 - d - y} boş (net ${fmt(net(d, y))}). `;
}

module.exports = { SUBJECTS, parse, analyze, matMessage, fmt };
