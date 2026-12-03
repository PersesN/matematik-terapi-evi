# Matematik Terapi Evi

Psikoloji eğitimi almış bir matematik özel öğretmeni için hazırlanmış web sitesi.
Teknoloji: Node.js, Express, EJS, Knex (Render'da PostgreSQL, bilgisayarda SQLite).

## Teslim Bilgileri

- **GitHub repository:** https://github.com/PersesN/matematik-terapi-evi
- **Canlı web sitesi:** https://matematikterapievi.com
- **Müşteri brief'i ve kanıtı:** `brief/` klasörü (`brief/musteri-brief.md` ve kanıt dosyaları)
- **Veritabanı şeması:** `database/` klasörü (`schema.postgres.sql`, `schema.sqlite.sql`)

Bağımlılıklar `package.json` ve `package-lock.json` dosyalarından `npm install` ile kurulur.

## Kurulum ve çalıştırma özeti

Gereksinim: Node.js 20 veya üzeri.
better-sqlite3


1. Proje klasöründe terminal açın.
2. `npm install` komutunu çalıştırın.
3. `npm start` komutunu çalıştırın.
4. Tarayıcıda `http://localhost:3000` adresini açın.

SQLite paketi (`better-sqlite3`) isteğe bağlı bağımlılıktır. Kurulum sırasında yüklenemezse (`Cannot find module 'better-sqlite3'` hatası)
`npm install better-sqlite3` komutunu ayrıca çalıştırın.



Site `http://localhost:3000` adresinde açılır. 

Yönetim girişi sitenin en altındadır

(yalnızca geliştirme ortamında varsayılan giriş: `admin@example.com` / `admin123`).








