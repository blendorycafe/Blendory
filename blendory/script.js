verifyLogin();
async function verifyLogin() {
  const savedUser = localStorage.getItem("blendoryUser");
  if (savedUser) return;

  if (typeof supabaseClient !== "undefined") {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (session && session.user) {
      localStorage.setItem("blendoryUser", JSON.stringify({
        id: session.user.id,
        name: session.user.user_metadata?.full_name || session.user.email.split("@")[0],
        contact: session.user.email,
        loggedIn: true,
        guest: false
      }));
      return;
    }
  }

  window.location.replace("login.html");
}
const menuData = [
  // Fuel Bowls
  {
    name: "Vegan Green Bowl",
    category: "Fuel Bowls",
    macros: { kcal: 480, protein: "20g", carbs: "50g", fat: "18g" },
    price: 289,
    image: "assets/vegan-green-bowl.png"
  },
  {
    name: "Tandoori Chicken Bowl",
    category: "Fuel Bowls",
    macros: { kcal: 460, protein: "41g", carbs: "44g", fat: "12g" },
    price: 299,
    image: "assets/Tandoori-chicken-bowl.webp"
  },
  {
    name: "Paneer Quinoa Bowl",
    category: "Fuel Bowls",
    macros: { kcal: 470, protein: "30g", carbs: "38g", fat: "20g" },
    price: 249,
    image: "assets/paneer-quinoa-bowl.png"
  },
  {
    name: "Chicken Power Bowl",
    category: "Fuel Bowls",
    macros: { kcal: 450, protein: "42g", carbs: "42g", fat: "12g" },
    price: 259,
    image: "assets/Chicken-Power-Bowl.png"
  },

  // Smoothie Bowls
  {
    name: "Pitaya Protein Bowl",
    category: "Smoothie Bowls",
    macros: { kcal: 410, protein: "25g", carbs: "52g", fat: "9g" },
    price: 339,
    image: "assets/Pitaya-Protein-Bowl.png"
  },
  {
    name: "Chocolate Crunch Bowl",
    category: "Smoothie Bowls",
    macros: { kcal: 450, protein: "30g", carbs: "48g", fat: "14g" },
    price: 329,
    image: "assets/Chocolate-Crunch-Bowl.webp"
  },

  // Shakes
  {
    name: "PB Athlete Fuel",
    category: "Shakes",
    macros: { kcal: 346, protein: "32g", carbs: "22g", fat: "16g" },
    originalPrice: 249,
    price: 229,
    onSale: true,
    image: "assets/PB-Athlete-Fuel.webp"
  },
  {
    name: "Dark Cacao Power",
    category: "Shakes",
    macros: { kcal: 270, protein: "27g", carbs: "33g", fat: "6g" },
    originalPrice: 259,
    price: 239,
    onSale: true,
    image: "assets/Dark-Cacao-Power.png"
  },
  {
    name: "Berry Antiox Glow",
    category: "Shakes",
    macros: { kcal: 346, protein: "32g", carbs: "22g", fat: "16g" },
    price: 239,
    image: "assets/Berry-Antiox-Glow.png"
  },

  // Wraps
  {
    name: "Tandoori Chicken Lean Wrap",
    category: "Wraps",
    macros: { kcal: 420, protein: "38g", carbs: "34g", fat: "14g" },
    price: 279,
    image: "assets/Tandoori-Chicken-Lean-Wrap.webp"
  },
  {
    name: "Paneer Power Wrap",
    category: "Wraps",
    macros: { kcal: 460, protein: "30g", carbs: "32g", fat: "22g" },
    price: 229,
    image: "assets/Paneer-Power-Wrap.webp"
  },
  {
    name: "Grilled Chicken Wrap",
    category: "Wraps",
    macros: { kcal: 420, protein: "38g", carbs: "34g", fat: "14g" },
    price: 249,
    image: "assets/grilled-chicken-wrap.webp"
  },
  {
    name: "Green Machine Wrap",
    category: "Wraps",
    macros: { kcal: 430, protein: "18g", carbs: "48g", fat: "16g" },
    price: 249,
    image: "assets/Green-seasoned-chickpeas-wrap.webp"
  },

  // Combo Meals
  {
    name: "POWER PAIR COMBO / Any Wrap + Any Protein Shake",
    category: "Combo Meals",
    macros: null,
    price: 499,
    image: "assets/POWER_PAIR_COMBO1.webp"
  },
  {
    name: "MUSCLE MEAL COMBO / Any Protein Fuel Bowl + Any Protein Shake",
    category: "Combo Meals",
    macros: null,
    originalPrice: 599,
    price: 549,
    onSale: true,
    image: "assets/MUSCLE_MEAL_COMBO1.webp"
  },
  {
    name: "FIT BOWL COMBO / Any Smoothie Bowl + Any Protein Shake",
    category: "Combo Meals",
    macros: null,
    price: 599,
    image: "assets/FIT_BOWL_COMBO1.webp"
  }
];
localStorage.setItem("blendoryCatalog", JSON.stringify(menuData));
const popularRow = document.getElementById("popular-row");
const specialRow = document.getElementById("special-row");
const gridTitle = document.getElementById("grid-title");
const searchInput = document.getElementById("search-input");
const catChips = document.querySelectorAll(".cat-chip");
const bannerTrack = document.getElementById("banner-track");
const bannerDots = document.querySelectorAll(".dot");

