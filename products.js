// ===== ALL PRODUCTS PAGE (products.html only) =====
// Loaded after app.js. Replaces the home-page grid logic with full list,
// category filter, tag filter (New / On Sale / Popular), sort and search.

const pageState = { cat: "all", tag: "all", sort: "default", query: "" };

function tagMatches(p, tag) {
  if (tag === "sale") return p.badge === "sale" || !!p.oldPrice;
  if (tag === "new") return p.badge === "new";
  if (tag === "popular") return p.badge === "popular";
  return true;
}

function renderPage() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  const q = pageState.query.trim().toLowerCase();

  let list = products.filter(
    (p) =>
      p.catalog &&
      (pageState.cat === "all" || p.cat === pageState.cat) &&
      tagMatches(p, pageState.tag) &&
      (!q ||
        p.name.toLowerCase().includes(q) ||
        p.cat.toLowerCase().includes(q) ||
        catLabel(p.cat).toLowerCase().includes(q)),
  );

  if (pageState.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (pageState.sort === "price-desc")
    list.sort((a, b) => b.price - a.price);
  else if (pageState.sort === "name")
    list.sort((a, b) => a.name.localeCompare(b.name));

  const count = document.getElementById("resultCount");
  if (count) {
    const label =
      pageState.cat === "all" ? "All Items" : catLabel(pageState.cat);
    count.textContent =
      label + " (" + list.length + (list.length === 1 ? " suit)" : " suits)");
  }

  if (!list.length) {
    const txt = q ? ` for "${escapeHtml(pageState.query.trim())}"` : "";
    grid.innerHTML = `<div class="search-no-results">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      <p>No products match your filters${txt}</p>
    </div>`;
    return;
  }

  grid.innerHTML = list.map(productCardHtml).join("");
  applyReveal("#productsGrid .product-card", "alt");
  updateAutoHover();
}

// app.js calls window.renderProducts (wishlist toggle etc.); point it at this page's renderer
window.renderProducts = renderPage;

function syncActive(selector, attr, value) {
  document.querySelectorAll(selector).forEach((el) => {
    el.classList.toggle("active", el.dataset[attr] === value);
  });
}

function setCat(cat) {
  pageState.cat = cat;
  syncActive(".cat-btn, .cat-card", "cat", cat);
  renderPage();
}

// Category card click: filter, keep ?cat= in the URL, and scroll down to the suits
function pickCat(cat) {
  setCat(cat);
  try {
    history.replaceState(
      null,
      "",
      cat === "all" ? location.pathname : "?cat=" + cat,
    );
  } catch (e) {}
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

function setTag(tag) {
  pageState.tag = tag;
  syncActive(".prod-tab", "tag", tag);
  renderPage();
}

function setSort(value) {
  pageState.sort = value;
  renderPage();
}

// Search bar on this page (nav search icon opens it)
window.openSearch = function () {
  document.getElementById("searchOverlay").classList.add("open");
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.getElementById("searchInput").focus(), 350);
};

window.closeSearch = function () {
  document.getElementById("searchOverlay").classList.remove("open");
  document.getElementById("searchInput").value = "";
  pageState.query = "";
  renderPage();
};

window.liveSearch = function (value) {
  pageState.query = value;
  renderPage();
};

// Start state from the URL: ?cat=lawn and/or ?search=1 (from home page search icon)
(function initProductsPage() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get("cat");
  if (cat && products.some((p) => p.cat === cat)) pageState.cat = cat;
  syncActive(".cat-btn, .cat-card", "cat", pageState.cat);
  renderPage();
  if (params.get("search") === "1") setTimeout(window.openSearch, 300);
  // Coming from a deal card / ?cat= link: land directly on the filtered suits
  else if (cat && pageState.cat !== "all")
    setTimeout(
      () =>
        document
          .getElementById("products")
          .scrollIntoView({ behavior: "smooth" }),
      150,
    );
})();
