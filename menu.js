+
// FILTER MENU

function filterMenu(category, event) {
  const items = document.querySelectorAll(".menu-item");

  items.forEach(item => {
    if (category === "all" || item.classList.contains(category)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });

  const buttons = document.querySelectorAll(".categories button");
  buttons.forEach(btn => btn.classList.remove("active"));

  event.target.classList.add("active");
}


// ===============================
// CART SYSTEM
// ===============================
let cartCount = 0;
let cartItems = [];


function addToCart(itemName) {
  cartCount++;
  cartItems.push(itemName);

  document.getElementById("cart-count").innerText = cartCount;

  updateCartUI();
}


function updateCartUI() {
  const list = document.getElementById("cart-items");
  list.innerHTML = "";

  cartItems.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${item}
      <button onclick="removeFromCart(${index})" 
              style="float:right; border:none; background:red; color:white; border-radius:5px;">
        x
      </button>
    `;

    list.appendChild(li);
  });
}


function removeFromCart(index) {
  cartItems.splice(index, 1);
  cartCount--;

  document.getElementById("cart-count").innerText = cartCount;

  updateCartUI();
}

function toggleCart() {
  const cartBox = document.getElementById("cart-box");
  cartBox.classList.toggle("d-none");
}



document.addEventListener("click", function (e) {
  const cartBox = document.getElementById("cart-box");
  const cartIcon = document.querySelector(".fa-cart-plus");

  if (!cartBox.contains(e.target) && !cartIcon.contains(e.target)) {
    cartBox.classList.add("d-none");
  }
});