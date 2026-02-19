# 🚀 NeonDeals - Futuristic Amazon Affiliate Website

A modern, high-converting affiliate marketing website with a futuristic design, powered by **Supabase** and built with **vanilla JavaScript**. Features dark mode, glassmorphism effects, neon accents, and smooth animations.

![NeonDeals](.github/preview.png)

## ✨ Features

- 🎨 **Futuristic UI** - Dark theme with neon cyan/blue accents
- 💎 **Glassmorphism Effects** - Beautiful frosted glass cards
- ✨ **Smooth Animations** - Scroll reveal, hover effects, and transitions
- 🔍 **Live Search** - Real-time product filtering
- 📊 **Advanced Filtering** - Category, price range, and sorting
- 📱 **Fully Responsive** - Mobile-first design
- 🌙 **Dark/Light Mode** - Theme toggle with localStorage
- 💾 **Wishlist** - Save products locally
- 🚀 **SEO Optimized** - Semantic HTML, meta tags, structured data
- ⚡ **Fast Performance** - Optimized for Lighthouse 90+ score

## 📁 Project Structure

```
Affiliate-Marketing/
├── index.html              # Homepage
├── product.html            # Product details page
├── css/
│   └── style.css          # All styles (futuristic theme)
├── js/
│   ├── supabase.js        # Supabase integration
│   ├── app.js             # Main app logic
│   └── product.js         # Product page logic
├── assets/                # Images and other assets
└── README.md
```

## 🛠️ Setup Instructions

### 1. Supabase Database Setup

