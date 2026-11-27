// AgriLink – Final Submission Prototype
// MGT3151 E-Commerce | Group Three
// All data fictitious · Mock payments only

let currentUser = null;
let cart = JSON.parse(localStorage.getItem("al_cart") || "[]");
let orders = JSON.parse(localStorage.getItem("al_orders") || "[]");
let verifyLog = JSON.parse(localStorage.getItem("al_verify") || "[]");
let products = JSON.parse(localStorage.getItem("al_products") || "null") || [...PRODUCTS];

// ---------- Helpers ----------
function formatMoney(n) {
  return "UGX " + Number(n).toLocaleString();
}

function save() {
  localStorage.setItem("al_cart", JSON.stringify(cart));
  localStorage.setItem("al_orders", JSON.stringify(orders));
  localStorage.setItem("al_verify", JSON.stringify(verifyLog));
  localStorage.setItem("al_products", JSON.stringify(products));
  updateCartBadge();
}

function updateCartBadge() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById("cartBadge");
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? "inline-block" : "none";
  }
  const statCart = document.getElementById("statCart");
  if (statCart) statCart.textContent = count;
}

function toast(message, type) {
  type = type || "info";
  let host = document.getElementById("toastHost");
  if (!host) {
    host = document.createElement("div");
    host.id = "toastHost";
    document.body.appendChild(host);
  }
  const el = document.createElement("div");
  el.className = "toast toast-" + type;
  el.textContent = message;
  host.appendChild(el);
  setTimeout(function () {
    el.classList.add("show");
  }, 10);
  setTimeout(function () {
    el.classList.remove("show");
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 300);
  }, 2800);
}

function getRegisteredFarmers() {
  return JSON.parse(localStorage.getItem("al_farmers") || "[]");
}

function saveRegisteredFarmers(list) {
  localStorage.setItem("al_farmers", JSON.stringify(list));
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.style.display = "block";
}

function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === "password") {
    input.type = "text";
    btn.textContent = "Hide";
  } else {
    input.type = "password";
    btn.textContent = "Show";
  }
}

// ---------- Auth views ----------
function showFarmerLogin() {
  document.getElementById("farmerLoginView").style.display = "block";
  document.getElementById("farmerRegisterView").style.display = "none";
  document.getElementById("adminLoginView").style.display = "none";
  const err = document.getElementById("farmerLoginError");
  if (err) err.style.display = "none";
}

function showRegister() {
  document.getElementById("farmerLoginView").style.display = "none";
  document.getElementById("farmerRegisterView").style.display = "block";
  document.getElementById("adminLoginView").style.display = "none";
  const err = document.getElementById("registerError");
  if (err) err.style.display = "none";
}

function showAdminLogin() {
  document.getElementById("farmerLoginView").style.display = "none";
  document.getElementById("farmerRegisterView").style.display = "none";
  document.getElementById("adminLoginView").style.display = "block";
  const err = document.getElementById("adminLoginError");
  if (err) err.style.display = "none";
}

function handleFarmerLogin(e) {
  e.preventDefault();
  const name = document.getElementById("farmerName").value.trim().toLowerCase();
  const password = document.getElementById("farmerPassword").value;

  if (name === USERS.farmer.name.toLowerCase() && password === USERS.farmer.password) {
    currentUser = Object.assign({}, USERS.farmer);
    localStorage.setItem("al_user", JSON.stringify(currentUser));
    showApp();
    toast("Welcome back, " + currentUser.name, "success");
    return;
  }

  const farmers = getRegisteredFarmers();
  const found = farmers.find(function (f) {
    return f.name.trim().toLowerCase() === name && f.password === password;
  });
  if (found) {
    currentUser = { name: found.name, role: "farmer" };
    localStorage.setItem("al_user", JSON.stringify(currentUser));
    showApp();
    toast("Welcome, " + currentUser.name, "success");
    return;
  }

  showError("farmerLoginError", "Incorrect name or password. Please try again.");
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const password = document.getElementById("regPassword").value;
  const password2 = document.getElementById("regPassword2").value;

  if (!name || !password) {
    showError("registerError", "Please fill in all fields.");
    return;
  }
  if (password !== password2) {
    showError("registerError", "Passwords do not match.");
    return;
  }
  if (password.length < 4) {
    showError("registerError", "Password must be at least 4 characters.");
    return;
  }

  const farmers = getRegisteredFarmers();
  if (
    farmers.some(function (f) {
      return f.name.trim().toLowerCase() === name.toLowerCase();
    }) ||
    name.toLowerCase() === USERS.farmer.name.toLowerCase()
  ) {
    showError("registerError", "An account with this name already exists. Please sign in.");
    return;
  }

  farmers.push({ name: name, password: password });
  saveRegisteredFarmers(farmers);
  currentUser = { name: name, role: "farmer" };
  localStorage.setItem("al_user", JSON.stringify(currentUser));
  showApp();
  toast("Account created. Welcome, " + name, "success");
}

