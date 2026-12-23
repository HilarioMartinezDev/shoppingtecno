function makeSvgDataUrl(label, sublabel, accent) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#g)"/>
      <circle cx="515" cy="75" r="110" fill="${accent}" opacity="0.14"/>
      <rect x="130" y="95" width="340" height="175" rx="18" fill="#0f172a"/>
      <rect x="148" y="113" width="304" height="132" rx="10" fill="#1e293b"/>
      <rect x="245" y="270" width="110" height="14" rx="7" fill="#334155"/>
      <text x="300" y="188" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="26" font-weight="800">${label}</text>
      <text x="300" y="335" text-anchor="middle" fill="#334155" font-family="system-ui, sans-serif" font-size="20" font-weight="700">${sublabel}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const PRODUCTS = [
  { id: 1, brand: "RyzenTech", name: "Laptop Ryzen 7 16GB / 512GB SSD", category: "Laptops", price: 780, oldPrice: 960, rating: 4.9, reviews: 142, freeShipping: true, featured: 1, desc: "Pantalla FHD 14\" IPS, procesador de 8 núcleos y batería de larga duración para desarrollo y oficina.", image: makeSvgDataUrl("RYZEN 7", "Laptop 16GB RAM", "#76b900") },
  { id: 2, brand: "AeroBook", name: "Ultrabook Core i5 16GB / 1TB", category: "Laptops", price: 890, oldPrice: 1050, rating: 4.8, reviews: 88, freeShipping: true, featured: 2, desc: "Chasis de aluminio de 1.2 kg, carga rápida USB-C y teclado retroiluminado.", image: makeSvgDataUrl("CORE i5", "Ultrabook 1TB", "#0ea5e9") },
  { id: 3, brand: "NVMeLab", name: "SSD NVMe 1TB PCIe Gen4", category: "Almacenamiento", price: 95, oldPrice: 125, rating: 4.9, reviews: 310, freeShipping: false, featured: 3, desc: "Lectura secuencial hasta 7000 MB/s con disipador térmico para PC y consola.", image: makeSvgDataUrl("NVMe 1TB", "Gen4 x4 SSD", "#76b900") },
  { id: 4, brand: "VaultDrive", name: "Disco Externo Portátil 2TB USB 3.2", category: "Almacenamiento", price: 112, oldPrice: 135, rating: 4.7, reviews: 194, freeShipping: false, featured: 7, desc: "Respaldos rápidos, carcasa antigolpes y compatibilidad con Windows, macOS y Android.", image: makeSvgDataUrl("2TB USB", "Portátil Seguro", "#6366f1") },
  { id: 5, brand: "PulseGear", name: "Mouse Inalámbrico Ergonómico Pro", category: "Periféricos", price: 55, oldPrice: 70, rating: 4.8, reviews: 230, freeShipping: false, featured: 4, desc: "Sensor 26K DPI, doble conexión 2.4GHz + Bluetooth y clic silencioso.", image: makeSvgDataUrl("MOUSE PRO", "26K DPI Wireless", "#f59e0b") },
  { id: 6, brand: "KeyCraft", name: "Teclado Mecánico 75% Hot-Swap", category: "Periféricos", price: 85, oldPrice: 110, rating: 4.9, reviews: 165, freeShipping: false, featured: 5, desc: "Switches táctiles intercambiables, keycaps PBT y conectividad tri-modo.", image: makeSvgDataUrl("MECH 75%", "Hot-Swap RGB", "#76b900") },
  { id: 7, brand: "VisionPro", name: "Monitor IPS 24\" FHD 144Hz", category: "Monitores", price: 210, oldPrice: 265, rating: 4.8, reviews: 121, freeShipping: true, featured: 6, desc: "Panel IPS sin bordes, 1ms MPRT y soporte ajustable en altura e inclinación.", image: makeSvgDataUrl("IPS 24\"", "144Hz Gaming", "#0284c7") },
  { id: 8, brand: "UltraWide", name: "Monitor Curvo 34\" WQHD 165Hz", category: "Monitores", price: 460, oldPrice: 540, rating: 4.9, reviews: 64, freeShipping: true, featured: 8, desc: "Formato 21:9 ideal para multitarea, edición de video y simuladores.", image: makeSvgDataUrl("CURVO 34\"", "WQHD 165Hz", "#e11d48") },
  { id: 9, brand: "SonicWave", name: "Audífonos ANC Over-Ear Bluetooth", category: "Audio", price: 149, oldPrice: 199, rating: 4.7, reviews: 278, freeShipping: false, featured: 9, desc: "Cancelación activa de ruido, 35 horas de autonomía y micrófono con IA.", image: makeSvgDataUrl("ANC PRO", "Audio Hi-Res", "#8b5cf6") },
  { id: 10, brand: "PodBeat", name: "Earbuds TWS Baja Latencia", category: "Audio", price: 68, oldPrice: 80, rating: 4.6, reviews: 152, freeShipping: false, featured: 11, desc: "Resistencia IPX5, estuche con carga rápida y modo juego.", image: makeSvgDataUrl("TWS LOW", "IPX5 Earbuds", "#10b981") },
  { id: 11, brand: "DockMate", name: "Hub USB-C 7 en 1 HDMI 4K PD100W", category: "Accesorios", price: 42, oldPrice: 55, rating: 4.8, reviews: 405, freeShipping: false, featured: 10, desc: "Salida 4K@60Hz, entrega de energía 100W, 3x USB 3.0 y lector SD/TF.", image: makeSvgDataUrl("HUB 7-IN-1", "4K + 100W PD", "#76b900") },
  { id: 12, brand: "VoltCharge", name: "Cargador GaN 65W 3 Puertos", category: "Accesorios", price: 39, oldPrice: 49, rating: 4.9, reviews: 219, freeShipping: false, featured: 12, desc: "Carga laptop, celular y audífonos al mismo tiempo en tamaño compacto.", image: makeSvgDataUrl("GaN 65W", "3 Puertos Fast", "#f97316") }
];

