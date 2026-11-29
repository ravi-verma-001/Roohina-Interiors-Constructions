/* ==========================================================================
   Roohina Interiors & Constructions — Product Catalog, Filtering, Quick View & Cart Logic
   ========================================================================== */

const PRODUCTS = [
  {
    id: 7,
    name: "Teakwood Sofa Sets",
    category: "seating",
    price: 14500,
    badge: "Featured",
    subtitle: "Dark Rosewood Frame & Tufted Grey Fabric",
    image: "images/product-sofa-set.jpg",
    materials: "Seasoned Solid Wood Frame, Tufted Linen-Blend Upholstery",
    dimensions: "3-Seater + 2 Lounge Armchairs",
    description:
      "Handcrafted 5-seater living room sofa set featuring sculpted dark-gloss armrests, turned pedestal legs, and deep button-tufted cushions.",
    finishes: [
      { name: "Rosewood / Ash Grey", hex: "#7D7F7A" },
      { name: "Walnut / Warm Taupe", hex: "#8B7D70" }
    ]
  },
  {
    id: 8,
    name: "Long Modular Pooja Mandir",
    category: "storage",
    price: 10000,
    priceRange: "₹10,000 – ₹15,000",
    badge: "Handcrafted",
    subtitle: "Backlit White Finish with Storage",
    image: "images/product-pooja-mandir.jpg",
    materials: "Engineered Hardwood, Warm LED Backlit Acrylic Panel",
    dimensions: "W 105 × D 45 × H 185 cm",
    description:
      "Architectural home temple unit with intricate jaali archwork, warm backlit Ganesha motif, display side shelves, and lower drawer & cabinet storage.",
    finishes: [
      { name: "Matte Ivory White", hex: "#EFEFEF" },
      { name: "Warm Teak & White", hex: "#C8A986" }
    ]
  },
  {
    id: 9,
    name: "Solid Wood Box Bed",
    category: "bedroom",
    price: 15000,
    priceRange: "₹15,000 – ₹20,000",
    badge: "New Arrival",
    subtitle: "Hydraulic Storage & Geometric Headboard",
    image: "images/product-storage-bed.jpg",
    materials: "18mm Commercial Ply, Velvet-Touch Cushioning",
    dimensions: "King: 183 × 198 cm (6 × 6.5 ft)",
    description:
      "Contemporary box-storage bed with a color-blocked cushioned headboard and matching footboard, engineered with heavy-duty dual-compartment storage.",
    finishes: [
      { name: "Forest, Ochre & Cream", hex: "#2F4B3C" },
      { name: "Charcoal & Walnut", hex: "#3B3835" }
    ]
  },
  {
    id: 10,
    name: "Arched Rosewood Dressing Table",
    category: "bedroom",
    price: 540,
    badge: "Popular",
    subtitle: "Full-Length Arched Mirror & Drawer Storage",
    image: "images/product-dressing-table.jpg",
    materials: "Solid Wood Frame, Beveled Mirror Glass",
    dimensions: "W 82 × D 40 × H 190 cm",
    description:
      "Tall dark-gloss dressing unit featuring a dual-door arched mirror cabinet, open cosmetic ledge, two smooth-glide drawers, and a lower storage compartment.",
    finishes: [
      { name: "Dark Rosewood Gloss", hex: "#3A231C" },
      { name: "Natural Teak", hex: "#9E6B43" }
    ]
  },
  {
    id: 11,
    name: "Aurelia Channel-Tufted Bed",
    category: "bedroom",
    price: 1850,
    badge: "Signature",
    subtitle: "Espresso Velvet & Brushed Brass Inlay",
    image: "images/product-velvet-bed.jpg",
    materials: "Seasoned Hardwood Frame, Plush Velvet, Stainless Brass Trim",
    dimensions: "King: 183 × 198 cm (6 × 6.5 ft)",
    description:
      "Statement king-size platform bed featuring a tall vertical channel-tufted headboard accented with a horizontal brushed brass strip and deep upholstered rails.",
    finishes: [
      { name: "Espresso Velvet / Brass", hex: "#4A2E22" },
      { name: "Warm Taupe / Brass", hex: "#8B7D70" }
    ]
  },
  {
    id: 1,
    name: "Aalto Lounge Chair",
    category: "seating",
    price: 1280,
    badge: "Bestseller",
    subtitle: "Solid White Oak & Cream Bouclé",
    image: "images/product-lounge-chair.jpg",
    materials: "FSC European White Oak, Wool Bouclé",
    dimensions: "W 74 × D 78 × H 72 cm",
    description:
      "A low-slung lounge chair uniting gently steam-bent oak armrests with deep, supportive cushions upholstered in Belgian wool bouclé.",
    finishes: [
      { name: "Natural Oak / Ivory", hex: "#E5DEC9" },
      { name: "Smoked Oak / Sand", hex: "#9E8A74" },
      { name: "Walnut / Charcoal", hex: "#463F3A" }
    ]
  },
  {
    id: 2,
    name: "Kanso Dining Table",
    category: "tables",
    price: 2150,
    badge: "New Arrival",
    subtitle: "Hand-Oiled Solid Walnut",
    image: "images/product-dining-table.jpg",
    materials: "Solid American Black Walnut, Hardwax Oil",
    dimensions: "L 220 × W 95 × H 75 cm",
    description:
      "An architectural dining table with chamfered edges and turned cylindrical legs that comfortably seats eight guests.",
    finishes: [
      { name: "Oiled Walnut", hex: "#5C4033" },
      { name: "White Oak", hex: "#C8AE8C" }
    ]
  },
  {
    id: 3,
    name: "Soraia Linen Sofa",
    category: "seating",
    price: 2450,
    badge: "Signature",
    subtitle: "Three-Seater Belgian Linen",
    image: "images/product-linen-sofa.jpg",
    materials: "Kiln-Dried Oak Plinth, 100% Belgian Linen",
    dimensions: "W 230 × D 96 × H 74 cm",
    description:
      "Generously proportioned low-profile seating with removable feather-wrapped cushions resting on a recessed solid oak plinth.",
    finishes: [
      { name: "Oatmeal Linen", hex: "#D9D0C1" },
      { name: "Warm Clay", hex: "#A67B60" },
      { name: "Slate Linen", hex: "#6B6B68" }
    ]
  },
  {
    id: 4,
    name: "Vesper Pendant Lamp",
    category: "lighting",
    price: 420,
    badge: null,
    subtitle: "Brushed Brass & Opal Glass",
    image: "images/product-pendant-lamp.jpg",
    materials: "Unlacquered Brass, Mouth-Blown Opal Glass",
    dimensions: "Ø 36 × H 28 cm (2m cord)",
    description:
      "A sculptural suspension light that casts a warm, glare-free ambient glow over dining tables and reading corners.",
    finishes: [
      { name: "Brushed Brass", hex: "#C5A059" },
      { name: "Aged Bronze", hex: "#4A3E35" }
    ]
  },
  {
    id: 5,
    name: "Tadao Fluted Credenza",
    category: "storage",
    price: 1890,
    badge: "Limited Run",
    subtitle: "Fluted Solid Oak & Brass",
    image: "images/product-credenza.jpg",
    materials: "Quarter-Sawn White Oak, Solid Brass Hardware",
    dimensions: "W 180 × D 45 × H 76 cm",
    description:
      "Precision-milled vertical fluting conceals soft-close doors, adjustable shelving, and integrated cable routing.",
    finishes: [
      { name: "Natural White Oak", hex: "#C9B08E" },
      { name: "Ebonized Ash", hex: "#2A2623" }
    ]
  },
  {
    id: 6,
    name: "Monolith Travertine Table",
    category: "tables",
    price: 980,
    badge: "Bestseller",
    subtitle: "Honed Italian Travertine",
    image: "images/product-coffee-table.jpg",
    materials: "Solid Roman Travertine, Matte Sealer",
    dimensions: "Ø 95 × H 34 cm",
    description:
      "Carved from two solid blocks of porous Roman travertine, celebrating natural mineral striations and organic weight.",
    finishes: [
      { name: "Ivory Travertine", hex: "#E6DFD3" },
      { name: "Silver Travertine", hex: "#B5AFA6" }
    ]
  }
];