function handleAdminLogin(e) {
  e.preventDefault();
  const name = document.getElementById("adminName").value.trim().toLowerCase();
  const password = document.getElementById("adminPassword").value;

  if (name === USERS.admin.name.toLowerCase() && password === USERS.admin.password) {
    currentUser = Object.assign({}, USERS.admin);
    localStorage.setItem("al_user", JSON.stringify(currentUser));
    showApp();
    toast("Admin signed in", "success");
    return;
  }

  showError("adminLoginError", "Incorrect admin credentials.");
}

function logout() {
  if (!confirm("Sign out of AgriLink?")) return;
  currentUser = null;
  localStorage.removeItem("al_user");
  document.getElementById("loginScreen").style.display = "flex";
  document.getElementById("appShell").style.display = "none";
  showFarmerLogin();
  const fp = document.getElementById("farmerPassword");
  const ap = document.getElementById("adminPassword");
  if (fp) fp.value = "";
  if (ap) ap.value = "";
  toast("Signed out", "info");
}

function showApp() {
  document.getElementById("loginScreen").style.display = "none";
  document.getElementById("appShell").style.display = "flex";

  document.getElementById("userDisplay").textContent = currentUser.name;
  document.getElementById("roleBadge").textContent =
    currentUser.role === "farmer" ? "Farmer" : "Admin";

  if (currentUser.role === "farmer") {
    document.getElementById("farmerNav").style.display = "flex";
    document.getElementById("adminNav").style.display = "none";
    const firstName = currentUser.name.split(" ")[0];
    const nameEl = document.getElementById("farmerName");
    if (nameEl) nameEl.textContent = firstName;
    navigate("farmer-dashboard");
  } else {
    document.getElementById("farmerNav").style.display = "none";
    document.getElementById("adminNav").style.display = "flex";
    navigate("admin-dashboard");
  }
  updateCartBadge();
}

// ---------- Navigation ----------
function navigate(pageId, evt) {
  if (evt) evt.preventDefault();

  document.querySelectorAll(".page").forEach(function (p) {
    p.classList.remove("active");
  });
  document.querySelectorAll(".nav-item").forEach(function (n) {
    n.classList.remove("active");
  });

  const page = document.getElementById("page-" + pageId);
  if (page) page.classList.add("active");

  const navItem = document.querySelector('.nav-item[data-page="' + pageId + '"]');
  if (navItem) navItem.classList.add("active");

  if (pageId === "farmer-dashboard") renderFarmerDashboard();
  if (pageId === "catalog") renderCatalog();
  if (pageId === "cart") renderCart();
  if (pageId === "checkout") renderCheckout();
  if (pageId === "orders") renderOrders();
  if (pageId === "admin-dashboard") renderAdminDashboard();
  if (pageId === "admin-products") renderAdminProducts();
  if (pageId === "admin-orders") renderAdminOrders();
  if (pageId === "admin-verifications") renderAdminVerifications();
  if (pageId === "admin-dealers") renderDealers();
  if (pageId === "help") {
    /* static content */
  }
  if (pageId === "order-success") {
    /* filled by placeOrder */
  }

  window.scrollTo(0, 0);
  return false;
}

function toggleGroupName() {
  const group = document.querySelector('input[name="orderType"]:checked');
  const wrap = document.getElementById("groupNameWrap");
  if (!wrap) return;
  if (group && group.value === "group") {
    wrap.style.display = "block";
  } else {
    wrap.style.display = "none";
  }
}

