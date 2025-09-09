# cPanel Deployment Guide for Olufemi Portfolio

## Pre-Deployment Setup

### 1. Build the Project
```bash
npm run build
```

### 2. Files to Upload to cPanel
Upload all files from the `dist` folder to your `public_html` directory:

- `index.html` (main entry point)
- `assets/` folder (contains CSS, JS, and other assets)
- `.htaccess` (for URL rewriting and security)
- `robots.txt` (for SEO)
- `sitemap.xml` (for search engines)
- `manifest.json` (for PWA features)

## cPanel Deployment Steps

### Step 1: Access cPanel File Manager
1. Login to your cPanel account
2. Click on "File Manager"
3. Navigate to `public_html` directory

### Step 2: Upload Files
1. Click "Upload" button
2. Select all files from your `dist` folder
3. Upload them to `public_html`

### Step 3: Set Permissions
- Folders: 755
- Files: 644
- `.htaccess`: 644

### Step 4: Verify .htaccess
Ensure the `.htaccess` file contains:
- GZIP compression
- Browser caching
- Security headers
- React Router handling
- HTTPS redirect (when SSL is ready)

## Post-Deployment Configuration

### 1. SSL Certificate
- Install SSL certificate through cPanel
- Uncomment HTTPS redirect in `.htaccess`

### 2. Domain Configuration
- Update `sitemap.xml` with your actual domain
- Update `robots.txt` with your domain

### 3. EmailJS Configuration
- Verify EmailJS service is active
- Test contact form functionality
- Ensure emails are delivered to connect@ofemo.uk

### 4. Performance Optimization
- Enable GZIP compression (already in .htaccess)
- Set up browser caching (already configured)
- Monitor loading speeds

## Testing Checklist

- [ ] Website loads correctly
- [ ] All pages/sections accessible
- [ ] Contact form works
- [ ] WhatsApp button functions
- [ ] Responsive design on mobile
- [ ] Images load properly
- [ ] Animations work smoothly
- [ ] SSL certificate active
- [ ] SEO meta tags present

## Troubleshooting

### Common Issues:
1. **404 Errors**: Ensure `.htaccess` is uploaded and mod_rewrite is enabled
2. **Images not loading**: Check file paths and permissions
3. **Contact form not working**: Verify EmailJS configuration
4. **Slow loading**: Enable GZIP and check image optimization

## Maintenance

### Regular Tasks:
- Monitor website performance
- Update EmailJS usage
- Check SSL certificate expiry
- Backup website files
- Update content as needed

## Support
For deployment assistance:
- Email: connect@ofemo.uk
- WhatsApp: +447756183484

Your portfolio is now production-ready for cPanel hosting!
