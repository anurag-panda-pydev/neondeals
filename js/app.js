/**
 * Main Application Logic for NeonDeals
 * Handles product display, search, filtering, and interactivity
 */

// ========================================
// STATE MANAGEMENT
// ========================================

const AppState = {
    currentCategory: 'all',
    searchQuery: '',
    sortBy: 'newest',
    minPrice: null,
    maxPrice: null,
    currentPage: 0,
    productsPerPage: 12,
    allProducts: [],
    filteredProducts: [],
    wishlist: JSON.parse(localStorage.getItem('wishlist') || '[]')
};

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 NeonDeals App Initializing...');
    
    // Initialize features
    initThemeToggle();
    initScrollAnimations();
    initSmoothScroll();
    initNewsletterForm();
    initCategoryFilters();
    initSearchAndFilters();
    initMobileCTA();
    
    // Load products
    await loadFeaturedProducts();
    await loadAllProducts();
    
    console.log('✅ NeonDeals App Ready!');
});

// ========================================
// THEME TOGGLE
// ========================================

function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle?.querySelector('.theme-icon');
    
    // Check saved theme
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
// SCROLL ANIMATIONS
// ========================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);
    
    // Observe elements with reveal class
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    
    // Add reveal class to sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('reveal');
        observer.observe(section);
    });
}

// ========================================
// SMOOTH SCROLLING
// ========================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// FEATURED PRODUCTS
// ========================================

async function loadFeaturedProducts() {
    const featuredGrid = document.getElementById('featuredGrid');
    if (!featuredGrid) return;
    
    try {
        const products = await window.DB.fetchFeaturedProducts(6);
        
        if (products.length === 0) {
            featuredGrid.innerHTML = '<p class="text-center">No featured products available.</p>';
            return;
        }
        
        featuredGrid.innerHTML = products.map(product => createProductCard(product, true)).join('');
        
        // Add click handlers
        addProductClickHandlers();
        
    } catch (error) {
        console.error('Error loading featured products:', error);
        featuredGrid.innerHTML = '<p class="text-center">Error loading products. Please check your Supabase configuration.</p>';
    }
}

// ========================================
// ALL PRODUCTS
// ========================================

async function loadAllProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    try {
        const products = await window.DB.fetchProducts({
            limit: 100 // Load more for client-side filtering
        });
        
        AppState.allProducts = products;
        AppState.filteredProducts = products;
        
        if (products.length === 0) {
            productsGrid.innerHTML = '<p class="text-center">No products available. Please add products to your Supabase database.</p>';
            return;
        }
        
        // Update product count in hero
        const productCount = document.getElementById('productCount');
        if (productCount) {
            productCount.textContent = `${products.length}+`;
        }
        
        renderProducts();
        
    } catch (error) {
        console.error('Error loading products:', error);
        productsGrid.innerHTML = '<p class="text-center">Error loading products. Please check your Supabase configuration.</p>';
    }
}

function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    const startIndex = AppState.currentPage * AppState.productsPerPage;
    const endIndex = startIndex + AppState.productsPerPage;
    const productsToShow = AppState.filteredProducts.slice(0, endIndex);
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<p class="text-center">No products found matching your criteria.</p>';
        return;
    }
    
    productsGrid.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
    
    // Update load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        if (endIndex >= AppState.filteredProducts.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'inline-flex';
        }
    }
    
    // Add click handlers
    addProductClickHandlers();
}

// ========================================
// PRODUCT CARD GENERATION
// ========================================

function createProductCard(product, isFeatured = false) {
    const badge = product.featured ? '<div class="product-badge">Featured</div>' : '';
    const rating = generateStarRating(product.rating);
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            ${badge}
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
                    <div class="product-price">₹${product.price.toFixed(2)}</div>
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

function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return '★'.repeat(fullStars) + 
           (hasHalfStar ? '⯨' : '') + 
           '☆'.repeat(emptyStars);
}

function addProductClickHandlers() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't trigger if clicking on button
            if (e.target.closest('.product-cta')) return;
            
            const productId = card.dataset.productId;
            window.location.href = `product.html?id=${productId}`;
        });
    });
}

// ========================================
// CATEGORY FILTERS
// ========================================

