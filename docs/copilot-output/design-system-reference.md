# Design System Reference Guide

## Quick Color Reference

```css
/* Primary Colors */
--primary-crimson: #4c020f;    /* Headlines, buttons, links */
--accent-gold: #D4AF37;        /* Highlights, sub-headings */
--background-cream: #FDF8F0;   /* Page backgrounds */
--text-charcoal: #2d2d2d;      /* Body text */
--white: #ffffff;              /* Card backgrounds */

/* Usage Examples */
bg-[#4c020f]     /* Crimson background */
text-[#D4AF37]   /* Gold text */
bg-[#FDF8F0]     /* Cream background */
text-[#2d2d2d]   /* Charcoal text */
```

## Typography Scale

```tsx
/* Headings (Playfair Display) */
className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#4c020f]"
style={{ fontFamily: "'Playfair Display', serif" }}

/* Subheadings */
className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#4c020f]"

/* Body Text (Outfit) */
className="text-base sm:text-lg text-[#2d2d2d]"
style={{ fontFamily: "'Outfit', sans-serif" }}

/* Small Text */
className="text-sm sm:text-base text-[#2d2d2d]"

/* Tiny Text */
className="text-xs sm:text-sm text-gray-600"
```

## Spacing System

```tsx
/* Section Padding */
className="py-16 sm:py-20 md:py-24"  /* Vertical spacing */
className="px-4 sm:px-6 md:px-8"     /* Horizontal padding */

/* Container */
className="container mx-auto px-4 sm:px-6 md:px-8"

/* Gaps */
className="gap-6 sm:gap-8 md:gap-10"  /* Grid/flex gaps */
className="space-y-4 sm:space-y-6"    /* Vertical stacking */
```

## Border Radius

```tsx
/* Cards */
className="rounded-2xl sm:rounded-3xl"  /* Large cards */
className="rounded-xl sm:rounded-2xl"   /* Medium cards */
className="rounded-lg sm:rounded-xl"    /* Small cards */
className="rounded-full"                /* Pills/buttons */
```

## Shadows

```tsx
/* Card Shadows */
className="shadow-lg hover:shadow-xl"      /* Medium elevation */
className="shadow-md hover:shadow-lg"      /* Small elevation */
className="shadow-2xl"                     /* High elevation */
```

## Grid Layouts

```tsx
/* Responsive Grids */
className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"  /* 1/2/3 columns */
className="grid md:grid-cols-2 gap-8 md:gap-12"                /* 1/2 columns */
className="grid sm:grid-cols-2 md:grid-cols-3 gap-6"           /* 1/2/3 columns */
```

## Animations (framer-motion)

### Fade In on Scroll
```tsx
const containerRef = useRef(null);
const isInView = useInView(containerRef, { once: false, margin: "-100px" });

<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.6 }}
>
  {/* Content */}
</motion.div>
```

### Staggered List Animation
```tsx
{items.map((item, index) => (
  <motion.div
    key={item.id}
    initial={{ opacity: 0, y: 30 }}
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.6, delay: index * 0.1 }}
  >
    {/* Item content */}
  </motion.div>
))}
```

### Hover Effects
```tsx
<motion.div
  whileHover={{ scale: 1.05, y: -5 }}
  whileTap={{ scale: 0.95 }}
  transition={{ duration: 0.2 }}
>
  {/* Interactive element */}
</motion.div>
```

### Rotating Decoration
```tsx
<motion.div
  animate={{ rotate: 360 }}
  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
>
  {/* SVG icon */}
</motion.div>
```

### Floating Animation
```tsx
<motion.div
  animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
>
  {/* Floating element */}
</motion.div>
```

## Button Styles

### Primary Button
```tsx
<motion.button
  className="px-6 py-3 sm:px-8 sm:py-4 bg-[#4c020f] text-white rounded-full font-semibold text-base sm:text-lg hover:bg-[#6a0310] transition-colors"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Button Text
</motion.button>
```

### Secondary Button
```tsx
<motion.button
  className="px-6 py-3 border-2 border-[#4c020f] text-[#4c020f] rounded-full font-semibold hover:bg-[#4c020f] hover:text-white transition-all"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Button Text
</motion.button>
```

### Filter Button (Active/Inactive)
```tsx
<motion.button
  className={`px-4 py-2 sm:px-6 sm:py-3 rounded-full font-semibold text-sm sm:text-base transition-all ${
    isActive
      ? "bg-[#4c020f] text-white shadow-lg"
      : "bg-white text-[#4c020f] hover:bg-[#4c020f]/10 shadow"
  }`}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Filter Name
</motion.button>
```

## Card Components

### Gradient Card
```tsx
<motion.div
  className="relative h-96 rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
  whileHover={{ y: -10 }}
>
  <div className="absolute inset-0 bg-gradient-to-br from-[#4c020f] to-[#D4AF37]" />
  <div className="relative h-full p-6 sm:p-8 flex flex-col justify-between text-white">
    {/* Card content */}
  </div>
</motion.div>
```

### White Card
```tsx
<motion.div
  className="bg-white rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-xl transition-all p-6 sm:p-8 border-2 border-transparent hover:border-[#4c020f]/20"
  whileHover={{ scale: 1.02 }}
>
  {/* Card content */}
</motion.div>
```

