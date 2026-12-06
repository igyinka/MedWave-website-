const products = [
  {name:"Littmann Classic II Stethoscope", price:13999, type:"EQUIPMENT", cat:"equipment", icon:"🩺", image:"assets/littmann-classic-ii.jpeg"},
  {name:"Littmann Classic III Stethoscope", price:26499, type:"EQUIPMENT", cat:"equipment", icon:"🩺", image:"assets/littmann-classic-iii.jpeg"},
  {name:"Metal Pen Torch", price:3499, type:"EQUIPMENT", cat:"equipment", icon:"🔦"},
  {name:"Plastic Pen Torch", price:2999, type:"EQUIPMENT", cat:"equipment", icon:"🔦"},
  {name:"Plastic Patellar Hammer", price:2999, type:"EQUIPMENT", cat:"equipment", icon:"⚒️"},
  {name:"Metal Reflex Hammer", price:4499, type:"EQUIPMENT", cat:"equipment", icon:"⚒️"},
  {name:"Digital Thermometer", price:1999, type:"EQUIPMENT", cat:"equipment", icon:"🌡️"},
  {name:"MedWave Classic Scrubs", price:11999, type:"CLINICAL WEAR", cat:"wear", icon:"🩺", image:"assets/medwave-classic-scrubs.jpeg"},
  {name:"MedWave Elite Scrubs", price:16999, type:"CLINICAL WEAR", cat:"wear", icon:"✦"},
  {name:"MedWave Ward Coat", price:9999, type:"CLINICAL WEAR", cat:"wear", icon:"🥼"}
];

const grid = document.getElementById("productGrid");
const featuredGrid = document.getElementById("featuredGrid");
const money = n => "₦" + n.toLocaleString("en-NG");

function order(product){
  const text = `Hello MedWave, I'd like to order the ${product.name} (${money(product.price)}). Please let me know availability and next steps.`;
  const url = "https://wa.me/2347076396341?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
}

function render(filter="all"){
  const filtered = products.filter(
    p => filter === "all" || p.cat === filter
  );

  const productHTML = filtered.map(p => `
    <article class="product">
      <div class="product-img">
        ${p.image
          ? `<img src="${p.image}" alt="${p.name}">`
          : `<div class="product-icon">${p.icon}</div>`
        }
      </div>

      <div class="product-body">
        <div class="product-type">${p.type}</div>
        <h3>${p.name}</h3>
        <div class="price">${money(p.price)}</div>
        <button class="order-btn" data-name="${p.name}">
          Order on WhatsApp →
        </button>
      </div>
    </article>
  `).join("");

  if (grid) {
    grid.innerHTML = productHTML;
  }

  if (featuredGrid) {
    featuredGrid.innerHTML = products
      .filter(p => [
  "Littmann Classic II Stethoscope",
  "Littmann Classic III Stethoscope",
  "MedWave Classic Scrubs",
  "MedWave Ward Coat"
].includes(p.name))
      .map(p => `
        <article class="product">
          <div class="product-img">
            ${p.image
              ? `<img src="${p.image}" alt="${p.name}">`
              : `<div class="product-icon">${p.icon}</div>`
            }
          </div>

          <div class="product-body">
            <div class="product-type">${p.type}</div>
            <h3>${p.name}</h3>
            <div class="price">${money(p.price)}</div>
            <button class="order-btn" data-name="${p.name}">
              Order on WhatsApp →
            </button>
          </div>
        </article>
      `)
      .join("");
  }

  document.querySelectorAll(".order-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      order(products.find(p => p.name === btn.dataset.name));
    });
  });
}

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    render(btn.dataset.filter);
  });
});

const menu = document.querySelector(".menu");

if (menu) {
  menu.addEventListener("click", () => {
    const nav = document.querySelector("nav");

    nav.style.display =
      nav.style.display === "flex" ? "none" : "flex";

    nav.style.cssText +=
      ";position:absolute;top:72px;left:0;right:0;background:#fff;padding:22px 5%;flex-direction:column;gap:18px;border-bottom:1px solid #dce8ee;";
  });
}

const whatsappLink = document.getElementById("whatsappLink");

if (whatsappLink) {
  whatsappLink.addEventListener("click", e => {
    e.currentTarget.href =
      "https://wa.me/2347076396341?text=" +
      encodeURIComponent("Hello MedWave, I'd like to make an enquiry.");
  });
}

render();
