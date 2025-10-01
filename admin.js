// ===== البيانات من LocalStorage أو القيم الافتراضية =====  
let categories = JSON.parse(localStorage.getItem('jsnsh_menu')) || [
  // ===== المنيو الكامل =====
  { title: "🍲 ركن الوجبات", img: "", items: [
      { name: "وجبة زنجر", price: 110 },
      { name: "وجبة استربس", price: 110 },
      { name: "وجبة اسكالوب دجاج", price: 110 },
      { name: "وجبة شيش طاووق", price: 110 },
      { name: "وجبة شاورما دجاج", price: 110 },
      { name: "وجبة فاهيتا دجاج", price: 110 },
      { name: "وجبة ربع فرخة", price: 90 },
      { name: "وجبة كفتة", price: 90 },
      { name: "وجبة ربع شيش", price: 110 },
      { name: "وجبة كبدة وهوت دوج", price: 90 },
      { name: "وجبة كبدة", price: 90 },
      { name: "وجبة سجق", price: 90 }
  ]},
  { title: "🥖 ركن الحواوشي", img: "", items: [
      { name: "حواوشي عادي", price: 15 },
      { name: "حواوشي مخصوص", price: 30 },
      { name: "حواوشي مخصوص بالموترزيلا", price: 40 },
      { name: "حواوشي ميكس جبن", price: 45 },
      { name: "حواوشي كفتة", price: 40 },
      { name: "حواوشي بالبسطرمة", price: 40 }
  ]},
  { title: "🥪 ركن السندوتش", img: "", items: [
      { name: "سندوتش كبدة", price: 15 },
      { name: "سندوتش سجق", price: 15 },
      { name: "سندوتش سوسيس", price: 15 }
  ]}
  // ممكن تضيف باقي المنيو بنفس الطريقة
];

let offers = JSON.parse(localStorage.getItem('jsnsh_offers')) || [];
let cashNumber = localStorage.getItem('jsnsh_cash') || "0123-456-789";

// ===== عناصر الصفحة =====
const adminMenuEl = document.getElementById('adminMenu');
const adminOffersEl = document.getElementById('adminOffers');
const cashInput = document.getElementById('cashNumber');

// ===== إضافة ركَن جديد =====
const addCategoryBtn = document.createElement('button');
addCategoryBtn.className = 'btn primary';
addCategoryBtn.textContent = 'أضف ركَن جديد';
adminMenuEl.parentNode.insertBefore(addCategoryBtn, adminMenuEl);

addCategoryBtn.addEventListener('click', () => {
  const title = prompt("اسم الركن الجديد:");
  if(!title) return;

  // إنشاء عنصر لاختيار الصورة من الجهاز
  const inputFile = document.createElement('input');
  inputFile.type = 'file';
  inputFile.accept = 'image/*';
  inputFile.onchange = () => {
    const file = inputFile.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const newCat = { title, img: reader.result, items: [] };
      categories.push(newCat);
      saveMenu();
      renderAdminMenu();
    };
    if(file) reader.readAsDataURL(file);
  };
  inputFile.click();
});

// ===== عرض المنيو =====
function renderAdminMenu() {
  adminMenuEl.innerHTML = '';
  categories.forEach((cat, i) => {
    const card = document.createElement('div');
    card.className = "card";
    card.innerHTML = `
      <img src="${cat.img}" alt="${cat.title}" style="max-height:150px; object-fit:cover;">
      <div class="card-info">
        <h3 contenteditable="true" data-index="${i}" class="cat-title">${cat.title}</h3>
        <button class="btn-sm add-item" data-index="${i}">أضف صنف</button>
        <div class="items-list"></div>
      </div>
    `;
    adminMenuEl.appendChild(card);

    const itemsList = card.querySelector('.items-list');
    cat.items.forEach((item, j) => {
      const itemDiv = document.createElement('div');
      itemDiv.style.display = "flex";
      itemDiv.style.justifyContent = "space-between";
      itemDiv.style.margin = "4px 0";
      itemDiv.innerHTML = `
        <span contenteditable="true" data-cat="${i}" data-item="${j}" class="item-name">${item.name}</span> - 
        <span contenteditable="true" data-cat="${i}" data-item="${j}" class="item-price">${item.price}</span>
        <button class="btn-sm remove-item" data-cat="${i}" data-item="${j}">×</button>
      `;
      itemsList.appendChild(itemDiv);
    });
  });

  // إضافة صنف جديد
  document.querySelectorAll('.add-item').forEach(btn => {
    btn.onclick = () => {
      const idx = btn.dataset.index;
      const name = prompt("اسم الصنف:");
      const price = prompt("السعر:");
      if(name && price) {
        categories[idx].items.push({ name, price: Number(price) });
        saveMenu();
        renderAdminMenu();
      }
    };
  });

  // حذف صنف
  document.querySelectorAll('.remove-item').forEach(btn => {
    btn.onclick = () => {
      const c = btn.dataset.cat;
      const i = btn.dataset.item;
      categories[c].items.splice(i, 1);
      saveMenu();
      renderAdminMenu();
    };
  });

  // تعديل عنوان الركن
  document.querySelectorAll('.cat-title').forEach(el => {
    el.onblur = () => {
      const idx = el.dataset.index;
      categories[idx].title = el.textContent;
      saveMenu();
    };
  });

  // تعديل اسم الصنف
  document.querySelectorAll('.item-name').forEach(el => {
    el.onblur = () => {
      const c = el.dataset.cat;
      const i = el.dataset.item;
      categories[c].items[i].name = el.textContent;
      saveMenu();
    };
  });

  // تعديل سعر الصنف
  document.querySelectorAll('.item-price').forEach(el => {
    el.onblur = () => {
      const c = el.dataset.cat;
      const i = el.dataset.item;
      categories[c].items[i].price = Number(el.textContent);
      saveMenu();
    };
  });
}

// ===== حفظ التعديلات =====
function saveMenu() { localStorage.setItem('jsnsh_menu', JSON.stringify(categories)); }
function saveOffers() { localStorage.setItem('jsnsh_offers', JSON.stringify(offers)); }

// رقم الكاش
cashInput.value = cashNumber;
document.getElementById('saveCash').addEventListener('click', () => {
  localStorage.setItem('jsnsh_cash', cashInput.value);
  alert("تم تحديث رقم الكاش!");
});

// ===== العروض =====
function renderAdminOffers() {
  adminOffersEl.innerHTML = '';
  offers.forEach((off, i) => {
    const card = document.createElement('div');
    card.className = "card";
    card.innerHTML = `
      <img src="${off.img}" alt="${off.name}">
      <div class="card-info">
        <h3 contenteditable="true" data-index="${i}" class="offer-name">${off.name}</h3>
        <span contenteditable="true" data-index="${i}" class="offer-price">${off.price}</span>
        <button class="btn-sm remove-offer" data-index="${i}">×</button>
      </div>
    `;
    adminOffersEl.appendChild(card);
  });

  document.querySelectorAll('.offer-name').forEach(el => {
    el.onblur = () => {
      const i = el.dataset.index;
      offers[i].name = el.textContent;
      saveOffers();
    };
  });

  document.querySelectorAll('.offer-price').forEach(el => {
    el.onblur = () => {
      const i = el.dataset.index;
      offers[i].price = Number(el.textContent);
      saveOffers();
    };
  });

  document.querySelectorAll('.remove-offer').forEach(btn => {
    btn.onclick = () => {
      const i = btn.dataset.index;
      offers.splice(i, 1);
      saveOffers();
      renderAdminOffers();
    };
  });
}

// ===== تهيئة العرض =====
renderAdminMenu();
renderAdminOffers();