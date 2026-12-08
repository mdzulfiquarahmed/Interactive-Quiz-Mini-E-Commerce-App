const products = [
  { id: "lilac-notebook", name: "Lilac Pocket Notebook", price: 250, category: "Paper", tile: 0, imageText: "Lilac linen notebook with a dark elastic strap" },
  { id: "tangerine-pens", name: "Tangerine Gel Pens", price: 150, category: "Writing", tile: 1, imageText: "Three red-orange capped gel pens" },
  { id: "lime-notes", name: "Lime Sticky Notes", price: 120, category: "Paper", tile: 2, imageText: "Square lime-green sticky notes with a curled corner" },
  { id: "amber-lamp", name: "Amber Desk Lamp", price: 630, category: "Desk", tile: 3, imageText: "Amber metal lamp with an adjustable arm" },
  { id: "cork-tray", name: "Cork Pencil Tray", price: 330, category: "Desk", tile: 4, imageText: "Rectangular cork tray with two pencil grooves" },
  { id: "moss-washi", name: "Moss Washi Duo", price: 160, category: "Paper", tile: 5, imageText: "Two rolls of patterned moss-green washi tape" },
  { id: "clay-pouch", name: "Clay Canvas Pouch", price: 400, category: "Writing", tile: 6, imageText: "Rust-red canvas pencil pouch with a brass zipper" },
  { id: "sky-planner", name: "Sky Weekly Planner", price: 280, category: "Paper", tile: 7, imageText: "Sky-blue paper planner with blank columns for the week" },
];

const CART_KEY = "little-margin-cart-v1";
const MAX_QUANTITY = 99;
const FREE_DELIVERY_MINIMUM = 750;
const DELIVERY_FEE = 49;
const productById = new Map(products.map((product) => [product.id, product]));
const categories = ["All", ...new Set(products.map((product) => product.category))];

const catalogue = document.querySelector("#product-grid");
const productCount = document.querySelector("#product-count");
const filters = document.querySelector("#filters");
const navCount = document.querySelector("#nav-count");
const cartTitle = document.querySelector("#cart-title");
const cartCount = document.querySelector("#cart-count");
const emptyCart = document.querySelector("#empty-cart");
const cartTable = document.querySelector("#cart-table");
const cartRows = document.querySelector("#cart-rows");
const checkoutButton = document.querySelector("#checkout-button");
const dialog = document.querySelector("#checkout-dialog");
const previewItems = document.querySelector("#preview-items");
const status = document.querySelector("#shop-status");
const storageNote = document.querySelector("#storage-note");
const totalsFields = getTotalsFields("");
const previewFields = getTotalsFields("preview-");

const cart = loadCart();
let activeCategory = "All";

function getTotalsFields(prefix) {
  return {
    subtotal: document.getElementById(prefix + "subtotal"),
    delivery: document.getElementById(prefix + "delivery"),
    total: document.getElementById(prefix + "total"),
  };
}

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function money(value) {
  return value.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
}

function loadCart() {
  const quantities = Object.create(null);
  let saved;
  try {
    saved = localStorage.getItem(CART_KEY);
  } catch {
    storageNote.hidden = false;
    return quantities;
  }

  if (!saved) return quantities;
  try {
    const data = JSON.parse(saved);
    if (!data || typeof data !== "object" || Array.isArray(data)) return quantities;
    for (const { id } of products) {
      const quantity = data[id];
      if (Number.isInteger(quantity) && quantity >= 1 && quantity <= MAX_QUANTITY) {
        quantities[id] = quantity;
      }
    }
  } catch {
    // A damaged saved cart starts empty.
  }
  return quantities;
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    storageNote.hidden = true;
  } catch {
    storageNote.hidden = false;
  }
}

function cartDetails() {
  const lines = Object.entries(cart).map(([id, quantity]) => {
    const product = productById.get(id);
    return { product, quantity, amount: product.price * quantity };
  });
  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const delivery = subtotal > 0 && subtotal < FREE_DELIVERY_MINIMUM ? DELIVERY_FEE : 0;
  return { lines, subtotal, count, delivery, total: subtotal + delivery };
}

function displayTotals(fields, details) {
  fields.subtotal.textContent = money(details.subtotal);
  fields.delivery.textContent = details.subtotal && !details.delivery ? "Free" : money(details.delivery);
  fields.total.textContent = money(details.total);
}

function updateProductCard(card, id) {
  const quantity = cart[id] ?? 0;
  const badge = card.querySelector(".product-in-cart");
  badge.hidden = quantity === 0;
  badge.textContent = quantity + " in cart";
  card.querySelector(".add-button").setAttribute("aria-disabled", String(quantity >= MAX_QUANTITY));
}