1. **Create a Supabase Account**
   - Go to [https://supabase.com](https://supabase.com)
   - Create a new project

2. **Create the Products Table**
   - Go to SQL Editor in your Supabase dashboard
   - Run this SQL to create the table:

```sql
CREATE TABLE products (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    short_description TEXT,
    price NUMERIC NOT NULL,
    image_url TEXT,
    affiliate_url TEXT NOT NULL,
    rating NUMERIC DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
    category TEXT,
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for better query performance
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_featured ON products(featured);
CREATE INDEX idx_products_created_at ON products(created_at);
```

3. **Enable Row Level Security (Optional but Recommended)**
   - Go to Authentication > Policies
   - Add a policy to allow public read access:

```sql
CREATE POLICY "Allow public read access" ON products
FOR SELECT USING (true);
```

### 2. Configure Your Supabase Credentials

1. Open `js/supabase.js`
2. Replace the placeholder values:

```javascript
const SUPABASE_CONFIG = {
    url: 'YOUR_SUPABASE_PROJECT_URL',  // e.g., 'https://xxxxx.supabase.co'
    anonKey: 'YOUR_SUPABASE_ANON_KEY'  // Your anon/public key
};
```

**Where to find these:**
- Go to your Supabase project
- Click Settings > API
- Copy the Project URL and anon public key

### 3. Add Sample Products

You have two options:

**Option A: Using the Browser Console**

1. Open `index.html` in your browser
2. Open Developer Tools (F12) > Console
3. Run:

```javascript
insertSampleProducts()
```

**Option B: Manual Insert via Supabase Dashboard**

1. Go to Table Editor > products
2. Click "Insert Row"
3. Add products with these fields:
   - title
   - description
   - short_description
   - price
   - image_url (use Unsplash or your images)
   - affiliate_url (your Amazon affiliate link)
   - rating (0-5)
   - category
   - featured (true/false)

### 4. Get Amazon Affiliate Links

1. Sign up for [Amazon Associates](https://affiliate-program.amazon.com/)
2. Generate affiliate links for products
3. Use the format: `https://amazon.com/dp/PRODUCT_ID?tag=YOUR-ASSOCIATE-TAG`
4. Add these links to your products' `affiliate_url` field

### 5. Run the Website

**Local Development:**

You can use any local server. Here are some options:

**Option 1: VS Code Live Server**
- Install "Live Server" extension in VS Code
- Right-click `index.html` > "Open with Live Server"

**Option 2: Python HTTP Server**
```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

**Option 3: Node.js HTTP Server**
```bash
npx http-server
```

## 🎨 Customization Guide

### Change Brand Name & Colors

**Update Brand Name:**
- Edit the logo text in `index.html` and `product.html`
- Update the title tags and meta descriptions

**Change Colors:**
- Edit CSS variables in `css/style.css`:

```css
:root {
    --neon-cyan: #00F0FF;      /* Primary accent color */
    --neon-blue: #0099FF;      /* Secondary accent */
    --neon-purple: #9D00FF;    /* Tertiary accent */
    --bg-primary: #0A0F1F;     /* Main background */
}
```

### Add More Categories

1. Edit the categories grid in `index.html`
2. Add new category cards:

```html
<div class="category-card" data-category="Your Category">
    <div class="category-icon">🎯</div>
    <h3>Your Category</h3>
    <p>Description</p>
</div>
```

### Update Images

- Add product images to the `assets/` folder
- Or use external URLs (Unsplash, AWS S3, etc.)
- Recommended size: 800x600px or larger
- Format: WEBP or JPG (optimized)

## 📊 Database Schema

### Products Table

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key (auto-generated) |
| title | TEXT | Product name |
| description | TEXT | Full product description |
| short_description | TEXT | Brief description for cards |
| price | NUMERIC | Product price |
| image_url | TEXT | Product image URL |
| affiliate_url | TEXT | Amazon affiliate link |
| rating | NUMERIC | Rating (0-5) |
| category | TEXT | Product category |
| featured | BOOLEAN | Show in featured section |
| created_at | TIMESTAMP | Creation date |

## 🚀 Deployment

### Deploy to Netlify (Recommended)

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Deploy!

**Build Settings:**
- Build command: (leave empty)
- Publish directory: (leave as /)

### Deploy to Vercel

1. Push to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Deploy!

### Deploy to GitHub Pages

1. Push to GitHub
2. Go to Settings > Pages
3. Select branch and folder
4. Save and wait for deployment

## 🔧 Advanced Features

### Add Newsletter Integration

Replace the newsletter form handler in `js/app.js` with your email service:

```javascript
// Example with Mailchimp, SendGrid, or other services
async function subscribeNewsletter(email) {
    const response = await fetch('YOUR_API_ENDPOINT', {
        method: 'POST',
        body: JSON.stringify({ email })
    });
    // Handle response
}
```

### Add Analytics

Add Google Analytics or Plausible:

```html
<!-- Add before </head> in index.html and product.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Enable Pagination

Modify the `loadAllProducts()` function in `js/app.js` to implement server-side pagination for better performance with large datasets.

## 📝 Sample Product Data

Here's a template for adding products:

```json
{
  "title": "Smart Wireless Earbuds Pro",
  "description": "Premium wireless earbuds with active noise cancellation and 30-hour battery life",
  "short_description": "Wireless earbuds with ANC",
  "price": 89.99,
  "image_url": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df",
  "affiliate_url": "https://amazon.com/dp/EXAMPLE?tag=yourtag-20",
  "rating": 4.7,
  "category": "Audio",
  "featured": true
}
```

## 🎯 SEO Optimization

The site includes:

- ✅ Semantic HTML5 structure
- ✅ Meta tags (description, keywords)
- ✅ Open Graph tags for social sharing
- ✅ Structured data (JSON-LD)
- ✅ Fast loading times
- ✅ Mobile-responsive design
- ✅ Proper heading hierarchy

**To improve further:**
1. Add a sitemap.xml
2. Create a robots.txt
3. Optimize images (use WebP format)
4. Add more descriptive alt texts

## 🐛 Troubleshooting

**Products not loading?**
- Check your Supabase credentials in `js/supabase.js`
- Open browser console (F12) to see error messages
- Verify your products table exists in Supabase

**Images not showing?**
- Check if image URLs are valid
- Enable CORS for external image hosts
- Use Supabase Storage for hosting images

**Affiliate links not working?**
- Verify your Amazon Associate tag is correct
- Check if links are formatted properly
- Ensure `rel="sponsored"` is present

## 📄 License & Disclaimer

This project is provided as-is for educational and commercial use.

**Affiliate Disclosure:**
- This is an affiliate marketing website template
- Always disclose affiliate relationships to users
- Comply with FTC guidelines and Amazon Associates terms
- Include proper disclaimers on your pages

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Review Supabase documentation
3. Open an issue on GitHub

## 🎉 Credits

- Font: Orbitron & Exo 2 from Google Fonts
- Icons: Unicode Emoji
- Database: Supabase
- Design: Custom futuristic theme

---

**Made with ⚡ by NeonDeals Template**

Remember to replace all placeholder content with your actual brand and products!
