const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;
const API_URL = (process.env.API_URL || '').replace(/\/$/, '');

app.get('/config.js', (req, res) => {
  res.type('application/javascript').send(`window.APP_CONFIG = { API_URL: ${JSON.stringify(API_URL)} };`);
});

app.use(express.static(__dirname));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Frontend rodando na porta ${PORT} -> API_URL=${API_URL || '(mesma origem)'}`);
});
