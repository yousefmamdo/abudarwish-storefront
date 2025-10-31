// backend/db.js  ✅ نسخة نظيفة
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

// استخدم قيمة .env إن وُجدت، وإلا الملف المحلي backend/store.db
const DB_FILE = process.env.DB_FILE
  ? path.resolve(process.cwd(), process.env.DB_FILE)   // يحوّل المسار النسبي إلى مطلق
  : path.join(__dirname, 'store.db');

// تأكد من وجود المجلد
fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });

// أنشئ الاتصال
const db = new Database(DB_FILE);

// تشغيل السكيمة لأول مرة
const hasProducts = db.prepare(
  "SELECT name FROM sqlite_master WHERE type='table' AND name='products'"
).get();

if (!hasProducts) {
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  db.exec(schema);
}

module.exports = db;
