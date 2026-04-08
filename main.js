/**
 * GreenRoots Agrovet – main.js
 * Features: sticky header, mobile nav, cart, product search/filter,
 *           newsletter form, contact form, scroll animations
 */

/* ============================================================
   DATA – Products
============================================================ */
const PRODUCTS = [
  // Seeds
  { id: 1, name: "Hybrid Maize Seed (5kg)", category: "seeds", price: 1200, emoji: "🌽", badge: "Best Seller", desc: "High-yield, drought-tolerant H614D hybrid maize." },
  { id: 2, name: "Sunflower Seeds (1kg)", category: "seeds", price: 480, emoji: "🌻", badge: null, desc: "Open-pollinated, suitable for medium rainfall areas." },
  { id: 3, name: "Tomato F1 Seeds (10g)", category: "seeds", price: 750, emoji: "🍅", badge: "New", desc: "Disease-resistant F1 tomato hybrid, 90-day maturity." },
  { id: 4, name: "Spinach Seeds (250g)", category: "seeds", price: 220, emoji: "🌿", badge: null, desc: "Smooth-leafed variety, excellent for home & commercial." },

  // Fertilizers
  { id: 5, name: "DAP Fertilizer (50kg)", category: "fertilizers", price: 3800, emoji: "⚗️", badge: "Popular", desc: "Diammonium phosphate — ideal for planting." },
  { id: 6, name: "CAN Fertilizer (50kg)", category: "fertilizers", price: 3200, emoji: "🧪", badge: null, desc: "Calcium ammonium nitrate for top dressing." },
  { id: 7, name: "Organic Compost (20kg)", category: "fertilizers", price: 950, emoji: "🌱", badge: "Eco", desc: "Certified organic compost for soil enrichment." },
  { id: 8, name: "Foliar Spray (1L)", category: "fertilizers", price: 640, emoji: "💧", badge: null, desc: "Micronutrient foliar spray for crops under stress." },

  // Animal Feed
  { id: 9,  name: "Dairy Meal (50kg)", category: "animal-feed", price: 2900, emoji: "🐄", badge: "Best Seller", desc: "High-protein balanced ration for milking cows." },
  { id: 10, name: "Broiler Finisher (50kg)", category: "animal-feed", price: 2600, emoji: "🐔", badge: null, desc: "Energy-dense feed for market-ready broilers." },
  { id: 11, name: "Layers Mash (50kg)", category: "animal-feed", price: 2500, emoji: "🥚", badge: null, desc: "Complete layer ration for optimal egg production." },
  { id: 12, name: "Goat Pellets (25kg)", category: "animal-feed", price: 1850, emoji: "🐐", badge: null, desc: "Balanced goat ration for growth and milk." },

  // Medicines
  { id: 13, name: "Oxytetracycline 20% (100ml)", category: "medicines", price: 580, emoji: "💊", badge: "Rx", desc: "Broad-spectrum antibiotic for livestock infections." },
  { id: 14, name: "Albendazole Bolus (10 tabs)", category: "medicines", price: 320, emoji: "🩺", badge: null, desc: "Broad-spectrum dewormer for cattle and sheep." },
  { id: 15, name: "Tick Grease (500g)", category: "medicines", price: 210, emoji: "🧴", badge: "Popular", desc: "Fast-acting tick and mite control formula." },
  { id: 16, name: "Vitamin ADE Injection (50ml)", category: "medicines", price: 450, emoji: "💉", badge: null, desc: "Essential vitamin supplement for livestock." },

  // Farm Tools
  { id: 17, name: "Knapsack Sprayer (16L)", category: "tools", price: 4200, emoji: "🪣", badge: null, desc: "Durable manual knapsack sprayer with 3 nozzles." },
  { id: 18, name: "Hand Trowel Set (3pc)", category: "tools", price: 680, emoji: "🛠️", badge: null, desc: "Stainless steel hand trowels for nursery & garden." },
  { id: 19, name: "Wheelbarrow (90L)", category: "tools", price: 5500, emoji: "🚜", badge: "Heavy Duty", desc: "Galvanised steel, pneumatic tire wheelbarrow." },
  { id: 20, name: "Soil pH Meter", category: "tools", price: 1200, emoji: "📊", badge: "New", desc: "Digital meter for soil pH and moisture testing." },
];

/* ============================================================
   STATE
============================================================ */
let cart = [];
let activeCategory = "all";
let searchQuery = "";

/* ============================================================
   HELPERS
============================================================ */
const $  = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function formatPrice(n) {
  return "RS " + n.toLocaleString("en-KE");
}

/* ============================================================
   HEADER – Sticky scroll effect
============================================================ */
const header = $("#header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
});

/* ============================================================
   MOBILE NAV
============================================================ */
const hamburger = $("#hamburger");
const nav       = $("#nav");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  nav.classList.toggle("open");
});

// Close nav on link click
$$(".nav__link").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    nav.classList.remove("open");
  });
});

