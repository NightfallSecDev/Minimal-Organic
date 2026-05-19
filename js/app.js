// Minimal Organic - JavaScript Application Logic

// Initial Product Database
const DEFAULT_PRODUCTS = [
  {
    id: "olive-oil",
    name: "Cold-Pressed Olive Oil",
    category: "oils",
    description: "Farm-fresh cold-pressed extra virgin olive oil. Hand-picked single estate olives crushed within hours of harvest to retain maximum antioxidant and nutrient profiles.",
    image: "/images/cold_pressed_oil.png",
    rating: 4.9,
    reviews: 142,
    sizes: [
      { label: "250g", price: 14.00, weightVal: 250 },
      { label: "500g", price: 24.00, weightVal: 500 },
      { label: "1kg", price: 42.00, weightVal: 1000 }
    ]
  },
  {
    id: "raw-honey",
    name: "Raw Wildflower Honey",
    category: "honey",
    description: "Unfiltered, small-batch raw honey. Harvested from protected wildflower meadows, retaining natural pollens and enzymes with a rich, complex floral profile.",
    image: "/images/organic_honey.png",
    rating: 4.8,
    reviews: 98,
    sizes: [
      { label: "250g", price: 12.00, weightVal: 250 },
      { label: "500g", price: 20.00, weightVal: 500 },
      { label: "1kg", price: 36.00, weightVal: 1000 }
    ]
  },
  {
    id: "dry-fruits",
    name: "Organic Sun-Dried Fruits & Nuts",
    category: "foods",
    description: "An elegant, premium curation of sun-dried apricots, premium almonds, walnuts, and raisins. No added sulfur, sugars, or preservatives. Pure nature in a bowl.",
    image: "/images/dry_fruits.png",
    rating: 4.7,
    reviews: 73,
    sizes: [
      { label: "250g", price: 16.00, weightVal: 250 },
      { label: "500g", price: 28.00, weightVal: 500 },
      { label: "1kg", price: 50.00, weightVal: 1000 }
    ]
  },
  {
    id: "coconut-oil",
    name: "Cold-Pressed Coconut Oil",
    category: "oils",
    description: "Cold-pressed from fresh organic coconuts. Unrefined, non-deodorized, and rich in medium-chain triglycerides. Perfect for wellness and culinary uses.",
    image: "/images/cold_pressed_oil.png",
    rating: 4.9,
    reviews: 115,
    sizes: [
      { label: "250g", price: 10.00, weightVal: 250 },
      { label: "500g", price: 18.00, weightVal: 500 },
      { label: "1kg", price: 32.00, weightVal: 1000 }
    ]
  },
  {
    id: "clover-honey",
    name: "Raw Clover Honey",
    category: "honey",
    description: "A delicate, mild honey harvested from organic sweet clover meadows. Light golden color with a smooth, sweet, and clean finish.",
    image: "/images/organic_honey.png",
    rating: 4.6,
    reviews: 64,
    sizes: [
      { label: "250g", price: 11.00, weightVal: 250 },
      { label: "500g", price: 19.00, weightVal: 500 },
      { label: "1kg", price: 34.00, weightVal: 1000 }
    ]
  },
  {
    id: "golden-raisins",
    name: "Solar Cured Golden Raisins",
    category: "foods",
    description: "Naturally sweet seedless grapes dried under protected solar dehydrators. Plump, juicy, and rich in natural fibers with no added sugars or chemicals.",
    image: "/images/dry_fruits.png",
    rating: 4.8,
    reviews: 53,
    sizes: [
      { label: "250g", price: 9.00, weightVal: 250 },
      { label: "500g", price: 15.00, weightVal: 500 },
      { label: "1kg", price: 27.00, weightVal: 1000 }
    ]
  },
  {
    id: "avocado-oil",
    name: "Cold-Pressed Avocado Oil",
    category: "oils",
    description: "Rich, vibrant green oil cold-pressed from the flesh of ripe organic avocados. Extremely high smoke point, rich in monounsaturated fats.",
    image: "/images/cold_pressed_oil.png",
    rating: 4.9,
    reviews: 82,
    sizes: [
      { label: "250g", price: 18.00, weightVal: 250 },
      { label: "500g", price: 32.00, weightVal: 500 },
      { label: "1kg", price: 58.00, weightVal: 1000 }
    ]
  },
  {
    id: "orange-blossom-honey",
    name: "Raw Orange Blossom Honey",
    category: "honey",
    description: "Fragrant raw honey collected by bees pollinating citrus groves. Offers a bright, light golden color with a distinct, refreshing citrus undertone.",
    image: "/images/organic_honey.png",
    rating: 4.7,
    reviews: 41,
    sizes: [
      { label: "250g", price: 14.00, weightVal: 250 },
      { label: "500g", price: 24.00, weightVal: 500 },
      { label: "1kg", price: 44.00, weightVal: 1000 }
    ]
  },
  {
    id: "raw-walnuts",
    name: "Organic Raw Walnuts",
    category: "foods",
    description: "Premium halves of organic walnuts, carefully shelled and solar-cured to lock in moisture and crisp texture. Rich in Omega-3 fatty acids.",
    image: "/images/dry_fruits.png",
    rating: 4.5,
    reviews: 30,
    sizes: [
      { label: "250g", price: 13.00, weightVal: 250 },
      { label: "500g", price: 22.00, weightVal: 500 },
      { label: "1kg", price: 40.00, weightVal: 1000 }
    ]
  },
  {
    id: "mustard-oil",
    name: "Cold-Pressed Mustard Oil",
    category: "oils",
    description: "Traditional mustard seed oil extracted mechanically at low temperature. Pungent aroma with high omega fatty acids, perfect for traditional seasoning.",
    image: "/images/cold_pressed_oil.png",
    rating: 4.7,
    reviews: 47,
    sizes: [
      { label: "250g", price: 8.00, weightVal: 250 },
      { label: "500g", price: 14.00, weightVal: 500 },
      { label: "1kg", price: 25.00, weightVal: 1000 }
    ]
  }
];

