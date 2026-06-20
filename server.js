const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'submissions.json');

app.use(express.json({ limit: '5mb' }));

// 希沃/课堂浏览器友好设置：不设置 X-Frame-Options，方便平台以内置浏览器或网页组件打开。
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(express.static(path.join(__dirname, 'public'), {
  extensions: ['html'],
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.webmanifest')) {
      res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
    }
  }
}));

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]', 'utf8');
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, app: 'yanzike-seewo-friendly-h5', seewoFriendly: true });
});

app.get('/api/submissions', (_req, res) => {
  ensureDataFile();
  try {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8') || '[]');
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: '读取提交数据失败', detail: err.message });
  }
});

app.post('/api/submissions', (req, res) => {
  ensureDataFile();
  try {
    const list = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8') || '[]');
    const record = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      createdAt: new Date().toISOString(),
      ...req.body
    };
    list.push(record);
    fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf8');
    res.json({ ok: true, record });
  } catch (err) {
    res.status(500).json({ error: '保存提交数据失败', detail: err.message });
  }
});

app.delete('/api/submissions', (_req, res) => {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, '[]', 'utf8');
  res.json({ ok: true });
});

app.get('/h5', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/seewo', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`燕子窠希沃友好版 H5 作业已启动：http://localhost:${PORT}`);
});
