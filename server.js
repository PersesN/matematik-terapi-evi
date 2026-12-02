// Uygulamanın giriş noktası: sunucu, rotalar (sayfa adresleri) burada.
const express = require("express");
const path = require("path");
const site = require("./data/site");
const { SUBJECTS, validate, analyze } = require("./lib/netAnaliz");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true })); // form verilerini okur

// Her şablonda site bilgisine ve sayı biçimlendiriciye erişim.
app.locals.site = site;
app.locals.fmt = (n) => n.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  next();
});

app.get("/", (req, res) => {
  res.render("index", { title: "LGS ve Ortaokul Matematik" });
});

app.get("/hakkimda", (req, res) => {
  res.render("hakkimda", { title: "Hakkımda" });
});

app.get("/net-analizi", (req, res) => {
  res.render("net-analizi", { title: "Net Analizi", subjects: SUBJECTS, values: {}, errors: [], result: null });
});

app.post("/net-analizi", (req, res) => {
  const { errors, entries, hedef } = validate(req.body);
  const result = errors.length ? null : analyze({ entries, hedef });
  res.status(errors.length ? 400 : 200).render("net-analizi", {
    title: "Net Analizi",
    subjects: SUBJECTS,
    values: req.body,
    errors,
    result,
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

app.use((req, res) => {
  res.status(404).render("404", { title: "Sayfa bulunamadı" });
});

app.listen(PORT, () => {
  console.log(`Sunucu çalışıyor: http://localhost:${PORT}`);
});
