# Homayon Project - Deployment Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation & Build

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the project:**
   ```bash
   npm run build
   ```

3. **Start production server:**
   ```bash
   npm run start
   ```

4. **Or use the deployment script:**
   ```bash
   ./deploy.sh
   ```

## 📁 Project Structure

```
src/
├── config/           # Configuration files
│   ├── menuItems.js
│   ├── bioconfig.js
│   └── concertConfig.js
├── data/            # Data files
│   └── bioSections.js
├── pages/           # Next.js pages
│   ├── components/  # React components
│   ├── hooks/       # Custom hooks
│   └── ...         # Page components
└── styles/          # CSS files
```

## 🔧 Build Commands

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run start` - Production server
- `npm run lint` - ESLint checking

## 🌐 Deployment

### Local Production
```bash
npm run build
npm run start
```

### Vercel (Recommended)
1. Push to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
- Netlify
- AWS Amplify
- DigitalOcean App Platform

## ⚠️ Important Notes

- Configuration files are now in `src/config/` (not in pages)
- Data files are in `src/data/`
- All components are properly organized in `src/pages/components/`

## 🐛 Troubleshooting

If build fails:
1. Check import paths in components
2. Ensure all dependencies are installed
3. Verify Next.js configuration
4. Check for syntax errors in JSX files

## 📱 Performance

- Images are optimized with Next.js Image component
- Code splitting is enabled
- Static generation for better performance
