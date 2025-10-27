# Lunacal - Figma Design Implementation

This is a pixel-perfect implementation of a Figma design built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui components.

## 🎨 Design Features

- **Two-column responsive layout** with equal-sized containers
- **Interactive About Widget** with smooth tab transitions (About Me, Experiences, Recommended)
- **Gallery Widget** with horizontal scrolling carousel
- **Add Image functionality** with file upload support
- **Smooth animations** and transitions throughout
- **Dark theme** with gradient backgrounds matching the Figma design
- **Custom scrollbars** for enhanced UX

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx          # Main page with two-column layout
│   └── globals.css       # Global styles and custom scrollbar
├── components/
│   ├── ui/               # shadcn/ui components (tabs, button)
│   ├── about-widget.tsx  # Tabbed widget for About/Experiences/Recommended
│   └── gallery-widget.tsx # Image gallery with carousel and upload
```

## 🎯 Key Features Implemented

### About Widget
- Three tabs: About Me, Experiences, Recommended
- Smooth tab transitions with active state styling
- Custom scrollable content area
- Question mark icon indicator

### Gallery Widget
- Horizontal scrolling image carousel
- Left/Right navigation arrows
- "Add Image" button with file upload
- Supports multiple image uploads
- Smooth scroll behavior
- Hover effects on images

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Equal-sized columns on desktop
- Stacked layout on mobile

## 🛠️ Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling
- **shadcn/ui** - High-quality UI components
- **Lucide React** - Icon library
- **Radix UI** - Accessible component primitives

## 📝 Design Reference

Original Figma design: [View Design](https://www.figma.com/proto/y2MKOgwm5YGVSc7AFGkN4Z/Assignment?node-id=1-102&t=bWbcttEviYzMtg5A-0&scaling=contain&content-scaling=fixed&page-id=0%3A1)

## 🎨 Color Palette

- Background: `#1e1e1e` to `#2d2d2d` (gradient)
- Widget Background: `#363C43`
- Tab Background: `#171717`
- Active Tab: `#28292F`
- Text Primary: `#FFFFFF`
- Text Secondary: `#969696`, `#A3ADB2`
- Accent: `#6F787C`

## ✨ Animations

- Tab transitions: 300ms ease
- Image hover scale: 300ms transform
- Smooth scrolling on carousel
- Button hover effects with gradient transitions
