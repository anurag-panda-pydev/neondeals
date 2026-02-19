# Assets Folder

This folder is for storing your website assets such as:

- Product images
- Logo files
- Icons
- Background images
- Social media preview images

## Recommended Structure

```
assets/
├── images/
│   ├── products/       # Product images
│   ├── icons/          # Icon files
│   └── backgrounds/    # Background images
├── logo/
│   ├── logo.png
│   ├── logo.svg
│   └── favicon.ico
└── og-image.jpg        # Open Graph image for social sharing
```

## Image Optimization Tips

1. **Format**: Use WebP for best compression, with JPG/PNG fallbacks
2. **Size**: Product images should be 800x600px or larger
3. **Optimization**: Compress images using:
   - TinyPNG (https://tinypng.com)
   - ImageOptim (Mac)
   - Squoosh (https://squoosh.app)

## Using External Images

You can also use external image hosting:
- **Unsplash** (https://unsplash.com) - Free stock photos
- **AWS S3** - Cloud storage with CDN
- **Cloudinary** - Image hosting and optimization
- **Imgur** - Simple image hosting

## Lazy Loading

All images in the templates use `loading="lazy"` attribute for better performance.

## Example Product Image URLs

```javascript
// Local image
image_url: './assets/images/products/earbuds.jpg'

// External image
image_url: 'https://images.unsplash.com/photo-1234567890'

// Supabase Storage
image_url: 'https://your-project.supabase.co/storage/v1/object/public/products/image.jpg'
```
