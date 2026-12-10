require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const frontendOrigin = process.env.FRONTEND_ORIGIN;
const deepLKey = process.env.DEEPL_API_KEY;
const port = process.env.PORT || 5000;

app.use(cors({ origin: frontendOrigin || false }));
app.use(express.json({ limit: '128kb' }));

app.get(['/', '/index.html'], (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get(/^\/(app\.js|config\.js|favicon\.ico|icon\.png|icon\.svg)$/, (req, res) => {
  res.sendFile(path.join(__dirname, req.params[0]));
});

app.post('/deepl-translate', async (req, res) => {
  const { text, source_lang, target_lang } = req.body || {};
  if (typeof text !== 'string' || !text.trim() ||
      typeof target_lang !== 'string' || !target_lang.trim() ||
      (source_lang && typeof source_lang !== 'string')) {
    return res.status(400).json({ error: 'Eksik veya geçersiz çeviri parametreleri' });
  }
  if (!deepLKey) {
    return res.status(503).json({ error: 'DEEPL_API_KEY tanımlanmalı' });
  }

  const params = new URLSearchParams({
    text,
    target_lang: target_lang.toUpperCase()
  });
  if (source_lang) params.set('source_lang', source_lang.toUpperCase());

  const host = deepLKey.endsWith(':fx') ? 'api-free.deepl.com' : 'api.deepl.com';
  try {
    const response = await fetch(`https://${host}/v2/translate`, {
      method: 'POST',
      headers: { Authorization: `DeepL-Auth-Key ${deepLKey}` },
      body: params,
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) {
      console.error('DeepL yanıt durumu:', response.status);
      return res.status(502).json({ error: 'DeepL çeviri isteğini tamamlayamadı' });
    }
    res.json(await response.json());
  } catch {
    res.status(502).json({ error: 'DeepL çeviri hizmetine erişilemedi' });
  }
});

app.listen(port, () => {
  console.log(`Sunucu ${port} portunda çalışıyor`);
  if (!deepLKey) console.warn('DEEPL_API_KEY tanımlanmamış.');
});