// ---------- Farmer Dashboard ----------
function renderFarmerDashboard() {
  const myOrders = orders.filter(function (o) {
    return o.userName === currentUser.name || o.user === currentUser.name;
  });
  document.getElementById("statOrders").textContent = myOrders.length;
  document.getElementById("statCart").textContent = cart.reduce(function (s, i) {
    return s + i.qty;
  }, 0);
  document.getElementById("statVerified").textContent = verifyLog.filter(function (v) {
    return v.user === currentUser.name;
  }).length;

  const list = document.getElementById("recentOrdersList");
  if (!list) return;
  if (myOrders.length === 0) {
    list.innerHTML = '<p class="empty-state" style="padding:1rem 0">No orders yet. Browse inputs and place your first order.</p>';
  } else {
    list.innerHTML = myOrders
      .slice(0, 4)
      .map(function (o) {
        return (
          '<div class="order-card" style="margin-bottom:0.75rem">' +
          '<div class="order-header"><strong>' +
          o.id +
          '</strong><span class="status-pill ' +
          o.status +
          '">' +
          o.status +
          "</span></div>" +
          '<div class="order-meta">' +
          o.date +
          " · " +
          formatMoney(o.total) +
          "</div></div>"
        );
      })
      .join("");
  }
}

// ---------- Verify + QR ----------
function simulateQRScan() {
  const genuine = products.filter(function (p) {
    return p.status === "genuine";
  });
  if (!genuine.length) {
    toast("No products available to scan.", "error");
    return;
  }
  const picked = genuine[Math.floor(Math.random() * genuine.length)];
  document.getElementById("batchInput").value = picked.batchCode;
  const box = document.getElementById("verifyResult");
  box.style.display = "block";
  box.className = "verify-result genuine";
  box.innerHTML = "<strong>Scanning QR code…</strong>";
  setTimeout(function () {
    verifyProduct();
  }, 500);
}

function verifyProduct() {
  const code = document.getElementById("batchInput").value.trim().toUpperCase();
  const box = document.getElementById("verifyResult");

  if (!code) {
    box.style.display = "block";
    box.className = "verify-result notfound";
    box.innerHTML = "<strong>Please enter a batch code or scan a QR code.</strong>";
    return;
  }

  const product = products.find(function (p) {
    return p.batchCode === code;
  });
  let status, html;

  if (product) {
    status = "genuine";
    html =
      "<strong>✓ Genuine Product</strong><br>This batch is registered and authentic.<br><br>" +
      "<strong>" +
      product.name +
      "</strong><br>Dealer: " +
      product.dealer +
      "<br>Price: " +
      formatMoney(product.price) +
      '<br><br><button class="btn btn-primary btn-sm" onclick="addToCart(\'' +
      product.id +
      "')\">Add to Cart</button> " +
      '<button class="btn btn-outline btn-sm" onclick="navigate(\'cart\')">Go to Cart</button>';
  } else if (code.indexOf("FAKE") === 0 || code.indexOf("UNKNOWN") !== -1) {
    status = "suspect";
    html =
      "<strong>⚠ Suspect / Not Verified</strong><br>This code does not match any registered product. Do not purchase.";
  } else {
    status = "notfound";
    html =
      "<strong>✗ Code Not Found</strong><br>No record for <code>" +
      code +
      "</code>. Product may be unregistered or counterfeit.";
  }

  box.style.display = "block";
  box.className = "verify-result " + status;
  box.innerHTML = html;

  verifyLog.unshift({
    code: code,
    result: status,
    time: new Date().toLocaleString(),
    user: currentUser.name
  });
  if (verifyLog.length > 50) verifyLog.pop();
  save();
}

// ---------- Catalog ----------
function renderCatalog(list) {
  list = list || products;
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;
  if (!list.length) {
    grid.innerHTML = '<p class="empty-state">No products match your search.</p>';
    return;
  }
  grid.innerHTML = list
    .map(function (p) {
      return (
        '<div class="product-card">' +
        "<h3>" +
        p.name +
        "</h3>" +
        '<div class="product-meta">' +
        p.category +
        " · " +
        p.dealer +
        "</div>" +
        '<div class="product-status">Verified · ' +
        p.batchCode +
        "</div>" +
        '<div class="product-price">' +
        formatMoney(p.price) +
        "</div>" +
        '<button class="btn btn-primary btn-sm" onclick="addToCart(\'' +
        p.id +
        "')\">Add to Cart</button>" +
        '<button class="btn btn-outline btn-sm" style="margin-top:0.4rem;width:100%" onclick="prefillVerify(\'' +
        p.batchCode +
        "')\">Verify This Product</button>" +
        "</div>"
      );
    })
    .join("");
}

