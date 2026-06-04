/* ============================================================
   NEXUSGEAR — script.js
   Full cart system + product rendering + filtering + search
   ============================================================ */

// ─── PRODUCT DATA (30 products) ───────────────────────────
const products = [
  // MOUSE
  {
    id: 1, name: "Razer DeathAdder V3 Pro", category: "Mouse",
    price: 149.99, oldPrice: 199.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
    desc: "Wireless 30K DPI sensor, ultra-lightweight ergonomic design for FPS gaming.",
    rating: 4.9, reviews: 2841, badge: "hot"
  },
  {
    id: 2, name: "Logitech G Pro X Superlight 2", category: "Mouse",
    price: 159.99, oldPrice: null,
    image: "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=400&q=80",
    desc: "HERO 2 sensor, 32K DPI, weighs only 60g for unbeatable speed.",
    rating: 4.8, reviews: 1923, badge: "pro"
  },
  {
    id: 3, name: "SteelSeries Rival 650", category: "Mouse",
    price: 89.99, oldPrice: 119.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
    desc: "Dual sensor system, adjustable weight, 24h wireless battery.",
    rating: 4.6, reviews: 756, badge: "sale"
  },
  {
    id: 4, name: "ASUS ROG Chakram X", category: "Mouse",
    price: 129.99, oldPrice: null,
    image: "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=400&q=80",
    desc: "36K DPI optical sensor, hot-swappable joystick, RGB Aura Sync.",
    rating: 4.7, reviews: 612, badge: "new"
  },

  // KEYBOARD
  {
    id: 5, name: "Corsair K100 RGB Optical", category: "Keyboard",
    price: 229.99, oldPrice: 269.99,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&q=80",
    desc: "OPX optical mechanical switches, per-key RGB, 4000Hz polling rate.",
    rating: 4.8, reviews: 1404, badge: "pro"
  },
  {
    id: 6, name: "Razer Huntsman V3 Pro", category: "Keyboard",
    price: 199.99, oldPrice: 249.99,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80",
    desc: "Analog optical switches with adjustable actuation, Chroma RGB.",
    rating: 4.9, reviews: 2010, badge: "hot"
  },
  {
    id: 7, name: "SteelSeries Apex Pro TKL", category: "Keyboard",
    price: 179.99, oldPrice: null,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&q=80",
    desc: "OmniPoint 2.0 adjustable switches, OLED smart display, compact TKL.",
    rating: 4.7, reviews: 889, badge: "new"
  },
  {
    id: 8, name: "Keychron Q1 Pro", category: "Keyboard",
    price: 199.99, oldPrice: 229.99,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80",
    desc: "Aluminum body, QMK wireless mechanical keyboard with RGB backlight.",
    rating: 4.6, reviews: 544, badge: "sale"
  },

  // HEADSET
  {
    id: 9, name: "SteelSeries Arctis Nova Pro", category: "Headset",
    price: 249.99, oldPrice: 349.99,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80",
    desc: "ANC + Transparency mode, Hi-Res audio, dual wireless (2.4GHz + BT).",
    rating: 4.9, reviews: 3200, badge: "hot"
  },
  {
    id: 10, name: "Razer BlackShark V2 Pro", category: "Headset",
    price: 179.99, oldPrice: 199.99,
    image: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=400&q=80",
    desc: "TriForce 50mm drivers, HyperClear Supercardioid mic, 70h battery.",
    rating: 4.8, reviews: 1780, badge: "sale"
  },
  {
    id: 11, name: "HyperX Cloud Alpha Wireless", category: "Headset",
    price: 199.99, oldPrice: null,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80",
    desc: "300h battery life, dual chamber drivers, Cloud-approved comfort.",
    rating: 4.7, reviews: 1234, badge: "pro"
  },
  {
    id: 12, name: "Corsair HS80 RGB Wireless", category: "Headset",
    price: 129.99, oldPrice: 159.99,
    image: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=400&q=80",
    desc: "Dolby Atmos support, 20h wireless, broadcast-grade microphone.",
    rating: 4.6, reviews: 920, badge: "sale"
  },

  // MONITOR
  {
    id: 13, name: "ASUS ROG Swift PG279QM", category: "Monitor",
    price: 899.99, oldPrice: 1099.99,
    image: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=400&q=80",
    desc: "27\" QHD 240Hz IPS, G-Sync Ultimate, 1ms GTG, ELMB Sync.",
    rating: 4.9, reviews: 870, badge: "pro"
  },
  {
    id: 14, name: "LG UltraGear 27GN950-B", category: "Monitor",
    price: 799.99, oldPrice: 999.99,
    image: "https://images.unsplash.com/photo-1527443224154-c4a573d5e3b2?w=400&q=80",
    desc: "27\" 4K 144Hz Nano IPS, VESA DisplayHDR 600, G-Sync & FreeSync.",
    rating: 4.8, reviews: 1120, badge: "sale"
  },
  {
    id: 15, name: "Samsung Odyssey Neo G9", category: "Monitor",
    price: 1499.99, oldPrice: null,
    image: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=400&q=80",
    desc: "49\" Dual QHD 240Hz curved, Quantum Mini-LED, 2000R curvature.",
    rating: 4.9, reviews: 560, badge: "hot"
  },
  {
    id: 16, name: "BenQ MOBIUZ EX2710U", category: "Monitor",
    price: 549.99, oldPrice: 699.99,
    image: "https://images.unsplash.com/photo-1527443224154-c4a573d5e3b2?w=400&q=80",
    desc: "27\" 4K 144Hz IPS, HDRi, treVolo speakers built-in, USB-C 65W.",
    rating: 4.7, reviews: 430, badge: "new"
  },

  // CONTROLLER
  {
    id: 17, name: "Xbox Elite Series 2 Core", category: "Controller",
    price: 129.99, oldPrice: 159.99,
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
    desc: "Adjustable tension thumbsticks, wrap-around rubberized grip, 40h battery.",
    rating: 4.8, reviews: 4500, badge: "hot"
  },
  {
    id: 18, name: "DualSense Edge PS5", category: "Controller",
    price: 199.99, oldPrice: null,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&q=80",
    desc: "Swappable modules, remappable buttons, haptic feedback & adaptive triggers.",
    rating: 4.9, reviews: 3300, badge: "pro"
  },
  {
    id: 19, name: "SCUF Reflex FPS", category: "Controller",
    price: 229.99, oldPrice: 259.99,
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
    desc: "Pro remappable paddles, SAT triggers, no-click thumbsticks for FPS.",
    rating: 4.7, reviews: 1100, badge: "sale"
  },
  {
    id: 20, name: "8BitDo Ultimate BT", category: "Controller",
    price: 69.99, oldPrice: 89.99,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&q=80",
    desc: "Hall effect sticks & triggers, 2.4G + BT, charging dock included.",
    rating: 4.6, reviews: 2780, badge: "sale"
  },

  // CHAIR
  {
    id: 21, name: "Secretlab TITAN Evo 2022", category: "Chair",
    price: 549.99, oldPrice: 649.99,
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&q=80",
    desc: "4-way L-ADAPT lumbar, memory foam head pillow, premium SoftWeave fabric.",
    rating: 4.9, reviews: 5600, badge: "hot"
  },
  {
    id: 22, name: "Herman Miller x Logitech Embody", category: "Chair",
    price: 1695.00, oldPrice: null,
    image: "https://images.unsplash.com/photo-1616627561839-074385245ff6?w=400&q=80",
    desc: "PostureFit SL, breathable Copper-Infused foam, gaming-tuned design.",
    rating: 4.9, reviews: 980, badge: "pro"
  },
  {
    id: 23, name: "Noblechairs Hero TX", category: "Chair",
    price: 449.99, oldPrice: 499.99,
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&q=80",
    desc: "BreathTech textile, class-4 gas lift, 4D armrests, 165° recline.",
    rating: 4.7, reviews: 720, badge: "sale"
  },
  {
    id: 24, name: "AndaSeat Kaiser 4 XL", category: "Chair",
    price: 399.99, oldPrice: 479.99,
    image: "https://images.unsplash.com/photo-1616627561839-074385245ff6?w=400&q=80",
    desc: "Cloud-9 foam, premium leatherette, 4D armrests, 160° recline lock.",
    rating: 4.6, reviews: 1450, badge: "new"
  },

  // GPU / PC
  {
    id: 25, name: "NVIDIA RTX 5090 Founders Edition", category: "GPU",
    price: 1999.99, oldPrice: 2499.99,
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&q=80",
    desc: "92B Blackwell cores, 32GB GDDR7, DLSS 4 ultra performance, 4K beasts.",
    rating: 5.0, reviews: 490, badge: "hot"
  },
  {
    id: 26, name: "AMD Radeon RX 9070 XT", category: "GPU",
    price: 899.99, oldPrice: null,
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&q=80",
    desc: "RDNA 4 architecture, 16GB GDDR6, FSR 4, DisplayPort 2.1 x3.",
    rating: 4.8, reviews: 870, badge: "new"
  },
  {
    id: 27, name: "ASUS ROG Maximus Z890 Hero", category: "GPU",
    price: 699.99, oldPrice: 799.99,
    image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400&q=80",
    desc: "Intel Z890 ATX motherboard, DDR5-9200 OC, PCIe 5.0 x16, Thunderbolt 5.",
    rating: 4.7, reviews: 340, badge: "sale"
  },
  {
    id: 28, name: "Corsair Dominator Titanium DDR5-6400", category: "GPU",
    price: 279.99, oldPrice: 329.99,
    image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400&q=80",
    desc: "32GB kit (2×16GB), Intel XMP 3.0, Crystallite RGB crown, CL32 latency.",
    rating: 4.8, reviews: 620, badge: "sale"
  },
  {
    id: 29, name: "Elgato Stream Deck MK.2", category: "GPU",
    price: 149.99, oldPrice: 169.99,
    image: "https://images.unsplash.com/photo-1593152167544-085d3b9c4938?w=400&q=80",
    desc: "15 LCD keys, instant switch scenes, control your stream, one-click.",
    rating: 4.8, reviews: 7800, badge: "hot"
  },
  {
    id: 30, name: "Razer Seiren V3 Chroma USB Mic", category: "GPU",
    price: 99.99, oldPrice: 129.99,
    image: "https://images.unsplash.com/photo-1593152167544-085d3b9c4938?w=400&q=80",
    desc: "Supercardioid condenser, tap-to-mute, Chroma RGB, 192kHz/32-bit.",
    rating: 4.7, reviews: 1920, badge: "new"
  },
];

