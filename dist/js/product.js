/**
 * Product Details Page Logic
 * Handles individual product display and related products
 */

// ========================================
// STATE
// ========================================

let currentProduct = null;
let productId = null;

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', async () => {
    console.log('🔍 Loading product details...');
    
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    productId = urlParams.get('id');
    
    if (!productId) {
        showError();
        return;
    }
    
    // Initialize features
    initThemeToggle();
    initTabs();
    initShareButton();
    initWishlistButton();
    
    // Load product data
    await loadProductDetails();
});

// ========================================
// THEME TOGGLE
// ========================================

function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle?.querySelector('.theme-icon');
    
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        if (themeIcon) themeIcon.textContent = '☀️';
    }
    
    themeToggle?.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        
        if (themeIcon) {
            themeIcon.textContent = isLight ? '☀️' : '🌙';
        }
        
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
}

// ========================================
// LOAD PRODUCT DETAILS
// ========================================

async function loadProductDetails() {
    const loadingEl = document.getElementById('productLoading');
    const contentEl = document.getElementById('productContent');
    const errorEl = document.getElementById('productError');
    
    try {
        const product = await window.DB.fetchProductById(productId);
        
        if (!product) {
            showError();
            return;
        }
        
        currentProduct = product;
        
        // Hide loading, show content
        if (loadingEl) loadingEl.style.display = 'none';
        if (contentEl) contentEl.style.display = 'block';
        
        // Populate product details
        populateProductDetails(product);
        
        // Update meta tags
        updateMetaTags(product);
        
        // Load related products
        await loadRelatedProducts(product.category, product.id);
        
    } catch (error) {
        console.error('Error loading product:', error);
        showError();
    }
}

// ========================================
// POPULATE PRODUCT DETAILS
// ========================================

function populateProductDetails(product) {
    // Update breadcrumb
    const breadcrumb = document.getElementById('breadcrumbProduct');
    if (breadcrumb) breadcrumb.textContent = product.title;
    
    // Product image
    const productImage = document.getElementById('productImage');
    if (productImage) {
        productImage.src = product.image_url || 'https://via.placeholder.com/600x600?text=Product+Image';
        productImage.alt = product.title;
    }
    
    // Badges
    const badgeContainer = document.getElementById('badgeContainer');
    if (badgeContainer && product.featured) {
        badgeContainer.innerHTML = '<div class="product-badge">Featured</div>';
    }
    
    // Category
    const categoryEl = document.getElementById('productCategory');
    if (categoryEl) categoryEl.textContent = product.category || 'Uncategorized';
    
    // Title
    const titleEl = document.getElementById('productTitle');
    if (titleEl) titleEl.textContent = product.title;
    
    // Rating
    const ratingEl = document.getElementById('productRating');
    const ratingValue = document.getElementById('ratingValue');
    if (ratingEl && ratingValue) {
        ratingEl.innerHTML = generateStarRating(product.rating);
        ratingValue.textContent = product.rating.toFixed(1);
    }
    
    // Price
    const priceEl = document.getElementById('productPrice');
    if (priceEl) priceEl.textContent = `₹${product.price.toFixed(2)}`;
    
    // Description
    const descriptionEl = document.getElementById('productDescription');
    if (descriptionEl) descriptionEl.textContent = product.description;
    
    // Features (parse from description or use dummy data)
    const featuresList = document.getElementById('featuresList');
    if (featuresList) {
        const features = generateFeatures(product);
        featuresList.innerHTML = features.map(f => `<li>${f}</li>`).join('');
    }
    
    // Full description in tabs
    const fullDescription = document.getElementById('fullDescription');
    if (fullDescription) {
        fullDescription.innerHTML = `<p>${product.description}</p>`;
    }
    
    // Affiliate links
    const buyNowBtn = document.getElementById('buyNowBtn');
    const mobileBuyBtn = document.getElementById('mobileBuyBtn');
    
    if (buyNowBtn) {
        buyNowBtn.href = product.affiliate_url;
    }
    if (mobileBuyBtn) {
        mobileBuyBtn.href = product.affiliate_url;
    }
    
    // Update page title
    document.title = `${product.title} - NeonDeals`;
}

// ========================================
// HELPER FUNCTIONS
// ========================================

function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return '★'.repeat(fullStars) + 
           (hasHalfStar ? '⯨' : '') + 
           '☆'.repeat(emptyStars);
}

function generateFeatures(product) {
    // Generate some generic features based on category
    const baseFeatures = [
        'Premium quality materials',
        'Fast and reliable shipping',
        'Customer satisfaction guarantee',
        'Easy returns and exchanges'
    ];
    
    const categoryFeatures = {
        'Tech Gadgets': ['Latest technology', 'High performance', 'Energy efficient'],
        'Smart Home': ['WiFi connectivity', 'Voice control compatible', 'Easy setup'],
        'Gaming Gear': ['Ultra-fast response', 'RGB lighting', 'Ergonomic design'],
        'Fitness': ['Accurate tracking', 'Water resistant', 'Long battery life'],
        'Audio': ['Crystal clear sound', 'Noise cancellation', 'Comfortable fit']
    };
    
    const specific = categoryFeatures[product.category] || [];
    return [...specific, ...baseFeatures].slice(0, 6);
}