// Initialize LocalStorage Data
const storedProducts = localStorage.getItem('organic_products');
if (!storedProducts || JSON.parse(storedProducts).length < 10) {
  localStorage.setItem('organic_products', JSON.stringify(DEFAULT_PRODUCTS));
} else {
  // Path migration: Ensure all image paths are root-relative starts with '/'
  try {
    const stored = JSON.parse(storedProducts);
    let migrated = false;
    stored.forEach(p => {
      if (p.image && !p.image.startsWith('/')) {
        let clean = p.image;
        if (clean.startsWith('../')) {
          clean = clean.substring(2);
        }
        if (!clean.startsWith('/')) {
          clean = '/' + clean;
        }
        p.image = clean;
        migrated = true;
      }
    });
    if (migrated) {
      localStorage.setItem('organic_products', JSON.stringify(stored));
    }
  } catch (e) {
    console.error("Failed to migrate image paths:", e);
  }
}
if (!localStorage.getItem('organic_cart')) {
  localStorage.setItem('organic_cart', JSON.stringify([]));
}
if (!localStorage.getItem('organic_orders')) {
  localStorage.setItem('organic_orders', JSON.stringify([
    {
      id: "ORD-9482",
      date: "2026-05-18",
      customer: "Jane Doe",
      email: "jane@example.com",
      items: [{ name: "Cold-Pressed Olive Oil (500g)", qty: 2, price: 24.00 }],
      total: 48.00,
      status: "completed"
    },
    {
      id: "ORD-9483",
      date: "2026-05-19",
      customer: "John Smith",
      email: "john@example.com",
      items: [{ name: "Raw Wildflower Honey (1kg)", qty: 1, price: 36.00 }],
      total: 36.00,
      status: "pending"
    }
  ]));
}

// State Accessors
function getProducts() {
  return JSON.parse(localStorage.getItem('organic_products')) || DEFAULT_PRODUCTS;
}

