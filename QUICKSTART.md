# 🚀 Quick Start Guide - NeonDeals

Get your affiliate website running in 5 minutes!

## ⚡ Quick Setup (5 Steps)

### 1️⃣ Set Up Supabase (2 minutes)

1. Go to [supabase.com](https://supabase.com) and create account
2. Create a new project
3. Go to SQL Editor and run `database-setup.sql`
4. Get your credentials from Settings > API

### 2️⃣ Configure Website (1 minute)

1. Open `js/supabase.js`
2. Replace these lines:

```javascript
url: 'YOUR_SUPABASE_PROJECT_URL',  // Paste your URL here
anonKey: 'YOUR_SUPABASE_ANON_KEY'  // Paste your key here
```

### 3️⃣ Run Locally (1 minute)

**Option A - VS Code:**
- Install "Live Server" extension
- Right-click `index.html` > "Open with Live Server"

**Option B - Python:**
```bash
python -m http.server 8000
```
Then open: http://localhost:8000

**Option C - Node:**
```bash
npx http-server
```

### 4️⃣ Add Products (1 minute)

Open your browser console (F12) on the website and run:
```javascript
insertSampleProducts()
```

Or add products manually in Supabase Table Editor.

### 5️⃣ Customize (Optional)

- Update brand name in HTML files
- Change colors in `css/style.css`
- Add your Amazon Associate tag to affiliate links

## 🎉 That's It!

Your futuristic affiliate website is ready!

## 📝 Next Steps

1. **Get Amazon Associate Tag**
   - Sign up at [affiliate-program.amazon.com](https://affiliate-program.amazon.com)
   - Add your tag to product affiliate URLs

2. **Add Real Products**
   - Replace sample products with real Amazon products
   - Use actual affiliate links
   - Add quality product images

3. **Deploy to Production**
   - Push to GitHub
   - Deploy on Netlify/Vercel (free)
   - Add custom domain

## ❓ Need Help?

- 📖 Read the full [README.md](README.md)
- 🔧 Check [CONFIG.md](CONFIG.md) for detailed configuration
- 🐛 Common issues? See Troubleshooting section in README

## 🎨 Customization Quick Reference

**Change Colors:**
- Edit `:root` variables in `css/style.css`

**Change Fonts:**
- Update Google Fonts link in HTML
- Change `--font-heading` and `--font-body` in CSS

**Add Categories:**
- Add category cards in `index.html`
- Use matching category names in database

**Modify Layout:**
- Grid settings in `.products-grid` CSS class
- Responsive breakpoints at bottom of `style.css`

## 🚀 Deployment

**Netlify (Recommended):**
1. Push code to GitHub
2. Connect repo on Netlify
3. Deploy automatically

**Vercel:**
1. Import GitHub repo
2. Deploy with one click

**GitHub Pages:**
1. Enable in repo Settings > Pages
2. Select branch and deploy

---

**Made with ⚡ by NeonDeals**

Happy affiliate marketing! 🎯
