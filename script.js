const cartButton = document.querySelector("#cartButton");
const cartPanel = document.querySelector("#cartPanel");
const closeCart = document.querySelector("#closeCart");
const overlay = document.querySelector("#overlay");
const cartCount = document.querySelector("#cartCount");
const cartItems = document.querySelector("#cartItems");
const toast = document.querySelector("#toast");
const menuButton = document.querySelector("#menuButton");
const navigation = document.querySelector("#navigation");
const productModal = document.querySelector("#productModal");
const closeProduct = document.querySelector("#closeProduct");
const galleryImage = document.querySelector("#galleryImage");
const detailName = document.querySelector("#detailName");
const detailPrice = document.querySelector("#detailPrice");
const detailDescription = document.querySelector("#detailDescription");
const detailAdd = document.querySelector("#detailAdd");
const viewLabel = document.querySelector("#viewLabel");
const colorOptions = document.querySelector("#colorOptions");
const selectedColorName = document.querySelector("#selectedColorName");
const detailEyebrow = document.querySelector("#detailEyebrow");
const detailThumbnails = document.querySelector("#detailThumbnails");
const detailSizes = document.querySelector("#detailSizes");
const detailGallery = document.querySelector(".detail-gallery");
const emptyCatalog = document.querySelector("#emptyCatalog");
const accountButton = document.querySelector(".account-button");
const accountModal = document.querySelector("#accountModal");
const closeAccount = document.querySelector("#closeAccount");
const registerForm = document.querySelector("#registerForm");
const registerName = document.querySelector("#registerName");
const registerEmail = document.querySelector("#registerEmail");
const registerError = document.querySelector("#registerError");
const accountSuccess = document.querySelector("#accountSuccess");
const successMessage = document.querySelector("#successMessage");
const editPreferences = document.querySelector("#editPreferences");
const favoritesButton = document.querySelector("#favoritesButton");
const favoritesPanel = document.querySelector("#favoritesPanel");
const closeFavorites = document.querySelector("#closeFavorites");
const favoritesCount = document.querySelector("#favoritesCount");
const favoriteItems = document.querySelector("#favoriteItems");
const favoritesShop = document.querySelector("#favoritesShop");

let cart = [];
let favorites = JSON.parse(localStorage.getItem("carmonFavorites") || "[]");
let activeShoe = null;
let selectedSize = null;
let selectedColor = null;

const shoeDetails = {
  apex: {
    name: "CARMON APEX",
    price: "$2,799",
    color: "red",
    description: "Propulsión avanzada y estabilidad para superar tu mejor marca.",
    colors: [
      { name: "Azul cobalto", tone: "cobalt", hex: "#164ee8" },
      { name: "Naranja fuego", tone: "orange", hex: "#ff5b20" },
      { name: "Negro", tone: "black", hex: "#171717" },
    ],
  },
  air: {
    name: "CARMON AIR",
    price: "$2,199",
    color: "green",
    description: "Comodidad ligera y energía para correr o moverte por la ciudad.",
    colors: [
      { name: "Lima volt", tone: "lime", hex: "#dfff00", check: "#111" },
      { name: "Blanco", tone: "white", hex: "#f1f1ef", check: "#111" },
      { name: "Morado", tone: "purple", hex: "#7445d8" },
    ],
  },
  "cm-street": {
    type: "apparel",
    name: "PLAYERA CM STREET",
    price: "$999",
    eyebrow: "Ropa urbana",
    description: "Playera deportiva de manga larga con diseño CM Street.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Blanco", tone: "white", hex: "#f4f4f2", check: "#111", image: "assets/playera-cm-street.png" },
      { name: "Negro", tone: "black", hex: "#151515", image: "assets/playera-cm-street-negra.png" },
    ],
  },
  "falda-pleat": {
    type: "apparel",
    name: "FALDA CARMON PLEAT",
    price: "$899",
    eyebrow: "Colección mujer",
    description: "Falda deportiva plisada para moverte con comodidad y estilo.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Negro", tone: "black", hex: "#151515", image: "assets/falda-carmon-pleat.png" },
      { name: "Blanco", tone: "white", hex: "#f4f4f2", check: "#111", image: "assets/falda-carmon-pleat-blanca.png" },
      { name: "Beige", tone: "beige", hex: "#cdbda6", check: "#111", image: "assets/falda-carmon-pleat-beige.png" },
      { name: "Morado", tone: "purple", hex: "#634080", image: "assets/falda-carmon-pleat-morada.png" },
      { name: "Rosa", tone: "pink", hex: "#d7889b", image: "assets/falda-carmon-pleat-rosa.png" },
    ],
  },
  "aero-dry": {
    type: "apparel",
    name: "PLAYERA AERO DRY",
    price: "$799",
    eyebrow: "Entrenamiento",
    description: "Playera deportiva de tejido ligero y transpirable.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Gris", tone: "gray", hex: "#9b9da0", check: "#111", image: "assets/playera-aero-gris.png" },
      { name: "Negro", tone: "black", hex: "#151515", image: "assets/playera-aero-negra.png" },
      { name: "Blanco", tone: "white", hex: "#f4f4f2", check: "#111", image: "assets/playera-aero-blanca.png" },
      { name: "Azul", tone: "blue", hex: "#1454c4", image: "assets/playera-aero-azul.png" },
      { name: "Verde", tone: "green", hex: "#14533e", image: "assets/playera-aero-verde.png" },
    ],
  },
  "short-pro": {
    type: "apparel",
    name: "SHORT PRO FLEX",
    price: "$949",
    eyebrow: "Training",
    description: "Short deportivo ligero diseñado para darte libertad de movimiento.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Gris", tone: "gray", hex: "#8f9295", check: "#111", image: "assets/short-pro-gris.png" },
      { name: "Negro", tone: "black", hex: "#151515", image: "assets/short-pro-negro.png" },
      { name: "Blanco", tone: "white", hex: "#f4f4f2", check: "#111", image: "assets/short-pro-blanco.png" },
      { name: "Azul", tone: "blue", hex: "#1454c4", image: "assets/short-pro-azul.png" },
      { name: "Verde", tone: "green", hex: "#14533e", image: "assets/short-pro-verde.png" },
    ],
  },
};