// ─── STATE ────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('nexusgear_cart') || '[]');
let currentCategory = 'all';
let searchQuery = '';

// ─── DOM REFS ─────────────────────────────────────────────
const productsGrid   = document.getElementById('productsGrid');
const cartSidebar    = document.getElementById('cartSidebar');
const cartOverlay    = document.getElementById('cartOverlay');
const cartBadge      = document.getElementById('cartBadge');
const cartItems      = document.getElementById('cartItems');
const cartEmpty      = document.getElementById('cartEmpty');
const cartFooter     = document.getElementById('cartFooter');
const cartSubtotal   = document.getElementById('cartSubtotal');
const cartTax        = document.getElementById('cartTax');
const cartTotal      = document.getElementById('cartTotal');
const toast          = document.getElementById('toast');
const searchInput    = document.getElementById('searchInput');

// ─── RENDER PRODUCTS ──────────────────────────────────────
function renderProducts() {
  const filtered = products.filter(p => {
    const matchCat   = currentCategory === 'all' || p.category === currentCategory;
    const matchQuery = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchQuery;
  });

  productsGrid.innerHTML = '';

  if (filtered.length === 0) {
    productsGrid.innerHTML = `
      <div class="no-results">
        <span>🔍</span>
        <p>No products found for "${searchQuery}"</p>
      </div>`;
    return;
  }

  filtered.forEach((product, i) => {
    const stars = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? '★' : '');
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${i * 0.05}s`;

    const cartItem = cart.find(c => c.id === product.id);
    const inCart = !!cartItem;

    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy"/>
        ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge.toUpperCase()}</span>` : ''}
      </div>
      <div class="product-info">
        <p class="product-cat">${product.category}</p>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-rating">
          <span class="stars">${stars}</span>
          <span>${product.rating.toFixed(1)}</span>
          <span class="rating-count">(${product.reviews.toLocaleString()})</span>
        </div>
        <div class="product-footer">
          <div class="price-wrap">
            <span class="product-price">$${product.price.toFixed(2)}</span>
            ${product.oldPrice ? `<span class="product-old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
          </div>
          <button class="add-to-cart ${inCart ? 'added' : ''}" data-id="${product.id}">
            ${inCart ? '✓ ADDED' : '+ CART'}
          </button>
        </div>
      </div>
    `;

    productsGrid.appendChild(card);
  });
}

