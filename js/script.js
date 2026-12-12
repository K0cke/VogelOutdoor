
// ==================== DEMO KATALOG: PROTOTIP VOGEL OUTDOOR ====================
// Fotografije su privremene ilustrativne reference;
// za finalni sajt koristiti odobrene fotografije Vogel Outdoor proizvoda.

const products = [
  {
    id: 1,
    name: 'Single Sword duboka vodootporna taktička čizma',
    category: 'Obuća',
    price: 9999,
    oldPrice: null,
    badge: 'BESTSELLER',
    stock: 'Dostupno odmah',
    popular: true,
    onSale: false,
    image: 'https://d3c2yqbxx52o4l.cloudfront.net/catalog/product/3/1/310850_c30_0999_zephyr_mk2_gtx_hi_w_4.jpg'
  },
  {
    id: 2,
    name: 'Single Sword poluduboka vodootporna taktička čizma',
    category: 'Obuća',
    price: 8999,
    oldPrice: null,
    badge: null,
    stock: 'Dostupno odmah',
    popular: true,
    onSale: false,
    image: 'https://cdn.military.eu/fr/media/catalog/product/3/3/339479_buty-lowa-zephyr-gtx-mid-mk2-ranger-green-glowne.jpg'
  },
  {
    id: 3,
    name: 'Crna Softshell TITAN taktička jakna',
    category: 'Odeća',
    price: 5000,
    oldPrice: null,
    badge: 'NOVO',
    stock: 'Dostupno odmah',
    popular: true,
    onSale: false,
    image: 'https://cdn.militaria.pl/media/catalog/product/3/0/303892_Kurtka-M-Tac-Softshell-Black-widok-przod.jpg'
  },
  {
    id: 4,
    name: 'Zelena Softshell TITAN taktička jakna',
    category: 'Odeća',
    price: 5000,
    oldPrice: null,
    badge: null,
    stock: 'Dostupno odmah',
    popular: true,
    onSale: false,
    image: 'https://cdn.military.eu/int/media/catalog/product/2/8/2800397_m-tac-flash-jacket-army-olive-516729.jpg'
  },
  {
    id: 5,
    name: 'VIP crni taktički prsluk IIIA',
    category: 'Prsluci i rančevi',
    price: 6900,
    oldPrice: 8900,
    badge: 'AKCIJA -22%',
    stock: 'Dostupno odmah',
    popular: false,
    onSale: true,
    image: 'https://cdn.military.eu/de/media/catalog/product/2/6/2655914_kamizelka-taktyczna-combat-lab-crab-black-glowne-foto.jpg'
  },
  {
    id: 6,
    name: 'Taktički jurišni ranac 45L Olive',
    category: 'Prsluci i rančevi',
    price: 4200,
    oldPrice: 5400,
    badge: 'AKCIJA -22%',
    stock: 'Dostupno odmah',
    popular: false,
    onSale: true,
    image: 'https://militaryshopstrategic.com/cdn/shop/files/1-16.jpg?v=1713214298'
  },
  {
    id: 7,
    name: 'Survival komplet za boravak u prirodi',
    category: 'Survival & Outdoor',
    price: 2800,
    oldPrice: 3600,
    badge: 'AKCIJA -20%',
    stock: 'Dostupno odmah',
    popular: false,
    onSale: true,
    image: 'https://static.wixstatic.com/media/ca1df1_e329d336267a467988f8d5546958742b~mv2.png/v1/fill/w_560%2Ch_560%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/ca1df1_e329d336267a467988f8d5546958742b~mv2.png'
  },
  {
    id: 8,
    name: 'Taktičke rukavice sa ojačanjem – Crna',
    category: 'Aksesoari',
    price: 1650,
    oldPrice: 2200,
    badge: 'AKCIJA -25%',
    stock: 'Dostupno odmah',
    popular: false,
    onSale: true,
    image: 'https://www.wileyx.com/cdn/shop/files/wx-gloves-g230_0a90811f-f34a-4731-bb96-ceece2a62127.png?v=1738082805&width=2048'
  }
];

// ==================== HERO SLAJDER LOGIKA ====================

const heroSlidesData = [
  {
    eyebrow: 'TAKTIČKA, VOJNA I OUTDOOR OPREMA',
    title: 'OPREMA KOJA PRATI SVAKI KORAK',
    subtitle: 'Pouzdana obuća, odeća i oprema za teren, prirodu i svakodnevne izazove. Izaberite opremu koja odgovara vašim potrebama.'
  },
  {
    eyebrow: 'POUZDANOST NA SVAKOM TERENU',
    title: 'SPREMNI ZA SVAKI IZAZOV',
    subtitle: 'Funkcionalna taktička oprema, pažljivo odabrani materijali i praktična rešenja za zahtevne uslove.'
  },
  {
    eyebrow: 'OPREMA ZA AVANTURU',
    title: 'ISTRAŽI. KRENI. IZDRŽI.',
    subtitle: 'Rančevi, outdoor dodaci, obuća i odeća za boravak u prirodi i aktivnosti na otvorenom.'
  }
];