function prefillVerify(code) {
  navigate("verify");
  setTimeout(function () {
    document.getElementById("batchInput").value = code;
    verifyProduct();
  }, 50);
}

function filterCatalog() {
  const q = (document.getElementById("searchInput").value || "").toLowerCase();
  const cat = document.getElementById("categoryFilter").value;
  const filtered = products.filter(function (p) {
    const match =
      p.name.toLowerCase().indexOf(q) !== -1 ||
      p.batchCode.toLowerCase().indexOf(q) !== -1;
    return match && (cat === "all" || p.category === cat);
  });
  renderCatalog(filtered);
}

// ---------- Cart ----------
function addToCart(id) {
  const p = products.find(function (x) {
    return x.id === id;
  });
  if (!p) return;
  const existing = cart.find(function (i) {
    return i.id === id;
  });
  if (existing) existing.qty += 1;
  else
    cart.push({
      id: p.id,
      name: p.name,
      price: p.price,
      batchCode: p.batchCode,
      qty: 1
    });
  save();
  updateCartBadge();
  toast('Added "' + p.name + '" to cart', "success");
}

function changeQty(id, delta) {
  const item = cart.find(function (i) {
    return i.id === id;
  });
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(function (i) {
      return i.id !== id;
    });
  }
  save();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(function (i) {
    return i.id !== id;
  });
  save();
  renderCart();
  toast("Item removed from cart", "info");
}

function clearCart() {
  if (cart.length === 0) return;
  if (!confirm("Clear the entire cart?")) return;
  cart = [];
  save();
  renderCart();
  toast("Cart cleared", "info");
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const empty = document.getElementById("cartEmpty");
  const footer = document.getElementById("cartFooter");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = "";
    if (empty) empty.style.display = "block";
    if (footer) footer.style.display = "none";
    return;
  }

  if (empty) empty.style.display = "none";
  if (footer) footer.style.display = "flex";

  container.innerHTML = cart
    .map(function (i) {
      return (
        '<div class="cart-item">' +
        '<div class="cart-item-info">' +
        "<h4>" +
        i.name +
        "</h4>" +
        "<p>" +
        i.batchCode +
        " · " +
        formatMoney(i.price) +
        " each</p>" +
        '<div class="qty-controls">' +
        '<button type="button" class="qty-btn" onclick="changeQty(\'' +
        i.id +
        "', -1)\">−</button>" +
        "<span>" +
        i.qty +
        "</span>" +
        '<button type="button" class="qty-btn" onclick="changeQty(\'' +
        i.id +
        "', 1)\">+</button>" +
        "</div></div>" +
        '<div class="cart-item-right">' +
        "<strong>" +
        formatMoney(i.price * i.qty) +
        "</strong>" +
        '<button class="btn btn-outline btn-sm" onclick="removeFromCart(\'' +
        i.id +
        "')\">Remove</button>" +
        "</div></div>"
      );
    })
    .join("");

  const total = cart.reduce(function (s, i) {
    return s + i.price * i.qty;
  }, 0);
  const totalEl = document.getElementById("cartTotal");
  if (totalEl) totalEl.textContent = formatMoney(total);
}

// ---------- Checkout & Orders ----------
function renderCheckout() {
  if (cart.length === 0) {
    toast("Your cart is empty. Add products first.", "error");
    navigate("catalog");
    return;
  }
  const total = cart.reduce(function (s, i) {
    return s + i.price * i.qty;
  }, 0);
  document.getElementById("checkoutAmount").textContent = formatMoney(total);
  const typeRadio = document.querySelector('input[name="orderType"]:checked');
  const type = typeRadio ? typeRadio.value : "individual";
  document.getElementById("checkoutType").textContent =
    type === "group" ? "Group / VSLA Bulk Order" : "Individual Order";

  const groupRow = document.getElementById("checkoutGroupRow");
  const groupNameEl = document.getElementById("checkoutGroupName");
  const groupInput = document.getElementById("groupName");
  if (type === "group") {
    if (groupRow) groupRow.style.display = "flex";
    if (groupNameEl) groupNameEl.textContent = (groupInput && groupInput.value.trim()) || "Not specified";
  } else {
    if (groupRow) groupRow.style.display = "none";
  }

  const payPhone = document.getElementById("payPhone");
  if (payPhone && !payPhone.value) payPhone.value = "0772000111";
}