const sideBtn = document.getElementById("menu-drawer-btn");
const sideDrawer = document.getElementById("side-drawer");
const sideOverlay = document.getElementById("side-overlay");
const sideClose = document.getElementById("side-close");

const cartToggle = document.getElementById("cart-toggle");
const navCartBtn = document.getElementById("nav-cart-btn");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const cartClose = document.getElementById("cart-close");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartSubtotalEl = document.getElementById("cart-subtotal");

const checkoutBtn = document.getElementById("checkout-btn");
const modalOverlay = document.getElementById("checkout-modal-overlay");
const checkoutModal = document.getElementById("checkout-modal");
const modalClose = document.getElementById("modal-close");
const checkoutForm = document.getElementById("checkout-form");
const modalTotalEl = document.getElementById("modal-total");
const orderConfirmation = document.getElementById("order-confirmation");
const confirmOrderIdEl = document.getElementById("confirm-order-id");
const confirmDoneBtn = document.getElementById("confirm-done-btn");

let cart = JSON.parse(localStorage.getItem("blendoryCart") || "[]");
let activeCategory = "All";

function buildCardHTML(item) {
  const safeName = item.name.replace(/'/g, "\\'");
  const hasCutPrice = Number(item.originalPrice) > Number(item.price);
  return `
    <article class="item-card" onclick="openProductDetail('${safeName}')">
      <div class="card-thumb">
        ${item.onSale || hasCutPrice ? `<span class="mini-sale">Sale</span>` : ""}
        ${item.image ? `<img src="${item.image}" alt="${item.name}" class="card-img" loading="lazy">` : `<span>Photo</span>`}
      </div>
      <h4>${item.name}</h4>
      <span class="macro-pill">${item.macros ? `${item.macros.kcal} kcal &bull; ${item.macros.protein} P` : "Combo Meal"}</span>
      <div class="item-footer">
        <div>
          ${hasCutPrice ? `<span class="old-price">₹${item.originalPrice}</span>` : ""}
          <span class="price">₹${item.price}</span>
        </div>
        <button class="add-pill" type="button" onclick="event.stopPropagation(); addToCartByName('${safeName}')">Add</button>
      </div>
    </article>
  `;
}

function renderSections() {
  const markedPopular = menuData.filter(i => i.isPopular);
  const popular = markedPopular.length ? markedPopular : menuData.slice(0, 6);
  const specials = menuData.filter(i => i.onSale || i.category === "Combo Meals");

  popularRow.innerHTML = popular.map(buildCardHTML).join("");
  if (specialRow) {
    specialRow.innerHTML = specials.map(buildCardHTML).join("");
  }
  renderGrid();
}

const catViewSection = document.getElementById("category-view-section");
const catViewTitle = document.getElementById("cat-view-title");
const catBackBtn = document.getElementById("cat-back-btn");
const menuGrid = document.getElementById("menu-grid");

let currentView = "home"; // "home" | "category" | "search"

function setSectionVisibility(selector, show) {
  const el = document.querySelector(selector);
  const block = el?.closest(".section-block") || el;
  if (block) block.style.display = show ? "" : "none";
}

function toggleHomeSections(show) {
  setSectionVisibility(".banner-section", show);
  setSectionVisibility("#category-row", show);
  setSectionVisibility("#popular-row", show);
  setSectionVisibility("#nutrition-section", show);
  setSectionVisibility("#special-row", show);
  setSectionVisibility("#brand-intro-section", show);
}
function openHomeView() {
  currentView = "home";
  activeCategory = "All";
  searchInput.value = "";
  toggleHomeSections(true);
  catViewSection.style.display = "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openCategoryView(categoryName) {
  currentView = "category";
  activeCategory = categoryName;
  searchInput.value = "";
  toggleHomeSections(false);
  catViewSection.style.display = "block";
  catViewTitle.textContent = categoryName;

  const filtered = menuData.filter(item => item.category === categoryName);
  menuGrid.innerHTML = filtered.length
    ? filtered.map(buildCardHTML).join("")
    : `<p style="color:#5a695b; grid-column:1/-1; text-align:center; padding:2rem 0;">No items in ${categoryName} yet.</p>`;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderGrid() {
  const query = searchInput.value.trim().toLowerCase();

  // If not searching, keep homepage clean (hide All Items grid)
  if (query.length === 0) {
    if (currentView === "search" || currentView === "home") {
      toggleHomeSections(true);
      catViewSection.style.display = "none";
      currentView = "home";
    }
    return;
  }

  currentView = "search";
  toggleHomeSections(false);
  catViewSection.style.display = "block";

  const filtered = menuData.filter(item =>
    item.name.toLowerCase().includes(query) ||
    item.category.toLowerCase().includes(query)
  );

  catViewTitle.textContent = `Results for "${searchInput.value.trim()}" (${filtered.length})`;
  menuGrid.innerHTML = filtered.length
    ? filtered.map(buildCardHTML).join("")
    : `<p style="color:#5a695b; grid-column:1/-1; text-align:center; padding:2rem 0;">No items found for "${searchInput.value.trim()}".</p>`;
}

// Make every existing category chip inside #category-row open its dedicated page
document.querySelectorAll("#category-row .cat-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    const catName = chip.dataset.category || chip.textContent.trim();
    if (catName === "All") openHomeView();
    else openCategoryView(catName);
  });
});

