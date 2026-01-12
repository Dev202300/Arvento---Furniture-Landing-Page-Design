# Panto - Furniture Landing Page

A modern, responsive furniture landing page built with React and TailwindCSS.

## Features

- 🎨 Modern, minimalist design
- 📱 Fully responsive (desktop, tablet, mobile)
- ⚡ Built with React and Vite
- 🎯 TailwindCSS utility-first styling
- 🧩 Clean, reusable components

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar component
│   │   ├── HeroSection.jsx     # Hero section with search and furniture scene
│   │   └── WhyChoosingUs.jsx   # Feature cards section
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # TailwindCSS imports
├── index.html                   # HTML template
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Tech Stack

- **React** - UI library
- **TailwindCSS** - Utility-first CSS framework
- **Vite** - Build tool and dev server

## Components

### Navbar
- Fixed transparent navigation bar
- Responsive menu (hamburger on mobile)
- Shopping cart with badge

### HeroSection
- Dark wood panel background
- Centered heading and subtext
- Search bar with orange accent button
- Furniture scene with interactive hotspots
- Pagination dots

### WhyChoosingUs
- Three feature cards
- Responsive grid layout
- "More Info" links with hover effects

## Customization

All styling is done with TailwindCSS utility classes. You can customize:
- Colors: Modify orange-500 classes to your preferred accent color
- Spacing: Adjust padding/margin utilities
- Typography: Change text size and weight classes
- Layout: Modify flex/grid utilities for different layouts

## License

MIT