function getCart() {
  return JSON.parse(localStorage.getItem('organic_cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('organic_cart', JSON.stringify(cart));
  updateCartUI();
}

function getOrders() {
  return JSON.parse(localStorage.getItem('organic_orders')) || [];
}

function saveOrders(orders) {
  localStorage.setItem('organic_orders', JSON.stringify(orders));
}

// Global Cart UI Updates
function updateCartUI() {
  const cart = getCart();
  
  // Update badges
  const badges = document.querySelectorAll('.cart-count');
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  badges.forEach(badge => {
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'flex' : 'none';
  });

  // Update Drawer list
  const drawerItemsContainer = document.querySelector('.cart-drawer-items');
  if (drawerItemsContainer) {
    if (cart.length === 0) {
      drawerItemsContainer.innerHTML = `
        <div class="cart-empty-message">
          <p>Your cart is empty.</p>
          <a href="shop.html" class="btn btn-secondary" style="margin-top: 1.5rem; font-size: 0.8rem; padding: 0.8rem 1.5rem;">Explore Products</a>
        </div>
      `;
    } else {
      let itemsHTML = '';
      cart.forEach((item, index) => {
        itemsHTML += `
          <div class="cart-item">
            <div class="cart-item-image">
              <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
              <h4 class="cart-item-title">${item.name}</h4>
              <p class="cart-item-meta">Size: ${item.size} | Weight: ${formatWeight(item.weightVal * item.qty)}</p>
              <div class="cart-item-row">
                <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                  <button class="nav-btn" onclick="adjustCartQty(${index}, -1)" style="padding: 2px 8px; border: 1px solid var(--sand-earth); border-radius: 4px;">-</button>
                  <span style="font-weight: 600; font-size: 0.9rem;">${item.qty}</span>
                  <button class="nav-btn" onclick="adjustCartQty(${index}, 1)" style="padding: 2px 8px; border: 1px solid var(--sand-earth); border-radius: 4px;">+</button>
                  <button class="cart-item-remove" onclick="removeFromCart(${index})" style="margin-left: 0.5rem;">Remove</button>
                </div>
              </div>
            </div>
          </div>
        `;
      });
      drawerItemsContainer.innerHTML = itemsHTML;
    }
  }

  // Update Drawer Footer Total
  const totalSpan = document.querySelector('.cart-total-price-text');
  if (totalSpan) {
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    totalSpan.textContent = `$${total.toFixed(2)}`;
  }
}

// Format weight values
function formatWeight(g) {
  if (g >= 1000) {
    return (g / 1000).toFixed(1).replace(/\.0$/, '') + 'kg';
  }
  return g + 'g';
}

// Adjust quantity of item in cart
window.adjustCartQty = function(index, delta) {
  let cart = getCart();
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
    showToast("Item removed from cart");
  } else {
    showToast("Cart updated");
  }
  saveCart(cart);
};

// Remove from cart
window.removeFromCart = function(index) {
  let cart = getCart();
  cart.splice(index, 1);
  showToast("Item removed from cart");
  saveCart(cart);
};

// Add product to cart
window.addToCart = function(product, sizeLabel, qty) {
  let cart = getCart();
  const selectedSize = product.sizes.find(s => s.label === sizeLabel);
  
  if (!selectedSize) return;

  const cartItemId = `${product.id}-${sizeLabel}`;
  const existingItemIndex = cart.findIndex(item => item.cartItemId === cartItemId);

  if (existingItemIndex > -1) {
    cart[existingItemIndex].qty += qty;
  } else {
    cart.push({
      cartItemId: cartItemId,
      id: product.id,
      name: product.name,
      image: product.image,
      size: sizeLabel,
      weightVal: selectedSize.weightVal,
      price: selectedSize.price,
      qty: qty
    });
  }

  saveCart(cart);
  showToast(`Added ${qty} × ${product.name} (${sizeLabel}) to cart`);
  
  // Auto open cart drawer to show action
  toggleCartDrawer(true);
};

// Toggle Cart Drawer
window.toggleCartDrawer = function(open) {
  const overlay = document.querySelector('.cart-drawer-overlay');
  const drawer = document.querySelector('.cart-drawer');
  if (overlay && drawer) {
    if (open) {
      overlay.classList.add('active');
      drawer.classList.add('active');
    } else {
      overlay.classList.remove('active');
      drawer.classList.remove('active');
    }
  }
};

// Toast Notifications
window.showToast = function(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="logo-dot"></span>
    <span class="toast-message">${message}</span>
  `;

  container.appendChild(toast);

  // Auto remove toast
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) reverse forwards';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
};

// Page specific initializers
document.addEventListener('DOMContentLoaded', () => {
  // Common Navigation bindings
  const cartToggleBtn = document.getElementById('cart-toggle-btn');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const overlay = document.querySelector('.cart-drawer-overlay');

  if (cartToggleBtn) {
    cartToggleBtn.addEventListener('click', () => toggleCartDrawer(true));
  }
  if (closeCartBtn) {
    closeCartBtn.addEventListener('click', () => toggleCartDrawer(false));
  }
  if (overlay) {
    overlay.addEventListener('click', () => toggleCartDrawer(false));
  }

  // Theme Toggle Bindings
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('organic_theme', isDark ? 'dark' : 'light');
      updateThemeIcon(isDark);
    });
  }

  // Load saved theme
  const savedTheme = localStorage.getItem('organic_theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    updateThemeIcon(true);
  } else {
    updateThemeIcon(false);
  }

  function updateThemeIcon(isDark) {
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (!themeBtn) return;
    if (isDark) {
      themeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-sun" style="display: block;"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`;
    } else {
      themeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-moon" style="display: block;"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    }
  }

  // Initialize cart counts & items
  updateCartUI();

  // Route specific pages
  const path = window.location.pathname;
  
  if (path.includes('product.html')) {
    initProductPage();
  } else if (path.includes('shop.html')) {
    initShopPage();
  } else if (path.includes('checkout.html')) {
    initCheckoutPage();
  } else if (path.includes('dashboard.html')) {
    initAdminDashboard();
  } else if (path.includes('products.html')) {
    initAdminProducts();
  } else if (path.includes('orders.html')) {
    initAdminOrders();
  } else if (path.includes('index.html') || path === '/' || path.endsWith('storefront/')) {
    initHomePage();
  } else if (path.includes('contact.html')) {
    initContactPage();
  }

  // Initialize Promo Offer Popup
  initPromoPopup();
});

