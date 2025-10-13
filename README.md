# Rashmi Agarwal Portfolio Website

A sophisticated portfolio website for Rashmi Agarwal - celebrated entrepreneur, artist, designer, and philanthropist. This website showcases her remarkable journey, artwork, achievements, and contributions to the worlds of business, art, and philanthropy.

## 🎨 Design Philosophy

The website reflects Rashmi's identity through:
- **Elegant Color Palette**: Deep crimson (`#4c020f`) as the primary brand color, complemented by accent gold and warm cream backgrounds
- **Sophisticated Typography**: Playfair Display for headings and Montserrat for body text
- **Modern Animations**: Powered by framer-motion for smooth, engaging interactions
- **Artistic Elements**: Animated doodles and illustrations throughout the site

## 🚀 Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Performance**: Turbopack for fast development
- **Font Optimization**: Next.js Font Optimization with Google Fonts

## 📦 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🎯 Features

### Hero Section
- Animated card stack showcasing artwork with rotation and stacking effects
- Sequential text animations for roles (Artist, Entrepreneur, Designer, Producer)
- Floating username tags with smooth animations
- Decorative butterfly element
- Responsive design for all screen sizes

### Planned Sections
- About Page with journey timeline
- Portfolio with filterable gallery
- Awards & Press recognition
- Contact page with social links

## 🎨 Color Scheme

```css
Primary: #4c020f (Deep Crimson)
Accent: #D4AF37 (Gold)
Background: #FDF8F0 (Cream)
Text: #2d2d2d (Charcoal)
```

## 📁 Project Structure

```
app/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with fonts
│   │   ├── page.tsx             # Home page
│   │   └── globals.css          # Global styles
│   └── components/
│       └── hero/
│           └── HeroSection.tsx  # Animated hero section
├── public/
│   └── images/                  # Artwork and media assets
├── package.json
└── README.md
```

## 🛠️ Development

The project uses:
- **Turbopack**: Fast bundler for development
- **ESLint**: Code quality and consistency
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first styling

## 📝 Customization

To customize the hero section artwork:
1. Add your images to `public/images/`
2. Update the `artworkCards` array in `src/components/hero/HeroSection.tsx`
3. Replace placeholder content with actual artwork

## 🌐 Deployment

This Next.js application can be deployed on:
- Vercel (recommended)
- Netlify
- AWS Amplify
- Any platform supporting Node.js

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## 👤 About Rashmi Agarwal

Rashmi Agarwal is an Indian expatriate based in Qatar since 2005. She is:
- Founder and Chairperson of MAPS International WLL
- Founder of Qatar International Art Festival (QIAF)
- Award-winning entrepreneur (Best NRI Women Entrepreneur Award 2019)
- Designer of custom Abbaya for HH Sheikha Moza bint Nasser
- Board Member of SPIN-USA
- Chairperson at Human Rights International Federation of India

Her distinctive personal style emanates joy and peace, and she views creativity and painting as meditation.

## 📄 License

This is a private portfolio project for Rashmi Agarwal.