function initCategoryFilters() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            
            // Update active state
            categoryCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            // Update state and filter
            AppState.currentCategory = category;
            AppState.currentPage = 0;
            applyFilters();
            
            // Scroll to products
            document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ========================================
// SEARCH & FILTERS
// ========================================

function initSearchAndFilters() {
    const searchInput = document.getElementById('searchInput');
    const sortSelect = document.getElementById('sortSelect');
    const minPriceInput = document.getElementById('minPrice');
    const maxPriceInput = document.getElementById('maxPrice');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    // Search with debounce
    let searchTimeout;
    searchInput?.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            AppState.searchQuery = e.target.value.toLowerCase();
            AppState.currentPage = 0;
            applyFilters();
        }, 300);
    });
    
    // Sort
    sortSelect?.addEventListener('change', (e) => {
        AppState.sortBy = e.target.value;
        AppState.currentPage = 0;
        applyFilters();
    });
    
    // Price filter
    const applyPriceFilter = () => {
        AppState.minPrice = minPriceInput?.value ? parseFloat(minPriceInput.value) : null;
        AppState.maxPrice = maxPriceInput?.value ? parseFloat(maxPriceInput.value) : null;
        AppState.currentPage = 0;
        applyFilters();
    };
    
    minPriceInput?.addEventListener('change', applyPriceFilter);
    maxPriceInput?.addEventListener('change', applyPriceFilter);
    
    // Load more
    loadMoreBtn?.addEventListener('click', () => {
        AppState.currentPage++;
        renderProducts();
    });
}

function applyFilters() {
    let filtered = [...AppState.allProducts];
    
    // Category filter
    if (AppState.currentCategory && AppState.currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === AppState.currentCategory);
    }
    
    // Search filter
    if (AppState.searchQuery) {
        filtered = filtered.filter(p => 
            p.title.toLowerCase().includes(AppState.searchQuery) ||
            p.description.toLowerCase().includes(AppState.searchQuery)
        );
    }
    
    // Price filter
    if (AppState.minPrice !== null) {
        filtered = filtered.filter(p => p.price >= AppState.minPrice);
    }
    if (AppState.maxPrice !== null) {
        filtered = filtered.filter(p => p.price <= AppState.maxPrice);
    }
    
    // Sorting
    filtered.sort((a, b) => {
        switch (AppState.sortBy) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'rating':
                return b.rating - a.rating;
            case 'newest':
            default:
                return new Date(b.created_at) - new Date(a.created_at);
        }
    });
    
    AppState.filteredProducts = filtered;
    renderProducts();
}

// ========================================
// NEWSLETTER
// ========================================

function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput?.value;
        
        if (email) {
            // In a real app, you'd send this to a backend/email service
            alert(`✅ Thanks for subscribing! We'll send deals to ${email}`);
            emailInput.value = '';
        }
    });
}

// ========================================
// MOBILE STICKY CTA
// ========================================

function initMobileCTA() {
    const mobileCTA = document.getElementById('mobileCTA');
    if (!mobileCTA) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 500) {
            mobileCTA.style.display = 'block';
        } else {
            mobileCTA.style.display = 'none';
        }
        
        lastScroll = currentScroll;
    });
}

// ========================================
// WISHLIST FUNCTIONALITY
// ========================================

function addToWishlist(productId) {
    if (!AppState.wishlist.includes(productId)) {
        AppState.wishlist.push(productId);
        localStorage.setItem('wishlist', JSON.stringify(AppState.wishlist));
        console.log('✅ Added to wishlist:', productId);
        return true;
    }
    return false;
}

function removeFromWishlist(productId) {
    AppState.wishlist = AppState.wishlist.filter(id => id !== productId);
    localStorage.setItem('wishlist', JSON.stringify(AppState.wishlist));
    console.log('✅ Removed from wishlist:', productId);
}

function isInWishlist(productId) {
    return AppState.wishlist.includes(productId);
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function formatPrice(price) {
    return `₹${price.toFixed(2)}`;
}

function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
}

// ========================================
// EXPORT FUNCTIONS
// ========================================

window.AppUtils = {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    formatPrice,
    truncateText
};
