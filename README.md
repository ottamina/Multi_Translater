<p align="center">
  <img src="icon.svg" alt="MultiTranslater Logo" width="120" height="120">
</p>

<h1 align="center">🌍 MultiTranslater</h1>

<p align="center">
  <strong>Birden fazla dile aynı anda çeviri yapabilen modern, ücretsiz ve reklamsız web uygulaması</strong>
</p>

<p align="center">
  <a href="#özellikler">Özellikler</a> •
  <a href="#demo">Demo</a> •
  <a href="#kurulum">Kurulum</a> •
  <a href="#kullanım">Kullanım</a> •
  <a href="#teknolojiler">Teknolojiler</a> •
  <a href="#lisans">Lisans</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express&logoColor=white" alt="Express.js">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/DeepL-0F2B46?style=for-the-badge&logo=deepl&logoColor=white" alt="DeepL API">
</p>

---

## 🎯 Özellikler

- **🔄 Çoklu Dil Desteği** — Tek seferde 13 farklı dile çeviri yapabilme
- **🌐 13 Dil Seçeneği** — Türkçe, İngilizce, İspanyolca, Fransızca, Almanca, Japonca, Çince, Korece, Rusça, Arapça, Portekizce, İtalyanca, Hollandaca
- **🎨 Modern Arayüz** — Glassmorphism efektleri ve particle animasyonları ile göz alıcı tasarım
- **🌙 Karanlık Mod** — Göz yorgunluğunu azaltan karanlık tema desteği
- **🗣️ Sesli Okuma** — Çevirileri sesli olarak dinleyebilme (Text-to-Speech)
- **📋 Hızlı Kopyalama** — Tek tıkla çeviri sonuçlarını panoya kopyalama
- **📱 Responsive Tasarım** — Tüm cihazlarda mükemmel görünüm
- **🔤 Metin Formatlama** — Büyük harf, küçük harf ve başlık formatı dönüştürme
- **📊 Karakter/Kelime Sayacı** — Gerçek zamanlı karakter ve kelime sayımı
- **🌍 Çok Dilli Arayüz** — 13 farklı dilde kullanıcı arayüzü

## 🚀 Demo

<p align="center">
  <a href="https://multitranslater.com">
    <img src="https://img.shields.io/badge/Canlı_Demo-multitranslater.com-blue?style=for-the-badge" alt="Live Demo">
  </a>
</p>

## 📦 Kurulum

### Gereksinimler

- Node.js (v18 veya üstü)
- npm veya yarn
- DeepL API anahtarı (ücretsiz)

### Adımlar

1. **Repoyu klonlayın:**
```bash
git clone https://github.com/ottamina/Multi_Translater.git
cd Multi_Translater
```

2. **Bağımlılıkları yükleyin:**
```bash
npm install
```

3. **Ortam değişkenlerini ayarlayın:**
```bash
# .env dosyası oluşturun
cp .env.example .env

# .env dosyasını düzenleyin ve DeepL API anahtarınızı ekleyin
DEEPL_API_KEY=your_deepl_api_key_here
```

4. **Uygulamayı başlatın:**
```bash
# Geliştirme modu (hot-reload)
npm run dev

# veya Production modu
npm start
```

5. **Tarayıcınızda açın:**
```
http://localhost:5000
```

## 💻 Kullanım

1. **Metin Girişi** — Çevirmek istediğiniz metni giriş alanına yazın
2. **Kaynak Dil Seçimi** — Metnin yazıldığı dili seçin
3. **Hedef Dil(ler) Seçimi** — Çevirmek istediğiniz dilleri seçin (birden fazla seçebilirsiniz)
4. **Çevir Butonuna Tıklayın** — Tüm seçili dillere aynı anda çeviri yapılır
5. **Sonuçları Kullanın** — Kopyalayın veya sesli dinleyin

### Klavye Kısayolları

| Kısayol | İşlev |
|---------|-------|
| `Ctrl + K` | Metin alanını temizle |

## 🛠️ Teknolojiler

### Frontend
- **HTML5 & CSS3** — Semantic markup ve modern stiller
- **Tailwind CSS** — Utility-first CSS framework
- **JavaScript (ES6+)** — Modern JavaScript özellikleri
- **AOS.js** — Scroll animasyonları
- **Particles.js** — Dinamik arka plan efektleri
- **Font Awesome** — İkon kütüphanesi

### Backend
- **Node.js** — JavaScript runtime
- **Express.js** — Web framework
- **DeepL API** — Yüksek kaliteli makine çevirisi
- **dotenv** — Ortam değişkenleri yönetimi
- **CORS** — Cross-Origin Resource Sharing

## 📁 Proje Yapısı

```
Multi_Translater/
├── 📄 index.html          # Ana HTML dosyası
├── 📜 app.js              # Frontend JavaScript
├── 📜 server.js           # Backend Express sunucusu
├── 📦 package.json        # Proje bağımlılıkları
├── 🔒 .env                # Ortam değişkenleri (git'e dahil değil)
├── 📝 .gitignore          # Git ignore kuralları
├── 🖼️ favicon.ico         # Site favicon
├── 🖼️ icon.png            # PNG ikon
├── 🖼️ icon.svg            # SVG logo
└── 📄 LICENSE.txt         # MIT Lisansı
```

## 🔑 DeepL API Anahtarı Alma

1. [DeepL](https://www.deepl.com/pro-api) adresine gidin
2. Ücretsiz hesap oluşturun
3. API Keys bölümünden anahtarınızı kopyalayın
4. `.env` dosyasına yapıştırın

> 💡 **Ücretsiz Plan:** Aylık 500.000 karakter çeviri hakkı

## 🤝 Katkıda Bulunma

Katkılarınızı memnuniyetle karşılıyoruz! 

1. Bu repoyu fork edin
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add some AmazingFeature'`)
4. Branch'i push edin (`git push origin feature/AmazingFeature`)
5. Pull Request açın

## 📜 Lisans

Bu proje MIT Lisansı altında lisanslanmıştır. Detaylar için [LICENSE.txt](LICENSE.txt) dosyasına bakın.

## 👨‍💻 Geliştirici

<p align="center">
  <strong>Osman Teksoy</strong>
</p>

<p align="center">
  <a href="mailto:oteksoy53@gmail.com">
    <img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email">
  </a>
  <a href="https://www.linkedin.com/in/osman-teksoy-9975912a2/">
    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
  </a>
</p>

---

<p align="center">
  ⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın!
</p>

<p align="center">
  Made with ❤️ in Turkey
</p>
