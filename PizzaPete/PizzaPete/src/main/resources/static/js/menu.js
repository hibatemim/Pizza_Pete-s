const menuTokenKey = "pizza_token";
const cartKey = "pizza_cart";
const favoritesKey = "pizza_favorites";
const EUR_TO_TND = 3.358; // BCT interbank reference, 2026-12-01; server values remain EUR.
const money = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "TND", maximumFractionDigits: 3 });
function euroAmount(value) { return money.format(Number(value || 0)); }
const euro = { format: euroAmount }; // Compatibility for the builder's original labels.
const localeKey = "pizza_locale";
const localeNames = { en: "English", fr: "FranÃ§ais", ar: "Ø§Ù„Ø¹Ø±Ø¨ÙŠØ©" };
const translations = {
  en: { "Notre Menu":"Our Menu", "Accueil":"Home", "Commander â†—":"Order â†—", "Explorer le menu â†“":"Explore the menu â†“", "EXPLORE OUR MENU":"EXPLORE OUR MENU", "Tout":"All", "Boissons":"Drinks", "SupplÃ©ments":"Extras", "Favoris":"Favorites", "OUR SPECIALTIES":"OUR SPECIALTIES", "Nos pizzas prÃ©parÃ©es avec passion et des ingrÃ©dients frais.":"Our pizzas, made with passion and fresh ingredients.", "Customize":"Customize", "ï¼‹ Add":"ï¼‹ Add", "Your basket":"Your basket", "Your selection":"Your selection", "Order total":"Order total", "Continue to delivery":"Continue to delivery", "Confirm order":"Confirm order", "Your creation":"Your creation", "Dough":"Dough", "Sauce":"Sauce", "Cheese":"Cheese", "Toppings":"Toppings", "Pickup":"Pickup", "Delivery":"Delivery", "The Pantry":"The Pantry", "Choose your ingredients.":"Choose your ingredients." },
  fr: { "Our Menu":"Notre menu", "Home":"Accueil", "Order â†—":"Commander â†—", "Explore the menu â†“":"Explorer le menu â†“", "EXPLORE OUR MENU":"EXPLORER LE MENU", "All":"Tout", "Drinks":"Boissons", "Extras":"SupplÃ©ments", "Favorites":"Favoris", "OUR SPECIALTIES":"NOS SPÃ‰CIALITÃ‰S", "Our pizzas, made with passion and fresh ingredients.":"Nos pizzas, prÃ©parÃ©es avec passion et des ingrÃ©dients frais.", "Customize":"Personnaliser", "ï¼‹ Add":"ï¼‹ Ajouter", "Your basket":"Votre panier", "Order total":"Total de la commande", "Continue to delivery":"Continuer vers la livraison", "Confirm order":"Confirmer la commande", "Your creation":"Votre crÃ©ation", "Dough":"PÃ¢te", "Sauce":"Sauce", "Cheese":"Fromage", "Toppings":"Garnitures", "Pickup":"Ã€ emporter", "Delivery":"Livraison", "The Pantry":"Les ingrÃ©dients", "Choose your ingredients.":"Choisissez vos ingrÃ©dients." },
  ar: { "Our Menu":"Ù‚Ø§Ø¦Ù…ØªÙ†Ø§", "Notre Menu":"Ù‚Ø§Ø¦Ù…ØªÙ†Ø§", "Home":"Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ©", "Accueil":"Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ©", "Order â†—":"Ø§Ø·Ù„Ø¨ Ø§Ù„Ø¢Ù† â†—", "Commander â†—":"Ø§Ø·Ù„Ø¨ Ø§Ù„Ø¢Ù† â†—", "Explore the menu â†“":"Ø§ÙƒØªØ´Ù Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© â†“", "Explorer le menu â†“":"Ø§ÙƒØªØ´Ù Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© â†“", "EXPLORE OUR MENU":"Ø§ÙƒØªØ´Ù Ù‚Ø§Ø¦Ù…ØªÙ†Ø§", "All":"Ø§Ù„ÙƒÙ„", "Tout":"Ø§Ù„ÙƒÙ„", "Pizzas":"Ø¨ÙŠØªØ²Ø§", "Drinks":"Ù…Ø´Ø±ÙˆØ¨Ø§Øª", "Boissons":"Ù…Ø´Ø±ÙˆØ¨Ø§Øª", "Extras":"Ø¥Ø¶Ø§ÙØ§Øª", "SupplÃ©ments":"Ø¥Ø¶Ø§ÙØ§Øª", "Desserts":"Ø­Ù„ÙˆÙŠØ§Øª", "Favorites":"Ø§Ù„Ù…ÙØ¶Ù„Ø©", "Favoris":"Ø§Ù„Ù…ÙØ¶Ù„Ø©", "OUR SPECIALTIES":"Ø§Ø®ØªÙŠØ§Ø±Ø§ØªÙ†Ø§ Ø§Ù„Ù…Ù…ÙŠØ²Ø©", "Our pizzas, made with passion and fresh ingredients.":"Ø¨ÙŠØªØ²Ø§ Ø·Ø§Ø²Ø¬Ø© Ù…Ø­Ø¶Ø±Ø© Ø¨Ø´ØºÙ ÙˆÙ…ÙƒÙˆÙ†Ø§Øª Ù…Ø®ØªØ§Ø±Ø©.", "Customize":"Ø®ØµØµÙ‡Ø§", "ï¼‹ Add":"ï¼‹ Ø£Ø¶Ù", "Your basket":"Ø³Ù„ØªÙƒ", "Your selection":"Ø§Ø®ØªÙŠØ§Ø±Ø§ØªÙƒ", "Order total":"Ø¥Ø¬Ù…Ø§Ù„ÙŠ Ø§Ù„Ø·Ù„Ø¨", "Continue to delivery":"Ù…ØªØ§Ø¨Ø¹Ø© Ø¥Ù„Ù‰ Ø§Ù„ØªÙˆØµÙŠÙ„", "Confirm order":"ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø·Ù„Ø¨", "Your creation":"Ø¨ÙŠØªØ²ØªÙƒ Ø§Ù„Ø®Ø§ØµØ©", "Dough":"Ø§Ù„Ø¹Ø¬ÙŠÙ†", "Sauce":"Ø§Ù„ØµÙ„ØµØ©", "Cheese":"Ø§Ù„Ø¬Ø¨Ù†", "Toppings":"Ø§Ù„Ø¥Ø¶Ø§ÙØ§Øª", "Pickup":"Ø§Ø³ØªÙ„Ø§Ù…", "Delivery":"ØªÙˆØµÙŠÙ„", "The Pantry":"Ù…ÙƒÙˆÙ†Ø§ØªÙ†Ø§", "Choose your ingredients.":"Ø§Ø®ØªØ± Ø§Ù„Ù…ÙƒÙˆÙ†Ø§Øª." }
};
Object.assign(translations.fr, {
  "Build a Pizza":"Composer une pizza", "Our Dough":"Nos pÃ¢tes", "Our Sauces":"Nos sauces", "Our Cheese":"Nos fromages", "The Pantry":"Les ingrÃ©dients", "Your creation":"Votre crÃ©ation", "PERSONALIZED Â· 30 CM":"PERSONNALISÃ‰E Â· 30 CM", "How would you like it?":"Comment la souhaitez-vous ?", "Pickup Â· Free":"Ã€ emporter Â· Gratuit", "Baking...":"Cuissonâ€¦", "Into the oven â†’":"Au four â†’", "Made by you.":"CrÃ©Ã©e par vous.", "Dress it up.":"Ajoutez vos ingrÃ©dients.", "Choose your ingredients.":"Choisissez vos ingrÃ©dients.", "A little of this, a little of that. Always made by hand.":"Un peu de ceci, un peu de cela. Toujours prÃ©parÃ© Ã  la main.", "Your basket is waiting":"Votre panier vous attend", "Pick a pizza, dessert or drink from the menu to get started.":"Choisissez une pizza, un dessert ou une boisson pour commencer.", "Explore the menu":"DÃ©couvrir le menu", "Remove":"Supprimer", "each":"lâ€™unitÃ©", "Keep shopping":"Continuer mes achats", "Basket":"Panier", "Home":"Accueil", "Back to menu":"Retour au menu"
});
Object.assign(translations.en, {
  "Notre Menu":"Our Menu", "Accueil":"Home", "Offres":"Offers", "Ã€ propos":"Our story", "DÃ©couvrir nos offres â†—":"Explore offers â†—", "Explorer le menu â†“":"Explore the menu â†“", "Tout":"All", "Boissons":"Drinks", "SupplÃ©ments":"Extras", "Favorites":"Favorites"
});
Object.assign(translations.ar, {
  "Build a Pizza":"ÙƒÙˆÙ‘Ù† Ø¨ÙŠØªØ²ØªÙƒ", "Our Dough":"Ø§Ù„Ø¹Ø¬ÙŠÙ†", "Our Sauces":"Ø§Ù„ØµÙ„ØµØ§Øª", "Our Cheese":"Ø§Ù„Ø£Ø¬Ø¨Ø§Ù†", "The Pantry":"Ø§Ù„Ù…ÙƒÙˆÙ†Ø§Øª", "Your creation":"Ø¨ÙŠØªØ²ØªÙƒ Ø§Ù„Ø®Ø§ØµØ©", "PERSONALIZED Â· 30 CM":"Ù…Ø®ØµØµØ© Â· 30 Ø³Ù…", "How would you like it?":"ÙƒÙŠÙ ØªÙØ¶Ù„ Ø§Ø³ØªÙ„Ø§Ù…Ù‡Ø§ØŸ", "Pickup Â· Free":"Ø§Ø³ØªÙ„Ø§Ù… Â· Ù…Ø¬Ø§Ù†ÙŠ", "Baking...":"ØªÙØ®Ø¨Ø² Ø§Ù„Ø¢Ù†â€¦", "Into the oven â†’":"Ø¥Ù„Ù‰ Ø§Ù„ÙØ±Ù† â†’", "Made by you.":"Ù…Ù† Ø¥Ø¹Ø¯Ø§Ø¯Ùƒ.", "Dress it up.":"Ø£Ø¶Ù Ù…ÙƒÙˆÙ†Ø§ØªÙƒ.", "Choose your ingredients.":"Ø§Ø®ØªØ± Ø§Ù„Ù…ÙƒÙˆÙ†Ø§Øª.", "A little of this, a little of that. Always made by hand.":"Ù‚Ù„ÙŠÙ„ Ù…Ù† Ù‡Ø°Ø§ ÙˆØ°Ø§ÙƒØŒ Ù…Ø­Ø¶Ø± Ø¯Ø§Ø¦Ù…Ø§Ù‹ ÙŠØ¯ÙˆÙŠØ§Ù‹.", "Your basket is waiting":"Ø³Ù„ØªÙƒ Ø¨Ø§Ù†ØªØ¸Ø§Ø±Ùƒ", "Pick a pizza, dessert or drink from the menu to get started.":"Ø§Ø®ØªØ± Ø¨ÙŠØªØ²Ø§ Ø£Ùˆ Ø­Ù„ÙˆÙ‰ Ø£Ùˆ Ù…Ø´Ø±ÙˆØ¨Ø§Ù‹ Ù„Ù„Ø¨Ø¯Ø¡.", "Explore the menu":"Ø§ÙƒØªØ´Ù Ø§Ù„Ù‚Ø§Ø¦Ù…Ø©", "Remove":"Ø¥Ø²Ø§Ù„Ø©", "each":"Ù„Ù„Ù‚Ø·Ø¹Ø©", "Keep shopping":"ØªØ§Ø¨Ø¹ Ø§Ù„ØªØ³ÙˆÙ‚", "Basket":"Ø§Ù„Ø³Ù„Ø©", "Back to menu":"Ø§Ù„Ø¹ÙˆØ¯Ø© Ø¥Ù„Ù‰ Ø§Ù„Ù‚Ø§Ø¦Ù…Ø©", "Login / Sign Up":"ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø¯Ø®ÙˆÙ„ / Ø¥Ù†Ø´Ø§Ø¡ Ø­Ø³Ø§Ø¨", "Sign in":"ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø¯Ø®ÙˆÙ„", "Create account":"Ø¥Ù†Ø´Ø§Ø¡ Ø­Ø³Ø§Ø¨", "Password":"ÙƒÙ„Ù…Ø© Ø§Ù„Ù…Ø±ÙˆØ±", "Email":"Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ"
});
function currentLocale() { return localStorage.getItem(localeKey) || "fr"; }
function t(value) { return translations[currentLocale()]?.[value] || value; }
function installLanguageControl() {
  const nav = document.querySelector(".nav-actions") || document.body; if (document.querySelector("[data-language-control]")) return;
  const select = document.createElement("select"); select.dataset.languageControl = ""; select.setAttribute("aria-label", "Language"); select.className = "language-select";
  select.innerHTML = Object.entries(localeNames).map(([code,label]) => `<option value="${code}">${label}</option>`).join(""); select.value = currentLocale();
  if (!nav.classList.contains("nav-actions")) Object.assign(select.style, {position:"fixed",top:"16px",right:"16px",zIndex:"9999",padding:"10px 14px",border:"1px solid #d9cdbd",borderRadius:"9px",background:"#fffdf8",color:"#342820",font:"600 13px Arial,sans-serif",boxShadow:"0 4px 16px #0002"});
  select.onchange = () => { localStorage.setItem(localeKey, select.value); applyLanguage(); };
  nav.prepend(select);
}
function applyLanguage() {
  const locale = currentLocale(); document.documentElement.lang = locale; document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const nodes=[]; while(walk.nextNode()) nodes.push(walk.currentNode);
  nodes.forEach(node => { if (node.parentElement?.closest('[data-language-control]')) return; const raw=node.nodeValue; const trimmed=raw.trim(); if (!trimmed) return; node.__pizzaPeteSource ??= trimmed; const translated=translations[locale]?.[node.__pizzaPeteSource]; if(translated) node.nodeValue=raw.replace(trimmed, translated); else node.nodeValue=raw.replace(trimmed, node.__pizzaPeteSource); });
  const select=document.querySelector("[data-language-control]"); if(select) select.value=locale;
  document.querySelectorAll("[data-language-control]").forEach(control=>control.value=locale);
  document.documentElement.dataset.locale=locale;
}
const groups = { PIZZA: "pizzaProducts", DRINK: "drinkProducts", DESSERT: "dessertProducts", EXTRA: "extraProducts", OFFER: "offerProducts" };
let products = [];
function readStoredJson(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
        return fallback;
    }
}
const savedFavorites = readStoredJson(favoritesKey, []);
let favorites = new Set(Array.isArray(savedFavorites) ? savedFavorites.map(String) : []);
let activeFilter = "all";
let cart = readCart();

