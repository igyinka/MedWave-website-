const products = [
  {name:"Littmann Classic II Stethoscope", price:13999, type:"EQUIPMENT", cat:"equipment", image:"assets/littmann-classic-ii.jpeg"},
  {name:"Littmann Classic III Stethoscope", price:26499, type:"EQUIPMENT", cat:"equipment", image:"assets/littmann-classic-iii.jpeg"},
  {name:"Metal Pen Torch", price:3499, type:"EQUIPMENT", cat:"equipment", image:"assets/metal-pen-torch.jpeg"},
  {name:"Plastic Pen Torch", price:2999, type:"EQUIPMENT", cat:"equipment", image:"assets/plastic-pen-torch.jpeg"},
  {name:"Plastic Patellar Hammer", price:2999, type:"EQUIPMENT", cat:"equipment", image:"assets/plastic-patellar-hammer.jpeg"},
  {name:"Metal Reflex Hammer", price:4499, type:"EQUIPMENT", cat:"equipment", image:"assets/metal-reflex-hammer.jpeg"},
  {name:"Digital Thermometer", price:1999, type:"EQUIPMENT", cat:"equipment", image:"assets/digital-thermometer.jpeg"},
  {name:"Sanitizer", price:999, type:"CLINICAL ESSENTIALS", cat:"essentials", image:"assets/sanitizer.jpeg"},
  {name:"MedWave Classic Scrubs", price:10999, type:"CLINICAL WEAR", cat:"wear", image:"assets/medwave-classic-scrubs.jpeg"},
  {name:"MedWave Elite Scrubs", price:15999, type:"CLINICAL WEAR", cat:"wear", image:"assets/medwave-elite-scrubs.jpeg"},
  {name:"MedWave Ward Coat", price:9999, type:"CLINICAL WEAR", cat:"wear", image:"assets/medwave-ward-coat.jpeg"},
  {name:"Clinical Textbooks", price:null, type:"STUDY ESSENTIALS", cat:"essentials", image:"assets/clinical-textbooks.jpeg"}
];

const grid = document.getElementById("productGrid");
const featuredGrid = document.getElementById("featuredGrid");

const money = n => "₦" + n.toLocaleString("en-NG");

function displayPrice(product) {
  return product.price === null ? "DM for price" : money(product.price);
}


// ==============================
// CART
// ==============================

let cart = JSON.parse(localStorage.getItem("medwaveCart")) || [];

function saveCart() {
  localStorage.setItem("medwaveCart", JSON.stringify(cart));
}

function getCartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    return total + ((item.price || 0) * item.quantity);
  }, 0);
}

function addToCart(productName) {

  const product = products.find(p => p.name === productName);

  if (!product) return;

  const existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  saveCart();
  updateCartButton();
  renderCart();

  openCart();
}


function increaseQuantity(productName) {

  const item = cart.find(item => item.name === productName);

  if (item) {
    item.quantity += 1;
  }

  saveCart();
  updateCartButton();
  renderCart();
}


function decreaseQuantity(productName) {

  const item = cart.find(item => item.name === productName);

  if (!item) return;

  item.quantity -= 1;

  if (item.quantity <= 0) {
    cart = cart.filter(i => i.name !== productName);
  }

  saveCart();
  updateCartButton();
  renderCart();
}


function removeFromCart(productName) {

  cart = cart.filter(item => item.name !== productName);

  saveCart();
  updateCartButton();
  renderCart();
}


// ==============================
// CART UI
// ==============================