let currentSlide = 0;
let slideInterval;

function renderSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('#hero-dots button');
  const data = heroSlidesData[index];

  slides.forEach((s, i) => {
    s.classList.toggle('active', i === index);
  });

  dots.forEach((d, i) => {
    if (i === index) {
      d.className = 'h-1.5 w-8 rounded-full bg-[var(--accent-color)] transition-all';
    } else {
      d.className = 'h-1.5 w-4 rounded-full bg-white/25 hover:bg-white/50 transition-all';
    }
  });

  document.getElementById('hero-eyebrow').textContent = data.eyebrow;
  document.getElementById('hero-title').textContent = data.title;
  document.getElementById('hero-subtitle').textContent = data.subtitle;
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % heroSlidesData.length;
  renderSlide(currentSlide);
  resetSlideTimer();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + heroSlidesData.length) % heroSlidesData.length;
  renderSlide(currentSlide);
  resetSlideTimer();
}

function goToSlide(index) {
  currentSlide = index;
  renderSlide(currentSlide);
  resetSlideTimer();
}

function resetSlideTimer() {
  clearInterval(slideInterval);

  slideInterval = setInterval(() => {
    currentSlide = (currentSlide + 1) % heroSlidesData.length;
    renderSlide(currentSlide);
  }, 6000);
}

// ==================== RENDEROVANJE KARTICA PROIZVODA ====================

function formatPrice(num) {
  return num.toLocaleString('sr-RS') + ' RSD';
}

function createProductCardHTML(p) {
  return `
    <div class="product-card bg-white rounded-lg border border-[#E2E0D8] overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300">
      <div>
        <div class="relative h-64 bg-[#F8F7F3] overflow-hidden border-b border-[#F0EFEA]">
          ${p.badge ? `<span class="absolute top-3 left-3 z-10 px-2.5 py-1 rounded ${p.onSale ? 'btn-accent' : 'bg-[#121512] text-white'} text-[10px] font-tactical font-bold uppercase tracking-wider">${p.badge}</span>` : ''}
          <img
            src="${p.image}"
            onerror="this.src='https://placehold.co/600x600/ffffff/141714?text=${encodeURIComponent(p.name)}'"
            alt="${p.name}"
            class="product-img w-full h-full object-contain p-5 transition-transform duration-500" loading="lazy" decoding="async"
          />
        </div>

        <div class="p-5">
          <div class="flex items-center justify-between text-[11px] uppercase tracking-wider text-stone-400 font-medium">
            <span>${p.category}</span>
            <span class="flex items-center gap-1 text-emerald-700 font-semibold">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
              ${p.stock}
            </span>
          </div>

          <h3 class="font-sans text-base font-semibold text-[#141714] mt-2 leading-snug line-clamp-2">
            ${p.name}
          </h3>
        </div>
      </div>

      <div class="px-5 pb-5 pt-2">
        <div class="flex items-baseline gap-2 mb-3">
          ${p.oldPrice ? `<span class="text-xs text-stone-400 line-through">${formatPrice(p.oldPrice)}</span>` : ''}
          <span class="font-tactical text-xl font-bold text-[#141714]">${formatPrice(p.price)}</span>
        </div>

        <button onclick="addToCartById(${p.id})" class="w-full py-2.5 px-4 rounded border border-[#141714] bg-white hover:bg-[#141714] text-[#141714] hover:text-white font-tactical uppercase text-xs font-bold tracking-wider transition">
          DODAJ U KORPU
        </button>
      </div>
    </div>
  `;
}

function renderHomeProducts() {
  const popularGrid = document.getElementById('popular-products-grid');
  const saleGrid = document.getElementById('sale-products-grid');

  popularGrid.innerHTML = products
    .filter(p => p.popular)
    .map(createProductCardHTML)
    .join('');

  saleGrid.innerHTML = products
    .filter(p => p.onSale)
    .map(createProductCardHTML)
    .join('');
}

// ==================== KATALOG MODAL ====================

function openCatalogModal(category = 'Sve') {
  const modal = document.getElementById('catalog-modal');
  modal.classList.remove('hidden');
  filterCatalogModal(category);
}

function closeCatalogModal() {
  document.getElementById('catalog-modal').classList.add('hidden');
}

