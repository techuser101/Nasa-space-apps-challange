# 🚀 Embiggen Your Eyes! - NASA Image Explorer

A web platform for exploring NASA's high-resolution space images with interactive zooming, annotation tools, and pattern discovery features. Built for the 2025 NASA Space Apps Challenge.

## 🌟 Features

### ✅ Implemented Features
- **🔍 Smart Image Search**: Search NASA's public image database with real-time results
- **🖼️ Interactive Image Viewer**: Deep zooming, panning, and touch controls for high-resolution images
- **📝 Advanced Annotation Tools**: Add text labels, shapes, arrows, and freehand drawings
- **🎨 Pattern Discovery**: Apply CSS filters for edge detection, color analysis, and feature highlighting
- **📱 Mobile Responsive**: Optimized for desktop, tablet, and mobile devices
- **💾 Local Storage**: Save and export annotations as JSON files
- **🔄 Real-time State Management**: React Context API for seamless data flow
- **⚡ Performance Optimized**: Caching, debounced search, and efficient rendering
- **🛡️ Error Handling**: Graceful error boundaries and fallback mechanisms
- **🎯 Demo Mode**: Fallback to demo images when API is unavailable

### 🚀 Upcoming Features
- **🤖 AI Pattern Detection**: TensorFlow.js integration for automatic feature detection
- **☁️ Cloud Sync**: Firebase integration for sharing annotations
- **📊 Analytics**: Usage statistics and popular image insights
- **🎥 Video Support**: Support for NASA video content
- **🔗 Social Sharing**: Share annotated images on social media

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Image Zooming**: OpenSeadragon
- **Canvas Drawing**: Fabric.js
- **API**: NASA Images API
- **ML**: TensorFlow.js (for pattern detection)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd nasa-image-explorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ImageViewer/     # OpenSeadragon viewer
│   ├── SearchBar/       # NASA API search
│   ├── AnnotationToolbar/ # Drawing tools
│   └── PatternsPanel/   # ML pattern detection
├── services/            # API services
│   └── nasaApi.ts       # NASA Images API client
├── context/             # React Context for state
│   └── AppContext.tsx   # Global app state
├── types/               # TypeScript definitions
│   └── nasa.ts          # NASA API types
└── utils/               # Utility functions
    └── imageUtils.ts    # Image processing helpers
```

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Adding New Features

1. **NASA API Integration**: Add new endpoints in `src/services/nasaApi.ts`
2. **Components**: Create new components in `src/components/`
3. **Types**: Define TypeScript interfaces in `src/types/`
4. **Styling**: Use Tailwind classes or add custom CSS

## 🌐 NASA API Usage

This project uses NASA's Images API:
- **Base URL**: `https://images-api.nasa.gov/search`
- **Documentation**: https://images.nasa.gov/docs/images.nasa.gov_api_docs.pdf
- **Rate Limits**: 1000 requests per hour per IP

### Example API Call

```typescript
const searchImages = async (query: string) => {
  const response = await fetch(
    `https://images-api.nasa.gov/search?q=${query}&media_type=image`
  );
  return response.json();
};
```

## 🎨 Customization

### Colors
The app uses NASA's official colors defined in `tailwind.config.js`:
- NASA Blue: `#0B3D91`
- NASA Red: `#FC3D21`
- NASA Gray: `#8C8C8C`

### Adding New Annotation Tools
1. Create a new component in `src/components/AnnotationToolbar/`
2. Add the tool to the toolbar in `App.tsx`
3. Implement the drawing logic using Fabric.js

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure redirects for SPA routing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- NASA for providing the Images API
- OpenSeadragon for deep zoom functionality
- Fabric.js for canvas drawing capabilities
- The NASA Space Apps Challenge community

## 📞 Support

For questions or issues:
- Create an issue on GitHub
- Contact the development team
- Check the NASA Space Apps Challenge Discord

---

**Built with ❤️ for NASA Space Apps Challenge 2025**