// Home Page Loader
function initHomePage() {
  const products = getProducts();
  const featuredContainer = document.getElementById('featured-products-container');
  if (featuredContainer) {
    let html = '';
    // Show top 3 products in a clean editorial row layout
    products.slice(0, 3).forEach((p, idx) => {
      const defaultSize = p.sizes[1] || p.sizes[0]; // default to 500g
      html += `
        <div class="product-row slide-up" style="animation-delay: ${idx * 0.15}s; opacity: 0; animation-fill-mode: forwards;">
          <div class="product-row-image">
            <img src="${p.image}" alt="${p.name}">
          </div>
          <div class="product-row-details">
            <span class="product-row-tag uppercase-tracking">${p.category.toUpperCase()}</span>
            <h3 class="product-row-title">${p.name}</h3>
            <p class="product-row-desc">${p.description}</p>
            <div class="product-row-price-area">
              <span class="product-row-price">$${defaultSize.price.toFixed(2)}</span>
              <span class="product-row-rating">
                ★ <span>${p.rating.toFixed(1)}</span> (${p.reviews} reviews)
              </span>
            </div>
            <div style="display: flex; gap: 1rem;">
              <a href="product.html?id=${p.id}" class="btn btn-primary">Customize & Purchase</a>
              <button onclick="addToCartById('${p.id}', '${defaultSize.label}', 1)" class="btn btn-secondary">Quick Add</button>
            </div>
          </div>
        </div>
      `;
    });
    featuredContainer.innerHTML = html;
  }
}

// Helper to Quick Add from Catalog
window.addToCartById = function(productId, sizeLabel, qty) {
  const products = getProducts();
  const product = products.find(p => p.id === productId);
  if (product) {
    addToCart(product, sizeLabel, qty);
  }
};

