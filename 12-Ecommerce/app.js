const STORAGE_KEY = "novamart_india_json_db";
const CART_KEY = "novamart_india_cart";
const SESSION_KEY = "novamart_india_user";

// Initial Seed Data (Mirrors database.json)
const DEFAULT_DB = {
  users: [
    {
      id: "u-admin",
      name: "Aarav Sharma (Seller)",
      email: "seller@novamart.in",
      password: "password123",
      role: "seller"
    },
    {
      id: "u-cust",
      name: "Priya Patel",
      email: "customer@novamart.in",
      password: "password123",
      role: "customer"
    }
  ],
  products: [
    {
      id: "p-101",
      name: "Noise-Cancelling Wireless Headphones",
      category: "Electronics",
      price: 14999,
      stock: 18,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      description: "Studio-grade active noise cancellation with 40-hour battery life and spatial audio."
    },
    {
      id: "p-102",
      name: "Minimalist Chronograph Watch",
      category: "Fashion",
      price: 8499,
      stock: 12,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      description: "Sapphire crystal glass, brushed stainless steel case, and genuine leather strap."
    },
    {
      id: "p-103",
      name: "Mechanical RGB Keyboard (75%)",
      category: "Electronics",
      price: 6999,
      stock: 25,
      image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80",
      description: "Hot-swappable tactile switches with aircraft-grade aluminum frame and PBT keycaps."
    },
    {
      id: "p-104",
      name: "Ergonomic Mesh Office Chair",
      category: "Home & Living",
      price: 18500,
      stock: 6,
      image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80",
      description: "Dynamic lumbar support, breathable mesh backrest, and 4D adjustable armrests."
    },
    {
      id: "p-105",
      name: "Smart Fitness & Health Tracker",
      category: "Fitness",
      price: 4299,
      stock: 30,
      image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=800&q=80",
      description: "24/7 heart rate, SpO2 monitoring, built-in GPS, and 5ATM water resistance."
    },
    {
      id: "p-106",
      name: "Pour-Over Ceramic Coffee Dripper Set",
      category: "Home & Living",
      price: 2499,
      stock: 14,
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80",
      description: "Handcrafted matte stoneware dripper and thermal carafe for barista-level brewing."
    }
  ],
  orders: [
    {
      id: "ORD-89412",
      userEmail: "customer@novamart.in",
      customerName: "Priya Patel",
      address: "42 MG Road, Indiranagar, Bengaluru, Karnataka 560038",
      paymentMethod: "UPI (GPay / PhonePe / Paytm)",
      date: "26 Nov 2026, 02:30 PM",
      subtotal: 14999,
      gst: 2699.82,
      total: 17698.82,
      status: "Confirmed & Paid",
      items: [
        {
          id: "p-101",
          name: "Noise-Cancelling Wireless Headphones",
          price: 14999,
          qty: 1
        }
      ]
    }
  ]
};

// Application State
let db = loadDatabase();
let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
let currentUser = JSON.parse(localStorage.getItem(SESSION_KEY)) || null;
let authMode = "login";

// Format numbers into Indian Rupees (₹1,49,999)
function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(amount);
}

// ==================== DATABASE & JSON FILE HANDLERS ====================
function loadDatabase() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("Corrupted local JSON, resetting...");
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DB));
  return JSON.parse(JSON.stringify(DEFAULT_DB));
}

function saveDatabase() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  updateJsonStatusBar();
}

function updateJsonStatusBar() {
  document.getElementById("jsonCounts").textContent =
    `${db.products.length} Products • ${db.orders.length} Orders • ${db.users.length} Users`;
}

function exportJsonFile() {
  const dataStr = JSON.stringify(db, null, 2);
  const blob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "database.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Exported database.json successfully!");
}

function importJsonFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!Array.isArray(parsed.products) || !Array.isArray(parsed.orders)) {
        throw new Error("Invalid JSON schema");
      }
      db = parsed;
      saveDatabase();
      refreshAllUI();
      showToast("Imported external .json database!");
    } catch (err) {
      alert("Invalid JSON file. Ensure it contains products, orders, and users arrays.");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function resetDatabase() {
  if (!confirm("Reset local JSON database back to default sample data?")) return;
  db = JSON.parse(JSON.stringify(DEFAULT_DB));
  cart = [];
  saveDatabase();
  saveCart();
  refreshAllUI();
  showToast("Database reset to defaults.");
}

function openJsonModal() {
  document.getElementById("jsonPreview").textContent = JSON.stringify(db, null, 2);
  document.getElementById("jsonModal").classList.remove("hidden");
}

// ==================== NAVIGATION & VIEWS ====================
function switchView(viewName) {
  if (viewName === "admin" && (!currentUser || currentUser.role !== "seller")) {
    showToast("Access Denied: Please login as a Seller / Admin.");
    openAuthModal("login");
    return;
  }

  document.querySelectorAll(".view-section").forEach((sec) => sec.classList.add("hidden"));
  document.querySelectorAll(".nav-btn").forEach((btn) => btn.classList.remove("active"));

  document.getElementById(`view-${viewName}`).classList.remove("hidden");
  document.getElementById(`nav-${viewName}`).classList.add("active");

  if (viewName === "orders") renderOrders();
  if (viewName === "admin") renderAdminPanel();
}

// ==================== STOREFRONT PRODUCTS ====================
function renderProducts() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortFilter").value;

  let filtered = db.products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search) || p.description.toLowerCase().includes(search);
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);

  const grid = document.getElementById("productGrid");
  if (filtered.length === 0) {
    grid.innerHTML = `<p>No products match your search criteria.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const outOfStock = p.stock <= 0;
      return `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}" class="product-img" onerror="this.src='https://via.placeholder.com/400x250?text=Product'"/>
        <div class="product-body">
          <div class="product-meta">
            <span class="cat-tag">${p.category}</span>
            <span class="stock-tag ${outOfStock ? "stock-out" : ""}">
              ${outOfStock ? "Out of Stock" : `${p.stock} in stock`}
            </span>
          </div>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-desc">${p.description}</p>
          <div class="product-footer">
            <span class="price">${formatINR(p.price)}</span>
            <button class="btn btn-primary btn-sm" ${outOfStock ? "disabled" : ""} onclick="addToCart('${p.id}')">
              ${outOfStock ? "Sold Out" : "+ Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    `;
    })
    .join("");
}

// ==================== SHOPPING CART ====================
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

function addToCart(productId) {
  const product = db.products.find((p) => p.id === productId);
  if (!product || product.stock <= 0) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    if (existing.qty >= product.stock) {
      showToast(`Only ${product.stock} units available in stock.`);
      return;
    }
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty: 1 });
  }

  saveCart();
  showToast(`Added "${product.name}" to cart.`);
}

