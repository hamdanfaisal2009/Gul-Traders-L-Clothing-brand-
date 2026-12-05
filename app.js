const products = [
  {
    id: 1,
    name: "Cotton 3 Piece Suit",
    cat: "cotton3",
    price: 1500,
    oldPrice: null,
    badge: null,
    rating: 4.7,
    reviews: 86,
    desc: "Printed digital cotton 3-piece suit with a matching dupatta. Soft, breathable fabric that is comfortable for everyday wear.",
    img: "photos/classic-cotton-3p-22.webp",
    imgPos: "center 15%",
  },
  {
    id: 2,
    name: "Swiss Lawn 3 Piece Suit",
    cat: "3piece",
    price: 850,
    oldPrice: 1200,
    badge: null,
    rating: 4.8,
    reviews: 112,
    desc: "Swiss lawn 3-piece suit with printed shirt, trouser and dupatta. Light and airy, easy to wear through the day.",
    img: "photos/swiss-lawn-3p-12.webp",
    imgPos: "center 18%",
  },
  {
    id: 3,
    name: "Lakhani fabric 3 Piece",
    cat: "lakhani",
    price: 1750,
    oldPrice: 2000,
    badge: "new",
    rating: 4.9,
    reviews: 64,
    desc: "Lakhani Febron printed 3-piece set with shirt, plain trouser fabric and dupatta. Soft hand-feel with a neat floral print.",
    img: "photos/lakhani-fabric-17.webp",
    imgPos: "center 40%",
  },
  {
    id: 4,
    name: "Polo Cotton Suit",
    cat: "polo",
    price: 350,
    oldPrice: 500,
    badge: "sale",
    rating: 4.6,
    reviews: 98,
    desc: "Polo Cotton printed suit fabric in a bold leaf print. Soft, durable cotton for everyday wear.",
    img: "photos/polo-cotton-16.webp",
    imgPos: "center 55%",
  },
  {
    id: 5,
    name: "Swiss Lawn 2 Piece Suit",
    cat: "lawn",
    price: 600,
    oldPrice: 999,
    badge: null,
    rating: 4.5,
    reviews: 73,
    desc: "Swiss lawn 2-piece suit in a bright geometric print. Lightweight fabric at an easy price.",
    img: "photos/swiss-lawn-2-piece.webp",
    imgPos: "center",
  },
  {
    id: 6,
    name: "j. Deal Suite",
    cat: "3piece",
    price: 600,
    oldPrice: 1000,
    badge: null,
    rating: 4.6,
    reviews: 59,
    desc: "Printed j. suit from our 3 suits for Rs. 1,800 deal. Bright floral prints, packed and ready to stitch.",
    img: "photos/j-swiss-lawn-05.webp",
    imgPos: "center",
  },
  {
    id: 7,
    name: "Jhalak Digital Suit",
    cat: "lawn",
    price: 1100,
    oldPrice: 1500,
    badge: null,
    rating: 4.7,
    reviews: 41,
    desc: "Digital-printed 1-piece suit fabric with a bold red and green floral design on a soft light ground.",
    img: "photos/jhalak-digital-12.webp",
    imgPos: "center 30%",
  },
  {
    id: 8,
    name: "Amal classic Cotton 2 Piece",
    cat: "cotton3",
    price: 1250,
    oldPrice: 1500,
    badge: null,
    rating: 4.8,
    reviews: 77,
    desc: "Branded lawn cotton 2-piece suit with matching shirt and trouser fabric in a leafy print.",
    img: "photos/amal-classic-2p-01.webp",
    imgPos: "left 20%",
  },
];

// Display names for the home categories
const CAT_LABELS = {
  lawn: "Lawn Suites",
  "3piece": "3 Piece Suites",
  polo: "Polo Cotton",
  cotton3: "Cotton 3 Piece",
  lakhani: "Lakhani Febron",
};
function catLabel(c) {
  return CAT_LABELS[c] || c.charAt(0).toUpperCase() + c.slice(1);
}