function updateMetaTags(product) {
    // Update Open Graph meta tags
    const metaTitle = document.querySelector('meta[property="og:title"]');
    const metaDescription = document.querySelector('meta[property="og:description"]');
    const metaImage = document.querySelector('meta[property="og:image"]');
    
    if (metaTitle) metaTitle.content = product.title;
    if (metaDescription) metaDescription.content = product.description;
    if (metaImage) metaImage.content = product.image_url;
    
    // Update standard meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = product.description;
}

// ========================================
// TABS
// ========================================

function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            
            // Remove active class from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked
            btn.classList.add('active');
            document.getElementById(`tab-${tabId}`)?.classList.add('active');
        });
    });
}

// ========================================
// WISHLIST
// ========================================

function initWishlistButton() {
    const wishlistBtn = document.getElementById('wishlistBtn');
    if (!wishlistBtn) return;
    
    // Check if already in wishlist
    const isWishlisted = window.AppUtils?.isInWishlist(productId);
    if (isWishlisted) {
        wishlistBtn.classList.add('active');
        wishlistBtn.querySelector('.wishlist-icon').textContent = '♥';
    }
    
    wishlistBtn.addEventListener('click', () => {
        if (wishlistBtn.classList.contains('active')) {
            window.AppUtils?.removeFromWishlist(productId);
            wishlistBtn.classList.remove('active');
            wishlistBtn.querySelector('.wishlist-icon').textContent = '♡';
            showToast('Removed from wishlist');
        } else {
            window.AppUtils?.addToWishlist(productId);
            wishlistBtn.classList.add('active');
            wishlistBtn.querySelector('.wishlist-icon').textContent = '♥';
            showToast('Added to wishlist!');
        }
    });
}

// ========================================
// SHARE BUTTON
// ========================================

function initShareButton() {
    const shareBtn = document.getElementById('shareBtn');
    if (!shareBtn) return;
    
    shareBtn.addEventListener('click', async () => {
        const shareData = {
            title: currentProduct?.title || 'Check out this product',
            text: currentProduct?.description || '',
            url: window.location.href
        };
        
        try {
            if (navigator.share) {
                await navigator.share(shareData);
                showToast('Thanks for sharing!');
            } else {
                // Fallback: copy link to clipboard
                await navigator.clipboard.writeText(window.location.href);
                showToast('Link copied to clipboard!');
            }
        } catch (error) {
            console.log('Sharing cancelled or failed:', error);
        }
    });
}

// ========================================
// RELATED PRODUCTS
// ========================================

async function loadRelatedProducts(category, excludeId) {
    const relatedSection = document.getElementById('relatedProductsSection');
    const relatedGrid = document.getElementById('relatedProductsGrid');
    
    if (!relatedGrid) return;
    
    try {
        const products = await window.DB.fetchRelatedProducts(category, excludeId, 4);
        
        if (products.length === 0) {
            return; // Don't show section if no related products
        }
        
        relatedGrid.innerHTML = products.map(product => createProductCard(product)).join('');
        
        if (relatedSection) {
            relatedSection.style.display = 'block';
        }
        
        // Add click handlers
        addProductClickHandlers();
        
    } catch (error) {
        console.error('Error loading related products:', error);
    }
}

function createProductCard(product) {
    const rating = generateStarRating(product.rating);
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image-wrapper">
                <img 
                    src="${product.image_url || 'https://via.placeholder.com/400x300?text=Product+Image'}" 
                    alt="${product.title}"
                    class="product-image"
                    loading="lazy"
                >
            </div>
            <div class="product-info">
                <div class="product-category">${product.category || 'Uncategorized'}</div>
                <h3 class="product-title">${product.title}</h3>
                <p class="product-description">${product.short_description || product.description}</p>
                <div class="product-footer">
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div class="product-rating">
                        <div class="rating-stars">${rating}</div>
                        <span class="rating-value">${product.rating.toFixed(1)}</span>
                    </div>
                </div>
                <a 
                    href="product.html?id=${product.id}" 
                    class="btn btn-primary btn-block product-cta"
                    onclick="event.stopPropagation()"
                >
                    <span>View Deal</span>
                    <div class="btn-glow"></div>
                </a>
            </div>
        </div>
    `;
}

function addProductClickHandlers() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.product-cta')) return;
            
            const productId = card.dataset.productId;
            window.location.href = `product.html?id=${productId}`;
        });
    });
}

// ========================================
// ERROR HANDLING
// ========================================

function showError() {
    const loadingEl = document.getElementById('productLoading');
    const contentEl = document.getElementById('productContent');
    const errorEl = document.getElementById('productError');
    
    if (loadingEl) loadingEl.style.display = 'none';
    if (contentEl) contentEl.style.display = 'none';
    if (errorEl) errorEl.style.display = 'block';
}

// ========================================
// TOAST NOTIFICATIONS
// ========================================

function showToast(message) {
    // Create toast if it doesn't exist
    let toast = document.getElementById('toast');
    
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.style.cssText = `
            position: fixed;
            bottom: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0, 240, 255, 0.9);
            color: #0A0F1F;
            padding: 1rem 2rem;
            border-radius: 8px;
            font-weight: 600;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        document.body.appendChild(toast);
    }
    
    toast.textContent = message;
    toast.style.opacity = '1';
    
    setTimeout(() => {
        toast.style.opacity = '0';
    }, 2000);
}

// Make toast available globally
window.showToast = showToast;