if (catBackBtn) catBackBtn.addEventListener("click", openHomeView);

searchInput.addEventListener("input", renderGrid);

function selectCategoryFromDrawer(category) {
  activeCategory = category;
  catChips.forEach(c => c.classList.toggle("active", c.dataset.category === category));
  renderGrid();
  sideDrawer.classList.remove("open");
  sideOverlay.classList.remove("open");
  document.getElementById("all-items-section").scrollIntoView({ behavior: "smooth" });
}

// Banner carousel dots
bannerTrack.addEventListener("scroll", () => {
  const index = Math.round(bannerTrack.scrollLeft / bannerTrack.clientWidth);
  bannerDots.forEach((d, i) => d.classList.toggle("active", i === index));
});

bannerDots.forEach(dot => {
  dot.addEventListener("click", () => {
    bannerTrack.scrollTo({
      left: Number(dot.dataset.index) * bannerTrack.clientWidth,
      behavior: "smooth"
    });
  });
});

// Side menu open/close
sideBtn.addEventListener("click", () => {
  sideDrawer.classList.add("open");
  sideOverlay.classList.add("open");
});
[sideClose, sideOverlay].forEach(el => el.addEventListener("click", () => {
  sideDrawer.classList.remove("open");
  sideOverlay.classList.remove("open");
}));

// Cart logic
function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

function addToCartByName(name) {
  const product = menuData.find(item => item.name === name);
  if (!product) return;
  const existing = cart.find(item => item.name === name);
  if (existing) existing.qty += 1;
  else cart.push({ name: product.name, price: product.price, qty: 1 });
  updateCartUI();
  openCart();
  localStorage.setItem("blendoryCart", JSON.stringify(cart));
}

function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  cartCountEl.textContent = totalQty;
  cartSubtotalEl.textContent = `₹${subtotal}`;
  cartItemsEl.innerHTML = cart.length
    ? cart.map((item, idx) => `
      <div class="cart-item">
        <div>
          <strong style="font-size:0.86rem;">${item.name}</strong>
          <div style="font-size:0.8rem; color:#5a695b;">₹${item.price * item.qty}</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" type="button" onclick="changeQty(${idx}, -1)">-</button>
          <strong>${item.qty}</strong>
          <button class="qty-btn" type="button" onclick="changeQty(${idx}, 1)">+</button>
        </div>
      </div>`).join("")
    : `<p style="color:#5a695b; text-align:center; margin-top:2rem;">Your cart is empty.</p>`;
  localStorage.setItem("blendoryCart", JSON.stringify(cart));
}

[cartToggle, navCartBtn].forEach(el => el.addEventListener("click", openCart));
[cartClose, cartOverlay].forEach(el => el.addEventListener("click", closeCart));

function isBlendoryOpen() {
  const istTime = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
  );
  const hour = istTime.getHours(); // 0–23
  return hour >= 11 || hour < 2; // Open 11:00 AM – 1:59 AM, closed 2:00 AM – 10:59 AM
}

// Checkout redirect
checkoutBtn?.addEventListener("click", () => {
  if (!cart.length) return;
  if (!isBlendoryOpen()) {
    alert("Blendory is currently closed. We accept orders between 11:00 AM and 2:00 AM.");
    return;
  }
  window.location.href = "checkout.html";
});