function readCart() {
    const saved = readStoredJson(cartKey, {});
    if (Array.isArray(saved)) return saved.filter(line => line && typeof line === "object" && Number(line.quantity) > 0);
    if (saved && typeof saved === "object") return Object.entries(saved).map(([id, quantity]) => ({ key: String(id), catalogId: Number(id), quantity: Number(quantity) })).filter(line => Number.isFinite(line.catalogId) && Number.isFinite(line.quantity) && line.quantity > 0);
    return [];
}
function saveCart() { localStorage.setItem(cartKey, JSON.stringify(cart)); drawCart(); }
function esc(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function priceFor(product) { return Number(product?.prix || 0); }
function normalizedCategory(product) {
    const value = String(product?.category || product?.categorie || "PIZZA").trim().toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return ({ PIZZAS: "PIZZA", DRINKS: "DRINK", BOISSONS: "DRINK", DESSERTS: "DESSERT", EXTRAS: "EXTRA", SUPPLEMENTS: "EXTRA", OFFERS: "OFFER", OFFRES: "OFFER" })[value] || value;
}
const pizzaPhotos = {
  margherita:"/images/pizzas/margherita.jpg",
  pepperoni:"https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1000&q=85",
  "4 fromages":"/images/pizzas/quattro-formaggi.jpg",
  diavola:"/images/pizzas/diavola.jpg",
  capricciosa:"/images/pizzas/capricciosa.jpg",
  "prosciutto e rucola":"https://images.unsplash.com/photo-1664309641932-0e03e0771b97?auto=format&fit=crop&w=1000&q=85",
  ortolana:"https://images.unsplash.com/photo-1708075260187-5326f625b320?auto=format&fit=crop&w=1000&q=85",
  marinara:"https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?auto=format&fit=crop&w=1000&q=85",
  burrata:"/images/pizzas/burrata.jpg",
  tartufo:"/images/pizzas/tartufo.jpg"
};
function productPhoto(product) { const name=String(product?.name||"").trim().toLowerCase(); return pizzaPhotos[name] || product.imageUrl || "/images/hero/home-poster.png"; }

async function load() {
    try {
        const response = await fetch("http://localhost:8080/api/catalog");
        if (!response.ok) throw new Error("Menu unavailable");
        const payload = await response.json();
        const rows = Array.isArray(payload) ? payload : (payload?.items || payload?.content || payload?.data || []);
        products = rows.filter(item => item && item.available !== false && String(item.available).toLowerCase() !== "false");
        if (document.getElementById("pizzaProducts")) renderProducts();
        if (location.pathname.endsWith("customize.html")) renderBuilderPage(Number(new URLSearchParams(location.search).get("product")));
        if (location.pathname.endsWith("cart.html")) drawCart();
    } catch (error) {
        const target = document.getElementById("pizzaProducts");
        if (target) target.innerHTML = `<p class="catalog-message" role="alert">${esc(error.message || "The menu is temporarily unavailable.")} <button type="button" class="btn btn-primary" data-retry-menu>Try again</button></p>`;
        target?.querySelector("[data-retry-menu]")?.addEventListener("click", () => load());
        const standalone = document.getElementById("standalonePage");
        if (standalone) standalone.textContent = error.message;
        const basket = document.getElementById("cartContent");
        if (basket) basket.textContent = error.message;
    }
}

function productCard(product) {
    const id = Number(product.id);
    const pizza = normalizedCategory(product) === "PIZZA";
    return `<article class="product-card" data-product-id="${id}">
        <div class="product-image"><img loading="lazy" src="${esc(productPhoto(product))}" alt="${esc(product.name)}">
        ${pizza ? `<button class="favorite-button ${favorites.has(String(id)) ? "is-favorite" : ""}" data-favorite="${id}" aria-label="Toggle favorite">â™¥</button>` : ""}</div>
        <div class="product-content"><h3>${esc(product.name)}</h3><p>${esc(product.description || product.garnitures)}</p>
        <div class="product-bottom"><span class="product-price">${euroAmount(priceFor(product))}</span>
        <div class="product-actions">${pizza ? `<a class="customize-button" href="/customize.html?product=${id}">${esc(t("Customize"))}</a>` : ""}<button class="btn btn-primary" data-add="${id}">${esc(t("ï¼‹ Add"))}</button></div></div></div></article>`;
}

function renderProducts() {
    for (const [category, elementId] of Object.entries(groups)) {
        const target = document.getElementById(elementId);
        if (!target) continue;
        const matches = products.filter(product => normalizedCategory(product) === category);
        target.innerHTML = matches.map(productCard).join("");
        const section = target.closest(".products-section");
        if (section) section.hidden = matches.length === 0;
    }
    const pizzaGrid = document.getElementById("pizzaProducts");
    if (pizzaGrid && !products.some(product => normalizedCategory(product) === "PIZZA")) {
        pizzaGrid.innerHTML = `<p class="catalog-message">No pizzas are available right now. Please refresh the menu in a moment.</p>`;
        pizzaGrid.closest(".products-section")?.removeAttribute("hidden");
    }
    document.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click", () => addProduct(Number(button.dataset.add))));
    document.querySelectorAll("[data-favorite]").forEach(button => button.addEventListener("click", () => toggleFavorite(Number(button.dataset.favorite))));
    applyFilter();
    drawCart();
    applyLanguage();
}

function applyFilter() {
    document.querySelectorAll(".products-section").forEach(section => {
        const cards = [...section.querySelectorAll(".product-card")];
        cards.forEach(card => { card.hidden = activeFilter === "favorites" && !favorites.has(card.dataset.productId); });
        section.hidden = activeFilter === "favorites" ? !cards.some(card => !card.hidden) : activeFilter !== "all" && section.id !== activeFilter;
    });
    const offers = document.getElementById("offers");
    if (offers) offers.hidden = activeFilter !== "all" && activeFilter !== "offers";
}

function toggleFavorite(id) {
    const key = String(id);
    favorites.has(key) ? favorites.delete(key) : favorites.add(key);
    localStorage.setItem(favoritesKey, JSON.stringify([...favorites]));
    renderProducts();
}

function addProduct(id) {
    const existing = cart.find(line => line.key === String(id));
    if (existing) existing.quantity++;
    else cart.push({ key: String(id), catalogId: id, quantity: 1 });
    saveCart();
}

const options = {
    dough: { Napolitana: 0, Sourdough: 2, "Whole wheat": 1, "Gluten-free": 2 },
    sauce: { "San Marzano": 0, "Spicy tomato": .5, Pesto: 1, "White garlic": 1 },
    cheese: { "Fior di Latte": 0, "Vegan mozzarella": 1.5, "Extra mozzarella": 1.5, Gorgonzola: 1.5 },
    toppings: { "Salame Piccante": 2.2, "Field Mushrooms": 1.6, "Taggiasca Olives": 1.4, "Roasted Peppers": 1.7, "Red Onion": 1.8, "Green Chili": 1.2, "Fresh Basil": .5 }
};

function renderBuilderPage(id) {
    const base = products.find(product => Number(product.id) === id) || products.find(product => String(product.category).toUpperCase() === "PIZZA");
    if (!base) return;
    const content = document.getElementById("standalonePage");
    if (!content) return;
    const params = new URLSearchParams(location.search);
    const editingKey = params.get("edit");
    const editingLine = editingKey ? cart.find(line => line.key === editingKey) : null;
    const toppings = new Set(editingLine?.customization?.toppings || []);
    const sauces = new Set(editingLine?.customization?.sauces || [editingLine?.customization?.sauce || "San Marzano"]);
    const cheeses = new Set(editingLine?.customization?.cheeses || [editingLine?.customization?.cheese || "Fior di Latte"]);
    const selected = { dough: editingLine?.customization?.dough || "Napolitana" };
    let activeStage = "toppings";
    let delivery = editingLine?.customization?.delivery || "Pickup";
    let orderNo = Number(localStorage.getItem("pizza_order_no") || 101);
    const itemPhotos = {
        "Napolitana": "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=220&h=180&q=85",
        "Sourdough": "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=220&h=180&q=85",
        "Whole wheat": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=220&h=180&q=85",
        "Gluten-free": "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=220&h=180&q=85",
        "San Marzano": "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=220&h=180&q=85",
        "Spicy tomato": "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=220&h=180&q=85",
        "Pesto": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=220&h=180&q=85",
        "White garlic": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=220&h=180&q=85",
        "Fior di Latte": "https://images.unsplash.com/photo-1559561853-08451507cbe7?auto=format&fit=crop&w=220&h=180&q=85",
        "Vegan mozzarella": "https://images.unsplash.com/photo-1559561853-08451507cbe7?auto=format&fit=crop&w=220&h=180&q=85",
        "Extra mozzarella": "https://images.unsplash.com/photo-1559561853-08451507cbe7?auto=format&fit=crop&w=220&h=180&q=85",
        "Gorgonzola": "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=220&h=180&q=85",
        "Salame Piccante": "https://cdn12.picryl.com/photo/2016/12/31/salami-sausage-slice-7acf69-1024.jpg",
        "Field Mushrooms": "https://images.unsplash.com/photo-1520218413338-9f1f2b052274?auto=format&fit=crop&w=220&h=180&q=85",
        "Taggiasca Olives": "https://images.unsplash.com/photo-1747045142277-52f76d35d327?auto=format&fit=crop&w=220&h=180&q=85",
        "Roasted Peppers": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=220&h=180&q=85",
        "Red Onion": "https://images.unsplash.com/photo-1720847009696-4f8795c36e4d?auto=format&fit=crop&w=220&h=180&q=85",
        "Green Chili": "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=220&h=180&q=85",
        "Fresh Basil": "https://images.unsplash.com/photo-1683403504056-fd9551b9e666?auto=format&fit=crop&w=220&h=180&q=85"
    };
    const spots = [[22,28],[62,30],[44,68],[76,60],[34,48],[70,42],[50,20],[25,70]];
    const addOns = () => [...sauces].reduce((sum, name) => sum + (options.sauce[name] || 0), 0) + [...cheeses].reduce((sum, name) => sum + (options.cheese[name] || 0), 0) + [...toppings].reduce((sum, name) => sum + options.toppings[name], 0);
    const currentTotal = () => priceFor(base) + options.dough[selected.dough] + addOns() + (delivery === "Delivery" ? 2.5 : 0);
    const categoryName = { dough: "Dough", sauce: "Sauces", cheese: "Cheese", toppings: "The Pantry" };
    const draw = () => {
        const total = currentTotal();
        const items = [selected.dough, ...sauces, ...cheeses, ...toppings];
        content.querySelector("[data-live-price]").textContent = euroAmount(total);
        content.querySelector("[data-live-build]").textContent = items.join(" Â· ");
        content.querySelector("[data-summary-dough]").textContent = `${selected.dough} Â· ${euroAmount(priceFor(base) + options.dough[selected.dough])}`;
        content.querySelector("[data-summary-sauce]").textContent = [...sauces].map(name => `${name} Â· ${euroAmount(options.sauce[name])}`).join(" Â· ") || "No sauce";
        content.querySelector("[data-summary-cheese]").textContent = [...cheeses].map(name => `${name} Â· ${euroAmount(options.cheese[name])}`).join(" Â· ") || "No cheese";
        content.querySelector("[data-summary-toppings]").textContent = [...toppings].map(name => `${name} ${euroAmount(options.toppings[name])}`).join(" Â· ") || t("Choose from the pantry");
        const diagram = content.querySelector(".pizza-diagram");
        diagram.dataset.dough = selected.dough.toLowerCase().replaceAll(" ", "-");
        diagram.dataset.sauce = [...sauces].map(name => name.toLowerCase().replaceAll(" ", "-")).join(" ");
        diagram.dataset.cheese = [...cheeses].map(name => name.toLowerCase().replaceAll(" ", "-")).join(" ");
        diagram.setAttribute("aria-label", `Pizza: ${items.join(", ")}`);
        diagram.querySelector(".pizza-photo").src = base.imageUrl || "/images/pizzas/margherita.jpg";
        diagram.querySelector(".pizza-toppings").innerHTML = [...toppings].flatMap(name => spots.slice(0, 5).map(([x,y], i) => `<span class="pizza-topping" style="left:${(x+i*3)%82+9}%;top:${(y+i*5)%72+12}%" data-kind="${esc(name)}" role="presentation"><img src="${itemPhotos[name]}" alt="" loading="lazy"></span>`)).join("");
        content.querySelector("[data-stage-copy]").textContent = `${selected.dough} â†’ ${[...sauces].join(" + ") || "No sauce"} â†’ ${[...cheeses].join(" + ") || "No cheese"} â†’ ${toppings.size} topping${toppings.size === 1 ? "" : "s"}`;
        const catalog = options[activeStage];
        content.querySelector("[data-ingredient-grid]").innerHTML = Object.entries(catalog).map(([name, price], index) => {
            const chosen = activeStage === "toppings" ? toppings.has(name) : activeStage === "dough" ? selected.dough === name : (activeStage === "sauce" ? sauces : cheeses).has(name);
            return `<button type="button" class="atelier-ingredient ${chosen ? "is-selected" : ""}" data-ingredient="${esc(name)}" aria-pressed="${chosen}"><span class="atelier-ingredient-image"><img src="${itemPhotos[name]}" alt="" loading="lazy"><i>${chosen ? "âœ“" : "+"}</i></span><strong>${esc(name)}</strong><small>${price ? `+${euroAmount(price)}` : index === 0 ? "House recipe" : "Included"}</small></button>`;
        }).join("");
        content.querySelectorAll("[data-builder-category]").forEach(button => button.classList.toggle("is-current", button.dataset.builderCategory === activeStage));
        content.querySelectorAll("[data-ingredient]").forEach(button => button.onclick = () => {
            const name = button.dataset.ingredient;
            if (activeStage === "toppings") {
                if (toppings.has(name)) toppings.delete(name); else if (toppings.size < 8) toppings.add(name);
            } else if (activeStage === "dough") selected.dough = name;
            else { const choices = activeStage === "sauce" ? sauces : cheeses; choices.has(name) ? choices.delete(name) : choices.add(name); }
            draw();
        });
        content.querySelectorAll("[data-builder-category]").forEach(button => button.onclick = () => { activeStage = button.dataset.builderCategory; draw(); });
        content.querySelectorAll("[data-delivery]").forEach(button => button.onclick = () => { delivery = button.dataset.delivery; draw(); });
        content.querySelectorAll("[data-delivery]").forEach(button => button.classList.toggle("is-selected", button.dataset.delivery === delivery));
        applyLanguage();
    };
    content.innerHTML = `<div class="atelier-page"><header class="atelier-header"><a class="atelier-brand" href="/index.html"><span class="atelier-brand-mark">ðŸ”¥</span><span>CRUSTlab<small>IL PIZZAIOLO</small></span></a><nav class="atelier-top-nav"><button type="button" data-builder-category="toppings">Build a Pizza</button><button type="button" data-builder-category="dough">Our Dough</button><button type="button" data-builder-category="sauce">Our Sauces</button><button type="button" data-builder-category="cheese">Our Cheese</button><button type="button" data-builder-category="toppings">The Pantry</button></nav><a class="atelier-account" href="/cart.html" aria-label="Open basket">â™§ ${cart.reduce((sum, line) => sum + line.quantity, 0)}</a></header><div class="atelier-layout"><aside class="atelier-receipt"><p class="atelier-kicker">CRUSTlab Â· YOUR ATELIER</p><h1>Your creation</h1><p class="atelier-order-ref">ORDER NO. ${orderNo} Â· PERSONALIZED Â· 30 CM</p><div class="atelier-receipt-lines"><div><span>Dough</span><strong data-summary-dough></strong></div><div><span>Sauce</span><strong data-summary-sauce></strong></div><div><span>Cheese</span><strong data-summary-cheese></strong></div><div class="atelier-topping-summary"><span>Toppings</span><strong data-summary-toppings></strong></div></div><div class="atelier-delivery"><span>How would you like it?</span><div><button type="button" data-delivery="Pickup">Pickup Â· Free</button><button type="button" data-delivery="Delivery">Delivery Â· +${euroAmount(2.5)}</button></div></div><div class="atelier-total"><span>Total</span><strong data-live-price></strong></div><button type="button" class="atelier-box-button" data-add-custom>${editingLine ? "Save & bake again â†’" : "Into the oven â†’"} <span>ðŸ”¥</span></button><p class="atelier-footnote">From order: nothing is charged!</p></aside><main class="atelier-stage"><div class="atelier-stage-heading"><span>MADE BY YOU</span><h2>Made by you.</h2><button type="button" class="atelier-spin" data-spin>â†» Spin</button><p data-live-build></p></div><div class="atelier-box-scene"><div class="atelier-box-lid"></div><div class="atelier-box"><div class="atelier-box-print">CRUSTlab <small>NAPOLI Â· ITALIA</small></div><div class="pizza-diagram" data-dough="napolitana" data-sauce="san-marzano" data-cheese="fior-di-latte" role="img"><img class="pizza-photo" src="${esc(productPhoto(base))}" alt="${esc(base.name)} pizza"><span class="pizza-cheese-texture"></span><div class="pizza-toppings"></div></div></div><span class="atelier-box-shadow"></span></div><div class="atelier-stepper"><span class="is-done">01 <b>Dough</b></span><i></i><span class="is-done">02 <b>Sauce</b></span><i></i><span class="is-done">03 <b>Cheese</b></span><i></i><span class="is-active">04 <b>Dress it</b></span></div><p class="diagram-caption" data-stage-copy></p></main><aside class="atelier-pantry"><div class="atelier-pantry-heading"><div><p class="atelier-kicker">THE PANTRY</p><h2>Dress it up.</h2><p>Choose your ingredients.</p></div><span class="atelier-olive">âœ³</span></div><div class="atelier-category-tabs"><button type="button" data-builder-category="dough">Dough</button><button type="button" data-builder-category="sauce">Sauce</button><button type="button" data-builder-category="cheese">Cheese</button><button type="button" data-builder-category="toppings" class="is-current">Toppings</button></div><div class="atelier-ingredient-grid" data-ingredient-grid></div><div class="atelier-pantry-note">A little of this, a little of that. Always made by hand.</div></aside></div></div>`;
    content.innerHTML = content.innerHTML.replaceAll("CRUSTlab", "Pizza Pete's").replace("IL PIZZAIOLO", "AUTHENTIC ITALIAN");
    let spin = 0;
    content.querySelector("[data-spin]").onclick = () => { spin += 90; content.querySelector(".pizza-diagram").style.transform = `rotate(${spin}deg)`; };
    content.querySelector("[data-add-custom]").onclick = () => {
        const button = content.querySelector("[data-add-custom]"); button.disabled = true; button.classList.add("is-baking"); button.innerHTML = "Bakingâ€¦ <span>ðŸ”¥</span>";
        setTimeout(() => {
        const customization = { dough: selected.dough, sauces: [...sauces], cheeses: [...cheeses], toppings: [...toppings], delivery };
        const unitPrice = currentTotal();
        const item = { key: editingLine?.key || `custom-${Date.now()}`, catalogId: Number(base.id), quantity: editingLine?.quantity || 1, customization, name: `Pizza NÂº ${orderNo}`, description: `${customization.dough} Â· ${customization.sauces.join(" + ") || "no sauce"} Â· ${customization.cheeses.join(" + ") || "no cheese"} Â· ${customization.toppings.join(", ") || "no toppings"} Â· ${delivery}`, imageUrl: productPhoto(base), unitPrice };
        if (editingLine) cart = cart.map(line => line.key === editingKey ? item : line); else { cart.push(item); orderNo++; localStorage.setItem("pizza_order_no", String(orderNo)); }
        saveCart();
        location.href = "/cart.html";
        }, 850);
    };
    draw();
    applyLanguage();
}

function lineProduct(line) { return line.name ? line : products.find(product => Number(product.id) === Number(line.catalogId)) || { name: "Menu item", prix: 0 }; }
function drawCart() {
    const count = cart.reduce((sum, line) => sum + line.quantity, 0);
    const total = cart.reduce((sum, line) => sum + Number(line.unitPrice ?? priceFor(lineProduct(line))) * line.quantity, 0);
    let bar = document.getElementById("sharedCart");
    if (document.getElementById("pizzaProducts")) {
      if (!bar) { bar = document.createElement("div"); bar.id = "sharedCart"; bar.className = "shared-cart-controls"; document.body.appendChild(bar); }
      bar.innerHTML = `<a class="btn btn-primary" href="/cart.html">${t("Your basket")} Â· ${count} Â· ${euroAmount(total)}</a>`;
    }
    const content = document.getElementById("cartContent");
    if (!content) return;
    content.innerHTML = cart.length ? `<div class="basket-lines">${cart.map(line => { const item = lineProduct(line); const isCustom = Boolean(line.customization); return `<article class="basket-line"><img src="${esc(productPhoto(item))}" alt=""><div class="basket-description"><strong>${esc(line.name || item.name)}</strong><small>${esc(line.description || item.description || "")}</small><b>${euroAmount(Number(line.unitPrice ?? priceFor(item)))} each Â· ${euroAmount(Number(line.unitPrice ?? priceFor(item)) * line.quantity)}</b></div><div class="quantity-controls"><button data-minus="${esc(line.key)}" aria-label="Remove one">âˆ’</button><span>${line.quantity}</span><button data-plus="${esc(line.key)}" aria-label="Add one">+</button></div><div class="basket-line-actions">${isCustom ? `<button class="edit-line" data-edit="${esc(line.key)}">Edit</button>` : ""}<button class="remove-line" data-remove="${esc(line.key)}">Remove</button></div></article>`; }).join("")}</div><div class="basket-total"><strong>${t("Order total")}</strong><b>${euroAmount(total)}</b></div>` : `<div class="empty-basket"><span>ðŸ•</span><h2>Your basket is waiting</h2><p>Pick a pizza, dessert or drink from the menu to get started.</p><a class="btn btn-primary" href="/menu.html#pizzas">Explore the menu</a></div>`;
    content.querySelectorAll("[data-plus]").forEach(button => button.onclick = () => changeQuantity(button.dataset.plus, 1));
    content.querySelectorAll("[data-minus]").forEach(button => button.onclick = () => changeQuantity(button.dataset.minus, -1));
    content.querySelectorAll("[data-remove]").forEach(button => button.onclick = () => { cart = cart.filter(line => line.key !== button.dataset.remove); saveCart(); });
    content.querySelectorAll("[data-edit]").forEach(button => button.onclick = () => { const line=cart.find(item => item.key === button.dataset.edit); if (line) location.href = `/customize.html?product=${Number(line.catalogId)}&edit=${encodeURIComponent(line.key)}`; });
    applyLanguage();
}
function changeQuantity(key, delta) {
    const line = cart.find(item => item.key === key);
    if (!line) return;
    line.quantity += delta;
    if (line.quantity <= 0) cart = cart.filter(item => item.key !== key);
    saveCart();
}

async function checkout() {
    if (!localStorage.getItem(menuTokenKey)) { location.href = "/auth.html"; return; }
    if (!cart.length) return;
    const form = document.getElementById("deliveryForm");
    if (!form) { location.href = "/cart.html#delivery"; return; }
    form.hidden = false;
    form.scrollIntoView({ behavior: "smooth", block: "center" });
    form.querySelector("input")?.focus();
}
document.getElementById("checkout")?.addEventListener("click", checkout);
document.getElementById("deliveryForm")?.addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const button = form.querySelector("button[value=confirm]");
    button.disabled = true;
    try {
        const response = await fetch("http://localhost:8080/api/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem(menuTokenKey)}` },
            body: JSON.stringify({
                items: cart.map(line => ({ catalogId: Number(line.catalogId), quantity: line.quantity, ...(line.customization ? { customization: line.customization } : {}) })),
                deliveryAddress: data.get("address"), deliveryPhone: data.get("phone"), deliveryInstructions: data.get("notes")
            })
        });
        if (!response.ok) throw new Error((await response.json()).message || `Order failed (${response.status})`);
        cart = []; saveCart(); form.hidden = true; alert("Order confirmed. Grazie!");
    } catch (error) {
        document.getElementById("deliveryError").textContent = error.message;
    } finally { button.disabled = false; }
});

document.querySelectorAll(".filter-btn").forEach(button => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach(item => item.classList.toggle("active", item === button));
    applyFilter();
    if (activeFilter !== "favorites") document.getElementById(activeFilter)?.scrollIntoView({ behavior: "smooth", block: "start" });
}));
installLanguageControl(); applyLanguage();
if (document.getElementById("pizzaProducts") || document.getElementById("standalonePage") || document.getElementById("cartContent")) load();


