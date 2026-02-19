-- ========================================
-- NeonDeals Database Setup Script
-- ========================================
-- Run this SQL in your Supabase SQL Editor to set up the database

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    short_description TEXT,
    price NUMERIC NOT NULL CHECK (price >= 0),
    image_url TEXT,
    affiliate_url TEXT NOT NULL,
    rating NUMERIC DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
    category TEXT,
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);
CREATE INDEX IF NOT EXISTS idx_products_created_at ON products(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_products_rating ON products(rating DESC);
CREATE INDEX IF NOT EXISTS idx_products_price ON products(price);

-- Enable Row Level Security (RLS)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Allow public read access" 
ON products FOR SELECT 
USING (true);

-- Create policy to allow authenticated inserts (for admin)
-- Uncomment if you want to add admin functionality
-- CREATE POLICY "Allow authenticated insert" 
-- ON products FOR INSERT 
-- WITH CHECK (auth.role() = 'authenticated');

-- Create policy to allow authenticated updates (for admin)
-- CREATE POLICY "Allow authenticated update" 
-- ON products FOR UPDATE 
-- USING (auth.role() = 'authenticated');

-- Create policy to allow authenticated deletes (for admin)
-- CREATE POLICY "Allow authenticated delete" 
-- ON products FOR DELETE 
-- USING (auth.role() = 'authenticated');

-- ========================================
-- Sample Data (Optional)
-- ========================================
-- Insert sample products for testing

INSERT INTO products (title, description, short_description, price, image_url, affiliate_url, rating, category, featured)
VALUES 
(
    'Smart Wireless Earbuds Pro',
    'Experience premium sound quality with these wireless earbuds featuring active noise cancellation, crystal-clear audio, and an impressive 30-hour battery life. Perfect for music lovers, professionals on the go, and anyone who demands the best in wireless audio technology. Water-resistant design ensures durability in any weather.',
    'Wireless earbuds with ANC and 30hr battery',
    89.99,
    'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800',
    'https://amazon.com/dp/EXAMPLE123?tag=yourtag-20',
    4.7,
    'Audio',
    true
),
(
    '4K Ultra HD Smart Security Camera',
    'Advanced home security camera with stunning 4K resolution, AI-powered motion detection, infrared night vision, and secure cloud storage. Monitor your home 24/7 from anywhere in the world with the mobile app. Two-way audio lets you communicate through the camera. Weather-resistant for indoor and outdoor use.',
    '4K security camera with AI detection',
    129.99,
    'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=800',
    'https://amazon.com/dp/EXAMPLE124?tag=yourtag-20',
    4.5,
    'Smart Home',
    true
),
(
    'RGB Mechanical Gaming Keyboard',
    'Professional-grade gaming keyboard featuring premium mechanical switches, customizable RGB backlighting with 16.8 million colors, programmable macro keys, and ultra-fast response time. Built with aircraft-grade aluminum frame for durability. Anti-ghosting technology ensures every keystroke is registered. Perfect for competitive gaming and productivity.',
    'RGB mechanical gaming keyboard',
    79.99,
    'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800',
    'https://amazon.com/dp/EXAMPLE125?tag=yourtag-20',
    4.8,
    'Gaming Gear',
    true
),
(
    'Fitness Smart Watch Pro',
    'Track your health and fitness goals with this advanced smartwatch. Features include heart rate monitoring, built-in GPS, sleep quality tracking, blood oxygen monitoring, and 50+ sport modes. Waterproof up to 50m for swimming. 7-day battery life and smartphone notifications keep you connected. Compatible with iOS and Android.',
    'Fitness smartwatch with GPS and heart rate',
    149.99,
    'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800',
    'https://amazon.com/dp/EXAMPLE126?tag=yourtag-20',
    4.6,
    'Fitness',
    true
),
(
    'Portable Power Bank 20000mAh',
    'Never run out of battery again with this high-capacity portable charger. Features fast charging technology, dual USB ports for charging multiple devices, LED display showing remaining power, and compact design that fits in your pocket. Compatible with all USB devices including smartphones, tablets, and wireless earbuds.',
    '20000mAh fast charging power bank',
    39.99,
    'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800',
    'https://amazon.com/dp/EXAMPLE127?tag=yourtag-20',
    4.4,
    'Tech Gadgets',
    false
),
(
    'Smart LED Light Bulbs (4-Pack)',
    'Transform your home with these WiFi-enabled smart bulbs. Choose from 16 million colors to set the perfect mood. Voice control compatible with Alexa and Google Home. Energy-efficient LED technology saves up to 80% on electricity bills. Schedule lights to turn on/off automatically. Easy setup with no hub required.',
    'Smart WiFi LED bulbs with voice control',
    34.99,
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800',
    'https://amazon.com/dp/EXAMPLE128?tag=yourtag-20',
    4.3,
    'Smart Home',
    false
),
(
    'Wireless Gaming Mouse Pro',
    'Ultra-lightweight wireless gaming mouse with 16000 DPI sensor, 7 programmable buttons, and 70-hour battery life. Zero-latency wireless performance matches wired mice. Ergonomic design reduces hand fatigue during long gaming sessions. RGB lighting with multiple effects. Compatible with Windows and Mac.',
    'Wireless gaming mouse with 16000 DPI',
    59.99,
    'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800',
    'https://amazon.com/dp/EXAMPLE129?tag=yourtag-20',
    4.7,
    'Gaming Gear',
    false
),
(
    'Noise-Cancelling Headphones',
    'Premium over-ear headphones with industry-leading active noise cancellation. Hi-Res audio certified for exceptional sound quality. 30-hour battery life with quick charging. Comfortable memory foam ear cushions for all-day wear. Foldable design with included travel case. Perfect for travel, work, and music production.',
    'Premium ANC headphones with 30hr battery',
    199.99,
    'https://images.unsplash.com/photo-1545127398-14699f92334b?w=800',
    'https://amazon.com/dp/EXAMPLE130?tag=yourtag-20',
    4.8,
    'Audio',
    true
),
(
    'Smart Doorbell Camera',
    'See who''s at your door from anywhere with this smart video doorbell. 1080p HD video, two-way audio, motion detection alerts, and night vision. Cloud storage saves video history. Easy installation works with existing doorbell wiring. Compatible with Alexa and Google Home for voice announcements.',
    'Smart doorbell with 1080p camera',
    79.99,
    'https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=800',
    'https://amazon.com/dp/EXAMPLE131?tag=yourtag-20',
    4.4,
    'Smart Home',
    false
),
(
    'Yoga Mat Premium Non-Slip',
    'Professional-grade yoga mat made from eco-friendly TPE material. Extra thick 6mm cushioning protects joints during practice. Non-slip texture on both sides provides excellent grip even during hot yoga. Lightweight and includes carrying strap. Easy to clean and odor-resistant. Perfect for yoga, pilates, and stretching.',
    'Premium non-slip yoga mat with carrying strap',
    29.99,
    'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800',
    'https://amazon.com/dp/EXAMPLE132?tag=yourtag-20',
    4.6,
    'Fitness',
    false
),
(
    'USB-C Hub 7-in-1 Adapter',
    'Expand your laptop connectivity with this versatile USB-C hub featuring HDMI 4K output, 3 USB 3.0 ports, SD/TF card readers, and USB-C power delivery charging port. Premium aluminum construction matches your laptop design. Plug and play, no drivers needed. Compatible with MacBook, iPad Pro, and other USB-C devices.',
    '7-in-1 USB-C hub with 4K HDMI',
    45.99,
    'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800',
    'https://amazon.com/dp/EXAMPLE133?tag=yourtag-20',
    4.5,
    'Tech Gadgets',
    false
),
(
    'Gaming Chair Ergonomic RGB',
    'Professional gaming chair with ergonomic design, adjustable lumbar support, and RGB LED lights. High-density foam padding and breathable PU leather ensure comfort during long gaming sessions. 360-degree swivel, adjustable armrests, and reclining backrest up to 180 degrees. Supports up to 300 lbs. Easy assembly included.',
    'RGB gaming chair with ergonomic support',
    169.99,
    'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800',
    'https://amazon.com/dp/EXAMPLE134?tag=yourtag-20',
    4.6,
    'Gaming Gear',
    true
);

-- ========================================
-- Verify Setup
-- ========================================
-- Run this to check if everything is set up correctly

SELECT 
    count(*) as total_products,
    count(CASE WHEN featured = true THEN 1 END) as featured_products,
    count(DISTINCT category) as total_categories
FROM products;

-- View all categories
SELECT DISTINCT category, count(*) as product_count
FROM products
GROUP BY category
ORDER BY product_count DESC;

-- ========================================
-- Maintenance Queries
-- ========================================

-- Update a product's featured status
-- UPDATE products SET featured = true WHERE id = 'PRODUCT_ID_HERE';

-- Delete all sample data (use with caution!)
-- DELETE FROM products;

-- Add a new category
-- UPDATE products SET category = 'New Category' WHERE category = 'Old Category';