const productOverlay = document.getElementById("product-overlay");
const productSheet = document.getElementById("product-sheet");
const pdClose = document.getElementById("pd-close");
const pdSaleBadge = document.getElementById("pd-sale-badge");
const pdCategory = document.getElementById("pd-category");
const pdTitle = document.getElementById("pd-title");
const pdDesc = document.getElementById("pd-desc");
const pdMacros = document.getElementById("pd-macros");
const pdOldPrice = document.getElementById("pd-old-price");
const pdPrice = document.getElementById("pd-price");
const pdQtyMinus = document.getElementById("pd-qty-minus");
const pdQtyPlus = document.getElementById("pd-qty-plus");
const pdQtyVal = document.getElementById("pd-qty-val");
const pdAddBtn = document.getElementById("pd-add-btn");

let selectedProduct = null;
let selectedQty = 1;
let availableAddons = [];

async function loadSheetAddons() {
  if (typeof supabaseClient === "undefined") return;
  const { data } = await supabaseClient
    .from("product_addons")
    .select("*")
    .eq("in_stock", true);
  if (Array.isArray(data)) availableAddons = data;
}
loadSheetAddons();

function escapeAddonHtml(v = "") {
  return String(v)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function matchesAddonTargets(addon, productName) {
  if (!addon.target_product) return true;
  const targets = String(addon.target_product)
    .split(",")
    .map(s => s.trim().toLowerCase())
    .filter(Boolean);
  if (!targets.length) return true;
  return targets.includes(String(productName || "").trim().toLowerCase());
}

function getAddonGroupMeta(addonsInGroup) {
  const isRequired = addonsInGroup.some(
    (a) => String(a?.selection_type || "").trim().toLowerCase() === "required"
  );
  const maxSelect = Math.max(0, ...addonsInGroup.map((a) => Number(a?.max_select || 0)));
  return { isRequired, maxSelect };
}

function getSelectedSheetAddons() {
  const inputs = Array.from(document.querySelectorAll(".pd-addon-input:checked"));
  const missingRequiredGroups = [];

  document.querySelectorAll(".pd-addon-group[data-required='true']").forEach((grp) => {
    if (!grp.querySelector(".pd-addon-input:checked")) {
      missingRequiredGroups.push(grp.dataset.groupTitle || "Required option");
    }
  });

  return {
    names: inputs.map(el => el.dataset.name),
    sum: inputs.reduce((acc, el) => acc + Number(el.dataset.price || 0), 0),
    missingRequiredGroups
  };
}

function renderProductAddons(item) {
  const pdAddonsEl = document.getElementById("pd-addons");
  if (!pdAddonsEl) return;

  const list = availableAddons
    .filter((a) => {
      const hasSpecificTargets = Boolean(String(a.target_product || "").trim());
      const matchesCat =
        hasSpecificTargets ||
        !a.category ||
        a.category === "All" ||
        a.category === item.category;
      return matchesCat && matchesAddonTargets(a, item.name);
    })
    .sort((a, b) => (Number(a.sort_order || 0) - Number(b.sort_order || 0)));

  if (!list.length) {
    pdAddonsEl.innerHTML = "";
    return;
  }

  const groups = new Map();
  list.forEach((addon) => {
    const title = (addon.group_title || "Add-ons").trim();
    if (!groups.has(title)) groups.set(title, []);
    groups.get(title).push(addon);
  });

  let html = `<div class="pd-addon-groups">`;
  let groupIdx = 0;

  groups.forEach((items, groupTitle) => {
    groupIdx += 1;
    const { isRequired, maxSelect } = getAddonGroupMeta(items);
    const inputType = isRequired || maxSelect === 1 ? "radio" : "checkbox";
    const radioGroupName = `pd-group-${groupIdx}`;
    const hintText = isRequired
      ? "Select 1 required option"
      : maxSelect > 0
        ? `You can choose up to ${maxSelect} options`
        : "Select any extras you want";

    html += `
      <div class="pd-addon-group" data-required="${isRequired}" data-max="${maxSelect}" data-group-title="${escapeAddonHtml(groupTitle)}">
        <div class="pd-addon-group-head">
          <h4 class="pd-addon-group-title">${escapeAddonHtml(groupTitle)}</h4>
          <span class="pd-addon-badge ${isRequired ? "is-required" : "is-optional"}">${isRequired ? "Required" : "Optional"}</span>
        </div>
        <p class="pd-addon-sub">${escapeAddonHtml(hintText)}</p>
        <div class="pd-addon-list">
    `;

    items.forEach((a) => {
      const price = Number(a.price || 0);
      const safeName = escapeAddonHtml(a.name);
      const dietBadge =
        a.is_veg === true
          ? `<span class="diet-dot veg" aria-label="Veg"></span>`
          : a.is_veg === false
            ? `<span class="diet-dot nonveg" aria-label="Non-veg"></span>`
            : "";

      html += `
        <label class="pd-addon-row">
          <span class="pd-addon-left">
            ${dietBadge}
            <span>${safeName}</span>
          </span>
          <span class="pd-addon-right">
            <span>${price > 0 ? `+₹${price}` : "Free"}</span>
            <input
              type="${inputType}"
              name="${inputType === "radio" ? radioGroupName : `addon-${groupIdx}`}"
              class="pd-addon-input"
              data-name="${safeName}"
              data-price="${price}"
            />
          </span>
        </label>
      `;
    });

    html += `</div></div>`;
  });

  html += `</div>`;
  pdAddonsEl.innerHTML = html;

  pdAddonsEl.querySelectorAll(".pd-addon-group").forEach((groupEl) => {
    const maxSelect = Number(groupEl.dataset.max || 0);
    const inputs = Array.from(groupEl.querySelectorAll(".pd-addon-input"));

    inputs.forEach((input) => {
      input.addEventListener("change", () => {
        if (input.type === "checkbox" && maxSelect > 0) {
          const checked = inputs.filter(el => el.checked);
          if (checked.length > maxSelect) {
            input.checked = false;
            alert(`You can choose up to ${maxSelect} options in ${groupEl.dataset.groupTitle}.`);
            return;
          }
        }
        updateProductSheetQty();
      });
    });
  });
}

async function openProductDetail(name) {
  await loadSheetAddons();
  const item = menuData.find(i => i.name === name);
  if (!item) return;

  selectedProduct = item;
  selectedQty = 1;

  const hasCutPrice = Number(item.originalPrice) > Number(item.price);
  const showSale = Boolean(item.onSale || hasCutPrice);

  pdCategory.textContent = item.category;
  pdTitle.textContent = item.name;
  const pdPhoto = document.querySelector(".pd-photo");
  pdPhoto.innerHTML = `
    ${showSale ? `<span id="pd-sale-badge" class="mini-sale">Sale</span>` : `<span id="pd-sale-badge" class="mini-sale" hidden>Sale</span>`}
    ${item.image ? `<img src="${item.image}" alt="${item.name}" class="pd-img">` : `<span>Product Photo</span>`}
  `;
  const sheetSaleBadge = document.getElementById("pd-sale-badge");
  if (sheetSaleBadge) sheetSaleBadge.hidden = !showSale;

  pdDesc.textContent = item.description || (
    item.category === "Combo Meals"
      ? "A value-packed Blendory combo crafted fresh to order. Perfect for post-workout recovery or a complete meal."
      : `Freshly prepared ${item.category.toLowerCase().slice(0, -1)} made with quality ingredients and balanced nutrition.`
  );

  if (item.macros) {
    pdMacros.style.display = "grid";
    pdMacros.innerHTML = `
      <div class="macro-box"><strong>${item.macros.kcal}</strong><span>kcal</span></div>
      <div class="macro-box"><strong>${item.macros.protein}</strong><span>Protein</span></div>
      <div class="macro-box"><strong>${item.macros.carbs}</strong><span>Carbs</span></div>
      <div class="macro-box"><strong>${item.macros.fat}</strong><span>Fat</span></div>
    `;
  } else {
    pdMacros.style.display = "none";
    pdMacros.innerHTML = "";
  }

  if (hasCutPrice) {
    pdOldPrice.hidden = false;
    pdOldPrice.textContent = `₹${item.originalPrice}`;
  } else {
    pdOldPrice.hidden = true;
  }

  pdPrice.textContent = `₹${item.price}`;
  renderProductAddons(item);
  updateProductSheetQty();

  productOverlay.classList.add("open");
  productSheet.classList.add("open");
}

function closeProductDetail() {
  productOverlay.classList.remove("open");
  productSheet.classList.remove("open");
}

function updateProductSheetQty() {
  if (!selectedProduct) return;
  pdQtyVal.textContent = selectedQty;
  const { sum: addonSum } = getSelectedSheetAddons();
  pdAddBtn.textContent = `Add to Cart • ₹${(selectedProduct.price + addonSum) * selectedQty}`;
}

pdQtyMinus.addEventListener("click", () => {
  if (selectedQty > 1) {
    selectedQty -= 1;
    updateProductSheetQty();
  }
});

pdQtyPlus.addEventListener("click", () => {
  selectedQty += 1;
  updateProductSheetQty();
});

pdAddBtn.addEventListener("click", () => {
  if (!selectedProduct) return;
  const { names, sum: addonSum, missingRequiredGroups } = getSelectedSheetAddons();
  if (missingRequiredGroups.length) {
    alert(`Please select: ${missingRequiredGroups.join(", ")}`);
    return;
  }

  const unitPrice = Number(selectedProduct.price || 0) + addonSum;
  const finalName = names.length
    ? `${selectedProduct.name} (+ ${names.join(", ")})`
    : selectedProduct.name;

  const existing = cart.find(i => i.name === finalName);
  if (existing) existing.qty += selectedQty;
  else cart.push({ name: finalName, price: unitPrice, qty: selectedQty });

  updateCartUI();
  closeProductDetail();
  openCart();
});

[pdClose, productOverlay].forEach(el => el.addEventListener("click", closeProductDetail));

// =========================================
// ACCOUNT & MEMBERSHIP PAGE (Swap userData with Supabase later)
// =========================================
const accountBtn = document.getElementById("account-btn");
const accountOverlay = document.getElementById("account-overlay");
const accountPanel = document.getElementById("account-panel");
const accountClose = document.getElementById("account-close");
const membershipCard = document.getElementById("membership-card");
const accOrdersList = document.getElementById("acc-orders-list");
const toggleMemberDemo = document.getElementById("toggle-member-demo");

let userData = {
  name: "Daksh Mistry",
  initials: "DM",
  phone: "+91 98765 43210",
  email: "daksh@example.com",
  address: "Gokul Township, Virar West, Maharashtra 401303",
  hasMembership: true,
  membership: {
    planName: "Daily Fuel Plan",
    status: "Active", // Active | Paused | Expired
    mealsLeft: 12,
    mealsTotal: 20,
    startedOn: "01 Dec 2026",
    renewsOn: "31 Dec 2026",
  },
  orders: [
    {
      id: "BLD-482910",
      date: "22 Dec 2026",
      status: "Delivered",
      summary: "1x Tandoori Chicken Bowl, 1x PB Athlete Fuel",
      total: 528,
    },
    {
      id: "BLD-471044",
      date: "18 Dec 2026",
      status: "Delivered",
      summary: "1x Paneer Power Wrap",
      total: 229,
    },
  ],
};

function renderAccount() {
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val ?? "";
  };

  setText("acc-avatar", userData.initials);
  setText("acc-name", userData.name);
  setText("acc-phone", userData.phone);
  setText("acc-email", userData.email);
  setText("acc-address", userData.address);

  if (membershipCard) {
    if (userData.hasMembership && userData.membership) {
      const m = userData.membership;
      const pct = Math.round((m.mealsLeft / m.mealsTotal) * 100);
      const statusClass =
        m.status === "Active" ? "status-active" :
        m.status === "Paused" ? "status-paused" : "status-expired";

      membershipCard.innerHTML = `
        <div class="member-top">
          <span class="muted-small" style="font-weight:700; text-transform:uppercase; letter-spacing:0.04em;">Membership Plan</span>
          <span class="status-pill ${statusClass}">${m.status}</span>
        </div>
        <h4 class="plan-name">${m.planName}</h4>
        <p class="plan-meta">Daily nutritious meals delivered fresh to your door.</p>

        <div class="progress-wrap">
          <div class="progress-labels">
            <span>${m.mealsLeft} of ${m.mealsTotal} meals left</span>
            <span>${pct}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
        </div>

        <div class="member-dates">
          <span>Started: <strong>${m.startedOn}</strong></span>
          <span>Renews: <strong>${m.renewsOn}</strong></span>
        </div>

        <div class="member-actions">
          <button class="outline-pill-sm" type="button" onclick="togglePausePlan()">
            ${m.status === "Paused" ? "Resume Plan" : "Pause Plan"}
          </button>
          <button class="primary-pill-btn" type="button" style="padding:0.65rem;" onclick="alert('Renew flow connects to Razorpay')">
            Renew / Upgrade
          </button>
        </div>
      `;
    } else {
      membershipCard.innerHTML = `
        <div class="member-top">
          <span class="muted-small" style="font-weight:700; text-transform:uppercase;">Membership Plan</span>
          <span class="status-pill status-expired">No Active Plan</span>
        </div>
        <h4 class="plan-name">Subscribe &amp; Save</h4>
        <p class="plan-meta">Get daily high-protein bowls, wraps, and shakes on autopilot with member pricing.</p>
        <button class="primary-pill-btn full-w" type="button" onclick="closeAccount(); selectCategoryFromDrawer('Combo Meals');">
          Explore Meal Plans
        </button>
      `;
    }
  }

  if (accOrdersList) {
    accOrdersList.innerHTML = userData.orders.length
      ? userData.orders.map(o => `
        <div class="order-row">
          <div class="order-row-top">
            <strong>#${o.id}</strong>
            <span class="mini-pill">${o.status}</span>
          </div>
          <p class="order-items-txt">${o.summary}</p>
          <div class="order-row-bottom">
            <span class="muted-small">${o.date}</span>
            <strong>₹${o.total}</strong>
          </div>
        </div>
      `).join("")
      : `<p class="muted-small">No orders yet.</p>`;
  }
}

