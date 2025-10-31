const db = require('./db');

const cats = [
  { code:'grocery',  ar:'بقالة',   en:'Grocery' },
  { code:'spices',   ar:'بهارات',  en:'Spices' },
  { code:'nuts',     ar:'مكسّرات', en:'Nuts' },
  { code:'dairy',    ar:'ألبان',    en:'Dairy' },
];

const prods = [
  ['قهوة محمصة طازجة','Fresh Roasted Coffee',4.5,'grocery','https://picsum.photos/seed/coffee/600/400'],
  ['سماق عجلوني','Ajloun Sumac',2.0,'spices','https://picsum.photos/seed/sumac/600/400'],
  ['بهارات مشكّلة','Mixed Spices',3.2,'spices','https://picsum.photos/seed/spices/600/400'],
  ['زعتر فلسطيني','Palestinian Zaatar',2.8,'spices','https://picsum.photos/seed/zaatar/600/400'],
  ['فستق حلبي','Pistachio',7.9,'nuts','https://picsum.photos/seed/pistachio/600/400'],
  ['كاجو محمّص','Roasted Cashew',6.5,'nuts','https://picsum.photos/seed/cashew/600/400'],
  ['مربى التين','Fig Jam',3.0,'grocery','https://picsum.photos/seed/figjam/600/400'],
  ['لبنة بلدية','Labneh',2.6,'dairy','https://picsum.photos/seed/labneh/600/400'],
  ['جبنة عكاوي','Akkawi Cheese',3.9,'dairy','https://picsum.photos/seed/akkawi/600/400'],
  ['زيتون أخضر','Green Olives',2.9,'grocery','https://picsum.photos/seed/olives/600/400'],
  ['طحينة سمسم','Sesame Tahini',3.7,'grocery','https://picsum.photos/seed/tahini/600/400'],
  ['تمر مجهول','Medjool Dates',5.5,'grocery','https://picsum.photos/seed/dates/600/400'],
];

db.transaction(()=>{
  const insCat = db.prepare(`INSERT OR IGNORE INTO categories (code,title_ar,title_en) VALUES (?,?,?)`);
  cats.forEach(c=>insCat.run(c.code, c.ar, c.en));

  const ins = db.prepare(`INSERT INTO products (name_ar,name_en,price,cat,img) VALUES (?,?,?,?,?)`);
  prods.forEach(p=>ins.run(...p));
})();

console.log('✅ Database seeded successfully.');