function placeOrder() {
  if (cart.length === 0) {
    toast("Cart is empty.", "error");
    return;
  }
  const typeRadio = document.querySelector('input[name="orderType"]:checked');
  const type = typeRadio ? typeRadio.value : "individual";
  const groupInput = document.getElementById("groupName");
  const groupName = groupInput ? groupInput.value.trim() : "";
  if (type === "group" && !groupName) {
    toast("Please enter the VSLA / group name for a group order.", "error");
    navigate("cart");
    return;
  }
  const method = document.getElementById("paymentMethod").value;
  const phone = (document.getElementById("payPhone").value || "").trim() || "N/A";
  const total = cart.reduce(function (s, i) {
    return s + i.price * i.qty;
  }, 0);

  // Default pickup dealer from first item if available
  const firstProduct = products.find(function (p) {
    return cart[0] && p.id === cart[0].id;
  });
  const pickup = firstProduct ? firstProduct.dealer : "Registered AgriLink dealer";

  const order = {
    id: "ORD-" + Date.now().toString().slice(-6),
    date: new Date().toLocaleString(),
    type: type,
    groupName: type === "group" ? groupName : "",
    items: JSON.parse(JSON.stringify(cart)),
    total: total,
    payment: method === "mtn" ? "MTN Mobile Money (Mock)" : "Airtel Money (Mock)",
    phone: phone,
    user: currentUser.name,
    userName: currentUser.name,
    status: "processing",
    pickup: pickup,
    rated: false
  };

  orders.unshift(order);
  cart = [];
  save();

  // Success page
  document.getElementById("successOrderId").textContent = order.id;
  document.getElementById("successAmount").textContent = formatMoney(order.total);
  document.getElementById("successType").textContent =
    order.type === "group"
      ? "Group / VSLA (" + order.groupName + ")"
      : "Individual Order";

  toast("Mock payment successful. Order " + order.id + " placed.", "success");
  navigate("order-success");
}

function renderOrders() {
  const myOrders = orders.filter(function (o) {
    return o.userName === currentUser.name || o.user === currentUser.name;
  });
  const list = document.getElementById("ordersList");
  const empty = document.getElementById("ordersEmpty");
  if (!list) return;

  if (myOrders.length === 0) {
    list.innerHTML = "";
    if (empty) empty.style.display = "block";
    return;
  }
  if (empty) empty.style.display = "none";

  list.innerHTML = myOrders
    .map(function (o) {
      let actions = "";
      if (o.status === "completed" && !o.rated) {
        actions =
          '<button class="btn btn-primary btn-sm" onclick="rateOrder(\'' +
          o.id +
          "')\">Leave Rating</button>";
      } else if (o.rated) {
        actions =
          '<span style="color:var(--success);font-size:0.85rem">✓ Rated (' +
          o.rating +
          "/5)</span>";
      }
      return (
        '<div class="order-card">' +
        '<div class="order-header"><strong>' +
        o.id +
        '</strong><span class="status-pill ' +
        o.status +
        '">' +
        o.status +
        "</span></div>" +
        '<div class="order-meta">' +
        o.date +
        " · " +
        (o.type === "group" ? "Group: " + (o.groupName || "VSLA") : "Individual") +
        " · " +
        o.payment +
        "</div>" +
        (o.status === "ready"
          ? '<div class="pickup-note">Ready for pickup at: <strong>' +
            (o.pickup || "Registered AgriLink dealer") +
            "</strong></div>"
          : o.status === "processing"
          ? '<div class="pickup-note processing-note">Status: Processing — you will be notified when ready for pickup.</div>'
          : "") +
        '<ul class="order-items">' +
        o.items
          .map(function (i) {
            return (
              "<li>" +
              i.name +
              " × " +
              i.qty +
              " — " +
              formatMoney(i.price * i.qty) +
              "</li>"
            );
          })
          .join("") +
        "</ul>" +
        "<p><strong>Total: " +
        formatMoney(o.total) +
        "</strong></p>" +
        '<div class="order-actions">' +
        actions +
        "</div></div>"
      );
    })
    .join("");
}

function rateOrder(id) {
  const rating = prompt("Rate this order (1–5):", "5");
  if (rating && !isNaN(rating) && Number(rating) >= 1 && Number(rating) <= 5) {
    const o = orders.find(function (x) {
      return x.id === id;
    });
    if (o) {
      o.rated = true;
      o.rating = Number(rating);
      save();
      renderOrders();
      toast("Thank you for your feedback!", "success");
    }
  }
}