function togglePausePlan() {
  if (!userData.membership) return;
  userData.membership.status = userData.membership.status === "Paused" ? "Active" : "Paused";
  renderAccount();
}

function openAccount() {
  renderAccount();
  accountOverlay.classList.add("open");
  accountPanel.classList.add("open");
}

function closeAccount() {
  accountOverlay.classList.remove("open");
  accountPanel.classList.remove("open");
}

accountBtn?.addEventListener("click", openAccount);
[accountClose, accountOverlay].forEach(el => el?.addEventListener("click", closeAccount));
toggleMemberDemo?.addEventListener("click", () => {
  userData.hasMembership = !userData.hasMembership;
  renderAccount();
});
renderSections();
updateCartUI();
if (bannerTrack && bannerDots.length > 0) {
  let bannerIndex = 0;

  function goToBanner(index) {
    bannerIndex = index;
    bannerTrack.scrollTo({
      left: bannerTrack.clientWidth * bannerIndex,
      behavior: "smooth"
    });
    bannerDots.forEach((dot, i) => dot.classList.toggle("active", i === bannerIndex));
  }

  bannerDots.forEach((dot, i) => {
    dot.addEventListener("click", () => goToBanner(i));
  });

  setInterval(() => {
    const next = (bannerIndex + 1) % bannerDots.length;
    goToBanner(next);
  }, 7000);

  bannerTrack.addEventListener("scroll", () => {
    const newIndex = Math.round(bannerTrack.scrollLeft / bannerTrack.clientWidth);
    if (newIndex !== bannerIndex && newIndex >= 0 && newIndex < bannerDots.length) {
      bannerIndex = newIndex;
      bannerDots.forEach((dot, i) => dot.classList.toggle("active", i === bannerIndex));
    }
  });
}
const signOutBtn = document.getElementById("signout-btn");

