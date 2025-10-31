const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const fs = require('fs');
require('dotenv').config();
const db = require('./db');

const PORT = process.env.PORT || 5173;
const STATIC_DIR = process.env.STATIC_DIR ? path.resolve(process.cwd(), process.env.STATIC_DIR) : path.join(__dirname,'..','frontend');
const UPLOADS_DIR = process.env.UPLOADS_DIR ? path.resolve(process.cwd(), process.env.UPLOADS_DIR) : path.join(__dirname,'uploads');

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(UPLOADS_DIR));
app.use('/', express.static(STATIC_DIR));

// رفع الصور (اختياري)
const storage = multer.diskStorage({
  destination: (_, __, cb)=> cb(null, UPLOADS_DIR),
  filename:   (_, file, cb)=> cb(null, 'p_' + Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// ===== API =====
app.get('/api/categories', (_req,res)=>{
  const rows = db.prepare('SELECT code, title_ar, title_en FROM categories ORDER BY title_ar').all();
  res.json(rows);
});

app.get('/api/products', (req,res)=>{
  const q = (req.query.q || '').trim();
  const cat = (req.query.cat || '').trim();
  const sort = req.query.sort || 'new'; // new | pa | pd
  const page = Math.max(1, parseInt(req.query.page||'1',10));
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit||'9',10)));
  const offset = (page-1)*limit;

  let where = [];
  let params = {};
  if (q){ where.push('(name_ar LIKE @q OR name_en LIKE @q)'); params.q = `%${q}%`; }
  if (cat){ where.push('cat = @cat'); params.cat = cat; }
  const whereSQL = where.length ? `WHERE ${where.join(' AND ')}` : '';

  let orderSQL = 'ORDER BY created_at DESC';
  if (sort==='pa') orderSQL = 'ORDER BY price ASC';
  else if (sort==='pd') orderSQL = 'ORDER BY price DESC';

  const total = db.prepare(`SELECT COUNT(*) AS c FROM products ${whereSQL}`).get(params).c;
  const rows = db.prepare(`
    SELECT id, name_ar, name_en, price, cat, img, created_at
    FROM products
    ${whereSQL}
    ${orderSQL}
    LIMIT @limit OFFSET @offset
  `).all({ ...params, limit, offset });

  res.json({ total, page, limit, rows });
});

app.get('/api/products/:id', (req,res)=>{
  const row = db.prepare('SELECT * FROM products WHERE id=?').get(req.params.id);
  if (!row) return res.status(404).json({error:'not found'});
  res.json(row);
});

app.post('/api/products', (req,res)=>{
  const { name_ar, name_en, price, cat, img } = req.body;
  if (!name_ar || !name_en || !cat || typeof price!=='number')
    return res.status(400).json({error:'invalid payload'});
  const st = db.prepare('INSERT INTO products (name_ar,name_en,price,cat,img) VALUES (?,?,?,?,?)');
  const info = st.run(name_ar, name_en, price, cat, img || null);
  res.status(201).json({ id: info.lastInsertRowid });
});

app.put('/api/products/:id', (req,res)=>{
  const { name_ar, name_en, price, cat, img } = req.body;
  db.prepare(`
    UPDATE products
    SET name_ar=@name_ar, name_en=@name_en, price=@price, cat=@cat, img=@img
    WHERE id=@id
  `).run({ id: req.params.id, name_ar, name_en, price, cat, img });
  res.json({ ok:true });
});

app.delete('/api/products/:id', (req,res)=>{
  db.prepare('DELETE FROM products WHERE id=?').run(req.params.id);
  res.json({ ok:true });
});

app.post('/api/upload', upload.single('file'), (req,res)=>{
  res.json({ url: `/uploads/${req.file.filename}` });
});

// 404 API
app.use('/api', (req, res) => res.status(404).json({ error: 'not found' }));

app.listen(PORT, ()=> {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`   Frontend: ${STATIC_DIR}`);
});
