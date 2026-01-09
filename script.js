// Products data
const products = [
    {
        id: 6,
        name: "Mélange Premium",
        description: "Notre sélection premium allie les meilleures essences de bois pour un chauffage optimal. Ce mélange exclusif combine du chêne pour sa longévité de combustion, du hêtre pour son excellent pouvoir calorifique et du charme pour sa qualité supérieure. Idéal pour ceux qui recherchent la meilleure qualité et une combustion uniforme tout au long de l'hiver. Bois séché naturellement pendant minimum 24 mois pour garantir un taux d'humidité optimal inférieur à 20%. Conditionné en stères de 1m³, livré prêt à l'emploi.",
        price: 88,
        image: "cheine.jpg",
        unit: "m³",
        featured: true
    },
    {
        id: 1,
        name: "Chêne",
        description: "Le chêne est reconnu comme l'un des meilleurs bois de chauffage grâce à sa densité exceptionnelle et son pouvoir calorifique élevé. Ce bois dur brûle lentement et produit une chaleur constante sur une longue durée, parfait pour chauffer efficacement votre intérieur. Sa combustion est propre avec peu de résidus et une faible émission de fumée. Le chêne nécessite un séchage prolongé (minimum 24 mois) pour optimiser ses performances. Une fois sec, il offre un rendement énergétique remarquable et convient parfaitement aux poêles et cheminées. Livré en bûches de 33 ou 50 cm selon vos besoins.",
        price: 85,
        image: "cheine.jpg",
        unit: "m³"
    },
    {
        id: 2,
        name: "Hêtre",
        description: "Le hêtre est un bois dense et compact qui offre un excellent compromis entre qualité et facilité d'utilisation. Son pouvoir calorifique est remarquable et il s'enflamme relativement facilement par rapport aux autres bois durs. Le hêtre brûle avec une belle flamme régulière et produit peu d'étincelles, ce qui en fait un choix sûr pour vos foyers. Séché naturellement pendant au moins 18 mois, il conserve bien sa forme et se manipule facilement. Idéal pour un usage quotidien, le hêtre vous assure un confort thermique optimal avec un rendement énergétique constant. Parfait pour les cheminées ouvertes et les poêles à bois modernes.",
        price: 90,
        image: "hetre.jpg",
        unit: "m³"
    },
    {
        id: 3,
        name: "Frêne",
        description: "Le frêne est apprécié pour sa polyvalence et son excellent rapport qualité-prix. Ce bois dur présente l'avantage unique de pouvoir brûler même légèrement humide, ce qui le rend pratique en début de saison. Néanmoins, bien séché, il révèle tout son potentiel calorifique. Le frêne brûle rapidement mais efficacement, produisant une chaleur agréable et régulière. Il s'allume facilement et convient parfaitement pour démarrer un feu ou alimenter régulièrement votre appareil de chauffage. Séché pendant minimum 18 mois, il est livré prêt à l'emploi. Un choix économique qui ne sacrifie pas la qualité, parfait pour les utilisations fréquentes.",
        price: 80,
        image: "frene.jpg",
        unit: "m³"
    },
    {
        id: 4,
        name: "Bouleau",
        description: "Le bouleau est un bois tendre reconnu pour sa facilité d'allumage et sa combustion rapide. Grâce à sa teneur en huiles naturelles, il s'enflamme très facilement même par temps humide, ce qui en fait le compagnon idéal pour démarrer vos feux. Sa combustion est vive avec de belles flammes qui créent une atmosphère chaleureuse. Bien qu'il brûle plus rapidement que les bois durs, le bouleau complète parfaitement un approvisionnement en bois de chauffage en servant d'allume-feu naturel. Séché pendant 12 à 18 mois, il est léger et facile à manipuler. Parfait pour les soirées d'hiver ou en complément d'autres essences pour varier les plaisirs.",
        price: 70,
        image: "bouleau.jpg",
        unit: "m³"
    },
    {
        id: 5,
        name: "Charme",
        description: "Le charme est considéré comme l'un des meilleurs bois de chauffage disponibles, avec des performances exceptionnelles. Son pouvoir calorifique est l'un des plus élevés de tous les bois, et sa densité permet une combustion très longue et régulière. Le charme brûle lentement tout en dégageant une chaleur intense et constante, parfait pour les journées les plus froides. Il produit peu de fumée et très peu de cendres, facilitant l'entretien de votre foyer. Séché naturellement pendant minimum 24 mois pour garantir ses qualités optimales, le charme est un investissement dans le confort et l'efficacité. Le choix premium pour ceux qui recherchent l'excellence et la durabilité.",
        price: 95,
        image: "charme.jpg",
        unit: "m³"
    }
];

// Cart management
let cart = [];

// Load products on page load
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
    
    if (typeof loadProducts === 'function') {
        loadProducts();
    }
    loadCartFromStorage();
    updateCartDisplay();
    
    // Order modal controls (only if on index page)
    const orderModal = document.getElementById('order-modal');
    if (orderModal) {
        const closeOrder = document.querySelector('.close-order');
        if (closeOrder) {
            closeOrder.addEventListener('click', () => {
                orderModal.style.display = 'none';
            });
        }
        
        // Order form submission
        const orderForm = document.getElementById('order-form');
        if (orderForm) {
            orderForm.addEventListener('submit', handleOrderSubmission);
        }
        
        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === orderModal) {
                orderModal.style.display = 'none';
            }
        });
    }
});

