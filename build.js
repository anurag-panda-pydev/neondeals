/**
 * Build Script for Netlify Deployment
 * 
 * This script injects environment variables into the supabase.js file
 * during the build process. Environment variables are read from:
 * - .env file (for local development)
 * - Netlify environment variables (for production)
 */

const fs = require('fs');
const path = require('path');

// Load environment variables from .env file if it exists (for local development)
function loadEnvFile() {
    const envPath = path.join(__dirname, '.env');
    if (fs.existsSync(envPath)) {
        const envContent = fs.readFileSync(envPath, 'utf-8');
        envContent.split('\n').forEach(line => {
            const trimmed = line.trim();
            if (trimmed && !trimmed.startsWith('#')) {
                const [key, ...valueParts] = trimmed.split('=');
                const value = valueParts.join('=').trim();
                if (key && value && !process.env[key]) {
                    process.env[key] = value;
                }
            }
        });
        console.log('✅ Loaded environment variables from .env file');
    }
}

// Load .env file if exists
loadEnvFile();

// Get environment variables
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

// Validate environment variables
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.error('❌ Error: Missing required environment variables');
    console.error('   Please set SUPABASE_URL and SUPABASE_ANON_KEY');
    console.error('   For local development: Copy .env.example to .env and fill in your values');
    console.error('   For Netlify: Set these in Site settings > Environment variables');
    process.exit(1);
}

console.log('🔨 Building project...');
console.log('📦 Injecting environment variables into supabase.js');

// Read the supabase.js template
const supabaseJsPath = path.join(__dirname, 'js', 'supabase.js');
let supabaseContent = fs.readFileSync(supabaseJsPath, 'utf-8');

// Replace placeholders with actual environment variables
supabaseContent = supabaseContent
    .replace('{{SUPABASE_URL}}', SUPABASE_URL)
    .replace('{{SUPABASE_ANON_KEY}}', SUPABASE_ANON_KEY);

// Create dist directory if it doesn't exist
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
}

// Write the processed file to dist
const distJsDir = path.join(distDir, 'js');
if (!fs.existsSync(distJsDir)) {
    fs.mkdirSync(distJsDir, { recursive: true });
}

fs.writeFileSync(path.join(distJsDir, 'supabase.js'), supabaseContent);

// Copy other files to dist
console.log('📋 Copying files to dist directory...');

// Copy HTML files
['index.html', 'product.html'].forEach(file => {
    const srcPath = path.join(__dirname, file);
    if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, path.join(distDir, file));
    }
});

// Copy directories
const copyDir = (src, dest) => {
    if (!fs.existsSync(src)) return;
    
    if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
    }
    
    const entries = fs.readdirSync(src, { withFileTypes: true });
    
    for (let entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);
        
        if (entry.isDirectory()) {
            copyDir(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
};

// Copy CSS, JS (except supabase.js which we already processed), and assets
copyDir(path.join(__dirname, 'css'), path.join(distDir, 'css'));
copyDir(path.join(__dirname, 'assets'), path.join(distDir, 'assets'));

// Copy other JS files
const jsFiles = fs.readdirSync(path.join(__dirname, 'js'));
jsFiles.forEach(file => {
    if (file !== 'supabase.js') {
        fs.copyFileSync(
            path.join(__dirname, 'js', file),
            path.join(distJsDir, file)
        );
    }
});

// Copy _redirects file if it exists (for Netlify)
const redirectsPath = path.join(__dirname, '_redirects');
if (fs.existsSync(redirectsPath)) {
    fs.copyFileSync(redirectsPath, path.join(distDir, '_redirects'));
}

console.log('✅ Build complete!');
console.log('📁 Output directory: dist/');
console.log('🚀 Ready for deployment to Netlify');
console.log('');
console.log('Environment variables used:');
console.log(`   SUPABASE_URL: ${SUPABASE_URL}`);
console.log(`   SUPABASE_ANON_KEY: ${SUPABASE_ANON_KEY.substring(0, 20)}...`);