if (signOutBtn) {
  signOutBtn.addEventListener("click", async () => {
    try {
      if (typeof supabaseClient !== "undefined") {
        await supabaseClient.auth.signOut({ scope: "local" });
      }
    } catch (e) {
      console.error("Sign out error:", e);
    }

    localStorage.removeItem("blendoryUser");
    localStorage.removeItem("sb-xqobpeateznfmpkcbkpj-auth-token");
    window.location.replace("login.html");
  });
}
// =========================================
// APP DOWNLOAD POPUP (After Intro & Login)
// =========================================
const appPopup = document.getElementById("app-popup-overlay");
const appPopupClose = document.getElementById("app-popup-close");
const appPopupLater = document.getElementById("app-popup-later");

function closeAppPopup() {
  if (appPopup) appPopup.style.display = "none";
  sessionStorage.setItem("blendoryAppPopupDismissed", "true");
}
function isBlendoryNativeApp() {
  const ua = (navigator.userAgent || "").toLowerCase();
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  return ua.includes("blendoryapp") || ua.includes("median") || isStandalone;
}
function showAppPopup() {
  if (!appPopup || isBlendoryNativeApp()) return;
  if (!localStorage.getItem("blendoryUser") || sessionStorage.getItem("blendoryAppPopupDismissed")) return;
  appPopup.style.display = "flex";
}