// ---------- Admin ----------
function renderAdminDashboard() {
  document.getElementById("adminStatProducts").textContent = products.length;
  document.getElementById("adminStatOrders").textContent = orders.length;
  document.getElementById("adminStatVerifications").textContent = verifyLog.length;
  const revenue = orders.reduce(function (s, o) {
    return s + o.total;
  }, 0);
  document.getElementById("adminStatRevenue").textContent = formatMoney(revenue);

  const recentO = document.getElementById("adminRecentOrders");
  if (orders.length === 0) {
    recentO.innerHTML = '<p class="empty-state" style="padding:0.5rem 0">No orders yet.</p>';
  } else {
    recentO.innerHTML = orders
      .slice(0, 5)
      .map(function (o) {
        return (
          '<div style="padding:0.6rem 0;border-bottom:1px solid var(--gray-100);font-size:0.9rem">' +
          "<strong>" +
          o.id +
          "</strong> · " +
          o.userName +
          " · " +
          formatMoney(o.total) +
          ' <span class="status-pill ' +
          o.status +
          '" style="float:right">' +
          o.status +
          "</span></div>"
        );
      })
      .join("");
  }

  const recentV = document.getElementById("adminRecentVerifications");
  if (verifyLog.length === 0) {
    recentV.innerHTML =
      '<p class="empty-state" style="padding:0.5rem 0">No verifications yet.</p>';
  } else {
    recentV.innerHTML = verifyLog
      .slice(0, 5)
      .map(function (v) {
        const color = v.result === "genuine" ? "var(--success)" : "var(--warning)";
        return (
          '<div style="padding:0.6rem 0;border-bottom:1px solid var(--gray-100);font-size:0.9rem">' +
          "<strong>" +
          v.code +
          '</strong> → <span style="color:' +
          color +
          '">' +
          v.result +
          "</span><br><small style=\"color:var(--gray-400)\">" +
          v.time +
          " · " +
          v.user +
          "</small></div>"
        );
      })
      .join("");
  }
}

function renderAdminProducts() {
  const wrap = document.getElementById("adminProductTable");
  wrap.innerHTML =
    "<table><thead><tr><th>Product</th><th>Category</th><th>Batch Code</th><th>Price</th><th>Dealer</th></tr></thead><tbody>" +
    products
      .map(function (p) {
        return (
          "<tr><td><strong>" +
          p.name +
          "</strong></td><td>" +
          p.category +
          "</td><td><code>" +
          p.batchCode +
          "</code></td><td>" +
          formatMoney(p.price) +
          "</td><td>" +
          p.dealer +
          "</td></tr>"
        );
      })
      .join("") +
    "</tbody></table>";
}

function showAddProductForm() {
  document.getElementById("addProductForm").style.display = "block";
}
function hideAddProductForm() {
  document.getElementById("addProductForm").style.display = "none";
}

function addProduct() {
  const name = document.getElementById("newName").value.trim();
  const category = document.getElementById("newCategory").value;
  const batch = document.getElementById("newBatch").value.trim().toUpperCase();
  const price = Number(document.getElementById("newPrice").value);
  const dealer = document.getElementById("newDealer").value.trim();

  if (!name || !batch || !price || !dealer) {
    toast("Please fill all product fields.", "error");
    return;
  }
  if (products.some(function (p) {
    return p.batchCode === batch;
  })) {
    toast("This batch code already exists.", "error");
    return;
  }

  products.push({
    id: "p" + Date.now(),
    name: name,
    category: category,
    batchCode: batch,
    price: price,
    dealer: dealer,
    status: "genuine",
    description: ""
  });
  save();
  hideAddProductForm();
  document.getElementById("newName").value = "";
  document.getElementById("newBatch").value = "";
  document.getElementById("newPrice").value = "";
  document.getElementById("newDealer").value = "";
  renderAdminProducts();
  toast("Product added successfully.", "success");
}

