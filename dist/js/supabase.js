/**
 * Supabase Configuration and API Integration
 * 
 * This file handles all Supabase database interactions for the affiliate website.
 * Replace the placeholder values with your actual Supabase credentials.
 */

// ========================================
// CONFIGURATION
// ========================================

const SUPABASE_CONFIG = {
    // These placeholders are replaced during build with environment variables
    // For local development: Copy .env.example to .env and add your credentials
    // For Netlify: Set SUPABASE_URL and SUPABASE_ANON_KEY in environment variables
    url: 'https://bgqasarampdgrqtzfqkw.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJncWFzYXJhbXBkZ3JxdHpmcWt3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE1MTIzNTcsImV4cCI6MjA4NzA4ODM1N30.EIriC_vDlLSa-uqdDIOSMRjeZujS69Iw00S0D2RDDsk'
};

// Initialize Supabase client
let supabaseClient;

try {
    if (window.supabase) {
        const { createClient } = window.supabase;
        supabaseClient = createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
        console.log('✅ Supabase client initialized successfully');
    } else {
        console.error('❌ Supabase library not loaded. Make sure the CDN script is included in your HTML.');
    }
} catch (error) {
    console.error('❌ Supabase initialization error:', error);
}

// ========================================
// DATABASE QUERIES
// ========================================

/**
 * Fetch all products with optional filters
 * @param {Object} options - Filter options
 * @returns {Promise<Array>} Array of products
 */
async function fetchProducts(options = {}) {
    const {
        category = null,
        searchQuery = '',
        sortBy = 'created_at',
        sortOrder = 'desc',
        minPrice = null,
        maxPrice = null,
        limit = 50,
        offset = 0
    } = options;

    try {
        let query = supabaseClient
            .from('products')
            .select('*');

        // Apply category filter
        if (category && category !== 'all') {
            query = query.eq('category', category);
        }

        // Apply search filter
        if (searchQuery) {
            query = query.or(`title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`);
        }

        // Apply price range filter
        if (minPrice !== null) {
            query = query.gte('price', minPrice);
        }
        if (maxPrice !== null) {
            query = query.lte('price', maxPrice);
        }

        // Apply sorting
        const orderColumn = sortBy === 'price-low' || sortBy === 'price-high' ? 'price' :
                          sortBy === 'rating' ? 'rating' : 'created_at';
        const orderDirection = sortBy === 'price-high' || sortBy === 'rating' ? 'desc' : 
                              sortBy === 'price-low' ? 'asc' : sortOrder;
        
        query = query.order(orderColumn, { ascending: orderDirection === 'asc' });

        // Apply pagination
        query = query.range(offset, offset + limit - 1);

        const { data, error } = await query;

        if (error) {
            console.error('Error fetching products:', error);
            return [];
        }

        console.log(`✅ Fetched ${data.length} products`);
        return data;

    } catch (error) {
        console.error('Unexpected error fetching products:', error);
        return [];
    }
}

/**
 * Fetch featured products
 * @param {number} limit - Maximum number of products to fetch
 * @returns {Promise<Array>} Array of featured products
 */
async function fetchFeaturedProducts(limit = 6) {
    try {
        const { data, error } = await supabaseClient
            .from('products')
            .select('*')
            .eq('featured', true)
            .order('rating', { ascending: false })
            .limit(limit);

        if (error) {
            console.error('Error fetching featured products:', error);
            return [];
        }

        console.log(`✅ Fetched ${data.length} featured products`);
        return data;

    } catch (error) {
        console.error('Unexpected error fetching featured products:', error);
        return [];
    }
}

/**
 * Fetch a single product by ID
 * @param {string} productId - The product UUID
 * @returns {Promise<Object|null>} Product object or null
 */
async function fetchProductById(productId) {
    try {
        const { data, error } = await supabaseClient
            .from('products')
            .select('*')
            .eq('id', productId)
            .single();

        if (error) {
            console.error('Error fetching product:', error);
            return null;
        }

        console.log('✅ Fetched product:', data.title);
        return data;

    } catch (error) {
        console.error('Unexpected error fetching product:', error);
        return null;
    }
}

/**
 * Fetch related products based on category
 * @param {string} category - Product category
 * @param {string} excludeId - Product ID to exclude (current product)
 * @param {number} limit - Maximum number of products
 * @returns {Promise<Array>} Array of related products
 */
async function fetchRelatedProducts(category, excludeId, limit = 4) {
    try {
        const { data, error } = await supabaseClient
            .from('products')
            .select('*')
            .eq('category', category)
            .neq('id', excludeId)
            .order('rating', { ascending: false })
            .limit(limit);

        if (error) {
            console.error('Error fetching related products:', error);
            return [];
        }

        console.log(`✅ Fetched ${data.length} related products`);
        return data;

    } catch (error) {
        console.error('Unexpected error fetching related products:', error);
        return [];
    }
}

/**
 * Get total count of products
 * @param {string} category - Optional category filter
 * @returns {Promise<number>} Total count
 */
