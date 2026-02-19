/**
 * Configuration Guide for NeonDeals
 * 
 * Follow the steps below to configure your website
 */

// ========================================
// STEP 1: SUPABASE CONFIGURATION
// ========================================

/**
 * After creating your Supabase project:
 * 
 * 1. Go to https://app.supabase.com
 * 2. Select your project
 * 3. Go to Settings > API
 * 4. Copy your Project URL and anon public key
 * 5. Open js/supabase.js and replace the values:
 * 
 *    const SUPABASE_CONFIG = {
 *        url: 'https://YOUR-PROJECT.supabase.co',
 *        anonKey: 'YOUR-ANON-KEY-HERE'
 *    };
 */

// ========================================
// STEP 2: BRANDING CUSTOMIZATION
// ========================================

const BRANDING = {
    // Update these values throughout the HTML files
    siteName: 'NeonDeals',
    tagline: 'Future Tech. Best Prices.',
    logoEmoji: '⚡',
    
    // Social Media Links (add to footer)
    socialLinks: {
        twitter: 'https://twitter.com/yourhandle',
        facebook: 'https://facebook.com/yourpage',
        instagram: 'https://instagram.com/yourhandle'
    },
    
    // Contact Information
    contact: {
        email: 'contact@neondeals.com',
        supportEmail: 'support@neondeals.com'
    }
};

// ========================================
// STEP 3: AMAZON ASSOCIATES CONFIGURATION
// ========================================

const AMAZON_CONFIG = {
    // Your Amazon Associate Tag
    // Get this from: https://affiliate-program.amazon.com
    associateTag: 'yourtag-20',
    
    // Amazon domain for your region
    // Options: amazon.com, amazon.co.uk, amazon.de, amazon.fr, etc.
    domain: 'amazon.com',
    
    // Example affiliate link format:
    // https://amazon.com/dp/PRODUCT_ID?tag=yourtag-20
};

// ========================================
// STEP 4: SEO CONFIGURATION
// ========================================

const SEO_CONFIG = {
    // Default meta description (update in HTML files)
    defaultDescription: 'Discover the latest tech gadgets and smart home devices at unbeatable prices with NeonDeals.',
    
    // Keywords (update in HTML files)
    keywords: [
        'tech gadgets',
        'smart home devices',
        'gaming gear',
        'fitness equipment',
        'amazon deals',
        'affiliate products'
    ],
    
    // Your website URL (for Open Graph tags)
    siteUrl: 'https://neondeals.com',
    
    // Your logo/preview image URL (for social sharing)
    ogImage: 'https://neondeals.com/assets/og-image.jpg'
};

// ========================================
// STEP 5: ANALYTICS CONFIGURATION
// ========================================

const ANALYTICS_CONFIG = {
    // Google Analytics Measurement ID
    // Get from: https://analytics.google.com
    googleAnalyticsId: 'G-XXXXXXXXXX',
    
    // Alternative: Plausible Analytics
    plausibleDomain: 'neondeals.com',
    
    // Facebook Pixel ID (optional)
    facebookPixelId: 'XXXXXXXXXXXXXXXX'
};

/**
 * To add Google Analytics:
 * 
 * Add this before </head> in index.html and product.html:
 * 
 * <!-- Google Analytics -->
 * <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
 * <script>
 *   window.dataLayer = window.dataLayer || [];
 *   function gtag(){dataLayer.push(arguments);}
 *   gtag('js', new Date());
 *   gtag('config', 'G-XXXXXXXXXX');
 * </script>
 */

// ========================================
// STEP 6: THEME CUSTOMIZATION
// ========================================

const THEME_CONFIG = {
    colors: {
        // Update these in css/style.css under :root
        neonCyan: '#00F0FF',
        neonBlue: '#0099FF',
        neonPurple: '#9D00FF',
        neonPink: '#FF006E',
        bgPrimary: '#0A0F1F',
        bgSecondary: '#0F1729'
    },
    
    fonts: {
        // Google Fonts currently used
        heading: 'Orbitron',
        body: 'Exo 2'
    }
};

// ========================================
// STEP 7: FEATURES TOGGLE
// ========================================