// Load and display products
function loadProducts() {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';
    
    // Separate featured product
    const featuredProduct = products.find(p => p.featured);
    const otherProducts = products.filter(p => !p.featured);
    
    // Display featured product first (large)
    if (featuredProduct) {
        const featuredCard = document.createElement('div');
        featuredCard.className = 'product-card featured-product';
        featuredCard.innerHTML = `
            <div class="product-image featured-image">
                <img src="${featuredProduct.image}" alt="${featuredProduct.name}" loading="lazy">
            </div>
            <h3 class="product-title">${featuredProduct.name}</h3>
            <p class="product-description">${featuredProduct.description}</p>
            <div class="product-price">${featuredProduct.price.toFixed(2)} € / ${featuredProduct.unit}</div>
            <div class="quantity-selector">
                <label>Quantité en m³:</label>
                <div class="quantity-controls">
                    <button type="button" class="qty-btn" onclick="decreaseQuantity(${featuredProduct.id})">−</button>
                    <input type="number" id="qty-${featuredProduct.id}" min="0.5" value="1" step="0.5" class="qty-input">
                    <button type="button" class="qty-btn" onclick="increaseQuantity(${featuredProduct.id})">+</button>
                </div>
            </div>
            <button class="btn-add-cart" onclick="addToCart(${featuredProduct.id})">
                Ajouter au panier
            </button>
        `;
        productsGrid.appendChild(featuredCard);
    }
    
    // Display other products in grid
    otherProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">${product.price.toFixed(2)} € / ${product.unit}</div>
            <div class="quantity-selector">
                <label>Quantité en m³:</label>
                <div class="quantity-controls">
                    <button type="button" class="qty-btn" onclick="decreaseQuantity(${product.id})">−</button>
                    <input type="number" id="qty-${product.id}" min="0.5" value="1" step="0.5" class="qty-input">
                    <button type="button" class="qty-btn" onclick="increaseQuantity(${product.id})">+</button>
                </div>
            </div>
            <button class="btn-add-cart" onclick="addToCart(${product.id})">
                Ajouter au panier
            </button>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Quantity control functions
function increaseQuantity(productId) {
    const input = document.getElementById(`qty-${productId}`);
    const currentValue = parseFloat(input.value) || 0.5;
    input.value = (currentValue + 0.5).toFixed(1);
}

function decreaseQuantity(productId) {
    const input = document.getElementById(`qty-${productId}`);
    const currentValue = parseFloat(input.value) || 0.5;
    if (currentValue > 0.5) {
        input.value = (currentValue - 0.5).toFixed(1);
    }
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const quantityInput = document.getElementById(`qty-${productId}`);
    const quantity = parseFloat(quantityInput.value) || 1;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    saveCartToStorage();
    updateCartDisplay();
    
    // Show feedback
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = '✓ Ajouté !';
    btn.style.background = '#6fb847';
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
    }, 1000);
}


// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCartToStorage();
    updateCartDisplay();
    // If on cart page, refresh the display
    if (typeof displayCartItems === 'function' && document.getElementById('cart-items-container')) {
        displayCartItems();
    }
}

// Update cart display
function updateCartDisplay() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountEl = document.getElementById('cart-count');
    const cartBadgeEl = document.getElementById('cart-badge');
    
    if (cartCountEl) {
        cartCountEl.textContent = cartCount;
    }
    if (cartBadgeEl) {
        cartBadgeEl.textContent = cartCount;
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

// Générer une référence de commande (même format que le serveur)
function generateOrderReference() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `BOIS-${timestamp}-${random}`;
}

// Handle order form submission
function handleOrderSubmission(e) {
    e.preventDefault();
    
    // Vérifier que tous les éléments du formulaire existent
    const nomEl = document.getElementById('nom');
    const emailEl = document.getElementById('email');
    const telephoneEl = document.getElementById('telephone');
    const adresseEl = document.getElementById('adresse');
    const codePostalEl = document.getElementById('code-postal');
    const villeEl = document.getElementById('ville');
    const dateLivraisonEl = document.getElementById('date-livraison');
    const notesEl = document.getElementById('notes');
    
    if (!nomEl || !emailEl || !telephoneEl || !adresseEl || !codePostalEl || !villeEl || !dateLivraisonEl) {
        alert('Erreur : certains champs du formulaire sont manquants.');
        return;
    }
    
    // Générer la référence de commande localement
    const orderReference = generateOrderReference();
    
    const formData = {
        nom: nomEl.value,
        email: emailEl.value,
        telephone: telephoneEl.value,
        adresse: adresseEl.value,
        codePostal: codePostalEl.value,
        ville: villeEl.value,
        dateLivraison: dateLivraisonEl.value,
        notes: notesEl ? notesEl.value : '',
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        reference: orderReference
    };
    
    // Sauvegarder les infos de la commande + référence pour la page de confirmation
    const lastOrder = {
        ...formData,
        reference: orderReference,
        total: formData.total
    };
    sessionStorage.setItem('lastOrder', JSON.stringify(lastOrder));

    // Vider le panier et mettre à jour l'affichage
    cart = [];
    saveCartToStorage();
    updateCartDisplay();

    // Fermer le modal si il existe
    const orderModal = document.getElementById('order-modal');
    if (orderModal) {
        orderModal.style.display = 'none';
    }

    // Rediriger immédiatement vers la page de confirmation de paiement
    window.location.href = 'confirmation.html';
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