const viewLabels = {
  one: "Vista lateral",
  two: "Vista trasera",
  three: "Vista superior",
};

function toggleCart(open) {
  cartPanel.classList.toggle("open", open);
  overlay.classList.toggle("active", open);
  cartPanel.setAttribute("aria-hidden", String(!open));
}

function toggleFavorites(open) {
  favoritesPanel.classList.toggle("open", open);
  overlay.classList.toggle("active", open);
  favoritesPanel.setAttribute("aria-hidden", String(!open));
}

function renderFavorites() {
  favoritesCount.textContent = favorites.length;
  localStorage.setItem("carmonFavorites", JSON.stringify(favorites));
  document.querySelectorAll(".product-card").forEach((card) => {
    const name = card.querySelector("h3").textContent;
    const button = card.querySelector(".favorite");
    const active = favorites.some((item) => item.name === name);
    button.classList.toggle("active", active);
    button.textContent = active ? "♥" : "♡";
  });

  if (!favorites.length) {
    favoriteItems.innerHTML = '<p class="empty-message">Aún no tienes productos favoritos.</p>';
    return;
  }

  favoriteItems.innerHTML = favorites
    .map((item, index) => `
      <article class="favorite-item">
        <div>
          <h3>${item.name}</h3>
          <p>${item.description} · ${item.price}</p>
        </div>
        <button class="icon-button remove-favorite" data-index="${index}" aria-label="Eliminar ${item.name}">♥</button>
      </article>
    `)
    .join("");
}

function renderCart() {
  cartCount.textContent = cart.length;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-message">Tu bolsa está vacía.</p>';
    return;
  }

  cartItems.innerHTML = cart
    .map((item, index) => `
      <div class="cart-item">
        <span>${item}</span>
        <button class="icon-button remove-item" data-index="${index}" aria-label="Eliminar ${item}">×</button>
      </div>
    `)
    .join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function setGalleryView(view) {
  const product = shoeDetails[activeShoe];
  if (product.type === "apparel") {
    galleryImage.className = "detail-product-photo";
    galleryImage.src = selectedColor.image;
    galleryImage.alt = `${product.name} en color ${selectedColor.name}`;
    viewLabel.textContent = `Color ${selectedColor.name}`;
    return;
  }
  const color = shoeDetails[activeShoe].color;
  galleryImage.src = "assets/carmon-shoe-angles.png";
  galleryImage.className = `gallery-sprite gallery-${color}-${view} tone-${selectedColor.tone}`;
  galleryImage.alt = `${shoeDetails[activeShoe].name}, ${viewLabels[view].toLowerCase()}`;
  viewLabel.textContent = viewLabels[view];
  document.querySelectorAll(".detail-thumb").forEach((thumbnail) => {
    thumbnail.classList.toggle("active", thumbnail.dataset.view === view);
    const image = thumbnail.querySelector("img");
    image.className = `gallery-sprite gallery-${color}-${thumbnail.dataset.view} tone-${selectedColor.tone}`;
  });
}

