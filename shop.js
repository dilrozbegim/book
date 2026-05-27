// Orqaga qaytish
function goBack() {
  window.history.back();
}

// SAVATNI O‘QISH
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartProducts = document.getElementById("cartProducts");
const subtotalText = document.getElementById("subtotalText");
const shippingText = document.getElementById("shippingText");
const totalPriceLabel = document.getElementById("totalPrice");

let shipping = 6000;

// Funksiya: Cartni render qilish
function renderCart() {
  cartProducts.innerHTML = "";

  cart.forEach((book, index) => {
    if (!book.quantity) book.quantity = 1;

    const productDiv = document.createElement("div");
    productDiv.classList.add("product");

    productDiv.innerHTML = `
      <img src="${book.image}">
      <div>
        <span>${book.title}</span>
      </div>

      <div class="quantity">
        <button class="minus">-</button>
        <label>${book.quantity}</label>
        <button class="plus">+</button>
      </div>

      <div class="delete-box">
        <button class="delete-btn">❌</button>
      </div>

      <label class="price small">${(book.price * book.quantity).toLocaleString()}</label>
    `;

    // DELETE
    const deleteBtn = productDiv.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () => {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    });

    // MINUS
    const minusBtn = productDiv.querySelector(".minus");
    const plusBtn = productDiv.querySelector(".plus");
    const quantityLabel = productDiv.querySelector(".quantity label");
    const priceLabel = productDiv.querySelector(".price.small");

    minusBtn.addEventListener("click", () => {
      if (book.quantity > 1) book.quantity--;
      quantityLabel.textContent = book.quantity;
      priceLabel.textContent = (book.price * book.quantity).toLocaleString();
      updateTotal();
      localStorage.setItem("cart", JSON.stringify(cart));
    });

    // PLUS
    plusBtn.addEventListener("click", () => {
      book.quantity++;
      quantityLabel.textContent = book.quantity;
      priceLabel.textContent = (book.price * book.quantity).toLocaleString();
      updateTotal();
      localStorage.setItem("cart", JSON.stringify(cart));
    });

    cartProducts.appendChild(productDiv);
  });

  updateTotal();
}

// Funksiya: Umumiy summani yangilash
function updateTotal() {
  let subtotal = cart.reduce(
    (sum, book) => sum + (book.price * book.quantity),
    0
  );

  subtotalText.textContent = subtotal.toLocaleString();
  shippingText.textContent = shipping.toLocaleString();

  let total = subtotal + shipping;

  totalPriceLabel.textContent = total.toLocaleString();
}

// FORM VALIDATION VA "TASDIQLASH" TUGMASI
document.querySelector("#userForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.querySelector("#fullname").value.trim();
  const phone = document.querySelector("#phone").value.trim();
  const email = document.querySelector("#email").value.trim();
  const address = document.querySelector("#address").value.trim();

  if (!name || !phone || !email || !address) {
    alert("Iltimos, barcha maydonlarni to‘ldiring!");
    return;
  }

  alert("Ma'lumotlar tasdiqlandi! Endi pastdagi 'Buyurtmani berish' tugmasini bosing.");
});

// 🔥 BUYURTMANI BERISH TUGMASINI TEKSHIRISH 🔥
const checkoutBtn = document.querySelector(".checkout-btn");

checkoutBtn.addEventListener("click", function(e) {
  // Avval havolaga o'tib ketishni to'xtatamiz
  e.preventDefault();

  const name = document.querySelector("#fullname").value.trim();
  const phone = document.querySelector("#phone").value.trim();
  const email = document.querySelector("#email").value.trim();
  const address = document.querySelector("#address").value.trim();

  // 1. Savatda mahsulot borligini tekshirish
  if (cart.length === 0) {
    alert("Savatingiz bo'sh! Iltimos, oldin kitob tanlang.");
    return;
  }

  // 2. Formani to'ldirilganligini tekshirish
  if (!name || !phone || !email || !address) {
    alert("Kechirasiz, avval 'Buyurtma ma'lumotlari'ni to'liq to'ldirishingiz kerak!");
    return;
  }

  // (Ixtiyoriy) Keyingi sahifada ishlatish uchun foydalanuvchi ma'lumotlarini saqlab qo'yish
  const userInfo = { name, phone, email, address };
  localStorage.setItem("userInfo", JSON.stringify(userInfo));

  // Agar hammasi joyida bo'lsa, keyingi sahifaga o'tkazamiz!
  window.location.href = "buyurtma.html";
});

// Dastlab render
renderCart();


// Buyurtmalar tarixini tekshirish
var history = JSON.parse(localStorage.getItem('order_history') || '[]');

if (history.length > 0) {
    console.log("Sizda qabul qilingan buyurtmalar bor:", history);
    // Bu yerda HTML element yaratib, history'ni aylantirib (forEach) 
    // ekranga chiqarishingiz mumkin.
}