// Shop Page Loader
function initShopPage() {
  const products = getProducts();
  const container = document.getElementById('shop-products-grid');
  const tabs = document.querySelectorAll('.tab-btn');
  const searchInput = document.getElementById('shop-search-input');
  const sortSelect = document.getElementById('shop-sort-select');

  let currentCategory = 'all';
  let searchQuery = '';
  let currentSort = 'default';

  function renderProductsFiltered() {
    if (!container) return;

    // Filter by Category
    let filtered = currentCategory === 'all'
      ? [...products]
      : products.filter(p => p.category === currentCategory);

    // Filter by Search Query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q)
      );
    }

    // Sort Products
    if (currentSort === 'price-low') {
      filtered.sort((a, b) => a.sizes[0].price - b.sizes[0].price);
    } else if (currentSort === 'price-high') {
      filtered.sort((a, b) => b.sizes[0].price - a.sizes[0].price);
    } else if (currentSort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    let html = '';
    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--muted-gray);">
          <p>No products found matching your filters.</p>
        </div>
      `;
      return;
    }

    filtered.forEach((p, idx) => {
      const defaultSize = p.sizes[1] || p.sizes[0];
      const starRatingHTML = getStarRatingHTML(p.rating);

      html += `
        <div class="product-card slide-up" style="animation-delay: ${idx * 0.05}s; opacity: 0; animation-fill-mode: forwards;">
          <a href="product.html?id=${p.id}">
            <div class="product-card-image">
              <img src="${p.image}" alt="${p.name}">
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
              <span class="product-card-tag">${p.category}</span>
              <div style="display: flex; align-items: center; gap: 0.25rem;">
                ${starRatingHTML}
                <span style="font-size: 0.75rem; color: var(--muted-gray); font-weight: 500;">(${p.reviews})</span>
              </div>
            </div>
            <h3 class="product-card-title">${p.name}</h3>
            <p class="product-card-price">From $${p.sizes[0].price.toFixed(2)}</p>
          </a>
          <div class="product-card-actions">
            <button onclick="addToCartById('${p.id}', '${defaultSize.label}', 1)" class="btn btn-secondary" style="width: 100%; border-radius: var(--border-radius-sm); padding: 0.8rem; font-size: 0.8rem;">
              Quick Add (${defaultSize.label})
            </button>
          </div>
        </div>
      `;
    });
    container.innerHTML = html;
  }

  // Bind Category Click Tabs
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.category;
      renderProductsFiltered();
    });
  });

  // Bind Search Input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProductsFiltered();
    });
  }

  // Bind Sort Dropdown
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderProductsFiltered();
    });
  }

  // Initial render
  renderProductsFiltered();
}

// Product Page Loader (Dynamic quantity & pricing calculator)
function initProductPage() {
  const products = getProducts();
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id') || 'olive-oil'; // Default to olive oil
  const product = products.find(p => p.id === productId) || products[0];

  if (!product) return;

  // Render product details
  document.title = `${product.name} | Minimal Organic Storefront`;
  
  const mainImage = document.getElementById('product-main-img');
  if (mainImage) mainImage.src = product.image;

  // Thumbs setup
  const thumbsContainer = document.getElementById('product-thumbs');
  if (thumbsContainer) {
    thumbsContainer.innerHTML = `
      <div class="gallery-thumb active"><img src="${product.image}" alt="${product.name}"></div>
      <div class="gallery-thumb"><img src="${product.image}" style="filter: brightness(0.9);" alt="${product.name}"></div>
      <div class="gallery-thumb"><img src="${product.image}" style="filter: sepia(0.2);" alt="${product.name}"></div>
    `;
    // Bind thumb clicks
    const thumbs = thumbsContainer.querySelectorAll('.gallery-thumb');
    thumbs.forEach((thumb, idx) => {
      thumb.addEventListener('click', () => {
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        if (idx === 0) {
          mainImage.style.filter = 'none';
        } else if (idx === 1) {
          mainImage.style.filter = 'brightness(0.9)';
        } else {
          mainImage.style.filter = 'sepia(0.2)';
        }
      });
    });
  }

  const categorySpan = document.getElementById('product-category-span');
  if (categorySpan) {
    categorySpan.textContent = product.category.toUpperCase();
  }

  const titleHeader = document.getElementById('product-title-header');
  if (titleHeader) {
    titleHeader.textContent = product.name;
  }

  const starRow = document.getElementById('interactive-star-row');
  const reviewsSpan = document.getElementById('product-reviews-span');
  let currentProductRating = product.rating;
  let currentProductReviews = product.reviews;
  let userRated = false;

  function renderInteractiveStars(hoverVal = 0) {
    if (!starRow) return;
    let starsHtml = '';
    const ratingValue = hoverVal || Math.round(currentProductRating);
    for (let i = 1; i <= 5; i++) {
      const activeColor = i <= ratingValue ? 'var(--olive-green)' : 'var(--sand-earth-dark)';
      starsHtml += `<span class="interactive-star" data-value="${i}" style="color: ${activeColor}; font-size: 1.25rem; transition: color 0.15s ease, transform 0.15s ease; padding: 2px;">★</span>`;
    }
    starRow.innerHTML = starsHtml;

    if (!userRated) {
      const stars = starRow.querySelectorAll('.interactive-star');
      stars.forEach(star => {
        star.addEventListener('mouseenter', () => {
          const val = parseInt(star.dataset.value);
          renderInteractiveStars(val);
        });
        star.addEventListener('click', () => {
          const val = parseInt(star.dataset.value);
          userRated = true;
          currentProductReviews += 1;
          currentProductRating = parseFloat(((currentProductRating * (currentProductReviews - 1) + val) / currentProductReviews).toFixed(1));
          
          if (reviewsSpan) {
            reviewsSpan.textContent = `(${currentProductReviews} reviews) — You rated ${val}★!`;
            reviewsSpan.style.color = 'var(--olive-green)';
            reviewsSpan.style.fontWeight = '600';
          }
          
          renderInteractiveStars();
          showToast(`Thank you! You rated this product ${val} out of 5 stars.`);
        });
      });
    }
  }

  if (starRow) {
    starRow.addEventListener('mouseleave', () => {
      if (!userRated) {
        renderInteractiveStars();
      }
    });
    renderInteractiveStars();
  }

  if (reviewsSpan) {
    reviewsSpan.textContent = `(${currentProductReviews} reviews)`;
  }

  const descParagraph = document.getElementById('product-desc-p');
  if (descParagraph) {
    descParagraph.textContent = product.description;
  }

  // --- Quantity & Pricing Calculator ---
  let selectedSizeIndex = 1; // Default to 500g (middle choice if exists)
  if (product.sizes.length <= selectedSizeIndex) {
    selectedSizeIndex = 0;
  }
  let quantity = 1;

  const sizeGrid = document.getElementById('calculator-size-grid');
  const qtyMinusBtn = document.getElementById('qty-minus');
  const qtyPlusBtn = document.getElementById('qty-plus');
  const qtyValSpan = document.getElementById('qty-val');
  const totalWeightSpan = document.getElementById('total-weight-span');
  const totalPriceSpan = document.getElementById('total-price-span');
  const addToCartBtn = document.getElementById('btn-add-to-cart');

  // Render size chips
  function renderSizeChips() {
    if (!sizeGrid) return;
    
    sizeGrid.innerHTML = product.sizes.map((s, idx) => `
      <div class="size-chip ${idx === selectedSizeIndex ? 'active' : ''}" data-index="${idx}">
        <span class="chip-weight">${s.label}</span>
        <span class="chip-price">$${s.price.toFixed(2)}</span>
      </div>
    `).join('');

    // Chip click handler
    const chips = sizeGrid.querySelectorAll('.size-chip');
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        selectedSizeIndex = parseInt(chip.dataset.index);
        updateCalculator();
      });
    });
  }

  // Update calculator UI
  function updateCalculator() {
    const size = product.sizes[selectedSizeIndex];
    if (!size) return;

    // Calculate total weight and total price
    const totalWeight = size.weightVal * quantity;
    const totalPrice = size.price * quantity;

    // Text manipulation updates with micro-animations
    if (totalWeightSpan) {
      totalWeightSpan.textContent = formatWeight(totalWeight);
    }

    if (totalPriceSpan) {
      totalPriceSpan.textContent = `$${totalPrice.toFixed(2)}`;
      
      // Toggle pop animation for a responsive feel
      totalPriceSpan.classList.remove('pop-anim');
      void totalPriceSpan.offsetWidth; // Trigger reflow
      totalPriceSpan.classList.add('pop-anim');
    }

    if (qtyValSpan) {
      qtyValSpan.textContent = quantity;
      
      qtyValSpan.classList.remove('pop-anim');
      void qtyValSpan.offsetWidth; // Trigger reflow
      qtyValSpan.classList.add('pop-anim');
    }
  }

  // Bind inline +/- counters
  if (qtyMinusBtn) {
    qtyMinusBtn.addEventListener('click', () => {
      if (quantity > 1) {
        quantity--;
        updateCalculator();
      }
    });
  }

  if (qtyPlusBtn) {
    qtyPlusBtn.addEventListener('click', () => {
      quantity++;
      updateCalculator();
    });
  }

  // Bind Add to Cart button
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      const selectedSize = product.sizes[selectedSizeIndex];
      addToCart(product, selectedSize.label, quantity);
    });
  }

  // Initialize
  renderSizeChips();
  updateCalculator();
}

// Checkout Page Loader
function initCheckoutPage() {
  const cart = getCart();
  const summaryContainer = document.getElementById('checkout-items-list');
  const placeOrderBtn = document.getElementById('place-order-btn');
  
  if (cart.length === 0) {
    showToast("Your cart is empty! Redirecting to shop.");
    setTimeout(() => {
      window.location.href = 'shop.html';
    }, 2000);
    return;
  }

  // Render checkout items
  if (summaryContainer) {
    let html = '';
    let subtotal = 0;
    cart.forEach(item => {
      const totalItemPrice = item.price * item.qty;
      subtotal += totalItemPrice;
      html += `
        <div class="order-summary-item">
          <span>${item.name} (${item.size}) × ${item.qty}</span>
          <span>$${totalItemPrice.toFixed(2)}</span>
        </div>
      `;
    });
    
    const claimedCoupon = localStorage.getItem('claimed_coupon');
    const hasDiscount = claimedCoupon === 'WELCOME15';
    const discountVal = hasDiscount ? subtotal * 0.15 : 0;
    const discountedSubtotal = subtotal - discountVal;

    const shipping = discountedSubtotal > 40 ? 0 : 5.00;
    const total = discountedSubtotal + shipping;

    html += `
      <div class="order-summary-item" style="border-top: 1px solid var(--sand-earth-light); padding-top: 1rem;">
        <span>Subtotal</span>
        <span>$${subtotal.toFixed(2)}</span>
      </div>
    `;

    if (hasDiscount) {
      html += `
        <div class="order-summary-item" style="color: var(--olive-green); font-weight: 500;">
          <span>15% Promo Discount (WELCOME15)</span>
          <span>-$${discountVal.toFixed(2)}</span>
        </div>
      `;
    }

    html += `
      <div class="order-summary-item">
        <span>Shipping</span>
        <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
      </div>
      <div class="order-summary-item total">
        <span>Total</span>
        <span>$${total.toFixed(2)}</span>
      </div>
    `;

    summaryContainer.innerHTML = html;
  }

  // Bind payment placement
  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Gather customer details
      const firstName = document.getElementById('first-name').value;
      const lastName = document.getElementById('last-name').value;
      const email = document.getElementById('email').value;
      
      const orders = getOrders();
      const newOrderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
      const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
      const shipping = subtotal > 40 ? 0 : 5.00;
      const total = subtotal + shipping;

      const orderItems = cart.map(item => ({
        name: `${item.name} (${item.size})`,
        qty: item.qty,
        price: item.price
      }));

      const newOrder = {
        id: newOrderId,
        date: new Date().toISOString().split('T')[0],
        customer: `${firstName} ${lastName}`,
        email: email,
        items: orderItems,
        total: total,
        status: "pending"
      };

      // Add to simulated admin orders database
      orders.unshift(newOrder);
      saveOrders(orders);

      // Clear Cart
      saveCart([]);

      // Redirect to success
      window.location.href = `success.html?orderId=${newOrderId}`;
    });
  }
}

// Admin Dashboard Page Loader
function initAdminDashboard() {
  const orders = getOrders();
  
  // Calculate statistics
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  const avgOrderVal = orders.length > 0 ? (totalRevenue / orders.length) : 0;

  // Inject metrics
  document.getElementById('revenue-val').textContent = `$${totalRevenue.toFixed(2)}`;
  document.getElementById('pending-val').textContent = pendingOrders;
  document.getElementById('completed-val').textContent = completedOrders;
  document.getElementById('avg-val').textContent = `$${avgOrderVal.toFixed(2)}`;

  // Render recent orders table
  const tableBody = document.getElementById('recent-orders-body');
  if (tableBody) {
    if (orders.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center;">No orders placed yet.</td></tr>`;
      return;
    }

    tableBody.innerHTML = orders.slice(0, 5).map(o => `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.date}</td>
        <td>${o.customer}</td>
        <td>$${o.total.toFixed(2)}</td>
        <td><span class="status-badge ${o.status}">${o.status}</span></td>
      </tr>
    `).join('');
  }
}