const STORAGE_KEY = "shoppingtecno_cart_v2";
const FREE_SHIPPING_THRESHOLD = 150;

let activeCategory = "Todos";
let searchQuery = "";
let onlyOffers = false;
let sortBy = "featured";
let cart = loadCart();

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function formatPrice(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);
}

function getDiscountPct(p) {
  if (!p.oldPrice || p.oldPrice <= p.price) return 0;
  return Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
}

function renderFilters() {
  const categories = ["Todos", ...new Set(PRODUCTS.map((p) => p.category))];
  const container = document.getElementById("categoryFilters");
  container.innerHTML = categories
    .map(
      (cat) => `
      <button type="button" class="cat-btn ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">
        ${cat}
      </button>
    `
    )
    .join("");

  container.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderFilters();
      renderProducts();
    });
  });
}

function getFilteredProducts() {
  const list = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "Todos" || p.category === activeCategory;
    const matchOffer = !onlyOffers || getDiscountPct(p) > 0;
    const q = searchQuery;
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q);
    return matchCat && matchOffer && matchSearch;
  });

  if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (sortBy === "discount-desc") list.sort((a, b) => getDiscountPct(b) - getDiscountPct(a));
  else list.sort((a, b) => a.featured - b.featured);

  return list;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const titleEl = document.getElementById("catalogTitle");
  const metaEl = document.getElementById("catalogMeta");

  const filtered = getFilteredProducts();
  titleEl.textContent = onlyOffers
    ? `Ofertas · ${activeCategory === "Todos" ? "Todo el catálogo" : activeCategory}`
    : activeCategory === "Todos"
      ? "Todos los productos"
      : activeCategory;
  metaEl.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? "resultado" : "resultados"}`;

  if (!filtered.length) {
    grid.innerHTML = "<p>No encontramos productos con esos filtros. Intenta limpiar la búsqueda.</p>";
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const discount = getDiscountPct(p);
      return `
        <article class="card">
          ${discount ? `<span class="badge-discount">-${discount}%</span>` : ""}
          <div class="card-media" data-quick="${p.id}">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
          </div>
          <div class="card-body">
            <span class="card-brand">${p.brand} · ${p.category}</span>
            <h3 class="card-title" data-quick="${p.id}">${p.name}</h3>
            <div class="card-rating">★ ${p.rating.toFixed(1)} <span>(${p.reviews})</span></div>
            <div class="price-block">
              <span class="price-now">${formatPrice(p.price)}</span>
              ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ""}
            </div>
            ${p.freeShipping ? `<span class="shipping-tag">Envío gratis</span>` : `<span class="muted" style="font-size:0.78rem">Despacho estándar</span>`}
            <div class="card-actions">
              <button type="button" class="btn-add" data-add="${p.id}">Agregar</button>
              <button type="button" class="btn-quick" data-quick="${p.id}">Ver</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      addToCart(Number(btn.dataset.add));
      toggleCart(true);
    });
  });

  grid.querySelectorAll("[data-quick]").forEach((el) => {
    el.addEventListener("click", () => openQuickModal(Number(el.dataset.quick)));
  });
}