function selectColor(color, view = "one") {
  selectedColor = color;
  selectedColorName.textContent = color.name;
  document.querySelectorAll(".color-option").forEach((button) => {
    button.classList.toggle("selected", button.dataset.tone === color.tone);
  });
  setGalleryView(view);
}

function renderColors(colors) {
  colorOptions.innerHTML = colors
    .map((color, index) => `
      <button
        class="color-option${index === 0 ? " selected" : ""}"
        type="button"
        data-tone="${color.tone}"
        style="--swatch: ${color.hex}; --check: ${color.check || "white"}"
        aria-label="${color.name}"
        title="${color.name}"
      ></button>
    `)
    .join("");
}

function renderSizes(sizes) {
  detailSizes.innerHTML = sizes.map((size) => `<button type="button">${size}</button>`).join("");
}

function openProduct(shoe) {
  activeShoe = shoe;
  selectedSize = null;
  const product = shoeDetails[shoe];
  selectedColor = product.colors[0];
  detailName.textContent = product.name;
  detailPrice.textContent = product.price;
  detailDescription.textContent = product.description;
  detailEyebrow.textContent = product.eyebrow || "Calzado de running";
  selectedColorName.textContent = selectedColor.name;
  renderColors(product.colors);
  renderSizes(product.sizes || ["25", "25.5", "26", "26.5", "27", "27.5", "28", "29"]);
  detailThumbnails.classList.toggle("hidden", product.type === "apparel");
  detailGallery.classList.toggle("apparel-mode", product.type === "apparel");
  setGalleryView("one");
  productModal.classList.add("open");
  overlay.classList.add("active");
  productModal.setAttribute("aria-hidden", "false");
}

function hideProduct() {
  productModal.classList.remove("open");
  overlay.classList.remove("active");
  productModal.setAttribute("aria-hidden", "true");
}

function openAccount() {
  const savedMember = JSON.parse(localStorage.getItem("carmonMember") || "null");
  if (savedMember) {
    registerName.value = savedMember.name;
    registerEmail.value = savedMember.email;
    document.querySelector("#notifyDiscounts").checked = savedMember.discounts;
    document.querySelector("#notifyStock").checked = savedMember.stock;
    successMessage.textContent = `Tu cuenta está registrada con ${savedMember.email}.`;
    registerForm.style.display = "none";
    accountSuccess.classList.add("show");
  } else {
    registerForm.style.display = "grid";
    accountSuccess.classList.remove("show");
  }
  accountModal.classList.add("open");
  overlay.classList.add("active");
  accountModal.setAttribute("aria-hidden", "false");
}

function hideAccount() {
  accountModal.classList.remove("open");
  overlay.classList.remove("active");
  accountModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", () => {
    const configurableProduct = button.closest("[data-product]");
    if (configurableProduct) {
      openProduct(configurableProduct.dataset.product);
      return;
    }
    cart.push(button.dataset.name);
    renderCart();
    showToast(`${button.dataset.name} se agregó a tu bolsa`);
  });
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest(".remove-item");
  if (!button) return;
  cart.splice(Number(button.dataset.index), 1);
  renderCart();
});

document.querySelectorAll(".favorite").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    const item = {
      name: card.querySelector("h3").textContent,
      description: card.querySelector(".product-info p").textContent,
      price: card.querySelector(".product-info strong").textContent,
    };
    const existingIndex = favorites.findIndex((favorite) => favorite.name === item.name);
    if (existingIndex >= 0) {
      favorites.splice(existingIndex, 1);
      showToast(`${item.name} se quitó de favoritos`);
    } else {
      favorites.push(item);
      showToast(`${item.name} se guardó en favoritos`);
    }
    renderFavorites();
  });
});

let activeCatalogFilter = "all";
let activeCategoryFilter = "all";

