// LGS net analizi: doğrulama (validate) ve hesaplama (analyze) burada.
// Net = doğru - yanlış / 3.  Türkçe, Matematik, Fen katsayısı 4; diğerleri 1.

const SUBJECTS = [
  { key: "turkce", name: "Türkçe", questions: 20, coef: 4 },
  { key: "matematik", name: "Matematik", questions: 20, coef: 4 },
  { key: "fen", name: "Fen Bilimleri", questions: 20, coef: 4 },
  { key: "inkilap", name: "İnkılap Tarihi", questions: 10, coef: 1 },
  { key: "din", name: "Din Kültürü", questions: 10, coef: 1 },
  { key: "ingilizce", name: "İngilizce", questions: 10, coef: 1 },
];

const round2 = (n) => Math.round(n * 100) / 100;

// Boş alan 0 sayılır; tam sayı değilse NaN döner.
function readInt(value) {
  const text = String(value ?? "").trim();
  if (text === "") return 0;
  return /^\d+$/.test(text) ? Number(text) : NaN;
}

function validate(body) {
  const errors = [];
  const entries = {};

  for (const s of SUBJECTS) {
    const dogru = readInt(body[`dogru_${s.key}`]);
    const yanlis = readInt(body[`yanlis_${s.key}`]);
    if (Number.isNaN(dogru) || Number.isNaN(yanlis)) {
      errors.push(`${s.name}: doğru ve yanlış, 0 veya daha büyük tam sayı olmalı.`);
    } else if (dogru + yanlis > s.questions) {
      errors.push(`${s.name}: doğru ve yanlış toplamı ${s.questions} soruyu geçemez.`);
    } else {
      entries[s.key] = { dogru, yanlis };
    }
  }

  if (errors.length === 0) {
    const anyValue = Object.values(entries).some((e) => e.dogru + e.yanlis > 0);
    if (!anyValue) errors.push("En az bir ders için doğru veya yanlış sayısı gir.");
  }

  let hedef = null;
  const hedefText = String(body.hedef ?? "").trim();
  if (hedefText !== "") {
    const h = Number(hedefText.replace(",", "."));
    if (!Number.isFinite(h) || h < 0 || h > 90) {
      errors.push("Hedef net 0 ile 90 arasında olmalı.");
    } else {
      hedef = h;
    }
  }

  return { errors, entries, hedef };
}

// Hata türüne göre ders bazlı yorum üretir.
function describe(s, dogru, yanlis, bos, net) {
  const cevaplanan = dogru + yanlis;
  const yanlisOrani = cevaplanan ? yanlis / cevaplanan : 0;
  const bosOrani = bos / s.questions;

  if (cevaplanan === 0) {
    return { level: "bos", tip: "Bu derste hiç soru işaretlenmemiş. Kolay sorularla başlamak iyi bir ilk adım olur." };
  }
  if (net / s.questions >= 0.85) {
    return { level: "guclu", tip: "Bu ders güçlü. Aynı düzeni koru, arada zor soru tipleriyle kendini dene." };
  }
  if (yanlis >= 3 && yanlis >= bos && yanlisOrani > 0.25) {
    return {
      level: "dikkat",
      tip: "Yanlışların ağırlıkta. Bu genelde bilgiden çok acele ve dikkat kaynaklı olur. Soru kökünü işaretle, işlemleri kontrol et ve her yanlışın yanına “neden yaptım?” diye not al.",
    };
  }
  if (bos >= 3 && bosOrani > 0.25) {
    return {
      level: "bos",
      tip: "Boşların ağırlıkta. Sebep konu eksiği ya da “yanlış yaparım” kaygısı olabilir. Önce konu tekrarı, sonra orta zorlukta sorularla cesaret kazan.",
    };
  }
  return { level: "dengeli", tip: "Dengeli bir tablo. Yanlışlarını ve boşlarını türlerine göre ayırarak çalışırsan net hızla artar." };
}

function analyze({ entries, hedef }) {
  const rows = SUBJECTS.map((s) => {
    const { dogru, yanlis } = entries[s.key];
    const bos = s.questions - dogru - yanlis;
    const net = round2(dogru - yanlis / 3);
    // Ağırlıklı kayıp: katsayı x (tam netten eksik kalan). Öncelik sırası bununla belirlenir.
    const weightedLoss = round2(s.coef * (s.questions - net));
    return { ...s, dogru, yanlis, bos, net, weightedLoss, ...describe(s, dogru, yanlis, bos, net) };
  });

  const totalNet = round2(rows.reduce((t, r) => t + r.net, 0));
  const priorities = [...rows].sort((a, b) => b.weightedLoss - a.weightedLoss).slice(0, 2);

  return {
    rows,
    priorities,
    totalNet,
    totalDogru: rows.reduce((t, r) => t + r.dogru, 0),
    totalYanlis: rows.reduce((t, r) => t + r.yanlis, 0),
    totalBos: rows.reduce((t, r) => t + r.bos, 0),
    hedef,
    gap: hedef === null ? null : round2(hedef - totalNet),
  };
}

module.exports = { SUBJECTS, validate, analyze };