function openQuickModal(id) {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p) return;
  const discount = getDiscountPct(p);
  const modal = document.getElementById("quickModal");
  const content = document.getElementById("modalContent");

  content.innerHTML = `
    <img src="${p.image}" alt="${p.name}" />
    <div>
      <span class="card-brand">${p.brand} · ${p.category}</span>
      <h2 id="modalTitle" style="margin:0.35rem 0 0.5rem;">${p.name}</h2>
      <div class="card-rating" style="margin-bottom:0.75rem;">★ ${p.rating.toFixed(1)} <span>(${p.reviews} reseñas)</span></div>
      <p class="muted" style="margin:0 0 1rem; line-height:1.5;">${p.desc}</p>
      <div class="price-block" style="margin-bottom:1rem;">
        <span class="price-now">${formatPrice(p.price)}</span>
        ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ""}
        ${discount ? `<span class="badge-discount" style="position:static;">-${discount}%</span>` : ""}
      </div>
      <button type="button" class="btn-primary" id="modalAddBtn">Agregar al carrito</button>
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.getElementById("backdrop").classList.add("open");

  document.getElementById("modalAddBtn").addEventListener("click", () => {
    addToCart(p.id);
    closeQuickModal();
    toggleCart(true);
  });
}

function closeQuickModal() {
  const modal = document.getElementById("quickModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (!document.getElementById("cartDrawer").classList.contains("open")) {
    document.getElementById("backdrop").classList.remove("open");
  }
}

function addToCart(id) {
  const found = cart.find((item) => item.id === id);
  if (found) found.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart();
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  const itemsEl = document.getElementById("cartItems");
  const countEl = document.getElementById("cartCount");
  const subEl = document.getElementById("cartSubtitle");
  const subtotalEl = document.getElementById("cartSubtotal");
  const shippingEl = document.getElementById("cartShipping");
  const totalEl = document.getElementById("cartTotal");
  const shippingText = document.getElementById("shippingText");
  const shippingFill = document.getElementById("shippingFill");

  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  countEl.textContent = totalCount;
  subEl.textContent = `${totalCount} ${totalCount === 1 ? "artículo" : "artículos"}`;

  if (!cart.length) {
    itemsEl.innerHTML = "<p class='muted'>Tu carrito está vacío. Agrega algún producto del catálogo.</p>";
    subtotalEl.textContent = formatPrice(0);
    shippingEl.textContent = formatPrice(0);
    totalEl.textContent = formatPrice(0);
    shippingText.textContent = `Agrega ${formatPrice(FREE_SHIPPING_THRESHOLD)} para envío gratis`;
    shippingFill.style.width = "0%";
    return;
  }

  let subtotal = 0;
  let allFree = true;

  itemsEl.innerHTML = cart
    .map((item) => {
      const p = PRODUCTS.find((prod) => prod.id === item.id);
      if (!p) return "";
      subtotal += p.price * item.qty;
      if (!p.freeShipping) allFree = false;
      return `
        <div class="cart-item">
          <img src="${p.image}" alt="${p.name}" />
          <div>
            <strong style="font-size:0.88rem; display:block;">${p.name}</strong>
            <small class="muted">${formatPrice(p.price)} c/u</small>
          </div>
          <div class="cart-qty">
            <button type="button" data-id="${p.id}" data-delta="-1">-</button>
            <span>${item.qty}</span>
            <button type="button" data-id="${p.id}" data-delta="1">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  const qualifiesFree = allFree || subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = qualifiesFree ? 0 : 12;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  shippingFill.style.width = `${qualifiesFree ? 100 : progress}%`;
  shippingText.textContent = qualifiesFree
    ? "¡Tienes envío gratis en este pedido!"
    : `Te faltan ${formatPrice(remaining)} para envío gratis`;

  subtotalEl.textContent = formatPrice(subtotal);
  shippingEl.textContent = shippingCost === 0 ? "Gratis" : formatPrice(shippingCost);
  totalEl.textContent = formatPrice(subtotal + shippingCost);

  itemsEl.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => changeQty(Number(btn.dataset.id), Number(btn.dataset.delta)));
  });
}

function toggleCart(open) {
  closeQuickModal();
  document.getElementById("cartDrawer").classList.toggle("open", open);
  document.getElementById("backdrop").classList.toggle("open", open);
  document.getElementById("checkoutMsg").textContent = "";
}

document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderProducts();
});

document.getElementById("clearSearchBtn").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  searchQuery = "";
  renderProducts();
});

document.getElementById("onlyOffersCheckbox").addEventListener("change", (e) => {
  onlyOffers = e.target.checked;
  renderProducts();
});

document.getElementById("sortSelect").addEventListener("change", (e) => {
  sortBy = e.target.value;
  renderProducts();
});

document.getElementById("jumpOffersBtn").addEventListener("click", () => {
  onlyOffers = true;
  document.getElementById("onlyOffersCheckbox").checked = true;
  renderProducts();
  document.getElementById("catalogTitle").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("openCartBtn").addEventListener("click", () => toggleCart(true));
document.getElementById("closeCartBtn").addEventListener("click", () => toggleCart(false));
document.getElementById("closeModalBtn").addEventListener("click", closeQuickModal);

document.getElementById("backdrop").addEventListener("click", () => {
  closeQuickModal();
  toggleCart(false);
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) return;
  cart = [];
  saveCart();
  renderCart();
  document.getElementById("checkoutMsg").textContent = "¡Pedido simulado con éxito! Gracias por comprar en ShoppingTecno.";
});

document.getElementById("clearCartBtn").addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
});

renderFilters();
renderProducts();
renderCart();