// Admin Products Manager Loader
function initAdminProducts() {
  const products = getProducts();
  const tableBody = document.getElementById('admin-products-body');
  const addProductBtn = document.getElementById('btn-add-product');
  const modal = document.querySelector('.modal-overlay');
  const closeModal = document.querySelector('.modal-close');
  const addForm = document.getElementById('add-product-form');

  function renderAdminProducts() {
    if (!tableBody) return;

    tableBody.innerHTML = products.map((p, index) => `
      <tr>
        <td><img src="${p.image}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px; border: 1px solid var(--sand-earth);"></td>
        <td><strong>${p.name}</strong></td>
        <td>${p.category}</td>
        <td>${p.sizes.map(s => `${s.label}: $${s.price}`).join(', ')}</td>
        <td>
          <button onclick="deleteProduct(${index})" class="admin-btn-action" style="color: var(--error-red); border-color: var(--sand-earth-dark);">Delete</button>
        </td>
      </tr>
    `).join('');
  }

  // Open modal
  if (addProductBtn && modal) {
    addProductBtn.addEventListener('click', () => {
      modal.classList.add('active');
    });
  }

  // Close modal
  if (closeModal && modal) {
    closeModal.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  // Delete product action
  window.deleteProduct = function(index) {
    if (confirm("Are you sure you want to delete this product?")) {
      products.splice(index, 1);
      localStorage.setItem('organic_products', JSON.stringify(products));
      renderAdminProducts();
      showToast("Product deleted successfully");
    }
  };

  // Add Product Form Submit
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('prod-name').value;
      const category = document.getElementById('prod-category').value;
      const desc = document.getElementById('prod-desc').value;
      const img = document.getElementById('prod-img').value || '/images/cold_pressed_oil.png';
      
      const price250 = parseFloat(document.getElementById('prod-price-250').value);
      const price500 = parseFloat(document.getElementById('prod-price-500').value);
      const price1kg = parseFloat(document.getElementById('prod-price-1kg').value);

      const newProduct = {
        id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: name,
        category: category,
        description: desc,
        image: img,
        rating: 5.0,
        reviews: 0,
        sizes: [
          { label: "250g", price: price250, weightVal: 250 },
          { label: "500g", price: price500, weightVal: 500 },
          { label: "1kg", price: price1kg, weightVal: 1000 }
        ]
      };

      products.push(newProduct);
      localStorage.setItem('organic_products', JSON.stringify(products));
      
      modal.classList.remove('active');
      addForm.reset();
      renderAdminProducts();
      showToast("Product added successfully");
    });
  }

  renderAdminProducts();
}

