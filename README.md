<!-- # Xfinity Modal - Adobe Target A/B Testing Setup

This project provides a Webpack-based workflow for developing and bundling A/B test code for Adobe Target, specifically for the Xfinity WiFi modal implementation.

## 📁 Project Structure

```
├── src/
│   ├── index.js           # Main entry point
│   ├── xfinity-modal.js   # Modal functionality
│   ├── styles.css         # All CSS styles
│   └── template.html      # Modal HTML template
├── dist/                  # Built files
├── webpack.config.js      # Webpack configuration
├── package.json          # Dependencies
└── build-for-adobe-target.js  # Adobe Target build script
```

## 🚀 Quick Start

1. **Install dependencies:**
```bash
npm install
```

2. **Development mode (with hot reload):**
```bash
npm run dev
```

3. **Build for production:**
```bash
npm run build
```

4. **Create Adobe Target ready files:**
```bash
node build-for-adobe-target.js
```

## 📦 Available Scripts

- `npm run dev` - Development build with watch mode
- `npm run build` - Production build (minified)
- `npm start` - Start development server
- `node build-for-adobe-target.js` - Create Adobe Target ready HTML

## 🎯 Adobe Target Deployment

After running the build commands, you'll find these files in the `dist/` folder:

1. **`adobe-target-ready.html`** - Complete script ready to paste into Adobe Target
2. **`adobe-target-styles.html`** - Separate styles file (if needed)

### How to use in Adobe Target:

1. Run `npm run build` to create production bundle
2. Run `node build-for-adobe-target.js` to create Adobe Target files
3. Copy the content from `dist/adobe-target-ready.html`
4. Paste into Adobe Target's custom code section

## 🛠️ Development Workflow

1. **Edit your code** in the `src/` folder:
   - `xfinity-modal.js` - JavaScript functionality
   - `styles.css` - All styling
   - `template.html` - HTML structure

2. **Test locally:**
   - Run `npm run dev` for development
   - Run `npm start` to test in browser at `http://localhost:9000`

3. **Deploy to Adobe Target:**
   - Run `npm run build` for production
   - Run `node build-for-adobe-target.js`
   - Copy content from `dist/adobe-target-ready.html`

## ⚙️ Configuration

The Webpack configuration is optimized for Adobe Target:

- **Production builds** are minified and optimized
- **CSS is inlined** into the JavaScript bundle for single-file deployment
- **HTML templates** are processed and inlined
- **Console logs** are removed in production builds
- **Compatible with Flickerlessly** (Adobe Target's flicker prevention)

## 🔧 Customization

### Adding New Features

1. Add your HTML to `src/template.html`
2. Add your styles to `src/styles.css`
3. Add your JavaScript logic to `src/xfinity-modal.js`
4. Import any new files in `src/index.js`

### Changing Build Output

Modify `webpack.config.js` to customize:
- Output filenames
- Optimization settings
- Plugin configurations

## 📝 Notes for Adobe Target

- The bundle is designed to work with Adobe Target's Flickerlessly API
- All CSS is inlined to avoid FOUC (Flash of Unstyled Content)
- Console logs are removed in production builds
- The code is wrapped to avoid conflicts with existing site code

## 🐛 Debugging

For debugging in Adobe Target:
1. Use development build (`npm run dev`) to keep console logs
2. Test the code in browser console first
3. Check browser dev tools for any conflicts
4. Use Adobe Target's preview mode for testing

## 📱 Browser Support

The code is compatible with:
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## 🔍 Testing Checklist

Before deploying to Adobe Target:

- [ ] Code works in browser console
- [ ] Modal displays correctly
- [ ] Event listeners are attached
- [ ] Responsive design works on mobile
- [ ] No JavaScript errors in console
- [ ] Performance is acceptable

## 📞 Support

For issues with this setup:
1. Check the browser console for errors
2. Verify all selectors match the live site
3. Test in Adobe Target's preview mode
4. Check for conflicts with existing site code -->