async function getProductCount(category = null) {
    try {
        let query = supabaseClient
            .from('products')
            .select('id', { count: 'exact', head: true });

        if (category && category !== 'all') {
            query = query.eq('category', category);
        }

        const { count, error } = await query;

        if (error) {
            console.error('Error getting product count:', error);
            return 0;
        }

        return count || 0;

    } catch (error) {
        console.error('Unexpected error getting product count:', error);
        return 0;
    }
}

/**
 * Get unique categories from products
 * @returns {Promise<Array>} Array of unique categories
 */
async function fetchCategories() {
    try {
        const { data, error } = await supabaseClient
            .from('products')
            .select('category');

        if (error) {
            console.error('Error fetching categories:', error);
            return [];
        }

        // Extract unique categories
        const categories = [...new Set(data.map(item => item.category))].filter(Boolean);
        console.log('✅ Fetched categories:', categories);
        return categories;

    } catch (error) {
        console.error('Unexpected error fetching categories:', error);
        return [];
    }
}

// ========================================
// SAMPLE DATA GENERATOR (FOR TESTING)
// ========================================

/**
 * Generate sample product data for testing
 * Use this to populate your Supabase database
 * 
 * Run this in browser console or create a separate admin page
 */
function generateSampleProducts() {
    return [
        {
            title: "Smart Wireless Earbuds Pro",
            description: "Premium wireless earbuds with active noise cancellation, crystal-clear sound, and 30-hour battery life. Perfect for music lovers and professionals.",
            short_description: "Wireless earbuds with ANC and 30hr battery",
            price: 89.99,
            image_url: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500",
            affiliate_url: "https://amazon.com/dp/EXAMPLE123",
            rating: 4.7,
            category: "Audio",
            featured: true
        },
        {
            title: "4K Ultra HD Smart Camera",
            description: "Advanced security camera with 4K resolution, AI motion detection, night vision, and cloud storage. Keep your home safe 24/7.",
            short_description: "4K security camera with AI detection",
            price: 129.99,
            image_url: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=500",
            affiliate_url: "https://amazon.com/dp/EXAMPLE124",
            rating: 4.5,
            category: "Smart Home",
            featured: true
        },
        {
            title: "Gaming Mechanical Keyboard RGB",
            description: "Professional gaming keyboard with RGB backlight, mechanical switches, programmable keys, and ultra-fast response time.",
            short_description: "RGB mechanical gaming keyboard",
            price: 79.99,
            image_url: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500",
            affiliate_url: "https://amazon.com/dp/EXAMPLE125",
            rating: 4.8,
            category: "Gaming Gear",
            featured: true
        },
        {
            title: "Fitness Smart Watch Pro",
            description: "Track your health and fitness with heart rate monitoring, GPS, sleep tracking, and 50+ sport modes. Waterproof design for swimming.",
            short_description: "Fitness smartwatch with GPS and heart rate",
            price: 149.99,
            image_url: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500",
            affiliate_url: "https://amazon.com/dp/EXAMPLE126",
            rating: 4.6,
            category: "Fitness",
            featured: true
        },
        {
            title: "Portable Power Bank 20000mAh",
            description: "High-capacity power bank with fast charging, dual USB ports, LED display, and compact design. Never run out of battery again.",
            short_description: "20000mAh fast charging power bank",
            price: 39.99,
            image_url: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500",
            affiliate_url: "https://amazon.com/dp/EXAMPLE127",
            rating: 4.4,
            category: "Tech Gadgets",
            featured: false
        },
        {
            title: "Smart LED Light Bulbs (4-Pack)",
            description: "WiFi-enabled smart bulbs with 16 million colors, voice control compatibility, and energy-efficient LED technology.",
            short_description: "Smart WiFi LED bulbs with voice control",
            price: 34.99,
            image_url: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500",
            affiliate_url: "https://amazon.com/dp/EXAMPLE128",
            rating: 4.3,
            category: "Smart Home",
            featured: false
        }
    ];
}

/**
 * Insert sample products into Supabase
 * WARNING: Only use this for initial setup/testing
 */
async function insertSampleProducts() {
    const products = generateSampleProducts();
    
    try {
        const { data, error } = await supabaseClient
            .from('products')
            .insert(products)
            .select();

        if (error) {
            console.error('❌ Error inserting sample products:', error);
            return false;
        }

        console.log('✅ Successfully inserted sample products:', data);
        return true;

    } catch (error) {
        console.error('❌ Unexpected error:', error);
        return false;
    }
}

// Uncomment the line below to insert sample data (run once in console)
// insertSampleProducts();

// ========================================
// EXPORT FOR USE IN OTHER FILES
// ========================================

// Make functions available globally
window.DB = {
    fetchProducts,
    fetchFeaturedProducts,
    fetchProductById,
    fetchRelatedProducts,
    getProductCount,
    fetchCategories,
    supabaseClient
};

console.log('✅ Supabase API functions exported to window.DB');