// Admin Orders Manager Loader
function initAdminOrders() {
  let orders = getOrders();
  const tableBody = document.getElementById('admin-orders-body');

  function renderOrders() {
    if (!tableBody) return;

    if (orders.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center;">No orders found.</td></tr>`;
      return;
    }

    tableBody.innerHTML = orders.map((o, idx) => `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.date}</td>
        <td>
          <strong>${o.customer}</strong><br>
          <span style="font-size: 0.8rem; color: var(--muted-gray);">${o.email}</span>
        </td>
        <td>
          <div style="font-size: 0.85rem;">
            ${o.items.map(item => `${item.qty} × ${item.name}`).join('<br>')}
          </div>
        </td>
        <td><strong>$${o.total.toFixed(2)}</strong></td>
        <td>
          <select onchange="updateOrderStatus(${idx}, this.value)" style="padding: 4px; font-family: var(--font-sans); border-radius: 4px; border: 1px solid var(--sand-earth-dark);">
            <option value="pending" ${o.status === 'pending' ? 'selected' : ''}>Pending</option>
            <option value="processing" ${o.status === 'processing' ? 'selected' : ''}>Processing</option>
            <option value="completed" ${o.status === 'completed' ? 'selected' : ''}>Completed</option>
          </select>
        </td>
      </tr>
    `).join('');
  }

  window.updateOrderStatus = function(index, newStatus) {
    orders[index].status = newStatus;
    saveOrders(orders);
    showToast(`Order status updated to ${newStatus}`);
    renderOrders();
  };

  renderOrders();
}

// Helper to render star rating HTML
function getStarRatingHTML(rating) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      html += `<span style="color: var(--olive-green); font-size: 0.85rem;">★</span>`;
    } else if (i === fullStars + 1 && hasHalf) {
      html += `<span style="color: var(--olive-green); font-size: 0.85rem;">★</span>`;
    } else {
      html += `<span style="color: var(--sand-earth-dark); font-size: 0.85rem;">★</span>`;
    }
  }
  return html;
}