// ===== LOCAL STORAGE HELPERS =====
const STORAGE_CART = "gulTradersCart";
const STORAGE_WISHLIST = "gulTradersWishlist";

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_CART)) || [];
  } catch (e) {
    return [];
  }
}
function saveCart() {
  try {
    localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
  } catch (e) {}
}
function loadWishlist() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_WISHLIST)) || [];
  } catch (e) {
    return [];
  }
}
function saveWishlist() {
  try {
    localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlist));
  } catch (e) {}
}

// Cart / Wishlist state (persisted in this browser only, cleared after checkout)
let cart = loadCart();
let wishlist = loadWishlist();
let activeCategoryFilter = "all";
let activeSearchQuery = "";

// Home page shows these 8 as "Trending". Other pages use their own renderer (products.js).
const TRENDING_IDS = [1, 2, 3, 4, 5, 6, 7, 8];

function escapeHtml(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}

function productCardHtml(p) {
  const isWished = wishlist.includes(p.id);
  return `
    <div class="product-card" data-cat="${p.cat}" onclick="openQuickView(${p.id})">
      <div class="product-card-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy" style="object-position:${p.imgPos || "center"}">
        ${p.badge ? `<span class="product-card-badge ${p.badge}">${p.badge === "sale" ? "Sale" : p.badge === "new" ? "New" : "Popular"}</span>` : ""}
        <div class="product-card-actions">
          <button class="product-card-action-btn" onclick="event.stopPropagation(); openQuickView(${p.id})" title="Quick View">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
          <button class="product-card-action-btn wishlist-btn ${isWished ? "active" : ""}" onclick="event.stopPropagation(); toggleWishlist(${p.id})" title="Wishlist">
            <svg viewBox="0 0 24 24" fill="${isWished ? "currentColor" : "none"}" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <button class="add-cart-btn" onclick="event.stopPropagation(); quickAddToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
      <div class="product-card-body">
        <div class="product-card-cat">${catLabel(p.cat)}</div>
        <div class="product-card-name">${p.name}</div>
        <div class="product-card-rating">
          <div class="stars">
            ${[1, 2, 3, 4, 5].map((s) => `<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`).join("")}
          </div>
          <span class="rating-count">${p.rating} (${p.reviews})</span>
        </div>
        <div class="product-card-footer">
          <div class="product-price">
            <strong>Rs. ${p.price.toLocaleString()}</strong>
            ${p.oldPrice ? `<del>Rs. ${p.oldPrice.toLocaleString()}</del>` : ""}
          </div>
        </div>
      </div>
    </div>`;
}

function renderProducts(filter = "all", query = "") {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  const isTrending = grid.dataset.mode === "trending";
  let filtered = products.filter(
    (p) =>
      (!isTrending || TRENDING_IDS.includes(p.id)) &&
      (filter === "all" || p.cat === filter),
  );
  if (query && query.trim()) {
    const q = query.trim().toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q),
    );
  }
  if (!filtered.length) {
    const msg =
      query && query.trim()
        ? `No products match "${escapeHtml(query)}"`
        : "No products in this category";
    grid.innerHTML = `<div class="search-no-results">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      <p>${msg}</p>
    </div>`;
    return;
  }
  grid.innerHTML = filtered.map(productCardHtml).join("");
}

// Tab filter
function setTab(btn, tab) {
  document
    .querySelectorAll(".prod-tab")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  const tabMap = { all: "all", new: "lawn", sale: "bridal", popular: "kurta" };
  activeCategoryFilter = tabMap[tab] || "all";
  renderProducts(activeCategoryFilter);
}

