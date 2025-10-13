# Project Overview: Rashmi Agarwal Portfolio Website

The website will serve as a digital portfolio and professional hub for Rashmi Agarwal. It should reflect her identity as an entrepreneur, artist, designer, and philanthropist. The design should be sophisticated and artistic, incorporating modern animations and illustrations to create an engaging user experience.

## Part 1: Global Design & Technology Stack

These instructions apply to the entire website for a consistent look and feel.

### 1.1. Technology Stack

- **Frontend Framework**: React.js or Next.js for performance and SEO benefits.
- **Animation Library**: framer-motion is required for all interactive animations, page transitions, and scroll-based effects.
- **Styling**: Use a modern CSS framework like Tailwind CSS or Styled-Components for efficient and maintainable styling.
- **Illustrations/Doodles**: Integrate lightweight SVG animation libraries (like LottieFiles if using pre-made animations) or custom-coded SVG animations to achieve the "animated doodle" effect.

### 1.2. Visual Identity

**Primary Color**: The core brand color will be a deep, elegant crimson: `#4c020f`. This should be used for headlines, buttons, links, and key accent elements.

**Secondary Palette**:
- **Accent Gold**: `#D4AF37` (For highlights, sub-headings, and special call-outs)
- **Off-White/Cream**: `#FDF8F0` (For page backgrounds to create a soft, warm canvas)
- **Charcoal Text**: `#2d2d2d` (For body text to ensure high readability)

**Typography**:
- **Headings**: Use a sophisticated serif font like Playfair Display or Lora. This evokes a sense of elegance and tradition, fitting for an artist.
- **Body Text**: Use a clean, highly readable sans-serif font like Montserrat or Lato.

**Illustrative Elements**:
- **Animated Doodles**: Subtly integrate animated doodles throughout the site. For example:
  - A hand-drawn underline that animates under section titles on scroll.
  - Doodled circles or sparkles that appear on hover over award icons.
  - A delicate, animated butterfly (inspired by her artwork) that flutters across the hero section or as a page transition element.

**Custom Illustrations**: Create simple, elegant line-art illustrations for her various roles:
- A paintbrush for "Artist"
- A needle and thread for "Designer"
- A globe for "International Director"
- A classical pillar (inspired by the MAPS logo) for "Founder"

## Part 2: Website Structure & Page-by-Page Instructions

### 2.1. Homepage (/)

The homepage should be a captivating introduction to Rashmi's world.

#### Component 1: Hero Section

**Layout**: Full-screen banner. Use a high-quality, professional photograph of Rashmi as the background image. Apply a subtle overlay using the primary color (`#4c020f` at 10-20% opacity) to ensure text is readable.

**Content**:
- **Main Headline (Animated)**: Use framer-motion to have the words "Artist," "Entrepreneur," "Designer," "Producer" fade in sequentially.
- **Tagline**: "Give the world the best you have, and the best will come to you."
- **CTA Button**: A primary button styled in `#4c020f` that says "Explore My Journey" and links to the About page.

**Animation**: The background image should have a slow "Ken Burns" zoom effect. Add the animated butterfly doodle here.

#### Component 2: Quick Introduction

**Layout**: A two-column section below the hero.

**Content**:
- **Left Column**: A welcoming photo of Rashmi, perhaps a more candid one.
- **Right Column**: A brief, powerful summary: "Rashmi Agarwal, an Indian expatriate based in Qatar since 2005, is a celebrated entrepreneur, artist, and designer. She is the Founder and Chairperson of MAPS International WLL and has made a remarkable impact on the worlds of business, art, and philanthropy."

**Animation**: Use a slide-in-on-scroll effect for the columns with framer-motion.

#### Component 3: Featured Projects/Roles Carousel

**Layout**: A sleek, auto-playing carousel with 3-4 featured items. Each card should have an image, title, and a "Learn More" link.

**Content**:
- **Founder: QIAF**: Feature the Qatar International Art Festival logo. Text: "Founder of the Qatar International Art Festival, one of the biggest art events in Qatar, bringing together over 300 artists from 65+ countries"
- **Royal Designer**: Use an image from the project for HH Sheikha Moza bint Nasser. Text: "Honored to design and paint a custom Abbaya for Her Highness Sheikha Moza bint Nasser for Qatar Sports Day 2019"
- **Award-Winning Entrepreneur**: Feature an image of her receiving an award. Text: "Winner of the 'BEST NRI WOMEN ENTREPRENEUR AWARD' in 2019"

