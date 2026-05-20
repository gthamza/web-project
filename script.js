const products = [
  {
    id: 1,
    name: "Cheese Burger",
    price: 10,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Pizza",
    price: 15,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "French Fries",
    price: 8,
    image:
      "https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Sandwich",
    price: 12,
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=1000&auto=format&fit=crop",
  },
];

const productsContainer = document.getElementById("products");
const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

let cart = [];

// Display Products

function displayProducts(items) {
  productsContainer.innerHTML = "";

  items.forEach((product) => {
    productsContainer.innerHTML += `
      <div class="card">
        <img src="${product.image}">
        
        <div class="card-content">
          <h3>${product.name}</h3>
          
          <p class="price">$${product.price}</p>

          <button onclick="addToCart(${product.id})">
            Add To Cart
          </button>
        </div>
      </div>
    `;
  });
}

displayProducts(products);

// Add To Cart

function addToCart(id) {
  const item = products.find((product) => product.id === id);

  cart.push(item);

  updateCart();

  // Toast Message
  showToast(`${item.name} added to cart 🛒`);
}

// Update Cart

function updateCart() {
  cartItems.innerHTML = "";

  let grandTotal = 0;

  cart.forEach((item, index) => {
    grandTotal += item.price;

    cartItems.innerHTML += `
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <p>$${item.price}</p>
        </div>

        <button onclick="removeItem(${index})">
          ❌
        </button>
      </div>
    `;
  });

  total.innerText = grandTotal;

  cartCount.innerText = cart.length;
}

// Remove Item

function removeItem(index) {
  showToast(`${cart[index].name} removed ❌`);

  cart.splice(index, 1);

  updateCart();
}

// Toggle Cart

function toggleCart() {
  document.getElementById("cart").classList.toggle("active");
}

// Search

document.getElementById("search").addEventListener("keyup", (e) => {
  const value = e.target.value.toLowerCase();

  const filtered = products.filter((product) =>
    product.name.toLowerCase().includes(value),
  );

  displayProducts(filtered);
});

// Checkout Functionality

document.querySelector(".checkout-btn").addEventListener("click", checkout);

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let orderSummary = "🧾 Order Summary\n\n";

  cart.forEach((item) => {
    orderSummary += `${item.name} - $${item.price}\n`;
  });

  orderSummary += `\nTotal: $${total.innerText}`;

  alert(orderSummary);

  // Clear Cart After Checkout
  cart = [];

  updateCart();

  // Close Cart
  document.getElementById("cart").classList.remove("active");

  showToast("Order placed successfully 🎉");
}

// Toast Notification

function showToast(message) {
  const toast = document.createElement("div");

  toast.className = "toast";

  toast.innerText = message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2500);
}