// State
let activeCategory = "all";
let searchQuery = "";
let sortBy = "featured";
let selectedFinishByProduct = {};
let cart = JSON.parse(localStorage.getItem("roohina_interiors_cart") || "[]");
let activeModalProductId = null;

// Initialize default selected finishes
PRODUCTS.forEach((p) => {
  selectedFinishByProduct[p.id] = p.finishes[0].name;
});

// DOM Elements
const productsGrid = document.getElementById("productsGrid");
const emptyState = document.getElementById("emptyState");
const filterPills = document.querySelectorAll(".filter-pill");
const sortSelect = document.getElementById("sortSelect");
const searchToggleBtn = document.getElementById("searchToggleBtn");
const searchDrawer = document.getElementById("searchDrawer");
const searchCloseBtn = document.getElementById("searchCloseBtn");
const productSearchInput = document.getElementById("productSearchInput");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

// Modal DOM
const modalBackdrop = document.getElementById("productModalBackdrop");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalImg = document.getElementById("modalImg");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalDesc = document.getElementById("modalDesc");
const modalMaterials = document.getElementById("modalMaterials");
const modalDimensions = document.getElementById("modalDimensions");
const modalFinishName = document.getElementById("modalFinishName");
const modalSwatches = document.getElementById("modalSwatches");
const modalAddToCartBtn = document.getElementById("modalAddToCartBtn");

