# AAASE Website - GitHub Pages Deployment Guide

## 🚀 Quick Deployment Steps

### Prerequisites
1. **Install Git** (if not already installed):
   - Download from: https://git-scm.com/download/windows
   - Install with default settings
   - Restart your terminal

2. **Create a GitHub account** (if you don't have one):
   - Go to: https://github.com
   - Sign up for a free account

### Step-by-Step Deployment

#### 1. Initialize Git Repository (run these commands in the aaase-website folder):

```bash
git init
git add .
git commit -m "Initial commit: AAASE website with Reports section"
```

#### 2. Create GitHub Repository:

1. Go to https://github.com and click "New repository"
2. Name it: `aaase-website` (or your preferred name)
3. Make it **Public** (required for free GitHub Pages)
4. **Do NOT** initialize with README, .gitignore, or license
5. Click "Create repository"

#### 3. Connect Local Repository to GitHub:

```bash
git remote add origin https://github.com/YOUR_USERNAME/aaase-website.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

#### 4. Enable GitHub Pages:

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section (left sidebar)
4. Under **Source**, select **GitHub Actions**
5. The website will automatically deploy when you push code

#### 5. Update Repository Name in Config:

If you used a different repository name, update `vite.config.js`:

```javascript
base: '/YOUR-REPOSITORY-NAME/'
```

#### 6. Access Your Website:

After deployment (2-3 minutes), your site will be available at:
```
https://YOUR_USERNAME.github.io/aaase-website/
```

## 🔄 Making Updates

To update your website:

```bash
git add .
git commit -m "Description of your changes"
git push
```

The site will automatically rebuild and redeploy!

## 📁 Important Files Created

- `.github/workflows/deploy.yml` - Automated deployment configuration
- `vite.config.js` - Updated with GitHub Pages settings
- `package.json` - Added deployment scripts

## 🛠️ Manual Deployment Alternative

If you prefer manual deployment:

```bash
npm run build
npm run deploy
```

This will build and deploy directly using gh-pages package.

## 📝 Notes

- The website is configured for GitHub Pages
- PDFs should be added to `public/pdfs/` folders
- Update the Reports.jsx component when adding real PDF files
- The site will automatically rebuild on every git push

## 🔧 Troubleshooting

### If deployment fails:
1. Check that the repository is public
2. Verify GitHub Pages is enabled in repository settings
3. Make sure the base URL in vite.config.js matches your repository name
4. Check the Actions tab for build errors

### Common Issues:
- **404 errors**: Check the base path in vite.config.js
- **Images not loading**: Make sure all images are in the public/ folder
- **PDF downloads not working**: Add real PDF files and update the handleDownload function

## 🎯 Next Steps

1. Add real PDF files to the appropriate folders
2. Update contact information if needed
3. Customize colors and branding
4. Add more content sections as needed

Your AAASE website is now ready for deployment! 🎉# AAASE Website - GitHub Pages Deployment Guide

## 🚀 Quick Deployment Steps

### Prerequisites
1. **Install Git** (if not already installed):
   - Download from: https://git-scm.com/download/windows
   - Install with default settings
   - Restart your terminal

2. **Create a GitHub account** (if you don't have one):
   - Go to: https://github.com
   - Sign up for a free account

### Step-by-Step Deployment

#### 1. Initialize Git Repository (run these commands in the aaase-website folder):

```bash
git init
git add .
git commit -m "Initial commit: AAASE website with Reports section"
```

#### 2. Create GitHub Repository:

1. Go to https://github.com and click "New repository"
2. Name it: `aaase-website` (or your preferred name)
3. Make it **Public** (required for free GitHub Pages)
4. **Do NOT** initialize with README, .gitignore, or license
5. Click "Create repository"

#### 3. Connect Local Repository to GitHub:

```bash
git remote add origin https://github.com/YOUR_USERNAME/aaase-website.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

#### 4. Enable GitHub Pages:

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section (left sidebar)
4. Under **Source**, select **GitHub Actions**
5. The website will automatically deploy when you push code

#### 5. Update Repository Name in Config:

If you used a different repository name, update `vite.config.js`:

```javascript
base: '/YOUR-REPOSITORY-NAME/'
```

#### 6. Access Your Website:

After deployment (2-3 minutes), your site will be available at:
```
https://YOUR_USERNAME.github.io/aaase-website/
```

## 🔄 Making Updates

To update your website:

```bash
git add .
git commit -m "Description of your changes"
git push
```

The site will automatically rebuild and redeploy!

## 📁 Important Files Created

- `.github/workflows/deploy.yml` - Automated deployment configuration
- `vite.config.js` - Updated with GitHub Pages settings
- `package.json` - Added deployment scripts

## 🛠️ Manual Deployment Alternative

If you prefer manual deployment:

```bash
npm run build
npm run deploy
```

This will build and deploy directly using gh-pages package.

## 📝 Notes

- The website is configured for GitHub Pages
- PDFs should be added to `public/pdfs/` folders
- Update the Reports.jsx component when adding real PDF files
- The site will automatically rebuild on every git push

## 🔧 Troubleshooting

### If deployment fails:
1. Check that the repository is public
2. Verify GitHub Pages is enabled in repository settings
3. Make sure the base URL in vite.config.js matches your repository name
4. Check the Actions tab for build errors

### Common Issues:
- **404 errors**: Check the base path in vite.config.js
- **Images not loading**: Make sure all images are in the public/ folder
- **PDF downloads not working**: Add real PDF files and update the handleDownload function

## 🎯 Next Steps

1. Add real PDF files to the appropriate folders
2. Update contact information if needed
3. Customize colors and branding
4. Add more content sections as needed

Your AAASE website is now ready for deployment! 🎉