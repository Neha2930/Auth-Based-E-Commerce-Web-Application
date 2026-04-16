// Amazon-like Interactive JavaScript
// Form Validation + Shopping APIs + Animations

// Global cart data
let cart = JSON.parse(localStorage.getItem('cart')) || {};

// Form validation (login/register)
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('.auth-form');
    forms.forEach(form => {
        form.addEventListener('submit', validateForm);
    });
});

function validateForm(e) {
    e.preventDefault();
    const form = e.target;
    let valid = true;
    
    // Clear previous errors
    form.querySelectorAll('.error').forEach(el => el.textContent = '');
    
    // Basic validation
    const required = form.querySelectorAll('[required]');
    required.forEach(field => {
        if (!field.value.trim()) {
            showError(field, 'This field is required');
            valid = false;
        }
    });
    
    // Email validation
    const email = form.querySelector('input[type="email"]');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        showError(email, 'Please enter valid email');
        valid = false;
    }
    
    // Password match
    const pass = form.querySelector('input[name="password"]');
    const confirmPass = form.querySelector('input[name="confirm_password"]');
    if (pass && confirmPass && pass.value !== confirmPass.value) {
        showError(confirmPass, 'Passwords must match');
        valid = false;
    }
    
    if (valid) {
        form.submit();
    }
}

function showError(field, message) {
    const errorEl = field.parentNode.querySelector('.error') || 
                    document.createElement('span');
    if (!errorEl.classList.contains('error')) {
        errorEl.classList.add('error');
        field.parentNode.appendChild(errorEl);
    }
    errorEl.textContent = message;
    errorEl.style.color = '#ef4444';
    field.style.borderColor = '#ef4444';
}

// Shopping functionality
    // Use API products (already ₹ INR from backend)
    const products = [];

// Load products on shopping page
if (document.getElementById('products')) {
    displayProducts(products);
    updateCartDisplay();
    
    // Search & filter
    document.getElementById('search').addEventListener('input', filterProducts);
    document.getElementById('filter').addEventListener('change', filterProducts);
}

// Display products
function displayProducts(productsList) {
    const grid = document.getElementById('products');
    grid.innerHTML = productsList.map(p => createProductCard(p)).join('');
}

// Create product card
function createProductCard(product) {
    const total = cart[product.id] ? cart[product.id].quantity * product.price : 0;
    return `
        <div class="product-card">
            <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <h3>${product.name}</h3>
            <div class="price">₹${product.price.toLocaleString('en-IN')}</div>
            <div class="cart-controls">
                <button onclick="changeQuantity(${product.id}, -1)" class="qty-btn">-</button>
                <span class="qty">${cart[product.id]?.quantity || 0}</span>
                <button onclick="changeQuantity(${product.id}, 1)" class="qty-btn">+</button>
                <button onclick="addToCart(${product.id})" class="add-cart-btn">
                    <i class="fas fa-cart-plus"></i> Add
                </button>
                ${total > 0 ? `<div class="subtotal">Subtotal: $${total}</div>` : ''}
            </div>
        </div>
    `;
}

// Cart functions
function addToCart(id) {
    if (!cart[id]) cart[id] = {quantity: 0, price: 0};
    cart[id].quantity++;
    cart[id].price = products.find(p => p.id === id).price;
    saveCart();
    updateCartDisplay();
    animateAddToCart();
}

function changeQuantity(id, delta) {
    if (cart[id]) {
        cart[id].quantity += delta;
        if (cart[id].quantity <= 0) delete cart[id];
        saveCart();
        displayProducts(products); // Refresh grid
        updateCartDisplay();
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartDisplay() {
    const itemCount = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
    const total = Object.values(cart).reduce((sum, item) => sum + (item.quantity * item.price), 0);
    
    document.getElementById('cart-count').textContent = itemCount;
    document.getElementById('total-price').textContent = '₹' + total.toLocaleString('en-IN');
    
    const itemsEl = document.getElementById('cart-items');
    if (itemCount === 0) {
        itemsEl.innerHTML = '<p>Cart empty</p>';
    } else {
        itemsEl.innerHTML = Object.entries(cart).map(([id, item]) => {
            const product = products.find(p => p.id == id);
            return `
                <div class="cart-item">
                    <span>${product.name}</span>
                    <span>₹${item.price.toLocaleString('en-IN')} x ${item.quantity} = ₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
            `;
        }).join('');
    }
}

function filterProducts() {
    const search = document.getElementById('search').value.toLowerCase();
    const filter = document.getElementById('filter').value;
    
    let filtered = products.filter(p => 
        p.name.toLowerCase().includes(search) &&
        (!filter || p.category === filter)
    );
    
    displayProducts(filtered);
}

// Animations
function animateAddToCart() {
    const buttons = document.querySelectorAll('.add-cart-btn');
    buttons.forEach(btn => {
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => btn.style.transform = '', 150);
    });
}

// Modal checkout
document.getElementById('checkout-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('✅ Order placed successfully!\nTotal: $' + 
          document.getElementById('total-price').textContent);
    cart = {};
    saveCart();
    updateCartDisplay();
    closeCheckout();
});

// Theme toggle (bonus)
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
}

