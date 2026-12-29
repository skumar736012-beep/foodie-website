
import './src/style.css'

// Get cart data saved by the homepage
const cart = JSON.parse(localStorage.getItem('foodieCart')) || []

const checkoutItems = document.querySelector('#checkout-items')
const totalElement = document.querySelector('#checkout-total')

function displayOrder() {
  if (cart.length === 0) {
    checkoutItems.innerHTML = '<p>Your cart is empty. <a href="/">Go shopping</a></p>'
    totalElement.textContent = '₹0'
    return
  }

  let total = 0

  checkoutItems.innerHTML = cart.map(item => {
    const itemTotal = item.price * item.quantity
    total += itemTotal

    return `
      <div class="checkout-item">
        <span>${item.name} × ${item.quantity}</span>
        <strong>₹${itemTotal}</strong>
      </div>
    `
  }).join('')

  totalElement.textContent = `₹${total}`
}

displayOrder()

document.querySelector('#checkout-form').addEventListener('submit', (event) => {
  event.preventDefault()

  if (cart.length === 0) {
    alert('Your cart is empty!')
    return
  }
  const customerName = document.querySelector('#customer-name').value
const customerPhone = document.querySelector('#customer-phone').value
const customerAddress = document.querySelector('#customer-address').value

   const total = cart.reduce((sum, item) => {
     return sum + item.price * item.quantity
    }, 0)
    const order = {
  id: 'FD' + Date.now(),
  name: customerName,
  phone: customerPhone,
  address: customerAddress,
  total: total
}

   // Save the latest order
localStorage.setItem('foodieLastOrder', JSON.stringify(order))

// Save all previous orders
const previousOrders = JSON.parse(
  localStorage.getItem('foodieOrders')
) || []

previousOrders.push({
  ...order,
  items: cart.map(item => ({
    name: item.name,
    price: item.price,
    quantity: item.quantity
  })),
  status: 'Confirmed',
  date: new Date().toLocaleString()
})

localStorage.setItem('foodieOrders', JSON.stringify(previousOrders))

// Clear cart and open success page
localStorage.removeItem('foodieCart')

window.location.href = '/order-success.html'
  alert(
    `Thank you, ${customerName}!\n\n` +
    `Your order has been placed successfully.\n` +
    `Mobile: ${customerPhone}\n` +
    `Total Amount: ₹${total}\n\n` +
    `Delivery Address: ${customerAddress}`
  )

  localStorage.removeItem('foodieCart')
  window.location.href = '/'
})