// Category filter (scrolls to products + filters)
function filterProducts(cat, btn) {
  document
    .querySelectorAll(".cat-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  activeCategoryFilter = cat;
  renderProducts(cat);
  setTimeout(
    () =>
      document
        .getElementById("products")
        .scrollIntoView({ behavior: "smooth" }),
    100,
  );
}

function scrollToProducts(cat) {
  activeCategoryFilter = cat;
  document.querySelectorAll(".cat-card").forEach((c) => {
    c.classList.toggle("active", c.dataset.cat === cat);
  });
  renderProducts(cat);
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

// Item counts on the category cards come from the real product list
function updateCategoryCounts() {
  document.querySelectorAll(".cat-card[data-cat]").forEach((card) => {
    const cat = card.dataset.cat;
    const n = products.filter((p) => cat === "all" || p.cat === cat).length;
    const el = card.querySelector(".cat-count");
    if (el) el.textContent = n + (n === 1 ? " item" : " items");
  });
}

// ===== CART =====
// Each cart line is its own product + size + color combination, so the same
// product with a different size/color selection is a separate line.
function addToCart(productId, qty, size, colors) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;
  qty = qty || 1;
  size = size || (product.sizes && product.sizes[0]) || null;
  colors = colors || [];
  const colorKey = colors.slice().sort().join("|");

  const existing = cart.find(
    (i) =>
      i.productId === productId &&
      i.size === size &&
      (i.colors || []).slice().sort().join("|") === colorKey,
  );
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      productId,
      name: product.name,
      price: product.price,
      img: product.img,
      imgPos: product.imgPos,
      qty,
      size,
      colors,
    });
  }
  saveCart();
  updateCart();
  showToast("Added to cart — " + product.name);
  openCart();
}

// Quick-add from the card's bottom "Add to Cart" button (no size/color picker there)
function quickAddToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;
  addToCart(productId, 1, (product.sizes && product.sizes[0]) || null, []);
}

function updateCart() {
  const badge = document.getElementById("cartBadge");
  const total = cart.reduce((s, i) => s + i.qty, 0);
  badge.textContent = total;

  const itemsEl = document.getElementById("cartItems");
  if (!cart.length) {
    itemsEl.innerHTML = `<div class="cart-empty"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg><p>Your cart is empty</p></div>`;
  } else {
    itemsEl.innerHTML = cart
      .map((item, idx) => {
        const metaBits = [];
        if (item.size) metaBits.push(`Size: ${item.size}`);
        if (item.colors && item.colors.length)
          metaBits.push(
            `Color${item.colors.length > 1 ? "s" : ""}: ${item.colors.join(", ")}`,
          );
        return `
      <div class="cart-item">
        <div class="cart-item-img">
          <img src="${item.img || ""}" alt="${item.name}" style="object-position:${item.imgPos || "center"}">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          ${metaBits.length ? `<div class="cart-item-meta">${metaBits.join(" &middot; ")}</div>` : ""}
          <div class="cart-item-price">Rs. ${item.price.toLocaleString()}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${idx},-1)">-</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${idx},1)">+</button>
          </div>
        </div>
      </div>
    `;
      })
      .join("");
  }

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById("cartTotal").textContent =
    "Rs. " + cartTotal.toLocaleString();
}

function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
  updateCart();
}

function openCart() {
  document.getElementById("cartSidebar").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
}
function closeCart() {
  document.getElementById("cartSidebar").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
}

// ===== CHECKOUT (Name/Address/Phone form -> structured WhatsApp message) =====
function openCheckoutInfo() {
  if (!cart.length) {
    showToast("Your cart is empty");
    return;
  }
  document.getElementById("checkoutInfoOverlay").classList.add("open");
  document.getElementById("checkoutInfoModal").classList.add("open");
}

function closeCheckoutInfo(e) {
  if (e && e.target !== e.currentTarget) return;
  document.getElementById("checkoutInfoOverlay").classList.remove("open");
  document.getElementById("checkoutInfoModal").classList.remove("open");
}

