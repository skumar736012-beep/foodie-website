
import './style.css'

const foodItems = [
  {
    name: 'Classic Burger',
    price: 149,
    category: 'Burgers',
    description: 'Juicy and delicious burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500'
  },
  {
    name: 'Cheese Pizza',
    price: 199,
    category: 'Pizza',
    description: 'Delicious cheesy pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500'
  },
  {
    name: 'White Sauce Pasta',
    price: 179,
    category: 'Pasta',
    description: 'Creamy white sauce pasta',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500'
  },
  {
    name: 'French Fries',
    price: 99,
    category: 'Snacks',
    description: 'Crispy golden french fries',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500'
  },
  {
    name: 'Fresh Salad',
    price: 129,
    category: 'Healthy',
    description: 'Fresh and healthy salad',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500'
  },
  {
    name: 'Chocolate Cake',
    price: 149,
    category: 'Desserts',
    description: 'Rich chocolate cake',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500'
  }
]

const categories = [
  { name: 'All', icon: '🍽️' },
  { name: 'Burgers', icon: '🍔' },
  { name: 'Pizza', icon: '🍕' },
  { name: 'Pasta', icon: '🍝' },
  { name: 'Snacks', icon: '🍟' },
  { name: 'Healthy', icon: '🥗' },
  { name: 'Desserts', icon: '🍰' }
]

let cart = []

document.querySelector('#app').innerHTML = `
  <nav class="navbar">
    <h2 class="logo">foodie<span>.</span></h2>
    <div class="nav-links">
      <a href="#home">Home</a>
      <a href="#categories">Categories</a>
      <a href="#popular">Popular</a>
      <a href="#contact">Contact</a>
      <button id="cartBtn">🛒 My Cart (0)</button>
    </div>
  </nav>

  <section class="hero" id="home">
    <div class="hero-content">
      <p class="tagline">FRESH FOOD • FAST DELIVERY</p>
      <h1>Delicious food,<br>delivered to your door</h1>
      <p>Discover delicious meals made with love and delivered fresh to you.</p>
      <a href="#popular" class="hero-btn">Explore Food →</a>
    </div>
    <div class="hero-image">
      <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700" alt="Delicious burger">
    </div>
  </section>

  <section class="categories" id="categories">
    <h2>Explore categories</h2>
    <p>Find something delicious for every craving</p>
    <div class="category-grid">
      ${categories.map(category => `
        <div class="category-card" data-category="${category.name}">
          <span>${category.icon}</span>
          <h3>${category.name}</h3>
        </div>
      `).join('')}
    </div>
  </section>

  <section class="popular" id="popular">
     <h2>Popular Right Now</h2>
     <p>Our most loved dishes</p>

     <div class="food-controls">
      <input
        type="text"
       id="foodSearch"
       placeholder="🔍 Search your favourite food..."
     >
     <select id="priceSort">
       <option value="">Sort by Price</option>
       <option value="low-high">Price: Low to High</option>
       <option value="high-low">Price: High to Low</option>
     </select>
     

     </div>
    <div class="food-grid">
      ${foodItems.map((food, index) => `
        <div class="food-card">
          <img src="${food.image}" alt="${food.name}">
          <div class="food-info">
            <h3>${food.name}</h3>
            <p>${food.description}</p>
            <div class="food-bottom">
              <strong>₹${food.price}</strong>
              <button class="add-btn" data-index="${index}">Add to Cart +</button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  </section>

  <footer id="contact">
    <h2>foodie.</h2>
    <p>Good Food, Good Mood!</p>
    <p>© 2026 Foodie. All rights reserved.</p>
  </footer>

  <div class="cart-overlay" id="cartOverlay"></div>

  <aside class="cart-drawer" id="cartDrawer">
    <div class="cart-header">
      <h2>My Shopping Cart</h2>
      <button id="closeCart">✕</button>
    </div>
    <div class="cart-items" id="cartItems">
      <p class="empty-cart">Your cart is empty!</p>
    </div>
    <div class="cart-footer">
      <div class="cart-total">
        <span>Total Amount</span>
        <strong id="cartTotal">₹0</strong>
      </div>
      <button class="checkout-btn" id="checkoutBtn">
        Proceed to Checkout →
      </button>
    </div>
  </aside>