function renderAdminOrders() {
  const list = document.getElementById("adminOrdersList");
  if (orders.length === 0) {
    list.innerHTML = '<p class="empty-state">No orders yet.</p>';
    return;
  }

  list.innerHTML = orders
    .map(function (o) {
      let actions = "";
      if (o.status === "processing") {
        actions =
          '<button class="btn btn-outline btn-sm" onclick="updateOrderStatus(\'' +
          o.id +
          "', 'ready')\">Mark Ready for Pickup</button>";
      } else if (o.status === "ready") {
        actions =
          '<button class="btn btn-outline btn-sm" onclick="updateOrderStatus(\'' +
          o.id +
          "', 'completed')\">Mark Completed</button>";
      }
      return (
        '<div class="order-card">' +
        '<div class="order-header"><strong>' +
        o.id +
        '</strong><span class="status-pill ' +
        o.status +
        '">' +
        o.status +
        "</span></div>" +
        '<div class="order-meta">' +
        o.date +
        " · " +
        o.userName +
        " · " +
        (o.type === "group" ? "Group: " + (o.groupName || "VSLA") : "Individual") +
        " · " +
        o.payment +
        "</div>" +
        '<ul class="order-items">' +
        o.items
          .map(function (i) {
            return (
              "<li>" +
              i.name +
              " × " +
              i.qty +
              " — " +
              formatMoney(i.price * i.qty) +
              "</li>"
            );
          })
          .join("") +
        "</ul>" +
        "<p><strong>Total: " +
        formatMoney(o.total) +
        "</strong></p>" +
        '<div class="order-actions">' +
        actions +
        "</div></div>"
      );
    })
    .join("");
}

function updateOrderStatus(id, status) {
  const o = orders.find(function (x) {
    return x.id === id;
  });
  if (o) {
    o.status = status;
    save();
    renderAdminOrders();
    if (document.getElementById("page-admin-dashboard").classList.contains("active")) {
      renderAdminDashboard();
    }
    toast("Order " + id + " marked as " + status, "success");
  }
}

function renderAdminVerifications() {
  const wrap = document.getElementById("adminVerifyLog");
  if (verifyLog.length === 0) {
    wrap.innerHTML = '<p class="empty-state" style="padding:2rem">No verification attempts yet.</p>';
    return;
  }
  wrap.innerHTML =
    "<table><thead><tr><th>Batch Code</th><th>Result</th><th>User</th><th>Time</th></tr></thead><tbody>" +
    verifyLog
      .map(function (v) {
        const color = v.result === "genuine" ? "var(--success)" : "var(--warning)";
        return (
          "<tr><td><code>" +
          v.code +
          '</code></td><td style="color:' +
          color +
          ';font-weight:600">' +
          v.result.toUpperCase() +
          "</td><td>" +
          v.user +
          "</td><td>" +
          v.time +
          "</td></tr>"
        );
      })
      .join("") +
    "</tbody></table>";
}

function renderDealers() {
  const grid = document.getElementById("dealerGrid");
  grid.innerHTML = DEALERS.map(function (d) {
    return (
      '<div class="dealer-card"><h3>' +
      d.name +
      "</h3><p>Location: " +
      d.location +
      "</p><p>Products listed: " +
      d.products +
      '</p><p>Status: <strong style="color:var(--success)">' +
      d.status +
      "</strong></p></div>"
    );
  }).join("");
}


// ---------- Secret Admin Access ----------
// Click the AgriLink logo 5 times within 2.5s to open Admin login.
var logoClickCount = 0;
var logoClickTimer = null;

function setupSecretAdminAccess() {
  // Secret admin access: click AgriLink logo 5 times quickly
  var logo = document.getElementById("brandLogo");
  if (!logo) return;
  logo.style.cursor = "default";
  logo.addEventListener("click", function () {
    logoClickCount += 1;
    if (logoClickTimer) clearTimeout(logoClickTimer);
    logoClickTimer = setTimeout(function () {
      logoClickCount = 0;
    }, 2500);
    if (logoClickCount >= 5) {
      logoClickCount = 0;
      showAdminLogin();
      toast("Admin access unlocked", "info");
    }
  });
}


// ---------- Init ----------
document.addEventListener("DOMContentLoaded", function () {
  showFarmerLogin();
  setupSecretAdminAccess();

  // Bind nav links safely
  document.querySelectorAll(".nav-item").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const page = link.getAttribute("data-page");
      if (page) navigate(page);
    });
  });

  const saved = localStorage.getItem("al_user");
  if (saved) {
    try {
      currentUser = JSON.parse(saved);
      if (currentUser && currentUser.role) showApp();
    } catch (e) {
      localStorage.removeItem("al_user");
    }
  }
});
