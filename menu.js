// menu.js
document.addEventListener('DOMContentLoaded', () => {
  const categoriesData = JSON.parse(localStorage.getItem('jsnsh_menu')||'[]');
  const categoriesContainer = document.getElementById('categories');
  const cartCountEl = document.getElementById('cartCount');
  let cart = JSON.parse(localStorage.getItem('jsnsh_cart')||"[]");

  function renderCategories(){
    categoriesContainer.innerHTML = '';
    categoriesData.forEach(cat=>{
      const card = document.createElement('div');
      card.className='card';
      card.innerHTML=`
        <img src="${cat.img}" alt="${cat.title}">
        <div class="card-info">
          <h3>${cat.title}</h3>
          <button class="btn-sm show-items">شوف الأصناف</button>
          <div class="items-list" style="display:none;margin-top:10px;"></div>
        </div>
      `;
      categoriesContainer.appendChild(card);

      const btn = card.querySelector('.show-items');
      const itemsList = card.querySelector('.items-list');
      btn.addEventListener('click',()=>{
        if(itemsList.style.display==='none'){
          itemsList.style.display='block';
          itemsList.innerHTML = cat.items.map(it=>`
            <div style="display:flex; justify-content:space-between; align-items:center; margin:6px 0;">
              <span>${it.name} - ${it.price} ج</span>
              <button class="btn-sm add-item">+</button>
            </div>`).join('');
          itemsList.querySelectorAll('.add-item').forEach((b,i)=>{
            b.addEventListener('click',()=>{ addToCart(cat.items[i].name,cat.items[i].price); });
          });
        } else itemsList.style.display='none';
      });
    });
  }

  function addToCart(name, price){
    price = Number(price);
    const idx = cart.findIndex(i=>i.name===name);
    if(idx>=0) cart[idx].qty = (cart[idx].qty||1)+1;
    else cart.push({name,price,qty:1});
    localStorage.setItem("jsnsh_cart",JSON.stringify(cart));
    updateBadge();
    showToast(`${name} اتضف للسلة 👍`);
  }

  function updateBadge(){ cartCountEl.textContent = cart.reduce((s,i)=>s+(i.qty||1),0); }
  function showToast(msg){
    const t=document.createElement("div");
    t.className="mini-toast"; t.textContent=msg;
    document.body.appendChild(t);
    setTimeout(()=>t.classList.add("visible"),20);
    setTimeout(()=>{t.classList.remove("visible"); setTimeout(()=>t.remove(),350);},2500);
  }

  renderCategories();
  updateBadge();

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