const FEATURES = {
    // Enable/disable features (implement in code as needed)
    wishlist: true,              // Save products to wishlist
    newsletter: true,            // Newsletter subscription
    socialSharing: true,         // Share products on social media
    darkModeToggle: true,        // Light/dark theme toggle
    searchAutocomplete: false,   // Search suggestions (future feature)
    productComparison: false,    // Compare products (future feature)
    priceAlerts: false          // Price drop notifications (future feature)
};

// ========================================
// STEP 8: PRODUCT SETTINGS
// ========================================

const PRODUCT_CONFIG = {
    // Number of products per page
    productsPerPage: 12,
    
    // Number of featured products on homepage
    featuredProductsCount: 6,
    
    // Number of related products on product page
    relatedProductsCount: 4,
    
    // Default product image if none provided
    defaultProductImage: 'https://via.placeholder.com/800x600?text=Product+Image',
    
    // Categories available (should match database)
    categories: [
        'Tech Gadgets',
        'Smart Home',
        'Gaming Gear',
        'Fitness',
        'Audio'
    ]
};

// ========================================
// STEP 9: EMAIL INTEGRATION (OPTIONAL)
// ========================================

const EMAIL_CONFIG = {
    // For newsletter signups, you can integrate:
    
    // Option 1: Mailchimp
    mailchimpApiKey: 'YOUR_MAILCHIMP_API_KEY',
    mailchimpListId: 'YOUR_LIST_ID',
    
    // Option 2: SendGrid
    sendgridApiKey: 'YOUR_SENDGRID_API_KEY',
    
    // Option 3: EmailJS (client-side email)
    emailJsServiceId: 'YOUR_SERVICE_ID',
    emailJsTemplateId: 'YOUR_TEMPLATE_ID',
    emailJsUserId: 'YOUR_USER_ID'
};

// ========================================
// STEP 10: DEPLOYMENT CHECKLIST
// ========================================

/**
 * Before launching your site:
 * 
 * ✅ Replace all Supabase credentials
 * ✅ Add your Amazon Associate tag to all affiliate links
 * ✅ Update branding (site name, logo, colors)
 * ✅ Add real product data to Supabase
 * ✅ Test all affiliate links
 * ✅ Add Google Analytics or other analytics
 * ✅ Update meta tags and descriptions
 * ✅ Add affiliate disclosure page
 * ✅ Add privacy policy page
 * ✅ Add terms of service page
 * ✅ Test on mobile devices
 * ✅ Run Lighthouse audit
 * ✅ Optimize images
 * ✅ Set up SSL certificate (HTTPS)
 * ✅ Submit sitemap to Google Search Console
 * ✅ Test all forms (newsletter, etc.)
 * 
 * Optional but recommended:
 * - Set up email notifications for new signups
 * - Add social media meta tags
 * - Create a blog section for content marketing
 * - Set up automatic backups of your Supabase database
 * - Monitor affiliate link clicks with UTM parameters
 */

// ========================================
// QUICK START COMMANDS
// ========================================

/**
 * Local Development:
 * 
 * 1. Using VS Code Live Server:
 *    - Install "Live Server" extension
 *    - Right-click index.html > "Open with Live Server"
 * 
 * 2. Using Python:
 *    python -m http.server 8000
 *    Open: http://localhost:8000
 * 
 * 3. Using Node.js:
 *    npx http-server
 *    Open: http://localhost:8080
 * 
 * Production Deployment:
 * 
 * - Netlify: Connect GitHub repo, deploy automatically
 * - Vercel: Import GitHub repo, deploy
 * - GitHub Pages: Enable in repo settings
 * - AWS S3: Upload files, enable static hosting
 */

// ========================================
// HELPFUL RESOURCES
// ========================================

/**
 * Documentation:
 * - Supabase Docs: https://supabase.com/docs
 * - Amazon Associates: https://affiliate-program.amazon.com/help
 * - FTC Guidelines: https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers
 * 
 * Tools:
 * - Image Optimization: TinyPNG, ImageOptim
 * - Font Icons: Google Fonts, Font Awesome
 * - Color Palette: Coolors.co
 * - SEO Checker: Lighthouse, GTmetrix
 * 
 * Community:
 * - Supabase Discord: https://discord.supabase.com/
 * - Amazon Associates Help: https://affiliate-program.amazon.com/help
 */

console.log('📖 Configuration Guide Loaded');
console.log('Follow the steps above to customize your NeonDeals website!');