function createCartUI() {

  if (document.getElementById("medwaveCartButton")) return;

  const style = document.createElement("style");

  style.id = "medwave-cart-styles";

  style.textContent = `

    #medwaveCartButton {
      position: fixed;
      right: 22px;
      bottom: 22px;
      z-index: 9998;
      border: none;
      background: #08253a;
      color: white;
      padding: 14px 20px;
      border-radius: 999px;
      font-family: inherit;
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
      box-shadow: 0 12px 30px rgba(8,37,58,.22);
      display: flex;
      align-items: center;
      gap: 9px;
    }

    #medwaveCartButton:hover {
      transform: translateY(-2px);
    }

    #medwaveCartCount {
      background: #8fd3f4;
      color: #08253a;
      min-width: 23px;
      height: 23px;
      padding: 0 6px;
      border-radius: 999px;
      display: inline-grid;
      place-items: center;
      font-size: 12px;
    }

    #medwaveCartOverlay {
      position: fixed;
      inset: 0;
      background: rgba(8,37,58,.45);
      z-index: 9999;
      display: none;
      align-items: flex-end;
      justify-content: flex-end;
    }

    #medwaveCartOverlay.open {
      display: flex;
    }

    #medwaveCart {
      width: min(430px, 100%);
      height: min(720px, 92vh);
      background: #fff;
      border-radius: 28px 0 0 0;
      padding: 26px;
      display: flex;
      flex-direction: column;
      box-shadow: -15px 0 50px rgba(8,37,58,.15);
    }

    .mw-cart-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .mw-cart-header h2 {
      margin: 0;
      color: #08253a;
      font-size: 25px;
    }

    .mw-cart-close {
      width: 38px;
      height: 38px;
      border: 1px solid #dce8ee;
      background: #f8fbfd;
      border-radius: 50%;
      cursor: pointer;
      font-size: 20px;
    }

    #mwCartItems {
      flex: 1;
      overflow-y: auto;
      padding-right: 3px;
    }

    .mw-cart-empty {
      height: 100%;
      display: grid;
      place-items: center;
      text-align: center;
      color: #6b7c88;
      padding: 30px;
    }

    .mw-cart-empty strong {
      display: block;
      color: #08253a;
      font-size: 20px;
      margin-bottom: 7px;
    }

    .mw-cart-item {
      border: 1px solid #dce8ee;
      border-radius: 16px;
      padding: 15px;
      margin-bottom: 12px;
    }

    .mw-cart-item-top {
      display: flex;
      justify-content: space-between;
      gap: 12px;
    }

    .mw-cart-item-name {
      color: #08253a;
      font-weight: 700;
      line-height: 1.3;
    }

    .mw-cart-item-price {
      color: #6b7c88;
      font-size: 13px;
      margin-top: 5px;
    }

    .mw-remove {
      border: none;
      background: transparent;
      color: #8a99a3;
      cursor: pointer;
      font-size: 18px;
    }

    .mw-cart-controls {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 13px;
    }

    .mw-quantity {
      display: flex;
      align-items: center;
      border: 1px solid #dce8ee;
      border-radius: 999px;
      overflow: hidden;
    }

    .mw-quantity button {
      width: 34px;
      height: 30px;
      border: none;
      background: #f8fbfd;
      cursor: pointer;
      font-size: 17px;
    }

    .mw-quantity span {
      min-width: 30px;
      text-align: center;
      font-weight: 700;
      font-size: 13px;
    }

    .mw-item-total {
      color: #08253a;
      font-weight: 800;
    }

    .mw-cart-footer {
      border-top: 1px solid #dce8ee;
      padding-top: 18px;
      margin-top: 15px;
    }

    .mw-total-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      color: #08253a;
    }

    .mw-total-row strong {
      font-size: 21px;
    }

    .mw-checkout {
      width: 100%;
      border: none;
      background: #08253a;
      color: #fff;
      padding: 15px 18px;
      border-radius: 12px;
      font-family: inherit;
      font-weight: 700;
      font-size: 15px;
      cursor: pointer;
    }

    .mw-checkout:hover {
      opacity: .92;
    }

    .mw-continue {
      width: 100%;
      border: none;
      background: transparent;
      color: #08253a;
      padding: 12px;
      margin-top: 4px;
      cursor: pointer;
      font-family: inherit;
      font-weight: 600;
    }

    @media(max-width:580px) {

      #medwaveCartButton {
        right: 16px;
        bottom: 16px;
      }

      #medwaveCartOverlay {
        align-items: flex-end;
      }

      #medwaveCart {
        width: 100%;
        height: 88vh;
        border-radius: 25px 25px 0 0;
        padding: 22px;
      }

    }

  `;

  document.head.appendChild(style);

  const button = document.createElement("button");

  button.id = "medwaveCartButton";

  button.innerHTML = `
    Cart
    <span id="medwaveCartCount">0</span>
  `;

  document.body.appendChild(button);

  const overlay = document.createElement("div");

  overlay.id = "medwaveCartOverlay";

  overlay.innerHTML = `

    <div id="medwaveCart">

      <div class="mw-cart-header">
        <h2>Your Cart</h2>
        <button class="mw-cart-close" id="mwCartClose">×</button>
      </div>

      <div id="mwCartItems"></div>

      <div class="mw-cart-footer">

        <div class="mw-total-row">
          <span>Total</span>
          <strong id="mwCartTotal">₦0</strong>
        </div>

        <button class="mw-checkout" id="mwCheckout">
          Order via WhatsApp →
        </button>

        <button class="mw-continue" id="mwContinue">
          Continue shopping
        </button>

      </div>

    </div>

  `;

  document.body.appendChild(overlay);

  button.addEventListener("click", openCart);

  document.getElementById("mwCartClose").addEventListener("click", closeCart);

  document.getElementById("mwContinue").addEventListener("click", closeCart);

  overlay.addEventListener("click", e => {
    if (e.target === overlay) {
      closeCart();
    }
  });

  document.getElementById("mwCheckout").addEventListener("click", checkoutWhatsApp);

}