if (appPopup) {
  const triggerPopupAfterIntro = () => setTimeout(showAppPopup, 400);
  if (window.__blendoryIntroDone) {
    triggerPopupAfterIntro();
  } else {
    window.addEventListener("blendory:intro-done", triggerPopupAfterIntro, { once: true });
  }
}

if (appPopupClose) appPopupClose.addEventListener("click", closeAppPopup);
if (appPopupLater) appPopupLater.addEventListener("click", closeAppPopup);

const drawerAppBtn = document.getElementById("drawer-app-btn");
if (drawerAppBtn && appPopup) {
  drawerAppBtn.addEventListener("click", () => {
    const menuDrawer = document.getElementById("menu-drawer");
    if (menuDrawer) menuDrawer.classList.remove("open", "active");

    appPopup.style.display = "flex";
  });
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".header-link").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
});

document.querySelectorAll(".drawer-cat-link").forEach((item) => {
  item.addEventListener("click", () => {
    const targetCategory = item.getAttribute("data-category");

    const sideCloseBtn = document.getElementById("side-close");
    if (sideCloseBtn) {
      sideCloseBtn.click();
    }

    if (targetCategory === "All") {
      window.location.href = "categories.html";
      return;
    }

    const matchingChip = document.querySelector(`.cat-chip[data-category="${targetCategory}"]`);
    if (matchingChip) {
      matchingChip.click();
    }

    const categoryRow = document.getElementById("category-row");
    if (categoryRow) {
      categoryRow.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

const allCatChip = document.querySelector('.cat-chip[data-category="All"]');
if (allCatChip) {
  allCatChip.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "categories.html";
  });
}

window.addEventListener("pageshow", () => {
  cart = JSON.parse(localStorage.getItem("blendoryCart") || "[]");
  const badge = document.getElementById("cart-count");
  if (badge) {
    badge.textContent = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  }
  if (typeof renderCart === "function") {
    renderCart();
  }
});

async function syncMenuWithSupabase() {
  if (typeof supabaseClient === "undefined" || !supabaseClient) return;

  const { data: liveProducts, error } = await supabaseClient
    .from("products")
    .select("*");

  if (error || !Array.isArray(liveProducts)) return;

  if (liveProducts.length === 0) {
    menuData.length = 0;
    localStorage.setItem("blendoryCatalog", JSON.stringify([]));
    if (typeof renderSections === "function") {
      renderSections();
    }
    return;
  }

  const liveByName = new Map();
  liveProducts.forEach((p) => {
    const key = (p?.name || "").trim().toLowerCase();
    if (key) liveByName.set(key, p);
  });

  const updatedMenu = [];
  const seenKeys = new Set();

  // Keep existing menuData order, drop out-of-stock items, merge live Supabase fields
  menuData.forEach((item) => {
    const key = (item?.name || "").trim().toLowerCase();
    if (!key) return;
    const live = liveByName.get(key);

    if (live) {
      if (!live.in_stock) return;
      seenKeys.add(key);
      const nextPrice = live.price != null ? Number(live.price) : item.price;
      const nextOriginalPrice =
        live.original_price != null && Number(live.original_price) > 0
          ? Number(live.original_price)
          : item.originalPrice;

      updatedMenu.push({
        ...item,
        name: live.name || item.name,
        category: live.category || item.category,
        description:
          typeof live.description === "string" && live.description.trim()
            ? live.description.trim()
            : item.description,
        price: nextPrice,
        originalPrice: nextOriginalPrice,
        onSale: Boolean(item.onSale || (nextOriginalPrice && Number(nextOriginalPrice) > Number(nextPrice))),
        image: live.image_url || item.image,
        isPopular: Boolean(live.is_popular),
        macros: live.calories
          ? {
              kcal: live.calories,
              protein: `${live.protein_g || 0}g`,
              carbs: `${live.carbs_g || 0}g`,
              fat: `${live.fats_g || 0}g`
            }
          : item.macros
      });
    } else {
      seenKeys.add(key);
      updatedMenu.push(item);
    }
  });

  // Append any new in-stock products from Supabase
  liveProducts.forEach((p) => {
    if (!p || !p.in_stock) return;
    const key = (p.name || "").trim().toLowerCase();
    if (!key || seenKeys.has(key)) return;
    seenKeys.add(key);

    const nextPrice = Number(p.price);
    const nextOriginalPrice =
      p.original_price != null && Number(p.original_price) > 0
        ? Number(p.original_price)
        : undefined;

    updatedMenu.push({
      name: p.name,
      category: p.category,
      isPopular: Boolean(p.is_popular),
      description:
        typeof p.description === "string" && p.description.trim()
          ? p.description.trim()
          : undefined,
      macros: p.calories
        ? {
            kcal: p.calories,
            protein: `${p.protein_g || 0}g`,
            carbs: `${p.carbs_g || 0}g`,
            fat: `${p.fats_g || 0}g`
          }
        : null,
      price: nextPrice,
      originalPrice: nextOriginalPrice,
      onSale: Boolean(nextOriginalPrice && Number(nextOriginalPrice) > nextPrice),
      image: p.image_url || "assets/vegan-green-bowl.png"
    });
  });

  menuData.length = 0;
  menuData.push(...updatedMenu);
  localStorage.setItem("blendoryCatalog", JSON.stringify(menuData));

  if (typeof renderSections === "function") {
    renderSections();
  }
}

syncMenuWithSupabase();