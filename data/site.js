// Sitedeki tüm düzenlenebilir içerik burada. Gerçek bilgiler brief'ten gelince
// sadece bu dosyayı güncellemen yeterli.
// TODO işaretli yerler yer tutucudur: abiyle doğrulayıp değiştir.
module.exports = {
  name: "Matematik Terapi Evi",
  description:
    "LGS ve ortaokul matematik için birebir özel ders. Net analizi aracıyla eksiklerini gör.",

  teacher: {
    name: "Hoca Adı Soyadı", // TODO: gerçek ad
    university: "Marmara Üniversitesi", // TODO: doğrula
    department: "Psikoloji", // TODO: doğrula
  },

  contact: {
    phone: "0 5XX XXX XX XX", // TODO
    whatsapp: "90XXXXXXXXXX", // TODO: başında + olmadan, örn. 905321234567
    email: "info@matematikterapievi.com", // TODO
  },

  services: [
    {
      title: "LGS hazırlık",
      text: "Konu eksiklerini kapatan, deneme sonuçlarına göre şekillenen birebir ders programı.",
    },
    {
      title: "Ortaokul matematik desteği",
      text: "Okul müfredatına paralel ilerleyen, anlamadan geçmeyen anlatım.",
    },
    {
      title: "Matematik kaygısıyla çalışma",
      text: "“Ben matematikten anlamam” düşüncesini küçük başarılarla birlikte çözüyoruz.",
    },
    {
      title: "Deneme analizi",
      text: "Her denemeden sonra hataların türüne bakıp bir sonraki haftanın planını çıkarıyoruz.",
    },
  ],

  steps: [
    { title: "Tanışma", text: "Öğrenciyi, hedefini ve şu anki durumunu konuşuyoruz." },
    { title: "Seviye ve hedef", text: "Güncel netlere bakıp gerçekçi bir hedef belirliyoruz." },
    { title: "Birebir ders", text: "Konu anlatımı ve soru çözümü öğrencinin hızına göre ilerliyor." },
    { title: "Takip", text: "Denemeler analiz ediliyor, veli bilgilendiriliyor, plan güncelleniyor." },
  ],

  // Hakkımda sayfası. TODO: Metni abinin kendi cümleleriyle değiştir.
  about: {
    intro:
      "Marmara Üniversitesi Psikoloji bölümünde okuyorum ve LGS’ye hazırlanan öğrencilere birebir matematik dersi veriyorum. Amacım yalnızca soru çözdürmek değil; öğrencinin matematikle ilişkisini düzeltmek.",
    sections: [
      {
        heading: "Neden “Terapi Evi”?",
        paragraphs: [
          "Burası klinik bir yer değil; ad, matematikle arası bozulmuş öğrencilerin yeniden barışması fikrinden geliyor.",
          "Pek çok öğrenci matematiği yapamadığı için değil, yapamayacağına inandığı için zorlanıyor. Bir yanlışın ardından gelen “ben anlamam” düşüncesi bir sonraki soruyu da zorlaştırıyor. Derslerimde önce bu döngüyü fark etmeyi, sonra küçük başarılarla kırmayı hedefliyorum.",
        ],
      },
      {
        heading: "Psikoloji eğitimi derse ne katıyor?",
        paragraphs: [
          "Öğrenmek yalnızca bilgi aktarmak değil; dikkat, motivasyon, kaygı ve alışkanlıklar da en az konu bilgisi kadar belirleyici. Bu yüzden bir öğrenciyle çalışırken sadece “hangi konuyu bilmiyor?” sorusuna değil, “bu hata neden oluyor?” sorusuna da bakıyorum.",
          "Siteye eklediğim Net Analizi aracı da bu bakıştan doğdu: yanlış ile boşu ayrı okuyor, çünkü ikisinin sebebi ve çözümü farklı.",
        ],
      },
    ],
    principles: [
      { title: "Önce anlamak, sonra hız", text: "Ezberlenen yöntem ilk zor soruda dağılır. Mantığını kavrayan öğrenci hızı zamanla kazanır." },
      { title: "Yanlışlar veridir", text: "Yanlış bir başarısızlık değil, neyin çalışılacağını gösteren bilgidir." },
      { title: "Küçük hedefler", text: "Haftalık küçük hedefler motivasyonu canlı tutar ve ilerlemeyi görünür kılar." },
      { title: "Açık iletişim", text: "Veliyle düzenli ve sade bir dille konuşmak, çalışmanın evde de sürmesini sağlar." },
    ],
  },
};