function openCart() {

  const overlay = document.getElementById("medwaveCartOverlay");

  if (overlay) {
    overlay.classList.add("open");
  }

  renderCart();
}


function closeCart() {

  const overlay = document.getElementById("medwaveCartOverlay");

  if (overlay) {
    overlay.classList.remove("open");
  }

}


function updateCartButton() {

  const count = document.getElementById("medwaveCartCount");

  if (count) {
    count.textContent = getCartCount();
  }

}


function renderCart() {

  const container = document.getElementById("mwCartItems");
  const total = document.getElementById("mwCartTotal");

  if (!container || !total) return;

  if (cart.length === 0) {

    container.innerHTML = `
      <div class="mw-cart-empty">
        <div>
          <strong>Your cart is empty.</strong>
          Add some clinical essentials to get started.
        </div>
      </div>
    `;

    total.textContent = "₦0";

    return;
  }

  container.innerHTML = cart.map(item => `

    <div class="mw-cart-item">

      <div class="mw-cart-item-top">

        <div>
          <div class="mw-cart-item-name">
            ${item.name}
          </div>

          <div class="mw-cart-item-price">
            ${item.price === null ? "DM for price" : money(item.price) + " each"}
          </div>
        </div>

        <button
          class="mw-remove"
          data-remove="${item.name}"
          aria-label="Remove item"
        >
          ×
        </button>

      </div>

      <div class="mw-cart-controls">

        <div class="mw-quantity">

          <button
            data-decrease="${item.name}"
            aria-label="Decrease quantity"
          >
            −
          </button>

          <span>
            ${item.quantity}
          </span>

          <button
            data-increase="${item.name}"
            aria-label="Increase quantity"
          >
            +
          </button>

        </div>

        <div class="mw-item-total">
          ${item.price === null ? "DM for price" : money(item.price * item.quantity)}
        </div>

      </div>

    </div>

  `).join("");

  total.textContent = money(getCartTotal());

  container.querySelectorAll("[data-increase]").forEach(btn => {

    btn.addEventListener("click", () => {
      increaseQuantity(btn.dataset.increase);
    });

  });

  container.querySelectorAll("[data-decrease]").forEach(btn => {

    btn.addEventListener("click", () => {
      decreaseQuantity(btn.dataset.decrease);
    });

  });

  container.querySelectorAll("[data-remove]").forEach(btn => {

    btn.addEventListener("click", () => {
      removeFromCart(btn.dataset.remove);
    });

  });

}