function createProductCard(product) {
  const card = node("article", "product");
  card.dataset.product = product.id;

  const photo = node("div", "product-photo");
  const tile = node("span", "photo-tile");
  const x = (product.tile % 4) * 100 / 3;
  const y = product.tile < 4 ? 0 : 100;
  tile.style.setProperty("--photo-position", x + "% " + y + "%");
  tile.setAttribute("role", "img");
  tile.setAttribute("aria-label", product.imageText);
  photo.append(tile, node("span", "product-in-cart"));

  const body = node("div", "product-body");
  const button = node("button", "add-button", "Add to cart");
  button.type = "button";
  button.dataset.add = product.id;
  button.setAttribute("aria-label", "Add to cart: " + product.name);
  body.append(
    node("span", "product-category", product.category),
    node("h3", "product-name", product.name),
    node("p", "product-price", money(product.price)),
    button
  );
  card.append(photo, body);
  updateProductCard(card, product.id);
  return card;
}

function renderCatalogue() {
  const visible = activeCategory === "All" ? products : products.filter((product) => product.category === activeCategory);
  catalogue.replaceChildren(...visible.map(createProductCard));
  productCount.textContent = visible.length + (visible.length === 1 ? " product" : " products");
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", String(button.dataset.category === activeCategory));
  }
}

function makeCartButton(text, className, action, product, label) {
  const button = node("button", className, text);
  button.type = "button";
  button.dataset.action = action;
  button.setAttribute("aria-label", label + " " + product.name);
  return button;
}

function createCartRow({ product, quantity, amount }) {
  const row = document.createElement("tr");
  row.dataset.product = product.id;
  const name = node("th", "", product.name);
  name.scope = "row";
  name.append(makeCartButton("Remove", "remove", "remove", product, "Remove"));

  const quantityCell = document.createElement("td");
  const controls = node("div", "quantity");
  const minus = makeCartButton("−", "", "decrease", product, "Decrease quantity of");
  const plus = makeCartButton("+", "", "increase", product, "Increase quantity of");
  plus.disabled = quantity >= MAX_QUANTITY;
  controls.append(minus, node("span", "", quantity), plus);
  quantityCell.append(controls);
  row.append(name, quantityCell, node("td", "line-total", money(amount)));
  return row;
}

function renderCart() {
  const details = cartDetails();
  cartRows.replaceChildren(...details.lines.map(createCartRow));
  const empty = details.count === 0;
  cartTable.hidden = empty;
  emptyCart.hidden = !empty;
  checkoutButton.disabled = empty;
  navCount.textContent = details.count;
  cartCount.textContent = details.count + (details.count === 1 ? " item" : " items");
  displayTotals(totalsFields, details);
}

function updateCart(id, quantity) {
  if (quantity <= 0) {
    delete cart[id];
  } else {
    cart[id] = Math.min(quantity, MAX_QUANTITY);
  }
  saveCart();
  renderCart();
  const card = catalogue.querySelector('[data-product="' + id + '"]');
  if (card) updateProductCard(card, id);
}

function changeQuantity(id, delta) {
  const quantity = cart[id] ?? 0;
  if (quantity + delta > MAX_QUANTITY) return;
  updateCart(id, quantity + delta);
}

function addToCart(id) {
  changeQuantity(id, 1);
  status.textContent = productById.get(id).name + " added. " + cartCount.textContent + " in your cart.";
}

function removeItem(id) {
  updateCart(id, 0);
}

function focusCartAction(id, action, previousIndex) {
  const row = cartRows.querySelector('[data-product="' + id + '"]');
  const actionButton = row?.querySelector('[data-action="' + action + '"]:enabled');
  const nearbyRow = cartRows.rows[Math.min(previousIndex, cartRows.rows.length - 1)];
  const fallback = row?.querySelector("button:enabled") ?? nearbyRow?.querySelector("button:enabled");
  (actionButton ?? fallback ?? cartTitle).focus({ preventScroll: true });
}

for (const category of categories) {
  const filter = node("button", "", category === "All" ? "All items" : category);
  filter.type = "button";
  filter.dataset.category = category;
  filters.append(filter);
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button || button.dataset.category === activeCategory) return;
  activeCategory = button.dataset.category;
  renderCatalogue();
  status.textContent = productCount.textContent + " shown.";
});

catalogue.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-add]");
  if (button && button.getAttribute("aria-disabled") !== "true") addToCart(button.dataset.add);
});

cartRows.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const row = button.closest("tr");
  const id = row.dataset.product;
  const previousIndex = row.sectionRowIndex;
  const action = button.dataset.action;
  if (action === "remove") {
    removeItem(id);
  } else {
    changeQuantity(id, action === "increase" ? 1 : -1);
  }
  focusCartAction(id, action, previousIndex);
  const productName = productById.get(id).name;
  status.textContent = cart[id] ? productName + " quantity " + cart[id] + "." : productName + " removed.";
});

checkoutButton.addEventListener("click", () => {
  const details = cartDetails();
  if (!details.count) return;
  const rows = details.lines.map(({ product, quantity, amount }) => {
    const item = document.createElement("li");
    item.append(node("span", "", quantity + " × " + product.name), node("strong", "", money(amount)));
    return item;
  });
  previewItems.replaceChildren(...rows);
  displayTotals(previewFields, details);
  dialog.showModal();
});

renderCatalogue();
renderCart();