// Cart DOM
const cartOpenBtn = document.getElementById("cartOpenBtn");
const cartCloseBtn = document.getElementById("cartCloseBtn");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartDrawer = document.getElementById("cartDrawer");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const drawerCountEl = document.getElementById("drawerCount");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartFooter = document.getElementById("cartFooter");
const checkoutBtn = document.getElementById("checkoutBtn");

// Mobile Menu DOM
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNavOverlay = document.getElementById("mobileNavOverlay");

// Newsletter & Toast
const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterFeedback = document.getElementById("newsletterFeedback");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2600);
}

/* ==========================================================================
   Render Products
   ========================================================================== */
function getFilteredProducts() {
  let list = PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.subtitle.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.materials.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  if (sortBy === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  }

  return list;
}

function renderProducts() {
  const list = getFilteredProducts();
  productsGrid.innerHTML = "";

  if (list.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  list.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.style.transitionDelay = `${index * 45}ms`;

    const selectedFinish = selectedFinishByProduct[product.id];
    const swatchesHtml = product.finishes
      .map(
        (f) => `
        <button
          class="swatch-dot ${f.name === selectedFinish ? "active" : ""}"
          style="background-color: ${f.hex}"
          title="${f.name}"
          aria-label="Select ${f.name} finish"
          data-product-id="${product.id}"
          data-finish="${f.name}"
        ></button>
      `
      )
      .join("");

    card.innerHTML = `
      <div class="product-media" data-quick-view="${product.id}">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <div class="product-quick-actions">
          <button class="quick-btn quick-btn-view" data-quick-view="${product.id}">Quick View</button>
          <button class="quick-btn quick-btn-add" data-add-cart="${product.id}">Add to Bag</button>
        </div>
      </div>
      <div class="product-meta-top">
        <h3 class="product-title" data-quick-view="${product.id}">${product.name}</h3>
        <span class="product-price">${product.priceRange || formatPrice(product.price)}</span>
      </div>
      <p class="product-subtitle">${product.subtitle}</p>
      <div class="product-swatches">${swatchesHtml}</div>
    `;

    productsGrid.appendChild(card);

    requestAnimationFrame(() => {
      card.classList.add("visible");
    });
  });
}

/* ==========================================================================
   Quick View Modal
   ========================================================================== */
function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === Number(productId));
  if (!product) return;

  activeModalProductId = product.id;
  modalImg.src = product.image;
  modalImg.alt = product.name;
  modalCategory.textContent = product.category;
  modalTitle.textContent = product.name;
  modalPrice.textContent = product.priceRange || formatPrice(product.price);
  modalDesc.textContent = product.description;
  modalMaterials.textContent = product.materials;
  modalDimensions.textContent = product.dimensions;

  renderModalSwatches(product);
  modalBackdrop.classList.add("open");
  modalBackdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function renderModalSwatches(product) {
  const activeFinish = selectedFinishByProduct[product.id];
  modalFinishName.textContent = activeFinish;

  modalSwatches.innerHTML = product.finishes
    .map(
      (f) => `
      <button
        class="swatch-dot ${f.name === activeFinish ? "active" : ""}"
        style="background-color: ${f.hex}; width: 24px; height: 24px;"
        title="${f.name}"
        aria-label="Select ${f.name}"
        data-modal-finish="${f.name}"
      ></button>
    `
    )
    .join("");
}

function closeProductModal() {
  modalBackdrop.classList.remove("open");
  modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeModalProductId = null;
}

/* ==========================================================================
   Shopping Cart
   ========================================================================== */
function saveCart() {
  localStorage.setItem("roohina_interiors_cart", JSON.stringify(cart));
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === Number(productId));
  if (!product) return;

  const finish = selectedFinishByProduct[product.id] || product.finishes[0].name;
  const existing = cart.find(
    (item) => item.id === product.id && item.finish === finish
  );

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      finish,
      qty: 1
    });
  }

  saveCart();
  renderCart();
  showToast(`Added ${product.name} (${finish}) to your bag`);
}

function updateCartQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
  renderCart();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalCount;
  drawerCountEl.textContent = totalCount;
  cartSubtotalEl.textContent = formatPrice(subtotal);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <p>Your bag is currently empty.</p>
      </div>
    `;
    cartFooter.classList.add("hidden");
    return;
  }

  cartFooter.classList.remove("hidden");
  cartItemsEl.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
        <div>
          <div class="cart-item-top">
            <span class="cart-item-title">${item.name}</span>
            <span>${formatPrice(item.price * item.qty)}</span>
          </div>
          <p class="cart-item-finish">Finish: ${item.finish}</p>
          <div class="cart-item-controls">
            <div class="qty-box">
              <button type="button" data-qty-minus="${idx}" aria-label="Decrease quantity">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-plus="${idx}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-item-btn" data-remove-idx="${idx}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function openCartDrawer() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ==========================================================================
   Event Listeners
   ========================================================================== */
filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    filterPills.forEach((p) => {
      p.classList.remove("active");
      p.setAttribute("aria-selected", "false");
    });
    pill.classList.add("active");
    pill.setAttribute("aria-selected", "true");
    activeCategory = pill.dataset.category;
    renderProducts();
  });
});

sortSelect.addEventListener("change", (e) => {
  sortBy = e.target.value;
  renderProducts();
});

searchToggleBtn.addEventListener("click", () => {
  const isOpen = searchDrawer.classList.toggle("open");
  searchDrawer.setAttribute("aria-hidden", String(!isOpen));
  if (isOpen) {
    productSearchInput.focus();
  }
});

searchCloseBtn.addEventListener("click", () => {
  searchDrawer.classList.remove("open");
  searchDrawer.setAttribute("aria-hidden", "true");
  searchQuery = "";
  productSearchInput.value = "";
  renderProducts();
});

productSearchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

resetFiltersBtn.addEventListener("click", () => {
  activeCategory = "all";
  searchQuery = "";
  sortBy = "featured";
  productSearchInput.value = "";
  sortSelect.value = "featured";
  filterPills.forEach((p) => {
    const isAll = p.dataset.category === "all";
    p.classList.toggle("active", isAll);
    p.setAttribute("aria-selected", String(isAll));
  });
  renderProducts();
});

// Delegated clicks on products & hero floating card
document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add-cart]");
  if (addBtn) {
    e.stopPropagation();
    addToCart(addBtn.dataset.addCart);
    return;
  }

  const swatchBtn = e.target.closest("[data-finish]");
  if (swatchBtn) {
    e.stopPropagation();
    const id = Number(swatchBtn.dataset.productId);
    selectedFinishByProduct[id] = swatchBtn.dataset.finish;
    renderProducts();
    return;
  }

  const quickViewTrigger = e.target.closest("[data-quick-view]");
  if (quickViewTrigger) {
    openProductModal(quickViewTrigger.dataset.quickView);
  }
});

// Modal events
modalSwatches.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-modal-finish]");
  if (!btn || !activeModalProductId) return;
  selectedFinishByProduct[activeModalProductId] = btn.dataset.modalFinish;
  const product = PRODUCTS.find((p) => p.id === activeModalProductId);
  renderModalSwatches(product);
  renderProducts();
});

modalAddToCartBtn.addEventListener("click", () => {
  if (!activeModalProductId) return;
  addToCart(activeModalProductId);
  closeProductModal();
  openCartDrawer();
});

modalCloseBtn.addEventListener("click", closeProductModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeProductModal();
});

// Cart Drawer events
cartOpenBtn.addEventListener("click", openCartDrawer);
cartCloseBtn.addEventListener("click", closeCartDrawer);
cartBackdrop.addEventListener("click", closeCartDrawer);

cartItemsEl.addEventListener("click", (e) => {
  const minus = e.target.closest("[data-qty-minus]");
  if (minus) {
    updateCartQty(Number(minus.dataset.qtyMinus), -1);
    return;
  }
  const plus = e.target.closest("[data-qty-plus]");
  if (plus) {
    updateCartQty(Number(plus.dataset.qtyPlus), 1);
    return;
  }
  const remove = e.target.closest("[data-remove-idx]");
  if (remove) {
    removeCartItem(Number(remove.dataset.removeIdx));
  }
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) return;

  const lines = cart.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.finish}) x ${item.qty} - ${formatPrice(item.price * item.qty)}`
  );
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const message =
    `Hello Roohina Interiors & Constructions, I would like to order:\n\n` +
    lines.join("\n") +
    `\n\nSubtotal: ${formatPrice(subtotal)}`;

  const whatsappUrl = `https://wa.me/917080151836?text=${encodeURIComponent(message)}`;
  const win = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  if (!win) {
    window.location.href = whatsappUrl;
  }

  showToast("Redirecting to WhatsApp with your order details...");
});

// Mobile menu
mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mobileNavOverlay.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  mobileNavOverlay.setAttribute("aria-hidden", String(!isOpen));
});

document.querySelectorAll(".mobile-nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNavOverlay.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// Newsletter
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = newsletterEmail.value.trim();
  if (!email) return;
  newsletterFeedback.textContent = `Thank you — ${email} has been added to our studio dispatch.`;
  newsletterEmail.value = "";
});

// Escape key closes overlays
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProductModal();
    closeCartDrawer();
  }
});

// Initial render
renderProducts();
renderCart();