/* ============================================================
   CART
============================================================ */
const cartBtn     = $("#cartBtn");
const cartDrawer  = $("#cartDrawer");
const closeCart   = $("#closeCart");
const overlay     = $("#overlay");
const cartItemsEl = $("#cartItems");
const cartCountEl = $("#cartCount");
const cartTotalEl = $("#cartTotal");

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeCartFn() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("active");
  document.body.style.overflow = "";
}
cartBtn.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartFn);
overlay.addEventListener("click", closeCartFn);

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
  updateCartCount();
  // Animate button
  const btn = $(`[data-cart-id="${productId}"]`);
  if (btn) {
    btn.textContent = "✓ Added";
    btn.classList.add("added");
    setTimeout(() => {
      btn.textContent = "Add to Cart";
      btn.classList.remove("added");
    }, 1800);
  }
  openCart();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }
  renderCart();
  updateCartCount();
}

function renderCart() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    cartTotalEl.textContent = "KSh 0";
    return;
  }
  let html = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    html += `
      <div class="cart-item">
        <div class="cart-item__emoji">${item.emoji}</div>
        <div class="cart-item__info">
          <div class="cart-item__name">${item.name}</div>
          <div class="cart-item__price">${formatPrice(item.price)}</div>
          <div class="cart-item__qty">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
          <div class="cart-item__remove" onclick="changeQty(${item.id}, -${item.qty})">Remove</div>
        </div>
      </div>`;
  });
  cartItemsEl.innerHTML = html;
  cartTotalEl.textContent = formatPrice(total);
}

function updateCartCount() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  cartCountEl.textContent = total;
  cartCountEl.style.display = total > 0 ? "flex" : "none";
}
// Hide count on load
cartCountEl.style.display = "none";

/* ============================================================
   PRODUCTS – Render
============================================================ */
const productsGrid = $("#productsGrid");
const noResults    = $("#noResults");

function renderProducts() {
  const filtered = PRODUCTS.filter(p => {
    const matchCat   = activeCategory === "all" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    productsGrid.innerHTML = "";
    noResults.classList.remove("hidden");
    return;
  }
  noResults.classList.add("hidden");

  productsGrid.innerHTML = filtered.map((p, i) => `
    <div class="product-card" style="animation-delay:${i * 60}ms">
      <div class="product-card__img">
        ${p.emoji}
        ${p.badge ? `<span class="product-card__badge">${p.badge}</span>` : ""}
        <span class="product-card__cat-badge">${catLabel(p.category)}</span>
      </div>
      <div class="product-card__body">
        <div class="product-card__name">${p.name}</div>
        <div class="product-card__desc">${p.desc}</div>
        <div class="product-card__footer">
          <span class="product-card__price">${formatPrice(p.price)}</span>
          <button class="product-card__add" data-cart-id="${p.id}" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join("");
}

function catLabel(cat) {
  const map = {
    "seeds": "Seeds",
    "fertilizers": "Fertilizer",
    "animal-feed": "Animal Feed",
    "medicines": "Medicine",
    "tools": "Tools"
  };
  return map[cat] || cat;
}

/* ============================================================
   PRODUCTS – Filter tabs
============================================================ */
const filterTabs = $$("#filterTabs .filter-tab");
filterTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    filterTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    activeCategory = tab.dataset.cat;
    renderProducts();
  });
});

/* ============================================================
   PRODUCTS – Search
============================================================ */
const productSearch = $("#productSearch");
productSearch.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  renderProducts();
});

/* ============================================================
   CONTACT FORM
============================================================ */
const contactForm = $("#contactForm");
const formSuccess = $("#formSuccess");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector("button[type=submit]");
  btn.textContent = "Sending…";
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = "Send Message 📨";
    btn.disabled = false;
    formSuccess.classList.remove("hidden");
    contactForm.reset();
    setTimeout(() => formSuccess.classList.add("hidden"), 5000);
  }, 1400);
});

/* ============================================================
   NEWSLETTER FORM
============================================================ */
const newsletterForm = $("#newsletterForm");
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = newsletterForm.querySelector("button");
  const input = newsletterForm.querySelector("input");
  btn.textContent = "✓ Subscribed!";
  btn.disabled = true;
  input.disabled = true;
  setTimeout(() => {
    btn.textContent = "Subscribe";
    btn.disabled = false;
    input.disabled = false;
    newsletterForm.reset();
  }, 3000);
});

/* ============================================================
   SCROLL ANIMATION (Intersection Observer)
============================================================ */
const observerOptions = { threshold: 0.12, rootMargin: "0px 0px -40px 0px" };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add fade-in class to sections and cards
const animTargets = $$(".section-header, .service-card, .testimonial-card, .about__content, .feature-item, .contact__info-card");
animTargets.forEach((el, i) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(24px)";
  el.style.transition = `opacity .55s ease ${i * 40}ms, transform .55s ease ${i * 40}ms`;
  observer.observe(el);
});

document.addEventListener("DOMContentLoaded", () => {
  // Patch observer to set visible styles
  const style = document.createElement("style");
  style.textContent = `.is-visible { opacity: 1 !important; transform: translateY(0) !important; }`;
  document.head.appendChild(style);
});

/* ============================================================
   SMOOTH ANCHOR OFFSET (account for sticky header)
============================================================ */
$$('a[href^="#"]').forEach(a => {
  a.addEventListener("click", function(e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

/* ============================================================
   INIT
============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartCount();
});