function submitCheckoutInfo() {
  const name = document.getElementById("coName").value.trim();
  const address = document.getElementById("coAddress").value.trim();
  const phone = document.getElementById("coPhone").value.trim();

  if (!name || !address || !phone) {
    showToast("Please fill in your name, address and phone number");
    return;
  }

  const lines = [];
  lines.push("Hi Gul Traders! I'd like to order:");
  lines.push("");
  lines.push(`Name: ${name}`);
  lines.push(`Address: ${address}`);
  lines.push(`Phone: ${phone}`);
  lines.push("");
  lines.push("*Order*");

  let total = 0;
  cart.forEach((item, i) => {
    const lineTotal = item.price * item.qty;
    total += lineTotal;
    const bits = [`Qty: ${item.qty}`];
    if (item.size) bits.push(`Size: ${item.size}`);
    if (item.colors && item.colors.length)
      bits.push(
        `Color${item.colors.length > 1 ? "s" : ""}: ${item.colors.join(", ")}`,
      );
    const calc =
      item.qty > 1
        ? `${item.price.toLocaleString()} x ${item.qty} = ${lineTotal.toLocaleString()}`
        : `${lineTotal.toLocaleString()}`;
    lines.push(`${i + 1}. ${item.name}, ${bits.join(", ")} = ${calc}`);
  });

  lines.push("");
  lines.push(`Total Bill: Rs. ${total.toLocaleString()}`);

  const message = lines.join("\n");
  const phoneNumber = "923232432344";
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");

  // Cart is only persisted until checkout is actually initiated
  cart = [];
  saveCart();
  updateCart();
  closeCheckoutInfo();
  closeCart();
  document.getElementById("coName").value = "";
  document.getElementById("coAddress").value = "";
  document.getElementById("coPhone").value = "";
}

// ===== WISHLIST =====
function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  const product = products.find((p) => p.id === id);
  if (idx === -1) {
    wishlist.push(id);
    showToast("Added to wishlist — " + (product ? product.name : ""));
  } else {
    wishlist.splice(idx, 1);
    showToast("Removed from wishlist");
  }
  saveWishlist();
  updateWishlistBadge();
  renderProducts(activeCategoryFilter, activeSearchQuery);
  if (document.getElementById("wishlistSidebar").classList.contains("open")) {
    renderWishlistPanel();
  }
  if (document.getElementById("qvOverlay").classList.contains("open")) {
    syncQuickViewWishlistBtn();
  }
}

function updateWishlistBadge() {
  const badge = document.getElementById("wishlistBadge");
  if (badge) badge.textContent = wishlist.length;
}

