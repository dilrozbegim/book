function openDetails(title, author, price, img) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalAuthor").textContent = "Muallif: " + author;
  document.getElementById("modalPrice").textContent = "Narx: " + price;
  document.getElementById("modalImage").src = img;

  document.getElementById("bookModal").style.display = "flex";

  count = 0; // har yangi kitob ochilganda qaytadan boshlansin
  document.getElementById("cartCount").textContent = count;
}

function closeModal() {
  document.getElementById("bookModal").style.display = "none";
}

let count = 0;
function addCount() {
  count++;
  document.getElementById("cartCount").textContent = count;
}
        function goBack() {
            window.history.back();
        }