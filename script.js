// index.js
document.addEventListener('DOMContentLoaded', () => {
  // جلب البيانات من LocalStorage
  const menuData = JSON.parse(localStorage.getItem('jsnsh_menu') || '[]');
  const offersData = JSON.parse(localStorage.getItem('jsnsh_offers') || '[]');
  const cashNumber = localStorage.getItem('jsnsh_cash') || "0123-456-789";

  // اظهار رقم الكاش
  document.querySelectorAll('#cashFooter').forEach(el => el.textContent = `☎️ ${cashNumber} (كاش)`);

  // عرض عروض الهيرو
  const heroOffersEl = document.getElementById('heroOffers');
  if(heroOffersEl && offersData.length>0){
    heroOffersEl.innerHTML = '';
    offersData.forEach(offer => {
      const div = document.createElement('div');
      div.className = 'hero-card';
      div.innerHTML = `
        <div class="card-title">${offer.title}</div>
        <img src="${offer.img}" alt="${offer.title}">
        <div class="card-body">
          <strong>${offer.name}</strong>
          <div class="price">${offer.price} ج</div>
          <button class="btn add-to-cart" onclick="addToCart('${offer.name}',${offer.price})">أضف للسلة</button>
        </div>
      `;
      heroOffersEl.appendChild(div);
    });
  }

  // عرض العروض
  const offersGrid = document.getElementById('offersGrid');
  if(offersGrid && offersData.length>0){
    offersGrid.innerHTML = '';
    offersData.forEach(offer=>{
      const div = document.createElement('article');
      div.className='card';
      div.innerHTML=`
        <img src="${offer.img}" alt="${offer.title}">
        <div class="card-info">
          <h3>${offer.name}</h3>
          <p class="muted">${offer.desc || ''}</p>
          <div class="card-bottom">
            <span class="price">${offer.price} ج</span>
            <button class="btn-sm" onclick="addToCart('${offer.name}',${offer.price})">+</button>
          </div>
        </div>
      `;
      offersGrid.appendChild(div);
    });
  }

  // السلة
  let cart = JSON.parse(localStorage.getItem('jsnsh_cart')||"[]");
  const cartCountEl = document.getElementById('cartCount');
  window.addToCart = function(name, price){
    price=Number(price);
    const idx = cart.findIndex(i=>i.name===name);
    if(idx>=0) cart[idx].qty = (cart[idx].qty||1)+1;
    else cart.push({name,price,qty:1});
    localStorage.setItem("jsnsh_cart",JSON.stringify(cart));
    updateBadge();
    showToast(`${name} اتضف للسلة 👍`);
  }

  function updateBadge(){ cartCountEl.textContent = cart.reduce((sum,i)=>sum+(i.qty||1),0);}
  updateBadge();

  function showToast(msg){
    const t = document.createElement("div");
    t.className="mini-toast";
    t.textContent=msg;
    document.body.appendChild(t);
    setTimeout(()=>t.classList.add("visible"),20);
    setTimeout(()=>{t.classList.remove("visible"); setTimeout(()=>t.remove(),350);},2500);
  }

  // toast style
  const style = document.createElement("style");
  style.innerHTML=`
  .mini-toast{position:fixed; left:16px; bottom:16px; background:linear-gradient(90deg,#ff6a00,#ff9e2c);
  color:#fff;padding:10px 14px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,0.12);
  transform:translateY(20px); opacity:0; transition:all .35s ease; z-index:9999; font-weight:700;}
  .mini-toast.visible{transform:translateY(0); opacity:1}
  `;
  document.head.appendChild(style);
});