function renderWishlistPanel() {
  const itemsEl = document.getElementById("wishlistItems");
  const items = products.filter((p) => wishlist.includes(p.id));
  if (!items.length) {
    itemsEl.innerHTML = `<div class="cart-empty"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg><p>Your wishlist is empty</p></div>`;
    return;
  }
  itemsEl.innerHTML = items
    .map(
      (p) => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${p.img}" alt="${p.name}" style="object-position:${p.imgPos || "center"}"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${p.name}</div>
        <div class="cart-item-price">Rs. ${p.price.toLocaleString()}</div>
        <div class="cart-item-qty">
          <button class="qty-btn wishlist-remove-btn" onclick="toggleWishlist(${p.id})" title="Remove">✕</button>
          <button class="qty-btn wishlist-tocart-btn" onclick="quickAddToCart(${p.id})" title="Add to cart">+Cart</button>
        </div>
      </div>
    </div>
  `,
    )
    .join("");
}

function openWishlist() {
  renderWishlistPanel();
  document.getElementById("wishlistSidebar").classList.add("open");
  document.getElementById("wishlistOverlay").classList.add("open");
}
function closeWishlist() {
  document.getElementById("wishlistSidebar").classList.remove("open");
  document.getElementById("wishlistOverlay").classList.remove("open");
}

// ===== QUICK VIEW MODAL =====
let qvCurrentProduct = null;
let qvSelectedSize = null;
let qvSelectedColors = [];
let qvQty = 1;

function openQuickView(id) {
  const p = products.find((pr) => pr.id === id);
  if (!p) return;
  qvCurrentProduct = p;
  qvSelectedSize = p.sizes && p.sizes.length ? p.sizes[0] : null;
  qvSelectedColors = [];
  qvQty = 1;

  document.getElementById("qvMedia").innerHTML =
    `<img src="${p.img}" alt="${p.name}" title="Click to enlarge" style="width:100%;height:100%;object-fit:cover;object-position:${p.imgPos || "center"};cursor:zoom-in" onclick="event.stopPropagation(); openLightbox('${p.img}')">`;
  document.getElementById("qvCat").textContent = catLabel(p.cat);
  document.getElementById("qvName").textContent = p.name;
  document.getElementById("qvRating").innerHTML = `
    <div class="stars">${[1, 2, 3, 4, 5].map(() => `<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`).join("")}</div>
    <span class="rating-count">${p.rating} (${p.reviews} reviews)</span>
  `;
  document.getElementById("qvPrice").innerHTML =
    `Rs. ${p.price.toLocaleString()}` +
    (p.oldPrice ? ` <del>Rs. ${p.oldPrice.toLocaleString()}</del>` : "");
  document.getElementById("qvDesc").textContent = p.desc || "";
  document.getElementById("qvSizeList").innerHTML = (p.sizes || [])
    .map(
      (s, i) =>
        `<button class="qv-size-chip ${i === 0 ? "active" : ""}" onclick="qvSelectSize(this,'${s}')">${s}</button>`,
    )
    .join("");

  document.getElementById("qvColorList").innerHTML = (p.colors || [])
    .map(
      (c) =>
        `<button class="qv-color-chip" data-color="${c.name}" onclick="qvToggleColor(this,'${c.name.replace(/'/g, "\\'")}')" title="${c.name}">
          <span class="qv-color-dot" style="background:${c.hex}"></span>
          <span class="qv-color-name">${c.name}</span>
        </button>`,
    )
    .join("");

  document.getElementById("qvQtyNum").textContent = qvQty;
  document.getElementById("qvSizeList").parentElement.style.display =
    p.sizes && p.sizes.length ? "" : "none";
  document.getElementById("qvColorList").parentElement.style.display =
    p.colors && p.colors.length ? "" : "none";

  const addBtn = document.getElementById("qvAddBtn");
  addBtn.onclick = () => {
    addToCart(p.id, qvQty, qvSelectedSize, qvSelectedColors.slice());
    closeQuickView();
  };

  syncQuickViewWishlistBtn();

  document.getElementById("qvOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function qvSelectSize(btn, size) {
  document
    .querySelectorAll(".qv-size-chip")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  qvSelectedSize = size;
}

function qvToggleColor(btn, name) {
  const idx = qvSelectedColors.indexOf(name);
  if (idx === -1) {
    qvSelectedColors.push(name);
    btn.classList.add("active");
  } else {
    qvSelectedColors.splice(idx, 1);
    btn.classList.remove("active");
  }
}

function qvChangeQty(delta) {
  qvQty = Math.max(1, qvQty + delta);
  document.getElementById("qvQtyNum").textContent = qvQty;
}

function qvToggleWishlist() {
  if (qvCurrentProduct) toggleWishlist(qvCurrentProduct.id);
}

function syncQuickViewWishlistBtn() {
  const btn = document.getElementById("qvWishlistBtn");
  if (!btn || !qvCurrentProduct) return;
  const isWished = wishlist.includes(qvCurrentProduct.id);
  btn.classList.toggle("active", isWished);
}

function closeQuickView(e) {
  if (e && e.target !== e.currentTarget) return;
  document.getElementById("qvOverlay").classList.remove("open");
  document.body.style.overflow = "";
  qvCurrentProduct = null;
}

// Mobile menu
function toggleMenu() {
  const overlay = document.getElementById("mobileOverlay");
  const ham = document.getElementById("hamburger");
  overlay.classList.toggle("open");
  ham.classList.toggle("active");
}
function closeMenu() {
  document.getElementById("mobileOverlay").classList.remove("open");
  document.getElementById("hamburger").classList.remove("active");
}
function closeMobileOnBg(e) {
  if (e.target.classList.contains("overlay-bg") || e.target === e.currentTarget)
    closeMenu();
}

// ===== LIVE SEARCH =====
function openSearch() {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  const overlay = document.getElementById("searchOverlay");
  overlay.classList.add("open");
  setTimeout(() => document.getElementById("searchInput").focus(), 350);
}

function closeSearch() {
  document.getElementById("searchOverlay").classList.remove("open");
  const input = document.getElementById("searchInput");
  input.value = "";
  activeSearchQuery = "";
  renderProducts(activeCategoryFilter);
}

function liveSearch(value) {
  activeSearchQuery = value;
  if (!value.trim()) {
    renderProducts(activeCategoryFilter);
  } else {
    renderProducts("all", value);
  }
}

document.addEventListener("keydown", (e) => {
  if (
    e.key === "Escape" &&
    document.getElementById("searchOverlay")?.classList.contains("open")
  ) {
    closeSearch();
  }
});

// Toast
let toastTimer;
function showToast(msg) {
  clearTimeout(toastTimer);
  document.getElementById("toastMsg").textContent = msg;
  document.getElementById("toast").classList.add("show");
  toastTimer = setTimeout(
    () => document.getElementById("toast").classList.remove("show"),
    3000,
  );
}

// Newsletter
function subscribeNewsletter() {
  const email = document.getElementById("newsEmail").value;
  if (!email || !email.includes("@")) {
    showToast("Please enter a valid email");
    return;
  }
  showToast("Subscribed successfully!");
  document.getElementById("newsEmail").value = "";
}

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  nav.classList.toggle("scrolled", window.scrollY > 80);
});

// Init
renderProducts();
updateCategoryCounts();
updateCart();
updateWishlistBadge();

const counters = document.querySelectorAll(".counter");

const startCounter = (counter) => {
  const target = +counter.getAttribute("data-target");
  let count = 0;

  const speed = target / 15;

  const updateCounter = () => {
    count += speed;

    if (count < target) {
      counter.innerText = Math.floor(count);
      requestAnimationFrame(updateCounter);
    } else {
      counter.innerText = target + "+";
    }
  };

  updateCounter();
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        startCounter(entry.target);

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
  },
);

counters.forEach((counter) => {
  observer.observe(counter);
});
window.addEventListener("load", function () {
  const loader = document.getElementById("loader");
  const bar = document.getElementById("loaderBar");
  const txt = document.getElementById("loaderPct");
  // No preloader markup yet — waiting on design confirmation. Skip quietly if absent.
  if (!loader || !bar || !txt) return;
  let pct = 0;
  const iv = setInterval(function () {
    pct += Math.random() * 18 + 6;
    if (pct >= 100) {
      pct = 100;
      clearInterval(iv);
    }
    bar.style.width = pct + "%";
    txt.textContent = Math.floor(pct) + "%";
    if (pct === 100) {
      setTimeout(function () {
        loader.classList.add("hide");
        document.body.style.overflow = "";
        if (typeof initEntranceAnimations === "function")
          initEntranceAnimations();
      }, 200);
    }
  }, 160);
});

// ===== SCROLL LOCK: page scroll stops while a panel/modal is open =====
function syncScrollLock() {
  const open = document.querySelector(
    ".cart-sidebar.open, .checkout-info-modal.open, .qv-overlay.open, .img-lightbox.open, .mobile-overlay.open",
  );
  document.body.style.overflow = open ? "hidden" : "";
  document.documentElement.style.overflow = open ? "hidden" : "";
}
[
  "toggleMenu",
  "closeMenu",
  "openCart",
  "closeCart",
  "openWishlist",
  "closeWishlist",
  "openCheckoutInfo",
  "closeCheckoutInfo",
  "openQuickView",
  "closeQuickView",
].forEach((name) => {
  const orig = window[name];
  if (typeof orig !== "function") return;
  window[name] = function (...args) {
    const result = orig.apply(this, args);
    syncScrollLock();
    return result;
  };
});

// ===== IMAGE LIGHTBOX =====
function openLightbox(src) {
  document.getElementById("imgLightboxImg").src = src;
  document.getElementById("imgLightbox").classList.add("open");
  syncScrollLock();
}
function closeLightbox() {
  document.getElementById("imgLightbox").classList.remove("open");
  syncScrollLock();
}
document.addEventListener("keydown", (e) => {
  if (
    e.key === "Escape" &&
    document.getElementById("imgLightbox").classList.contains("open")
  ) {
    closeLightbox();
  }
});

// ===== SCROLL REVEAL (fade up / left-right), skipped when reduced motion is on =====
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const revealObserver =
  "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              const el = en.target;
              el.classList.add("is-in");
              revealObserver.unobserve(el);
              // Clean up after the animation so hover/transform styles are not overridden later
              setTimeout(() => {
                el.classList.remove(
                  "js-reveal",
                  "up",
                  "from-left",
                  "from-right",
                  "is-in",
                );
                el.style.transitionDelay = "";
              }, 1100);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
      )
    : null;

function applyReveal(selector, dir, stagger) {
  if (!revealObserver) return;
  document.querySelectorAll(selector).forEach((el, i) => {
    if (el.dataset.rv) return;
    el.dataset.rv = "1";
    const d = dir === "alt" ? (i % 2 === 0 ? "from-left" : "from-right") : dir;
    el.classList.add("js-reveal", d);
    if (stagger) el.style.transitionDelay = (i % 3) * 90 + "ms";
    revealObserver.observe(el);
  });
}

function setupReveal() {
  applyReveal("#categories .section-header", "up");
  applyReveal("#categories .cat-card", "up", true);
  applyReveal("#products .section-header", "up");
  applyReveal("#about .about-visual", "from-left");
  applyReveal("#about .about-content", "from-right");
  applyReveal("#facilities .section-header", "up");
  applyReveal("#deals .section-header", "up");
  applyReveal("#deals .deal-card", "alt", true);
  applyReveal("#reviews .section-header", "up");
  applyReveal("#reviews .review-card", "up", true);
  applyReveal("#productsGrid .product-card", "alt");
}

// Product grid re-renders on search/filter, so tag the new cards too
const _renderProductsOrig = window.renderProducts;
window.renderProducts = function (...args) {
  const result = _renderProductsOrig.apply(this, args);
  applyReveal("#productsGrid .product-card", "alt");
  updateAutoHover();
  return result;
};

setupReveal();

// ===== AUTO-HOVER on touch devices =====
// Only the middle cards among those visible on screen get the hover look:
// 1 or 2 visible -> the first one; 3 -> middle + last; 4+ -> skip the first and last.
const touchDevice = window.matchMedia("(hover: none)").matches;
let autoHoverFrame = 0;

function pickAutoHoverIndexes(n) {
  if (n <= 0) return [];
  if (n <= 2) return [0];
  if (n === 3) return [1, 2];
  const picks = [];
  for (let i = 1; i <= n - 2; i++) picks.push(i);
  return picks;
}

// Very thin horizontal band across the middle of the screen (not visible to the user).
// Only cards whose box crosses this band are candidates for auto-hover.
function updateAutoHover() {
  if (!touchDevice) return;
  const cards = [...document.querySelectorAll("#productsGrid .product-card")];
  cards.forEach((c) => c.classList.remove("auto-hover"));
  const mid = window.innerHeight / 2;
  const half = Math.max(6, window.innerHeight * 0.012);
  const bandTop = mid - half;
  const bandBottom = mid + half;
  const inBand = cards
    .map((el) => ({ el, r: el.getBoundingClientRect() }))
    .filter(
      (o) => o.r.height > 0 && o.r.top <= bandBottom && o.r.bottom >= bandTop,
    )
    .sort((a, b) =>
      Math.abs(a.r.top - b.r.top) < 40
        ? a.r.left - b.r.left
        : a.r.top - b.r.top,
    )
    .map((o) => o.el);
  pickAutoHoverIndexes(inBand.length).forEach((i) =>
    inBand[i].classList.add("auto-hover"),
  );
}

function scheduleAutoHover() {
  if (autoHoverFrame) return;
  autoHoverFrame = requestAnimationFrame(() => {
    autoHoverFrame = 0;
    updateAutoHover();
  });
}

if (touchDevice) {
  window.addEventListener("scroll", scheduleAutoHover, { passive: true });
  window.addEventListener("resize", scheduleAutoHover);
  updateAutoHover();
}
