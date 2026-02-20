const fruits = [
  { id: 1, name: "Hass Avocado", price: 80, nutrients: "Healthy Fats, Vit E", rating: 5, img: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=300" },
  { id: 2, name: "Ngowe Mango", price: 150, nutrients: "Vit C, Fiber", rating: 4, img: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=300" },
  { id: 3, name: "Purple Passion", price: 200, nutrients: "Antioxidants, Vit A", rating: 5, img: "https://images.unsplash.com/photo-1534444561582-7800049007e4?w=300" },
  // ... Repeat this object pattern for the remaining 30 fruits
];

let cart = [];

// Initialize Shop
function displayFruits() {
  const grid = document.getElementById('product-grid');
  grid.innerHTML = fruits.map(fruit => `
      <div class="card">
          <img src="${fruit.img}" alt="${fruit.name}">
          <h3>${fruit.name}</h3>
          <p class="nutrients">${fruit.nutrients}</p>
          <div class="rating">${'★'.repeat(fruit.rating)}${'☆'.repeat(5-fruit.rating)}</div>
          <p><strong>KES ${fruit.price}</strong></p>
          <button class="add-btn" onclick="addToCart(${fruit.id})">Add to Basket</button>
      </div>
  `).join('');
}

function addToCart(id) {
  const fruit = fruits.find(f => f.id === id);
  cart.push(fruit);
  updateUI();
}

function updateUI() {
  document.getElementById('cart-count').innerText = cart.length;
  const cartItems = document.getElementById('cart-items');
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  
  cartItems.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
          <span>${item.name}</span>
          <span>KES ${item.price} <i class="fa-solid fa-trash" onclick="removeFromCart(${index})" style="color:red; cursor:pointer; margin-left:10px;"></i></span>
      </div>
  `).join('');
  
  document.getElementById('cart-total').innerText = `KES ${total}`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateUI();
}

function clearCart() {
  cart = [];
  updateUI();
}

function toggleCart() {
  document.getElementById('cart-sidebar').classList.toggle('active');
}

function sendWhatsApp() {
  if(cart.length === 0) return alert("Your cart is empty!");
  
  let message = "🍎 *FruitStore.ke Order* 🍎%0A%0A";
  cart.forEach((item, i) => {
      message += `${i+1}. ${item.name} - KES ${item.price}%0A`;
  });
  
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  message += `%0A*Total: KES ${total}*%0A%0APlease confirm my delivery!`;
  
  const phone = "254700000000"; // Replace with your Kenyan number
  window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}

displayFruits();