`

function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.quantity, 0)
  document.querySelector('#cartBtn').textContent = `🛒 My Cart (${count})`
}

function renderCart() {
  const cartItems = document.querySelector('#cartItems')

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty!</p>'
  } else {
    cartItems.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}"
          onerror="this.src='https://placehold.co/100x100?text=Food'">

        <div class="cart-item-info">
          <h3>${item.name}</h3>
          <strong>₹${item.price * item.quantity}</strong>

          <div class="quantity-controls">
            <button class="quantity-btn" data-action="decrease" data-index="${index}">−</button>
            <span>${item.quantity}</span>
            <button class="quantity-btn" data-action="increase" data-index="${index}">+</button>
            <button class="remove-btn" data-action="remove" data-index="${index}">Remove</button>
          </div>
        </div>
      </div>
    `).join('')
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  document.querySelector('#cartTotal').textContent = `₹${total}`
  updateCartCount()
}

function attachCartEvents() {
  document.querySelectorAll('.add-btn').forEach(button => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.index)
      const food = foodItems[index]
      const existingItem = cart.find(item => item.name === food.name)

      if (existingItem) {
        existingItem.quantity++
      } else {
        cart.push({ ...food, quantity: 1 })
      }

      renderCart()
      button.textContent = 'Added ✓'
    })
  })
}


function displayFood(items) {
  document.querySelector('.food-grid').innerHTML = items.map(food => {
    const index = foodItems.indexOf(food)

    return `
      <div class="food-card">
        <img src="${food.image}" alt="${food.name}">
        <div class="food-info">
          <h3>${food.name}</h3>
          <p>${food.description}</p>
          <div class="food-bottom">
            <strong>₹${food.price}</strong>
            <button class="add-btn" data-index="${index}">
              Add to Cart +
            </button>
          </div>
        </div>
      </div>
    `
  }).join('')

  attachCartEvents()
}

// Search functionality
document.querySelector('#foodSearch').addEventListener('input', event => {
  searchText = event.target.value.toLowerCase().trim()
  applyFilters()
})
document.querySelector('#priceSort').addEventListener('change', event => {
  sortOrder = event.target.value
  applyFilters()
})

let selectedCategory = 'All'
let searchText = ''
let sortOrder = ''
function applyFilters() {
  let filteredFood = foodItems.filter(food => {
    const matchesCategory =
      selectedCategory === 'All' || food.category === selectedCategory

    const matchesSearch =
      food.name.toLowerCase().includes(searchText)

    return matchesCategory && matchesSearch
  })

  if (sortOrder === 'low-high') {
    filteredFood.sort((a, b) => a.price - b.price)
  } 
  else if (sortOrder === 'high-low') {
    filteredFood.sort((a, b) => b.price - a.price)
  }

  displayFood(filteredFood)
}
document.querySelector('.category-grid').addEventListener('click', event => {
  const card = event.target.closest('.category-card')
  if (!card) return

  selectedCategory = card.dataset.category
  applyFilters()
})


document.querySelector('#cartItems').addEventListener('click', event => {
  const button = event.target.closest('[data-action]')
  if (!button) return

  const index = Number(button.dataset.index)
  const action = button.dataset.action

  if (action === 'increase') cart[index].quantity++

  if (action === 'decrease') {
    cart[index].quantity--
    if (cart[index].quantity <= 0) cart.splice(index, 1)
  }

  if (action === 'remove') cart.splice(index, 1)

  renderCart()
})

const cartDrawer = document.querySelector('#cartDrawer')
const cartOverlay = document.querySelector('#cartOverlay')

function openCart() {
  renderCart()
  cartDrawer.classList.add('active')
  cartOverlay.classList.add('active')
}

function closeCart() {
  cartDrawer.classList.remove('active')
  cartOverlay.classList.remove('active')
}

document.querySelector('#cartBtn').addEventListener('click', openCart)
document.querySelector('#closeCart').addEventListener('click', closeCart)
cartOverlay.addEventListener('click', closeCart)

document.querySelector('#checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your cart is empty!')
    return
  }

  localStorage.setItem('foodieCart', JSON.stringify(cart))

  window.location.href = '/checkout.html'
})

attachCartEvents()
updateCartCount()
