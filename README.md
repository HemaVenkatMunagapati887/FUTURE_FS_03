# VELORA — Luxury Fine Dining Website

A premium, cinematic restaurant website for **VELORA**, a modern Indian and continental fine dining brand. Built with vanilla HTML, CSS, and JavaScript for fast loading, full responsiveness, and a high-end luxury aesthetic.

![VELORA](images/hero.jpg)

---

## Project Overview

VELORA is a single-page marketing and reservation website designed to feel like a real client deliverable — elegant black-and-gold branding, smooth animations, and a mobile-first layout suitable for young professionals, couples, families, and social media audiences.

**Cuisine:** Modern Indian + Continental Fine Dining  
**Location:** Chirala, Andhra Pradesh, India

---

## Features

### Design & UI
- Matte black, charcoal, and gold luxury color palette
- Large display typography (Cormorant Garamond + Outfit)
- Glassmorphism cards and premium hover states
- Fully responsive, mobile-first layout

### Sections
| Section | Description |
|--------|-------------|
| **Hero** | Cinematic full-screen background with Ken Burns animation, shimmer, grain, and parallax |
| **About** | Split layout with story, chef imagery, and animated stat counters |
| **Menu** | Filterable signature dishes (Starters, Main, Desserts, Drinks) |
| **Gallery** | Masonry-style image grid with hover overlays |
| **Why Choose Us** | Six feature cards with icons |
| **Testimonials** | Auto-sliding customer reviews with navigation |
| **Reservation** | Glass-style booking form with validation |
| **Contact** | Address, phone, email, hours, Google Maps, WhatsApp |
| **Footer** | Quick links, social icons, newsletter signup |

### Interactions & Effects
- Loading screen with progress animation
- Sticky navbar with blur on scroll
- Scroll progress bar
- Cursor glow effect (desktop)
- Scroll reveal animations
- Animated statistics (15+ years, 50K+ customers, 120+ dishes)
- Menu category filtering
- Floating Reserve and WhatsApp buttons
- Smooth anchor scrolling
- `prefers-reduced-motion` support for accessibility

### SEO & Performance
- Meta description, keywords, Open Graph tags
- Local images in `/images` (no external image dependency)
- Lazy loading for below-the-fold images
- Semantic HTML and ARIA labels

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Structure and content |
| **CSS3** | Styling, animations, responsive layout |
| **JavaScript (ES6)** | Interactivity, sliders, forms, parallax |
| **Google Fonts** | Cormorant Garamond, Outfit |

No frameworks or build tools required — open and run directly in a browser.

---

## Project Structure

```
Task-03/
├── index.html          # Main HTML (all sections)
├── README.md           # Project documentation
├── css/
│   └── styles.css      # Global styles, theme, animations
├── js/
│   └── main.js         # Navigation, sliders, forms, effects
└── images/             # Local image assets
    ├── hero.jpg
    ├── about-chef.jpg
    ├── about-food.jpg
    ├── menu-*.jpg
    ├── gallery-*.jpg
    └── avatar-*.jpg
```

---

## Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Edge, Safari)
- Optional: Python or Node.js for a local server

### Run Locally

**Option 1 — Direct open**  
Double-click `index.html` or open it in your browser.

**Option 2 — Local server (recommended)**

Using Python:
```bash
cd Task-03
python -m http.server 8080
```
Then visit: `http://localhost:8080`

Using Node.js (npx):
```bash
npx serve .
```

---

## Contact Information (VELORA)

| | |
|---|---|
| **Address** | Chirala, Andhra Pradesh, India |
| **Phone** | +91 93810 14939 |
| **Email** | venkatmunagapati897@gmail.com |
| **WhatsApp** | [Chat on WhatsApp](https://wa.me/919381014939) |

**Opening Hours**
- Mon – Thu: 12:00 PM – 10:30 PM  
- Fri – Sun: 12:00 PM – 11:30 PM  

---

## Customization Guide

| What to change | Where |
|----------------|-------|
| Restaurant name / copy | `index.html` |
| Colors & fonts | `css/styles.css` (`:root` variables) |
| Menu items & prices | `index.html` → `#menu` section |
| Images | Replace files in `images/` (keep filenames or update `src` in HTML) |
| Contact details | `index.html` → `#contact` and footer |
| Animations / behavior | `js/main.js` |

### CSS Variables (theme)
```css
--black: #0a0a0a;
--charcoal: #141414;
--gold: #c9a962;
--white: #f5f5f0;
```

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Microsoft Edge (latest)
- Safari (latest)

---

## Future Enhancements (Optional)

- Backend integration for reservation form (Node.js, PHP, or Firebase)
- Email notifications on booking
- Multi-language support
- Admin panel for menu updates
- PWA / offline support

---

## License & Credits

This project was created as a **Future Interns** task deliverable.

- **Images:** Sourced from [Unsplash](https://unsplash.com) and stored locally in `/images`
- **Fonts:** [Google Fonts](https://fonts.google.com) — Cormorant Garamond, Outfit
- **Maps:** Google Maps embed

---

## Author

**VELORA Restaurant Website**  
Chirala, Andhra Pradesh, India

For questions or updates, contact: **venkatmunagapati897@gmail.com**

---

*Crafted with passion — Experience fine dining like never before.*