### Flip Card (Front/Back)
```tsx
<motion.div
  className="relative h-80 cursor-pointer"
  style={{ perspective: "1000px" }}
  onHoverStart={() => setFlipped(true)}
  onHoverEnd={() => setFlipped(false)}
>
  <motion.div
    animate={{ rotateY: flipped ? 180 : 0 }}
    transition={{ duration: 0.6 }}
    style={{ transformStyle: "preserve-3d" }}
  >
    {/* Front */}
    <div style={{ backfaceVisibility: "hidden" }}>
      {/* Front content */}
    </div>
    
    {/* Back */}
    <div style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
      {/* Back content */}
    </div>
  </motion.div>
</motion.div>
```

## Form Elements

### Input Field
```tsx
<input
  type="text"
  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#4c020f] focus:outline-none transition-colors"
  placeholder="Placeholder text"
/>
```

### Textarea
```tsx
<textarea
  rows={6}
  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#4c020f] focus:outline-none transition-colors resize-none"
  placeholder="Placeholder text"
/>
```

### Label
```tsx
<label className="block text-sm font-semibold text-[#2d2d2d] mb-2">
  Label Text
</label>
```

## Decorative Elements

### Section Header with Underline
```tsx
<motion.div className="text-center mb-12 sm:mb-16">
  <motion.h2
    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#4c020f] mb-4 sm:mb-6"
    style={{ fontFamily: "'Playfair Display', serif" }}
    initial={{ opacity: 0, y: 30 }}
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.6 }}
  >
    Section Title
  </motion.h2>
  <motion.div
    className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#4c020f] via-[#D4AF37] to-[#4c020f] mx-auto"
    initial={{ width: 0 }}
    animate={isInView ? { width: "6rem" } : {}}
    transition={{ duration: 0.8, delay: 0.3 }}
  />
</motion.div>
```

### Gradient Background Overlay
```tsx
<div className="absolute inset-0 bg-gradient-to-br from-[#4c020f]/5 via-transparent to-[#D4AF37]/5 pointer-events-none" />
```

### Rotating SVG Icon
```tsx
<motion.div
  className="absolute top-10 right-10 w-16 h-16 opacity-10"
  animate={{ rotate: 360 }}
  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
>
  <svg viewBox="0 0 100 100" className="w-full h-full text-[#4c020f]">
    {/* SVG paths */}
  </svg>
</motion.div>
```

## Badge/Tag Components

### Category Badge
```tsx
<span className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
  Category Name
</span>
```

### Year Badge
```tsx
<span className="bg-[#4c020f] text-white px-4 py-1.5 sm:px-6 sm:py-2 rounded-full text-xs sm:text-sm font-bold">
  2023
</span>
```

## Icon System

Common emoji icons used:
- 🎨 Art/Painting
- 👑 Royal/Premium
- 🎪 Events/Festival
- 🧵 Textiles/Design
- 🖼️ Gallery/Exhibition
- 🌍 Global/International
- ✨ Excellence/Special
- 📧 Email
- 📱 Phone
- 🌐 Website
- 🏢 Organization
- ⚖️ Rights/Legal
- 🧘‍♀️ Meditation/Spiritual
- 🌟 Star/Achievement
- 💫 Joy/Peace

## Responsive Breakpoints

```tsx
/* Tailwind breakpoints */
sm: '640px'   // Tablet
md: '768px'   // Small desktop
lg: '1024px'  // Desktop
xl: '1280px'  // Large desktop
2xl: '1536px' // Extra large

/* Usage */
className="text-base sm:text-lg md:text-xl lg:text-2xl"
className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
className="px-4 sm:px-6 md:px-8 lg:px-12"
```

## Common Patterns

### Page Structure
```tsx
export default function PageName() {
  return (
    <main className="min-h-screen bg-[#FDF8F0]">
      <Navbar />
      <ComponentOne />
      <ComponentTwo />
      <ComponentThree />
      <Footer />
    </main>
  );
}
```

### Section Structure
```tsx
<section className="relative py-16 sm:py-20 md:py-24 bg-[#FDF8F0] overflow-hidden">
  {/* Decorative elements */}
  
  <div className="container mx-auto px-4 sm:px-6 md:px-8" ref={containerRef}>
    {/* Section header */}
    
    {/* Main content */}
  </div>
</section>
```

### Two-Column Layout
```tsx
<div className="grid lg:grid-cols-2 gap-8 md:gap-12">
  <div>{/* Left column */}</div>
  <div>{/* Right column */}</div>
</div>
```

---

## Usage Tips

1. **Always use responsive classes**: Mobile-first approach
2. **Maintain color consistency**: Use design tokens
3. **Add hover states**: Enhance interactivity
4. **Include animations**: Use framer-motion for polish
5. **Test on all breakpoints**: Ensure responsive behavior
6. **Use semantic HTML**: Improve accessibility
7. **Add ARIA labels**: Screen reader support
8. **Optimize images**: Use Next.js Image component
9. **Lazy load content**: Improve performance
10. **Follow spacing system**: Consistent rhythm

---

This design system ensures consistency across all pages while maintaining flexibility for unique components.