// ─── CART LOGIC ───────────────────────────────────────────
function saveCart() {
  localStorage.setItem('nexusgear_cart', JSON.stringify(cart));
}

function addToCart(productId) {
  const product  = products.find(p => p.id === productId);
  const existing = cart.find(c => c.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id:    product.id,
      name:  product.name,
      price: product.price,
      image: product.image,
      qty:   1,
    });
  }

  saveCart();
  updateBadge();
  renderCart();
  showToast(`${product.name.split(' ').slice(0,3).join(' ')} added to cart!`);
  refreshAddButtons();
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  saveCart();
  updateBadge();
  renderCart();
  refreshAddButtons();
}

function changeQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  updateBadge();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  updateBadge();
  renderCart();
  refreshAddButtons();
}

function updateBadge() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  cartBadge.textContent = total;
  cartBadge.classList.add('bump');
  setTimeout(() => cartBadge.classList.remove('bump'), 300);
}

function renderCart() {
  cartItems.innerHTML = '';

  if (cart.length === 0) {
    cartItems.appendChild(cartEmpty);
    cartEmpty.style.display = 'flex';
    cartFooter.style.display = 'none';
    return;
  }

  cartEmpty.style.display = 'none';
  cartFooter.style.display = 'flex';

  cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <img class="cart-item-img" src="${item.image}" alt="${item.name}"/>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</p>
        <div class="cart-item-controls">
          <button class="qty-btn minus" data-id="${item.id}">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn plus" data-id="${item.id}">+</button>
        </div>
      </div>
      <button class="cart-item-remove" data-id="${item.id}" title="Remove">✕</button>
    `;
    cartItems.appendChild(el);
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax      = subtotal * 0.08;
  const total    = subtotal + tax;

  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  cartTax.textContent      = `$${tax.toFixed(2)}`;
  cartTotal.textContent    = `$${total.toFixed(2)}`;
}

function refreshAddButtons() {
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    const id      = parseInt(btn.dataset.id);
    const inCart  = cart.some(c => c.id === id);
    btn.classList.toggle('added', inCart);
    btn.textContent = inCart ? '✓ ADDED' : '+ CART';
  });
}

// ─── CART OPEN / CLOSE ────────────────────────────────────
function openCart()  { cartSidebar.classList.add('open'); cartOverlay.classList.add('open'); }
function closeCart() { cartSidebar.classList.remove('open'); cartOverlay.classList.remove('open'); }

// ─── TOAST ───────────────────────────────────────────────
let toastTimeout;
function showToast(msg) {
  clearTimeout(toastTimeout);
  toast.textContent = msg;
  toast.classList.add('show');
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ─── CATEGORY FILTER ─────────────────────────────────────
document.getElementById('categoryGrid').addEventListener('click', e => {
  const btn = e.target.closest('.cat-btn');
  if (!btn) return;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentCategory = btn.dataset.cat;
  renderProducts();
});

// ─── SEARCH ──────────────────────────────────────────────
searchInput.addEventListener('input', e => {
  searchQuery = e.target.value.trim();
  renderProducts();
});

// ─── EVENT DELEGATION (product grid) ──────────────────────
productsGrid.addEventListener('click', e => {
  const btn = e.target.closest('.add-to-cart');
  if (btn) {
    addToCart(parseInt(btn.dataset.id));
  }
});

// ─── EVENT DELEGATION (cart sidebar) ─────────────────────
cartItems.addEventListener('click', e => {
  const id = parseInt(e.target.dataset.id);
  if (e.target.classList.contains('minus'))            changeQty(id, -1);
  else if (e.target.classList.contains('plus'))        changeQty(id, +1);
  else if (e.target.classList.contains('cart-item-remove')) removeFromCart(id);
});

document.getElementById('cartBtn').addEventListener('click',  openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
document.getElementById('clearCartBtn').addEventListener('click', () => {
  clearCart();
  showToast('Cart cleared.');
});

// Checkout mock
document.addEventListener('click', e => {
  if (e.target.classList.contains('checkout-btn')) {
    showToast('🎉 Order placed! Thank you, Champion!');
    clearCart();
    closeCart();
  }
});

// ─── NAVBAR SCROLL EFFECT ─────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  nav.style.borderBottomColor = window.scrollY > 60
    ? 'rgba(0, 245, 200, 0.15)'
    : 'var(--border)';
});

// ─── INIT ──────────────────────────────────────────────────
renderProducts();
renderCart();
updateBadge();