function updateCartQty(productId, delta) {
  const item = cart.find((c) => c.id === productId);
  const product = db.products.find((p) => p.id === productId);
  if (!item) return;

  const newQty = item.qty + delta;
  if (newQty <= 0) {
    cart = cart.filter((c) => c.id !== productId);
  } else if (product && newQty > product.stock) {
    showToast(`Maximum available stock is ${product.stock}.`);
    return;
  } else {
    item.qty = newQty;
  }
  saveCart();
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCountBadge").textContent = totalItems;

  if (cart.length === 0) {
    container.innerHTML = `<p style="color:#6b7280; text-align:center; margin-top:40px;">Your cart is empty.</p>`;
    document.getElementById("cartSubtotal").textContent = formatINR(0);
    document.getElementById("cartGst").textContent = formatINR(0);
    document.getElementById("cartTotal").textContent = formatINR(0);
    document.getElementById("checkoutBtn").disabled = true;
    return;
  }

  document.getElementById("checkoutBtn").disabled = false;
  container.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div style="flex:1;">
        <div style="font-weight:700; font-size:14px;">${item.name}</div>
        <div style="color:#4f46e5; font-weight:700; font-size:13px;">${formatINR(item.price)}</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateCartQty('${item.id}', -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty('${item.id}', 1)">+</button>
        </div>
      </div>
      <div style="font-weight:700; font-size:14px;">${formatINR(item.price * item.qty)}</div>
    </div>
  `
    )
    .join("");

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const gst = subtotal * 0.18; // 18% Indian GST
  const grandTotal = subtotal + gst;

  document.getElementById("cartSubtotal").textContent = formatINR(subtotal);
  document.getElementById("cartGst").textContent = formatINR(gst);
  document.getElementById("cartTotal").textContent = formatINR(grandTotal);
  document.getElementById("modalPayAmount").textContent = formatINR(grandTotal);
}

function toggleCart(open) {
  document.getElementById("cartDrawer").classList.toggle("open", open);
  document.getElementById("cartOverlay").classList.toggle("hidden", !open);
}

// ==================== CHECKOUT & PAYMENT SYSTEM ====================
function openCheckoutModal() {
  if (!currentUser) {
    toggleCart(false);
    showToast("Please login or sign up to complete your purchase.");
    openAuthModal("login");
    return;
  }
  toggleCart(false);
  document.getElementById("chkName").value = currentUser.name;
  document.getElementById("checkoutModal").classList.remove("hidden");
}

function togglePaymentFields() {
  const method = document.querySelector('input[name="payMethod"]:checked').value;
  document.getElementById("upiField").classList.toggle("hidden", !method.includes("UPI"));
  document.getElementById("cardField").classList.toggle("hidden", !method.includes("Card"));
  document.getElementById("bankField").classList.toggle("hidden", !method.includes("NetBanking"));
}

function processPayment(event) {
  event.preventDefault();
  const customerName = document.getElementById("chkName").value.trim();
  const address = document.getElementById("chkAddress").value.trim();
  const paymentMethod = document.querySelector('input[name="payMethod"]:checked').value;

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const gst = subtotal * 0.18;
  const total = subtotal + gst;

  // Deduct stock in local JSON database
  cart.forEach((cartItem) => {
    const prod = db.products.find((p) => p.id === cartItem.id);
    if (prod) prod.stock = Math.max(0, prod.stock - cartItem.qty);
  });

  const newOrder = {
    id: "ORD-" + Math.floor(10000 + Math.random() * 90000),
    userEmail: currentUser.email,
    customerName,
    address,
    paymentMethod,
    date: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
    subtotal,
    gst,
    total,
    status: "Confirmed & Paid",
    items: cart.map(({ id, name, price, qty }) => ({ id, name, price, qty }))
  };

  db.orders.unshift(newOrder);
  saveDatabase();

  cart = [];
  saveCart();

  closeModal("checkoutModal");
  refreshAllUI();
  switchView("orders");
  showToast(`Payment of ${formatINR(total)} successful! Order ${newOrder.id} placed.`);
}

// ==================== SUCCESSFUL ORDERS SECTION ====================
function renderOrders() {
  const container = document.getElementById("ordersList");
  const visibleOrders =
    currentUser && currentUser.role === "seller"
      ? db.orders
      : currentUser
      ? db.orders.filter((o) => o.userEmail === currentUser.email)
      : db.orders;

  document.getElementById("orderCountBadge").textContent = visibleOrders.length;

  if (visibleOrders.length === 0) {
    container.innerHTML = `<div class="card"><p>No orders found yet. Start shopping to place your first order!</p></div>`;
    return;
  }

  container.innerHTML = visibleOrders
    .map(
      (order) => `
    <div class="order-card">
      <div class="order-top">
        <div>
          <strong>Order ID: ${order.id}</strong>
          <div style="font-size:12px; color:#6b7280;">Placed on ${order.date} • Buyer: ${order.customerName}</div>
        </div>
        <div style="text-align:right;">
          <span class="status-badge">✓ ${order.status}</span>
          <div style="font-size:18px; font-weight:800; margin-top:4px;">${formatINR(order.total)}</div>
        </div>
      </div>

      <table class="order-items-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Unit Price</th>
            <th>Line Total</th>
          </tr>
        </thead>
        <tbody>
          ${order.items
            .map(
              (item) => `
            <tr>
              <td>${item.name}</td>
              <td>${item.qty}</td>
              <td>${formatINR(item.price)}</td>
              <td>${formatINR(item.price * item.qty)}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>

      <div class="order-bottom">
        <div><strong>Delivery Address:</strong> ${order.address}</div>
        <div><strong>Payment:</strong> ${order.paymentMethod} (incl. ${formatINR(order.gst)} GST)</div>
      </div>
    </div>
  `
    )
    .join("");
}

// ==================== SELLER / ADMIN MASTER PANEL ====================
function renderAdminPanel() {
  const totalStock = db.products.reduce((sum, p) => sum + Number(p.stock), 0);
  const totalRevenue = db.orders.reduce((sum, o) => sum + Number(o.total), 0);

  document.getElementById("kpiProducts").textContent = db.products.length;
  document.getElementById("kpiStock").textContent = totalStock;
  document.getElementById("kpiOrders").textContent = db.orders.length;
  document.getElementById("kpiRevenue").textContent = formatINR(totalRevenue);

  const tbody = document.getElementById("adminProductTable");
  tbody.innerHTML = db.products
    .map(
      (p) => `
    <tr>
      <td>
        <div class="tbl-prod">
          <img src="${p.image}" alt="${p.name}" />
          <div>
            <strong>${p.name}</strong>
            <div style="font-size:11px; color:#6b7280;">ID: ${p.id}</div>
          </div>
        </div>
      </td>
      <td>${p.category}</td>
      <td><strong>${formatINR(p.price)}</strong></td>
      <td>${p.stock} units</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="editProduct('${p.id}')">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteProduct('${p.id}')">Delete</button>
      </td>
    </tr>
  `
    )
    .join("");
}

function handleProductSubmit(event) {
  event.preventDefault();
  const editId = document.getElementById("editProductId").value;
  const productData = {
    name: document.getElementById("prodName").value.trim(),
    category: document.getElementById("prodCategory").value,
    price: Number(document.getElementById("prodPrice").value),
    stock: Number(document.getElementById("prodStock").value),
    image: document.getElementById("prodImage").value.trim(),
    description: document.getElementById("prodDesc").value.trim()
  };

  if (editId) {
    const idx = db.products.findIndex((p) => p.id === editId);
    if (idx !== -1) {
      db.products[idx] = { ...db.products[idx], ...productData };
      showToast("Product details updated in JSON store!");
    }
  } else {
    db.products.unshift({
      id: "p-" + Math.floor(100 + Math.random() * 900),
      ...productData
    });
    showToast("New product published to catalog!");
  }

  saveDatabase();
  resetProductForm();
  refreshAllUI();
}

function editProduct(id) {
  const p = db.products.find((item) => item.id === id);
  if (!p) return;

  document.getElementById("editProductId").value = p.id;
  document.getElementById("prodName").value = p.name;
  document.getElementById("prodCategory").value = p.category;
  document.getElementById("prodPrice").value = p.price;
  document.getElementById("prodStock").value = p.stock;
  document.getElementById("prodImage").value = p.image;
  document.getElementById("prodDesc").value = p.description;

  document.getElementById("formTitle").textContent = `Edit Product (${p.id})`;
  document.getElementById("saveProductBtn").textContent = "Save Changes";
  document.getElementById("cancelEditBtn").classList.remove("hidden");
}

function resetProductForm() {
  document.getElementById("productForm").reset();
  document.getElementById("editProductId").value = "";
  document.getElementById("formTitle").textContent = "Add New Product";
  document.getElementById("saveProductBtn").textContent = "Publish Product";
  document.getElementById("cancelEditBtn").classList.add("hidden");
}

function deleteProduct(id) {
  if (!confirm("Delete this product permanently from the JSON catalog?")) return;
  db.products = db.products.filter((p) => p.id !== id);
  cart = cart.filter((c) => c.id !== id);
  saveDatabase();
  saveCart();
  refreshAllUI();
  showToast("Product removed.");
}

// ==================== AUTHENTICATION (LOGIN / SIGNUP) ====================
function openAuthModal(mode = "login") {
  switchAuthTab(mode);
  document.getElementById("authModal").classList.remove("hidden");
}

function switchAuthTab(mode) {
  authMode = mode;
  document.getElementById("tabLogin").classList.toggle("active", mode === "login");
  document.getElementById("tabSignup").classList.toggle("active", mode === "signup");
  document.getElementById("signupNameGroup").classList.toggle("hidden", mode === "login");
  document.getElementById("signupRoleGroup").classList.toggle("hidden", mode === "login");
  document.getElementById("authModalTitle").textContent =
    mode === "login" ? "Login to NovaMart" : "Create a New Account";
  document.getElementById("authSubmitBtn").textContent =
    mode === "login" ? "Login" : "Create Account";
}

function handleAuthSubmit(event) {
  event.preventDefault();
  const email = document.getElementById("authEmail").value.trim().toLowerCase();
  const password = document.getElementById("authPassword").value;

  if (authMode === "signup") {
    const name = document.getElementById("authName").value.trim();
    const role = document.getElementById("authRole").value;
    if (!name) return alert("Please enter your full name.");
    if (db.users.some((u) => u.email === email)) {
      return alert("An account with this email already exists.");
    }
    const newUser = { id: "u-" + Date.now(), name, email, password, role };
    db.users.push(newUser);
    saveDatabase();
    setLoggedInUser(newUser);
    showToast(`Welcome, ${name}! Account created.`);
  } else {
    const user = db.users.find((u) => u.email === email && u.password === password);
    if (!user) {
      return alert("Invalid email or password. Try the demo login buttons below!");
    }
    setLoggedInUser(user);
    showToast(`Logged in as ${user.name}`);
  }

  closeModal("authModal");
}

function quickDemoLogin(email) {
  const user = db.users.find((u) => u.email === email);
  if (user) {
    setLoggedInUser(user);
    closeModal("authModal");
    showToast(`Logged in with demo account: ${user.name}`);
    if (user.role === "seller") switchView("admin");
  }
}

function setLoggedInUser(user) {
  currentUser = user;
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  updateAuthUI();
  refreshAllUI();
}

function logout() {
  currentUser = null;
  localStorage.removeItem(SESSION_KEY);
  updateAuthUI();
  switchView("shop");
  showToast("Logged out.");
}

function updateAuthUI() {
  const isLoggedIn = Boolean(currentUser);
  document.getElementById("authGuest").classList.toggle("hidden", isLoggedIn);
  document.getElementById("authUser").classList.toggle("hidden", !isLoggedIn);

  const adminNav = document.getElementById("nav-admin");
  if (isLoggedIn) {
    document.getElementById("currentUserName").textContent = currentUser.name;
    document.getElementById("currentUserRole").textContent = currentUser.role;
    adminNav.classList.toggle("hidden", currentUser.role !== "seller");
  } else {
    adminNav.classList.add("hidden");
  }
}

// ==================== UTILITIES ====================
function closeModal(modalId) {
  document.getElementById(modalId).classList.add("hidden");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.add("hidden"), 3200);
}

function refreshAllUI() {
  updateJsonStatusBar();
  renderProducts();
  renderCart();
  renderOrders();
  if (currentUser && currentUser.role === "seller") {
    renderAdminPanel();
  }
}

// Initialize App on Load
updateAuthUI();
refreshAllUI();