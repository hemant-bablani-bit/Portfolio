// ===== EDIT THESE =====
const PHONE = "91XXXXXXXXXX";          // cafe WhatsApp number with country code
const CAFE  = "Brew & Bloom Cafe";
const items = [
  {name:"Masala Chai",   desc:"Hot, spiced and strong",     price:40,  cat:"Coffee & Tea", icon:"☕"},
  {name:"Cold Coffee",   desc:"Thick, chilled and creamy",  price:120, cat:"Coffee & Tea", icon:"🧋"},
  {name:"Cappuccino",    desc:"Espresso with frothy milk",  price:130, cat:"Coffee & Tea", icon:"☕"},
  {name:"Veg Sandwich",  desc:"Grilled with fresh veggies", price:90,  cat:"Snacks",       icon:"🥪"},
  {name:"French Fries",  desc:"Crispy with peri peri",      price:100, cat:"Snacks",       icon:"🍟"},
  {name:"Cheese Pizza",  desc:"Loaded with mozzarella",     price:180, cat:"Snacks",       icon:"🍕"},
  {name:"Choco Brownie", desc:"Warm, gooey chocolate",      price:110, cat:"Desserts",     icon:"🍫"},
  {name:"Cheesecake",    desc:"Creamy blueberry slice",     price:150, cat:"Desserts",     icon:"🍰"}
];
// ======================

const $ = id => document.getElementById(id);
const table = new URLSearchParams(location.search).get("table");
const cats = ["All", ...new Set(items.map(i => i.cat))];
let cat = "All", qty = {};

function change(i, d){
  qty[i] = Math.max(0, (qty[i] || 0) + d);
  render();
}

function setCat(c){ cat = c; render(); }

function render(){
  $("tabs").innerHTML = cats.map(c =>
    `<button class="${c==cat?'on':''}" onclick="setCat('${c}')">${c}</button>`).join("");

  $("grid").innerHTML = items.map((it, i) => {
    if (cat != "All" && it.cat != cat) return "";
    const q = qty[i] || 0;
    const ctrl = q
      ? `<div class="step"><button onclick="change(${i},-1)">−</button>${q}<button onclick="change(${i},1)">+</button></div>`
      : `<button class="add" onclick="change(${i},1)">Add</button>`;
    return `<div class="item"><div class="ic">${it.icon}</div>
      <div class="info"><h3>${it.name}</h3><p>${it.desc}</p><b>₹${it.price}</b></div>${ctrl}</div>`;
  }).join("");

  let n = 0, total = 0, lines = [];
  items.forEach((it, i) => {
    if (qty[i]) { n += qty[i]; total += qty[i] * it.price; lines.push(`${qty[i]} x ${it.name}`); }
  });
  $("bar").classList.toggle("show", n > 0);
  document.body.classList.toggle("cart", n > 0);
  $("count").textContent = `${n} item${n>1?'s':''} · ₹${total}`;
  const where = table ? `Table ${table}` : "Online order";
  $("bar").href = `https://wa.me/${PHONE}?text=` +
    encodeURIComponent(`${CAFE}\n${where}\n${lines.join("\n")}\nTotal: ₹${total}`);
}

// floating WhatsApp button
$("wa").href = `https://wa.me/${PHONE}?text=` + encodeURIComponent("Hi! I have a question.");

// contact form -> WhatsApp
$("form").onsubmit = e => {
  e.preventDefault();
  const text = `Hi, I'm ${$("name").value}.\n${$("msg").value}`;
  window.open(`https://wa.me/${PHONE}?text=` + encodeURIComponent(text), "_blank");
};

// mobile menu
$("burger").onclick = () => $("nav").classList.toggle("open");
$("nav").onclick = () => $("nav").classList.remove("open");

// scroll animation
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), {threshold:.12});
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

render();
