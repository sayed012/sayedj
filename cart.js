document.addEventListener('DOMContentLoaded', () => {
  const cartItemsEl = document.getElementById('cartItems');
  const cartTotalEl = document.getElementById('cartTotal');
  const paymentSelect = document.getElementById('payment');
  const cashInfo = document.getElementById('cashInfo');
  const orderForm = document.getElementById('orderForm');

  const getCart = () => JSON.parse(localStorage.getItem('jsnsh_cart') || '[]');
  const setCart = (cart) => localStorage.setItem('jsnsh_cart', JSON.stringify(cart));

  // ===== عرض السلة =====
  function renderCart() {
    const cart = getCart();
    cartItemsEl.innerHTML = '';
    let total = 0;

    if(cart.length === 0) {
      cartItemsEl.innerHTML = '<li>السلة فاضية 😅</li>';
      cartTotalEl.textContent = '0 ج';
      return;
    }

    cart.forEach((item, index) => {
      total += item.price * item.qty;
      const li = document.createElement('li');
      li.style.display = "flex";
      li.style.justifyContent = "space-between";
      li.style.margin = "6px 0";
      li.innerHTML = `
        <span>${item.name} × ${item.qty}</span>
        <span>${item.price * item.qty} ج</span>
        <button data-index="${index}" class="btn-sm">حذف</button>
      `;
      cartItemsEl.appendChild(li);
    });

    cartTotalEl.textContent = total + ' ج';

    // زرار الحذف
    cartItemsEl.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.dataset.index;
        cart.splice(idx, 1);
        setCart(cart);
        renderCart();
      });
    });
  }

  // ===== تغيير طريقة الدفع =====
  paymentSelect.addEventListener('change', () => {
    if(paymentSelect.value === 'cash') {
      cashInfo.style.display = 'block';
      const cashNumber = localStorage.getItem('jsnsh_cash') || "0123-456-789";
      cashInfo.textContent = `ادفع نقداً على الرقم: ${cashNumber}`;
    } else {
      cashInfo.style.display = 'none';
    }
  });

  // ===== إرسال الطلب =====
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const payment = paymentSelect.value;
    const cart = getCart();

    if(cart.length === 0){
      alert("السلة فاضية 😅");
      return;
    }
    if(!name || !phone || !address){
      alert("من فضلك اكمل بياناتك بالكامل");
      return;
    }

    let orderText = `طلب جديد من ${name}\n📞 ${phone}\n📍 ${address}\n💰 دفع: ${payment}\n\n---\n`;
    cart.forEach(it => {
      orderText += `${it.name} × ${it.qty} = ${it.price * it.qty} ج\n`;
    });
    orderText += `\nالإجمالي: ${cart.reduce((s,i)=>s+i.price*i.qty,0)} ج`;

    // رقم واتساب المطعم (غيره إذا لزم)
    const whatsappNumber = "201012345678";
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderText)}`;
    window.open(url, "_blank");

    // تفريغ السلة
    localStorage.removeItem('jsnsh_cart');
    renderCart();
    orderForm.reset();
    cashInfo.style.display = 'none';
  });

  // ===== toast صغير =====
  function showToast(msg){
    const t = document.createElement("div");
    t.className = "mini-toast"; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(()=>t.classList.add("visible"),20);
    setTimeout(()=>{t.classList.remove("visible"); setTimeout(()=>t.remove(),350);},2500);
  }

  // ===== init toast style =====
  const style = document.createElement("style");
  style.innerHTML = `
    .mini-toast{position:fixed; left:16px; bottom:16px; background:linear-gradient(90deg,#ff6a00,#ff9e2c);
    color:#fff;padding:10px 14px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,0.12);
    transform:translateY(20px); opacity:0; transition:all .35s ease; z-index:9999; font-weight:700;}
    .mini-toast.visible{transform:translateY(0); opacity:1}
  `;
  document.head.appendChild(style);

  renderCart();
});