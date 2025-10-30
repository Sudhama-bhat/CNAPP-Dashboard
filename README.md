🚀 CNAPP Dashboard — Setup & Run Guide

Follow these steps to run the CNAPP Dashboard locally.

✅ 1. Clone the Repository
```bash
git clone https://github.com/Sudhama-bhat/CNAPP-Dashboard.git
cd CNAPP-Dashboard
```
✅ 2. Install Dependencies
```bash
npm install
```

Required packages (already referenced in code):
```bash
npm install lucide-react react-beautiful-dnd
```
✅ 3. Start the Application
```bash
npm start
```
✅ 4. Access the Application
```bash
Open in browser:

http://localhost:3000
```
### Styling

- Tailwind CSS is loaded via CDN in `public/index.html`
- Custom styles can be added to `src/App.css`
- Modify Tailwind classes directly in components

## 📦 Build for Production
```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 🚀 Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop the 'build' folder to Netlify
```

### Deploy to GitHub Pages
```bash
npm install gh-pages --save-dev

# Add to package.json:
# "homepage": "https://github.com/Sudhama-bhat/CNAPP-Dashboard"
# "predeploy": "npm run build"
# "deploy": "gh-pages -d build"

npm run deploy
```

## 🧪 Testing
```bash
npm test
```

## 📊 Technologies Used

- **React** 18.2.0 - UI library
- **Lucide React** - Icon library
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - State management
- **Create React App** - Build tooling

## ✅ Assignment Requirements Checklist

- [x] Create JSON to build dashboard dynamically
- [x] Users can dynamically add widgets
- [x] Users can dynamically remove widgets  
- [x] Widget contains name and text
- [x] Cross icon to remove widgets
- [x] Checkbox management in modal
- [x] Search functionality across all widgets
- [x] Built with React
- [x] State management using Context API
- [x] All setup instructions provided

## 🐛 Troubleshooting

### Widgets not showing after adding
**Solution:** Ensure the widget checkbox is checked in the modal

### Tailwind styles not loading
**Solution:** Verify Tailwind CDN is included in `public/index.html`

### State resets on page refresh
**Solution:** This is expected. State is stored in memory only during the session.

## 📝 Scripts

- `npm start` - Run development server
- `npm build` - Create production build
- `npm test` - Run tests
- `npm eject` - Eject from Create React App (one-way operation)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Author

Created as part of Frontend Developer Training Assignment

-Sudhama Bhat

**Made with ❤️ for Frontend Trainees**