**Animation**: Cards should have a subtle lift-and-shadow effect on hover.

### 2.2. About Page (/about)

This page tells her story in a compelling narrative format.

#### Component 1: Journey Timeline

**Layout**: A vertical timeline with alternating text and images.

**Content**:
- **2005**: "The Journey Begins" - "Moved from India to Qatar with her family to pursue her dreams". Use an evocative image.
- **Early Career**: "From Profession to Passion" - "Initially worked on projects based on her qualifications in Law, Economics, and Finance, but soon decided to pursue her passion for art"
- **2010**: "First Major Break" - "Conducted a summer camp for 150 young children at the International School of London, Qatar"
- **Present**: "A Global Presence" - "Today, she is an entrepreneur, designer, art collector, and holds several philanthropic positions worldwide, including Board Member of SPIN-USA and Chairperson at Human Rights International Federation of India"

**Animation**: Use framer-motion to animate the timeline line drawing itself as the user scrolls. Each event point should fade in.

#### Component 2: Philosophy & Vision

**Layout**: A clean section with centered text and illustrative doodles.

**Content**:
- **Headline**: "My Philosophy"
- **Text**: Pull from her spiritual and personal statements. "Creativity and Painting to her, represents meditation and is very near to God and Nature". "She believes that difficulties are steppingstones towards something greater". "Her distinctive personal style emanates joy and peace".

**Animation**: Animate a doodled spiritual symbol (like a lotus or a simple mandala) in the background of this section.

### 2.3. Portfolio Page (/portfolio)

A gallery-style page with filters for her different types of work.

**Layout**: A filterable grid of project cards. Filters: [All], [Royal Projects], [Design], [Curator], [Event Direction].

#### Project Detail Pages (Dynamic Routes e.g., /portfolio/qiaf)

**1. Qatar International Art Festival (QIAF)**

**Layout**: A dedicated page with a large gallery, statistics, and testimonials.

**Content**: "One of the biggest International events in Qatar for bringing designers, artists, and galleries together". Include posters from different years (2018-2023). Showcase photos of the event, award nights, and diverse participants.

**Animation**: Use a staggered grid animation for the gallery images.

**2. Royal Projects: HH Sheikha Moza**

**Layout**: An elegant, story-driven page.

**Content**: Feature the images of HH Sheikha Moza wearing the Abbaya. Include Rashmi's personal account: "I was beyond thrilled and excited when I was assigned the work... I wanted to prepare everything with great dignity and discipline, reflecting the Royalty".

**Animation**: Use graceful fade-in transitions for the text and images.

**3. Designer: Oyster Silk & Pashmina**

**Layout**: A high-fashion lookbook style gallery.

**Content**: Showcase her designer scarves, dresses, and hand-crafted Pashmina work. Include images of her silk paintings. Add the quote: "Her designer scarves and dresses are appreciated all over the world".

**Animation**: Implement a modal or lightbox for viewing high-resolution images.

### 2.4. Awards & Press Page (/recognition)

**Layout**: A two-column layout.

**Content**:

**Left Column: Major Achievements & Awards**
- Use a list or grid of cards:
  - Best NRI Women Entrepreneur Award, 2019
  - Asia Pride Award, 2018
  - Club for UNESCO of Art & Letters of Achaia Award, 2018
  - Middle East Female Global Art Award Finalist, 2017
  - Certificate of appreciation from the Director of the Ministry of Culture, State of Qatar (2023-2024)

**Right Column: Press & Publications**
- Feature thumbnails of newspaper clippings and magazine covers
- Link to the articles where available (use the URLs from page 45 of the PDF)

**Animation**: On hover, each award card could flip to show more details. Press thumbnails can zoom slightly on hover.

### 2.5. Contact Page (/contact)

**Layout**: Simple and professional.

**Content**:

**Contact Information**:
- **Email**: rashmi.maps@gmail.com
- **Phone**: +97455603845
- **Website**: www.rashmiagarwal.net
- **Social Media Links**: Include icons linking to her Facebook and Instagram profiles

**Company Links**: Links to MAPS International (www.mapsqatar.om) and QIAF (www.qiaf.net).

**Animation**: Add subtle animated doodles around the contact form fields. The submit button should have an interactive hover and click effect.

## Copilot .md output
If you need to generate markdown content for any section or component, please add them to the folder `/docs/copilot-output/` with a clear filename indicating the section (e.g., `hero-section.md`, `about-page.md`, etc.). This will help in organizing and retrieving the generated content efficiently.