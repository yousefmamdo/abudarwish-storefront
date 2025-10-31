/* Frontend App (يعمل مع API) */
const API = location.origin + '/api';

const App = (()=>{

  // ---- ترجمة مختصرة (يمكن إبقاء قاموسك السابق إن رغبت) ----
  const dict = {
    ar:{ brand:"متجر أبو درويش", nav_products:"المنتجات", nav_about:"من نحن", nav_login:"تسجيل الدخول", nav_cart:"السلة",
         heroTitle:"متجر أبو درويش", heroSub:"كل ما تحتاجه من منتجات بجودة عالية وسعر مناسب.",
         featured:"منتجات مختارة", add_to_cart:"أضِف إلى السلة", empty_cart:"السلة فارغة", subtotal:"الإجمالي", checkout:"إتمام الشراء",
         search_placeholder:"ابحث عن منتج...", all_categories:"كل التصنيفات",
         sort_label:"ترتيب حسب", sort_default:"الأحدث", sort_price_asc:"السعر: من الأقل للأعلى", sort_price_desc:"السعر: من الأعلى للأقل",
         per_page:"لكل صفحة", prev:"السابق", next:"التالي",
         login_success:"تم تسجيل الدخول بنجاح للمستخدم:", qty:"الكمية", remove:"حذف" },
    en:{ brand:"Abu Darwish Store", nav_products:"Products", nav_about:"About", nav_login:"Login", nav_cart:"Cart",
         heroTitle:"Modern Storefront", heroSub:"Quality products at fair prices.",
         featured:"Featured Products", add_to_cart:"Add to Cart", empty_cart:"Your cart is empty", subtotal:"Subtotal", checkout:"Checkout",
         search_placeholder:"Search products...", all_categories:"All categories",
         sort_label:"Sort by", sort_default:"Newest", sort_price_asc:"Price: Low to High", sort_price_desc:"Price: High to Low",
         per_page:"Per page", prev:"Prev", next:"Next",
         login_success:"Signed in successfully as:", qty:"Qty", remove:"Remove" }
  };

  const getLang = ()=> localStorage.getItem('lang') || 'ar';
  const setLang = (l)=> localStorage.setItem('lang', l);
  const t = (k)=> dict[getLang()][k] ?? k;

  const CART_KEY='cart_items';
  const getCart = ()=> JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  const saveCart = (arr)=>{ localStorage.setItem(CART_KEY, JSON.stringify(arr)); updateBadge(); };

  // -------- API helpers --------
  async function fetchJSON(url){ const r=await fetch(url); if(!r.ok) throw new Error(await r.text()); return r.json(); }
  async function listProducts({q='',cat='',sort='new',page=1,limit=9}={}){
    const u = new URL(API+'/products'); Object.entries({q,cat,sort,page,limit}).forEach(([k,v])=>v!==''&&u.searchParams.set(k,v));
    return fetchJSON(u);
  }
  async function listCategories(){
    return fetchJSON(API+'/categories');
  }
  async function createProduct(body){
    const r = await fetch(API+'/products',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    if(!r.ok) throw new Error(await r.text()); return r.json();
  }

  // -------- UI Language --------
  function applyLang(){
    const lang = getLang();
    document.documentElement.lang = lang;
    document.documentElement.dir  = (lang==='ar'?'rtl':'ltr');
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key = el.getAttribute('data-i18n');
      if (dict[lang][key]) el.textContent = dict[lang][key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[lang][key]) el.setAttribute('placeholder', dict[lang][key]);
    });
    const btn = document.getElementById('toggleLangBtn');
    if(btn){ btn.textContent = (lang==='ar'?'AR/EN':'EN/AR'); btn.onclick=()=>{ setLang(lang==='ar'?'en':'ar'); applyLang(); renderFeatured(); renderProductsPage(); renderCartPage(); renderAdmin(); }; }
  }

  function updateBadge(){
    const b = document.getElementById('cartBadge'); if(!b) return;
    const len = getCart().reduce((n,i)=>n+i.qty,0); b.textContent=len; b.style.display=len?'inline-block':'none';
  }

  function addToCart(id){
    const cart = getCart(); const it = cart.find(x=>x.id===id);
    if(it) it.qty++; else cart.push({id,qty:1});
    saveCart(cart); toast('+1');
  }

  function toast(msg){
    const d = document.createElement('div'); d.textContent = msg;
    d.style.cssText='position:fixed;bottom:18px;inset-inline-end:18px;background:#111;color:#fff;padding:10px 14px;border-radius:10px;opacity:.95;z-index:9999';
    document.body.appendChild(d); setTimeout(()=>d.remove(),1100);
  }

  // -------- Renderers --------
  function productCard(p){
    const name = (getLang()==='ar'? p.name_ar : p.name_en);
    return `
      <article class="card">
        <img src="${p.img||'https://picsum.photos/seed/fallback/600/400'}" alt="${name}" loading="lazy">
        <div class="body">
          <h3>${name}</h3>
          <div class="price">${(+p.price).toFixed(2)} JOD</div>
          <button class="btn" data-add="${p.id}" style="margin-top:8px">${t('add_to_cart')}</button>
        </div>
      </article>`;
  }

  async function renderFeatured(count=8){
    const root = document.getElementById('featuredGrid'); if(!root) return;
    const res = await listProducts({limit:count, sort:'new'});
    root.innerHTML = res.rows.map(productCard).join('');
    root.querySelectorAll('[data-add]').forEach(b=> b.addEventListener('click', ()=> addToCart(Number(b.dataset.add))));
    updateBadge();
  }

  async function renderProductsPage(){
    const grid = document.getElementById('productsGrid'); if(!grid) return;
    const searchBox = document.getElementById('searchBox');
    const categorySelect = document.getElementById('categorySelect');

    // تعبئة التصنيفات أول مرة
    if (categorySelect && categorySelect.options.length<=1){
      const cats = await listCategories();
      cats.forEach(c=>{
        const o = document.createElement('option'); o.value=c.code; o.textContent=c.code; categorySelect.appendChild(o);
      });
      categorySelect.options[0].textContent = t('all_categories');
    } else if (categorySelect) {
      categorySelect.options[0].textContent = t('all_categories');
    }
    searchBox?.setAttribute('placeholder', t('search_placeholder'));

    // عناصر التحكم (فرز/صفحات)
    let page=1, sort='new', limit=9;
    const sortSelect = document.getElementById('sortSelect') || (()=>{ const s=document.createElement('select'); s.id='sortSelect'; s.className='input'; s.style.maxWidth='220px';
      s.innerHTML=`<option value="new">${t('sort_default')}</option><option value="pa">${t('sort_price_asc')}</option><option value="pd">${t('sort_price_desc')}</option>`;
      const lbl=document.createElement('label'); lbl.textContent=t('sort_label')+' '; lbl.appendChild(s); grid.before(Object.assign(document.createElement('div'),{className:'toolbar',id:'prodControls',innerHTML:''})); document.getElementById('prodControls').append(lbl);
      const per=document.createElement('label'); per.innerHTML=`${t('per_page')} <select id="perPage" class="input" style="max-width:120px"><option>6</option><option selected>9</option><option>12</option></select>`; document.getElementById('prodControls').append(per);
      const pager=document.createElement('div'); pager.style='margin-inline-start:auto;display:flex;gap:8px';
      pager.innerHTML=`<button class="btn outline" id="prevBtn">${t('prev')}</button><button class="btn outline" id="nextBtn">${t('next')}</button>`; document.getElementById('prodControls').append(pager);
      return s; })();
    const perSelect = document.getElementById('perPage') || document.querySelector('#prodControls #perPage');
    const prevBtn = document.getElementById('prevBtn'); const nextBtn = document.getElementById('nextBtn');

    async function render(){
      const q = (searchBox?.value||''); const cat = (categorySelect?.value||'');
      limit = Number(perSelect.value); sort = sortSelect.value;
      const res = await listProducts({q,cat,sort,page,limit});
      grid.innerHTML = res.rows.map(productCard).join('') || `<p style="color:#888">${q? 'لا توجد نتائج.' : ''}</p>`;
      grid.querySelectorAll('[data-add]').forEach(b=> b.addEventListener('click', ()=> addToCart(Number(b.dataset.add))));
      prevBtn.disabled = page<=1; nextBtn.disabled = page*limit >= res.total;
      updateBadge();
    }

    searchBox?.addEventListener('input', ()=>{ page=1; render(); });
    categorySelect?.addEventListener('change', ()=>{ page=1; render(); });
    sortSelect.addEventListener('change', ()=>{ page=1; render(); });
    perSelect.addEventListener('change', ()=>{ page=1; render(); });
    prevBtn.addEventListener('click', ()=>{ page--; render(); });
    nextBtn.addEventListener('click', ()=>{ page++; render(); });

    render();
  }

  // ---- سلة (نفس منطقك الحالي) ----
  function renderCartPage(){
    const table = document.getElementById('cartTable'); if(!table) return;
    const subtotalEl = document.getElementById('subtotal');
    const cart = getCart();
    if(!cart.length){ table.innerHTML = `<p>${t('empty_cart')}</p>`; subtotalEl.textContent='0.00'; return; }

    Promise.all(cart.map(async i=>{
      const p = await fetchJSON(API+'/products/'+i.id);
      return { ...p, qty:i.qty };
    })).then(items=>{
      table.innerHTML = `
        <div class="grid" style="grid-template-columns:1fr">
          ${items.map(p=>`
            <article class="card" style="display:flex; gap:12px; align-items:center">
              <img src="${p.img}" alt="" style="width:120px;height:100px;object-fit:cover">
              <div class="body" style="flex:1">
                <h3 style="margin:0 0 6px">${(getLang()==='ar'?p.name_ar:p.name_en)}</h3>
                <div class="price">${(+p.price).toFixed(2)} JOD</div>
                <div style="display:flex; gap:8px; align-items:center; margin-top:8px">
                  <label>${t('qty')} <input type="number" min="1" value="${p.qty}" data-qty="${p.id}" class="input" style="max-width:90px"></label>
                  <button class="btn outline" data-remove="${p.id}">${t('remove')}</button>
                </div>
              </div>
            </article>
          `).join('')}
        </div>`;
      // أحداث
      table.querySelectorAll('[data-remove]').forEach(b=>{
        b.addEventListener('click', ()=>{
          const newCart = getCart().filter(x=>x.id!==Number(b.dataset.remove)); saveCart(newCart); renderCartPage();
        });
      });
      table.querySelectorAll('[data-qty]').forEach(inp=>{
        inp.addEventListener('change', ()=>{
          const id = Number(inp.dataset.qty); const q = Math.max(1, Number(inp.value)||1);
          const c = getCart(); const it = c.find(x=>x.id===id); if(it){ it.qty=q; saveCart(c); renderCartPage(); }
        });
      });
      // إجمالي
      const total = items.reduce((s,p)=> s + (+p.price)*p.qty, 0);
      subtotalEl.textContent = total.toFixed(2);
      updateBadge();
    });
  }

  // ---- صفحة الإدارة (إضافة منتج) ----
  async function uploadImage(file){
  const fd = new FormData();
  fd.append('file', file);
  const res = await fetch(API + '/upload', {
    method: 'POST',
    body: fd
  });
  if (!res.ok) throw new Error('upload failed');
  return res.json(); // { url: '/uploads/...' }
}

  async function renderAdmin(){
    const form = document.getElementById('adminForm'); if(!form) return;
    applyLang();
    const catsSel = document.getElementById('adminCat');
    if (catsSel && catsSel.options.length<=0){
      const cats = await listCategories();
      cats.forEach(c=>{
        const o=document.createElement('option'); o.value=c.code; o.textContent=c.code; catsSel.appendChild(o);
      });
    }
    form.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const fd = new FormData(form);
      const body = {
        name_ar: fd.get('name_ar').trim(),
        name_en: fd.get('name_en').trim(),
        price: parseFloat(fd.get('price')),
        cat: fd.get('cat'),
        img: fd.get('img') || ''
      };
      await createProduct(body);
      alert('تم إضافة المنتج ✓');
      form.reset();
    });
  }

  function init(){
    if(!localStorage.getItem('lang')) setLang('ar');
    applyLang(); updateBadge();
    // زر الوضع الداكن (يبقى كما هو إن كنتَ أضفته سابقًا)
    const dm = document.getElementById('darkModeBtn');
    if (dm){
      const key='theme_dark'; const apply=()=> document.documentElement.classList.toggle('dark', localStorage.getItem(key)==='1');
      apply(); dm.textContent = localStorage.getItem(key)==='1' ? '☀️' : '🌙';
      dm.onclick = ()=>{ const on = !(localStorage.getItem(key)==='1'); localStorage.setItem(key, on?'1':'0'); dm.textContent = on?'☀️':'🌙'; apply(); };
    }
  }

  // public
  return { init, renderFeatured, renderProductsPage, renderCartPage, renderAdmin, t };
})();