// Initialize Promo Offer Popup on Page Load
function initPromoPopup() {
  const path = window.location.pathname;
  // Only display on storefront index or catalog pages
  if (!path.includes('storefront') || path.includes('checkout.html') || path.includes('success.html')) return;
  
  if (sessionStorage.getItem('promo_popup_shown') === 'true') return;

  setTimeout(() => {
    // Check again to make sure they haven't navigated away to checkout
    const currentPath = window.location.pathname;
    if (currentPath.includes('checkout.html') || currentPath.includes('success.html')) return;

    // Create popup elements
    const popupOverlay = document.createElement('div');
    popupOverlay.id = 'promo-popup-overlay';
    popupOverlay.style.position = 'fixed';
    popupOverlay.style.top = '0';
    popupOverlay.style.left = '0';
    popupOverlay.style.width = '100vw';
    popupOverlay.style.height = '100vh';
    popupOverlay.style.backgroundColor = 'rgba(26, 28, 24, 0.4)';
    popupOverlay.style.backdropFilter = 'blur(12px)';
    popupOverlay.style.webkitBackdropFilter = 'blur(12px)';
    popupOverlay.style.zIndex = '9999';
    popupOverlay.style.display = 'flex';
    popupOverlay.style.justifyContent = 'center';
    popupOverlay.style.alignItems = 'center';
    popupOverlay.style.opacity = '0';
    popupOverlay.style.transition = 'opacity 0.4s ease';

    const popupCard = document.createElement('div');
    popupCard.id = 'promo-popup-card';
    popupCard.style.width = '90%';
    popupCard.style.maxWidth = '420px';
    popupCard.style.background = 'var(--glass-bg)';
    popupCard.style.border = '1px solid var(--glass-border)';
    popupCard.style.backdropFilter = 'var(--glass-blur)';
    popupCard.style.webkitBackdropFilter = 'var(--glass-blur)';
    popupCard.style.borderRadius = 'var(--border-radius-lg)';
    popupCard.style.padding = '2.5rem 2rem';
    popupCard.style.boxShadow = 'var(--shadow-md)';
    popupCard.style.position = 'relative';
    popupCard.style.transform = 'translateY(20px)';
    popupCard.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    popupCard.style.textAlign = 'center';

    popupCard.innerHTML = `
      <button id="promo-close-btn" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 1.5rem; color: var(--muted-gray); cursor: pointer; line-height: 1;">&times;</button>
      <span style="color: var(--olive-green); margin-bottom: 0.5rem; display: block; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; font-family: var(--font-sans); font-weight: 600;">Exclusive Offer</span>
      <h3 style="font-family: var(--font-serif); font-size: 1.75rem; margin-bottom: 1rem; color: var(--charcoal); margin-top: 0.25rem;">Harvest Freshness</h3>
      <p style="color: var(--muted-gray); font-size: 0.9rem; margin-bottom: 1.5rem; line-height: 1.6; font-family: var(--font-sans);">Join our seasonal harvest newsletter and unlock <strong>15% OFF</strong> your first order of organic cold-pressed oils & raw wildflower honey.</p>
      
      <form id="promo-email-form" style="display: flex; flex-direction: column; gap: 0.75rem;">
        <input type="email" id="promo-email-input" placeholder="Enter your email address" required style="width: 100%; border: 1px solid var(--sand-earth-dark); padding: 0.75rem 1rem; border-radius: var(--border-radius-sm); font-family: inherit; font-size: 0.9rem; background-color: var(--white); color: var(--charcoal);">
        <button type="submit" class="btn btn-primary" style="width: 100%; padding: 0.8rem; font-size: 0.9rem; border-radius: var(--border-radius-sm); font-family: var(--font-sans); font-weight: 600;">Claim 15% Discount Code</button>
      </form>
      <button id="promo-no-thanks" style="background: none; border: none; font-family: var(--font-sans); font-size: 0.75rem; text-decoration: underline; color: var(--muted-gray); margin-top: 1rem; cursor: pointer;">No thanks, I prefer paying full price</button>
    `;

    popupOverlay.appendChild(popupCard);
    document.body.appendChild(popupOverlay);

    // Fade in popup
    setTimeout(() => {
      popupOverlay.style.opacity = '1';
      popupCard.style.transform = 'translateY(0)';
    }, 50);

    // Save flag that it has been shown this session
    sessionStorage.setItem('promo_popup_shown', 'true');

    // Close function
    function closePopup() {
      popupOverlay.style.opacity = '0';
      popupCard.style.transform = 'translateY(20px)';
      setTimeout(() => {
        popupOverlay.remove();
      }, 400);
    }

    // Bind event listeners
    const closeBtn = document.getElementById('promo-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closePopup);

    const noThanksBtn = document.getElementById('promo-no-thanks');
    if (noThanksBtn) noThanksBtn.addEventListener('click', closePopup);

    const form = document.getElementById('promo-email-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('promo-email-input').value;
        if (email) {
          localStorage.setItem('claimed_coupon', 'WELCOME15');
          showToast("Coupon WELCOME15 claimed! 15% discount will be applied at checkout.");
          closePopup();
        }
      });
    }
  }, 2500);
}

// Contact Page Handler
function initContactPage() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const subject = document.getElementById('contact-subject').value;
    const message = document.getElementById('contact-message').value;

    if (!name || !email || !message) {
      showToast("Please fill in all required fields.");
      return;
    }

    // Save message in localStorage
    const savedMessages = JSON.parse(localStorage.getItem('organic_contact_messages') || '[]');
    savedMessages.push({
      name,
      email,
      subject,
      message,
      date: new Date().toLocaleString()
    });
    localStorage.setItem('organic_contact_messages', JSON.stringify(savedMessages));

    // Reset and feedback
    contactForm.reset();
    showToast("Thank you! Your message has been sent. We'll get back to you shortly.");
  });
}