function applyProductFilters() {
  let visibleProducts = 0;
  document.querySelectorAll(".product-card").forEach((product) => {
    const categories = product.dataset.category.split(" ");
    const exclusiveFilter = product.dataset.exclusiveFilter;
    const matchesAudience = exclusiveFilter
      ? activeCatalogFilter === exclusiveFilter
      : activeCatalogFilter === "all" || categories.includes(activeCatalogFilter);
    const matchesCategory =
      activeCategoryFilter === "all" || categories.includes(activeCategoryFilter);
    const visible = matchesAudience && matchesCategory;
    product.classList.toggle("hidden", !visible);
    if (visible) visibleProducts += 1;
  });
  emptyCatalog.classList.toggle("show", visibleProducts === 0);
}

document.querySelectorAll("[data-catalog-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    activeCatalogFilter = link.dataset.catalogFilter;
    activeCategoryFilter = "all";
    document.querySelectorAll("[data-category-filter]").forEach((button) => {
      button.classList.remove("active");
    });
    applyProductFilters();
  });
});

document.querySelectorAll("[data-category-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const alreadyActive = button.classList.contains("active");
    activeCategoryFilter = alreadyActive ? "all" : button.dataset.categoryFilter;
    document.querySelectorAll("[data-category-filter]").forEach((item) => {
      item.classList.toggle("active", !alreadyActive && item === button);
    });
    applyProductFilters();
  });
});

cartButton.addEventListener("click", () => toggleCart(true));
closeCart.addEventListener("click", () => toggleCart(false));
overlay.addEventListener("click", () => toggleCart(false));
menuButton.addEventListener("click", () => navigation.classList.toggle("open"));
navigation.addEventListener("click", () => navigation.classList.remove("open"));

document.querySelectorAll(".shoe-card .product-image, .configurable-card .product-image").forEach((image) => {
  const openDetails = (event) => {
    if (event.target.closest("button")) return;
    const card = image.closest(".product-card");
    openProduct(card.dataset.shoe || card.dataset.product);
  };
  image.addEventListener("click", openDetails);
  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const card = image.closest(".product-card");
      openProduct(card.dataset.shoe || card.dataset.product);
    }
  });
});

document.querySelectorAll(".detail-thumb").forEach((thumbnail) => {
  thumbnail.addEventListener("click", () => setGalleryView(thumbnail.dataset.view));
});

colorOptions.addEventListener("click", (event) => {
  const button = event.target.closest(".color-option");
  if (!button) return;
  const color = shoeDetails[activeShoe].colors.find((item) => item.tone === button.dataset.tone);
  const activeView = document.querySelector(".detail-thumb.active");
  selectColor(color, activeView ? activeView.dataset.view : "one");
});

detailSizes.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  detailSizes.querySelectorAll("button").forEach((size) => size.classList.remove("selected"));
  button.classList.add("selected");
  selectedSize = button.textContent;
});

detailAdd.addEventListener("click", () => {
  if (!selectedSize) {
    showToast("Selecciona una talla");
    return;
  }
  cart.push(`${shoeDetails[activeShoe].name} · ${selectedColor.name} · Talla ${selectedSize}`);
  renderCart();
  showToast("Producto agregado a tu bolsa");
  hideProduct();
});

closeProduct.addEventListener("click", hideProduct);
overlay.addEventListener("click", hideProduct);
accountButton.addEventListener("click", openAccount);
closeAccount.addEventListener("click", hideAccount);
overlay.addEventListener("click", hideAccount);

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = registerName.value.trim();
  const email = registerEmail.value.trim();
  if (!name || !registerEmail.validity.valid) {
    registerError.textContent = "Escribe tu nombre y un correo electrónico válido.";
    return;
  }
  const member = {
    name,
    email,
    discounts: document.querySelector("#notifyDiscounts").checked,
    stock: document.querySelector("#notifyStock").checked,
  };
  localStorage.setItem("carmonMember", JSON.stringify(member));
  registerError.textContent = "";
  successMessage.textContent = `Te avisaremos en ${email} según tus preferencias.`;
  registerForm.style.display = "none";
  accountSuccess.classList.add("show");
  showToast("Cuenta CARMON creada correctamente");
});

editPreferences.addEventListener("click", () => {
  accountSuccess.classList.remove("show");
  registerForm.style.display = "grid";
});

favoritesButton.addEventListener("click", () => toggleFavorites(true));
closeFavorites.addEventListener("click", () => toggleFavorites(false));
favoritesShop.addEventListener("click", () => toggleFavorites(false));
overlay.addEventListener("click", () => toggleFavorites(false));
favoriteItems.addEventListener("click", (event) => {
  const button = event.target.closest(".remove-favorite");
  if (!button) return;
  favorites.splice(Number(button.dataset.index), 1);
  renderFavorites();
});

renderFavorites();
