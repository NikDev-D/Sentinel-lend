document.addEventListener("DOMContentLoaded", () => {
  const ctaButton = document.querySelector(".cta__button");
  const cart = document.querySelector(".cart");
  const overlay = document.querySelector(".cart__overlay");
  const body = document.body;
  const cartClose = document.querySelector(".cart__close");

  if (!ctaButton || !cart || !overlay) return;

  ctaButton.addEventListener("click", () => {
    cart.classList.add("cart-active");
    overlay.classList.add("cart__overlay--active");
    body.style.overflow = "hidden";
  });

  cartClose.addEventListener("click", () => {
    cart.classList.remove("cart-active");
    overlay.classList.remove("cart__overlay--active");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const select = document.querySelector(".bundle__dropdown");
  const colorValue = document.querySelector(".cart-item__color-value");
  const cartImage = document.querySelector(".cart-item__image img");

  if (!select || !colorValue || !cartImage) return;

  const colorImages = {
    Black: "images/options/option-1.webp",
    Brown: "images/options/option-2.webp",
    Olive: "images/options/option-3.webp",
  };

  const updateCartColor = () => {
    const text = select.options[select.selectedIndex].text;

    // 1️⃣ текст цвета в корзине
    colorValue.textContent = text;

    // 2️⃣ картинка в корзине
    if (colorImages[text]) {
      cartImage.src = colorImages[text];
    }
  };

  // при смене цвета
  select.addEventListener("change", updateCartColor);

  // при первой загрузке
  updateCartColor();
});
document.addEventListener("DOMContentLoaded", () => {
  const checkoutBtn = document.querySelector(".cart__checkout");
  const wrapper = document.querySelector(".wrapper");
  const mainOrder = document.querySelector(".main-order");
  const cart = document.querySelector(".cart");
  const overlay = document.querySelector(".cart__overlay");
  const body = document.body; // ← ВОТ ЭТОГО НЕ ХВАТАЛО

  if (!checkoutBtn || !wrapper || !mainOrder || !cart || !overlay) return;

  checkoutBtn.addEventListener("click", () => {
    // переключаем экраны
    wrapper.style.display = "none";
    mainOrder.style.display = "block";

    // закрываем корзину и overlay
    cart.classList.remove("cart-active");
    overlay.classList.remove("cart__overlay--active");
    body.style.overflow = "";
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const checkoutBtn = document.querySelector(".cart__checkout");

  const cartColor = document.querySelector(".cart-item__color-value");
  const cartImage = document.querySelector(".cart-item__image img");

  const orderColor = document.querySelector(".order__product-color");
  const orderImage = document.querySelector(".order__product-image");

  if (!checkoutBtn || !cartColor || !cartImage || !orderColor || !orderImage) {
    return;
  }

  checkoutBtn.addEventListener("click", () => {
    // 👉 цвет
    const colorText = cartColor.textContent.trim();
    orderColor.textContent = `Color: ${colorText}`;

    // 👉 картинка
    orderImage.src = cartImage.src;
    orderImage.alt = cartImage.alt || "";
  });
});
