// Cart page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }
    
    // Ensure cart is loaded from script.js
    if (typeof loadCartFromStorage === 'function') {
        loadCartFromStorage();
    } else {
        // Fallback if script.js hasn't loaded yet
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        }
    }
    updateCartDisplay();
    displayCartItems();
    
    const checkoutBtn = document.getElementById('checkout-btn');
    const closeOrder = document.querySelector('.close-order');
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Votre panier est vide !');
                return;
            }
            const orderModal = document.getElementById('order-modal');
            if (orderModal) {
                orderModal.style.display = 'block';
            }
            displayOrderSummary();
        });
    }
    
    if (closeOrder) {
        closeOrder.addEventListener('click', () => {
            const orderModal = document.getElementById('order-modal');
            if (orderModal) {
                orderModal.style.display = 'none';
            }
        });
    }
    
    // Order form submission
    const orderForm = document.getElementById('order-form');
    if (orderForm) {
        orderForm.addEventListener('submit', handleOrderSubmission);
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        const orderModal = document.getElementById('order-modal');
        if (orderModal && e.target === orderModal) {
            orderModal.style.display = 'none';
        }
    });
});

// Display cart items on cart page
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartTotal = document.getElementById('cart-total-price');
    
    if (!cartItemsContainer) {
        return;
    }
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <p class="empty-cart-icon">🛒</p>
                <h3>Votre panier est vide</h3>
                <p>Commencez à ajouter des produits à votre panier !</p>
                <a href="index.html#produits" class="btn-primary">Voir nos produits</a>
            </div>
        `;
        if (cartSubtotal) {
            cartSubtotal.textContent = '0.00 €';
        }
        if (cartTotal) {
            cartTotal.textContent = '0.00 €';
        }
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item-page';
        const itemImage = item.image || 'cheine.jpg';
        cartItem.innerHTML = `
            <div class="cart-item-left">
                <div class="cart-item-image">
                    <img src="${itemImage}" alt="${item.name}" loading="lazy">
                </div>
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-unit">Prix unitaire: ${item.price.toFixed(2)} € / ${item.unit}</p>
                </div>
            </div>
            <div class="cart-item-right">
                <div class="quantity-selector-cart">
                    <button type="button" class="qty-btn" onclick="updateCartQuantity(${index}, -0.5)">−</button>
                    <input type="number" value="${item.quantity}" step="0.5" min="0.5" 
                           onchange="updateCartQuantityInput(${index}, this.value)" class="qty-input">
                    <button type="button" class="qty-btn" onclick="updateCartQuantity(${index}, 0.5)">+</button>
                    <span class="unit-label">m³</span>
                </div>
                <div class="cart-item-total">
                    <span class="item-total-price">${itemTotal.toFixed(2)} €</span>
                </div>
                <button onclick="removeFromCart(${index})" class="btn-remove">
                    🗑️
                </button>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    if (cartSubtotal) {
        cartSubtotal.textContent = total.toFixed(2) + ' €';
    }
    if (cartTotal) {
        cartTotal.textContent = total.toFixed(2) + ' €';
    }
}

// Update cart quantity
function updateCartQuantity(index, change) {
    cart[index].quantity = Math.max(0.5, cart[index].quantity + change);
    saveCartToStorage();
    updateCartDisplay();
    displayCartItems();
}

// Update cart quantity from input
function updateCartQuantityInput(index, value) {
    const numValue = parseFloat(value);
    if (numValue >= 0.5) {
        cart[index].quantity = numValue;
        saveCartToStorage();
        updateCartDisplay();
        displayCartItems();
    }
}

// Display order summary in form
function displayOrderSummary() {
    const orderSummary = document.getElementById('order-summary');
    const orderTotal = document.getElementById('order-total');
    
    if (!orderSummary || !orderTotal) {
        return;
    }
    
    let total = 0;
    let summaryHTML = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        summaryHTML += `
            <div class="summary-item">
                <span>${item.name} (${item.quantity} ${item.unit})</span>
                <span>${itemTotal.toFixed(2)} €</span>
            </div>
        `;
    });
    
    orderSummary.innerHTML = summaryHTML;
    orderTotal.textContent = total.toFixed(2);
}