function filterCatalogModal(category) {
  document.getElementById('catalog-modal-title').textContent =
    category === 'Sve'
      ? 'KOMPLETAN KATALOG PROIZVODA'
      : `KATEGORIJA: ${category.toUpperCase()}`;

  document.querySelectorAll('.cat-tab').forEach(btn => {
    if (btn.textContent.trim().toLowerCase() === category.toLowerCase()) {
      btn.className = 'cat-tab px-3.5 py-1.5 rounded text-xs font-tactical uppercase tracking-wider bg-[#121512] text-white';
    } else {
      btn.className = 'cat-tab px-3.5 py-1.5 rounded text-xs font-tactical uppercase tracking-wider bg-stone-100 text-stone-700 hover:bg-stone-200';
    }
  });

  let filtered = products;

  if (category === 'Akcija') {
    filtered = products.filter(p => p.onSale);
  } else if (category !== 'Sve') {
    filtered = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  const grid = document.getElementById('catalog-modal-grid');

  grid.innerHTML = filtered.length
    ? filtered.map(createProductCardHTML).join('')
    : '<p class="col-span-full text-center text-stone-500 py-10">Trenutno nema artikala u izabranom filteru.</p>';
}

// ==================== PRETRAGA ====================

function toggleSearchBar() {
  const drawer = document.getElementById('search-drawer');
  drawer.classList.toggle('hidden');

  if (!drawer.classList.contains('hidden')) {
    document.getElementById('search-input').focus();
  }
}

function handleSearch(e) {
  if (e.key === 'Enter') executeSearch();
}

function executeSearch() {
  const query = document.getElementById('search-input').value.trim().toLowerCase();

  if (!query) {
    openCatalogModal('Sve');
    return;
  }

  const results = products.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  );

  const modal = document.getElementById('catalog-modal');
  modal.classList.remove('hidden');

  document.getElementById('catalog-modal-title').textContent =
    `REZULTATI PRETRAGE: "${query.toUpperCase()}"`;

  document.getElementById('catalog-modal-grid').innerHTML = results.length
    ? results.map(createProductCardHTML).join('')
    : `<p class="col-span-full text-center text-stone-500 py-10">Nema rezultata za "${query}". Pokušajte npr. "Single Sword" ili "Softshell".</p>`;
}

// ==================== KORPA LOGIKA ====================

let cart = [];

function addToCartById(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`Dodato u korpu: ${product.name}`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById('cart-badge').textContent = totalQty;
  document.getElementById('cart-total').textContent = formatPrice(totalAmount);

  const shippingEl = document.getElementById('cart-shipping');

  if (totalAmount >= 9999) {
    shippingEl.textContent = 'BESPLATNA DOSTAVA ✓';
    shippingEl.className = 'font-semibold text-emerald-700';
  } else if (totalAmount > 0) {
    shippingEl.textContent = `Još ${formatPrice(9999 - totalAmount)} do besplatne dostave`;
    shippingEl.className = 'font-medium text-stone-700';
  } else {
    shippingEl.textContent = 'Besplatna preko 9.999 RSD';
    shippingEl.className = 'font-semibold text-[#141714]';
  }

  const container = document.getElementById('cart-items');

  if (cart.length === 0) {
    container.innerHTML = '<p class="text-sm text-stone-500 text-center py-12">Vaša korpa je trenutno prazna.</p>';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="flex items-center gap-3.5 bg-[#F4F3EE] p-3 rounded-lg border border-[#E2E0D8]">
      <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded object-contain bg-white p-1" loading="lazy" decoding="async" />
      <div class="flex-1 min-w-0">
        <h4 class="text-xs font-semibold text-[#141714] truncate">${item.name}</h4>
        <p class="text-xs text-stone-500 mt-0.5">${item.qty} × ${formatPrice(item.price)}</p>
        <p class="font-tactical text-sm font-bold text-[#141714] mt-1">${formatPrice(item.price * item.qty)}</p>
      </div>
      <button onclick="removeFromCart(${item.id})" class="text-stone-400 hover:text-red-600 p-1 text-sm" title="Ukloni">✕</button>
    </div>
  `).join('');
}

function toggleCartDrawer() {
  document.getElementById('cart-drawer').classList.toggle('hidden');
}

function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('hidden');
}

// ==================== TOAST PORUKA ====================

let toastTimeout;

function showToast(message) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = message;

  toast.classList.remove('hidden');

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}

// Kontakt forma u prototipu: prikazuje validaciju,
// ali još ne šalje podatke na e-mail.
function handleContactFormSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;

  if (!form.reportValidity()) return;

  showToast('Forma je demonstraciona — slanje poruka biće povezano u finalnoj verziji.');
  form.reset();
}

// ==================== INICIJALIZACIJA ====================

window.addEventListener('DOMContentLoaded', () => {
  renderHomeProducts();
  renderSlide(0);
  resetSlideTimer();
});