// ==============================
// WHATSAPP CHECKOUT
// ==============================

function checkoutWhatsApp() {

  if (cart.length === 0) {
    return;
  }

  let message = "Hello MedWave, I'd like to place an order:\n\n";

  cart.forEach(item => {

    if (item.price === null) {

      message +=
        "• " +
        item.name +
        " × " +
        item.quantity +
        " — DM for price\n";

    } else {

      message +=
        "• " +
        item.name +
        " × " +
        item.quantity +
        " — " +
        money(item.price * item.quantity) +
        "\n";

    }

  });

  const hasPricedItems = cart.some(item => item.price !== null);

  if (hasPricedItems) {
    message +=
      "\nTotal: " +
      money(getCartTotal()) +
      "\n";
  }

  message +=
    "\nPlease let me know availability and next steps.";

  const url =
    "https://wa.me/2347076396341?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank");

}


// ==============================
// PRODUCT RENDERING
// ==============================

function productCard(product) {

  return `
    <article class="product">

      <div class="product-img">

        ${
          product.image
            ? `<img src="${product.image}" alt="${product.name}">`
            : `<div class="product-icon">${product.icon || ""}</div>`
        }

      </div>

      <div class="product-body">

        <div class="product-type">
          ${product.type}
        </div>

        <h3>
          ${product.name}
        </h3>

        <div class="price">
          ${displayPrice(product)}
        </div>

        <button
          class="order-btn"
          data-add-cart="${product.name}"
        >
          Add to Cart +
        </button>

      </div>

    </article>
  `;

}


function render(filter = "all") {

  const filtered = products.filter(
    p => filter === "all" || p.cat === filter
  );

  if (grid) {

    grid.innerHTML = filtered
      .map(productCard)
      .join("");

  }

  if (featuredGrid) {

    featuredGrid.innerHTML = products

      .filter(p => [

        "Littmann Classic II Stethoscope",
        "Littmann Classic III Stethoscope",
        "MedWave Classic Scrubs",
        "MedWave Ward Coat"

      ].includes(p.name))

      .map(productCard)
      .join("");

  }

  document.querySelectorAll("[data-add-cart]").forEach(btn => {

    btn.addEventListener("click", () => {

      addToCart(btn.dataset.addCart);

    });

  });

}


// ==============================
// SHOP FILTERS
// ==============================

document.querySelectorAll(".filter").forEach(btn => {

  btn.addEventListener("click", () => {

    document
      .querySelectorAll(".filter")
      .forEach(b => b.classList.remove("active"));

    btn.classList.add("active");

    render(btn.dataset.filter);

  });

});


// ==============================
// MOBILE MENU
// ==============================

const menu = document.querySelector(".menu");

if (menu) {

  menu.addEventListener("click", () => {

    const nav = document.querySelector("nav");

    nav.style.display =
      nav.style.display === "flex"
        ? "none"
        : "flex";

    nav.style.cssText +=
      ";position:absolute;top:72px;left:0;right:0;background:#fff;padding:22px 5%;flex-direction:column;gap:18px;border-bottom:1px solid #dce8ee;";

  });

}


// ==============================
// CONTACT WHATSAPP
// ==============================

const whatsappLink =
  document.getElementById("whatsappLink");

if (whatsappLink) {

  whatsappLink.addEventListener("click", e => {

    e.currentTarget.href =
      "https://wa.me/2347076396341?text=" +
      encodeURIComponent(
        "Hello MedWave, I'd like to make an enquiry."
      );

  });

}


// ==============================
// START
// ==============================

createCartUI();

updateCartButton();

render();
