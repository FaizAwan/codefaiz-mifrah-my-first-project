// ---------- Sample data (later replaced by API / admin panel data) ----------
const products = [
  { id: 1, name: "Wireless Headphones", type: "product", price: 4500, icon: "🎧", bg: "from-indigo-100 to-blue-200" },
  { id: 2, name: "Smart Watch", type: "product", price: 7800, icon: "⌚", bg: "from-teal-100 to-emerald-200" },
  { id: 3, name: "Leather Backpack", type: "product", price: 3200, icon: "🎒", bg: "from-amber-100 to-orange-200" },
  { id: 4, name: "Website Design Service", type: "service", price: 15000, icon: "🎨", bg: "from-pink-100 to-rose-200" },
  { id: 5, name: "SEO Optimization", type: "service", price: 9000, icon: "📈", bg: "from-violet-100 to-purple-200" },
  { id: 6, name: "Mobile App Consultation", type: "service", price: 5000, icon: "📱", bg: "from-sky-100 to-cyan-200" }
];

// ---------- State (saved in localStorage) ----------
let cart = JSON.parse(localStorage.getItem("uhub_cart") || "[]");
let currentFilter = "all";

// ---------- DOM helpers ----------
const $ = (sel) => document.querySelector(sel);
const grid = $("#productGrid");
const cartCount = $("#cartCount");

// ---------- Render products ----------
function renderProducts() {
  const q = $("#searchInput").value.trim().toLowerCase();

  const filtered = products.filter((p) => {
    const matchType = currentFilter === "all" || p.type === currentFilter;
    const matchSearch = p.name.toLowerCase().includes(q);
    return matchType && matchSearch;
  });

  grid.innerHTML = filtered.map((p) => `
    <article class="product-card">
      <div class="img bg-gradient-to-br ${p.bg}">${p.icon}</div>
      <div class="body">
        <span class="type">${p.type}</span>
        <h3>${p.name}</h3>
        <p class="price">PKR ${p.price.toLocaleString()}</p>
        <div class="add-btn">
          <button data-id="${p.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");

  $("#noResults").classList.toggle("hidden", filtered.length > 0);
}

// ---------- Cart ----------
function updateCartCount() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = total;
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;
  const item = cart.find((i) => i.id === id);
  if (item) item.qty += 1;
  else cart.push({ id, name: product.name, price: product.price, qty: 1 });
  localStorage.setItem("uhub_cart", JSON.stringify(cart));
  updateCartCount();
  alert(`"${product.name}" cart mein add ho gaya.`);
}

// ---------- Theme (light / dark) ----------
function applyTheme(mode) {
  document.documentElement.classList.toggle("dark", mode === "dark");
  $("#themeToggle").textContent = mode === "dark" ? "☀️" : "🌙";
}

function initTheme() {
  const saved = localStorage.getItem("uhub_theme") || "light";
  applyTheme(saved);
  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem("uhub_theme", next);
    applyTheme(next);
  });
}

// ---------- Events ----------
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  $("#year").textContent = new Date().getFullYear();
  renderProducts();
  updateCartCount();

  $("#searchInput").addEventListener("input", renderProducts);

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderProducts();
    });
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-id]");
    if (btn) addToCart(Number(btn.dataset.id));
  });

  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    $("#formMsg").classList.remove("hidden");
    e.target.reset();
    setTimeout(() => $("#formMsg").classList.add("hidden"), 3000);
  });

  $("#newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    $("#newsMsg").classList.remove("hidden");
    e.target.reset();
    setTimeout(() => $("#newsMsg").classList.add("hidden"), 3000);
  });
});