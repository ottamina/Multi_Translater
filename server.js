require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const path = require('path');


const corsOptions = {
  origin: function (origin, callback) {

    if (!origin || origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:')) {
      callback(null, true);
      return;
    }



    const allowedOrigins = [
      'https://multitranslater.com',
      'https://www.multitranslater.com',
      'https://multitranslater.onrender.com'
    ];

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('CORS politikası tarafından engellendi'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Accept', 'Authorization']
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(path.join(__dirname, '/')));


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const DEEPL_API_KEY = process.env.DEEPL_API_KEY;
if (!DEEPL_API_KEY) {
  console.error('UYARI: DEEPL_API_KEY environment variable tanımlanmamış!');
}

app.post('/deepl-translate', async (req, res) => {
  const { text, source_lang, target_lang } = req.body;

  if (!text || !target_lang) {
    return res.status(400).json({ error: 'Eksik parametreler' });
  }

  const params = new URLSearchParams();
  params.append('auth_key', DEEPL_API_KEY);
  params.append('text', text);
  if (source_lang) params.append('source_lang', source_lang.toUpperCase());
  params.append('target_lang', target_lang.toUpperCase());

  console.log('DeepL istek parametreleri:', { text, source_lang: source_lang ? source_lang.toUpperCase() : 'otomatik', target_lang: target_lang.toUpperCase() });
  console.log('DeepL API\'ye gönderilen URLSearchParams:', params.toString());

  try {
    const fetch = (await import('node-fetch')).default;
    const response = await fetch('https://api-free.deepl.com/v2/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString()
    });

    console.log('DeepL API ham yanıt durumu:', response.status, response.statusText);

    if (!response.ok) {
      const errorData = await response.json();
      console.error('DeepL API Hata Detayları:', errorData);
      throw new Error(errorData.message || 'DeepL API hatası');
    }

    const data = await response.json();
    console.log('DeepL API başarılı yanıtı:', data);
    res.json(data);
  } catch (err) {
    console.error('DeepL API Hatası:', err);
    res.status(500).json({
      error: 'Çeviri işlemi sırasında bir hata oluştu',
      details: err.message
    });
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Sunucu ${PORT} portunda çalışıyor`);
  console.log(`CORS ayarları: ${process.env.NODE_ENV === 'production' ? 'Production' : 'Development'} modunda`);
}); 