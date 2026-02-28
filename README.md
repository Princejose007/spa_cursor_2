# Ananda Spa — Luxury Ayurvedic Wellness

A modern, editorial-grade frontend for a luxury Ayurvedic spa in Thrissur, Kerala. Designed with a premium digital agency aesthetic — timeless, minimal, and technologically refined.

## Design Philosophy

- **Typography-led**: Elegant serif (Playfair Display) + modern sans (DM Sans)
- **Whitespace as design**: Large breathing spaces, asymmetrical composition
- **Motion as communication**: Cinematic reveals, scroll-triggered animations
- **Refined palette**: Deep botanical green, warm sand, muted gold, off-white

## Tech Stack

- HTML5 semantic structure
- Modern CSS (variables, clamp(), grid)
- Bootstrap 5 for grid/responsiveness (optional — currently using custom grid)
- Vanilla JavaScript
- Intersection Observer API for scroll reveals

## Project Structure

```
├── index.html          # Semantic HTML structure
├── css/
│   ├── main.css        # Entry point (imports)
│   ├── variables.css   # Design tokens
│   ├── base.css        # Reset, typography
│   ├── layout.css      # Editorial grid system
│   ├── components.css  # Navbar, buttons
│   ├── motion.css      # Animation utilities
│   └── sections.css    # Section-specific styles
└── js/
    └── main.js         # Animations, navigation, scroll
```

## Running Locally

Open `index.html` in a browser, or serve with any static server:

```bash
npx serve .
# or
python -m http.server 8000
```

## Sections

1. **Emotional Entry** — Hero with staggered typography
2. **Philosophy** — Ayurvedic wisdom
3. **Sensory Experience** — Touch, scent, sound, stillness
4. **Signature Therapies** — Abhyanga, Shirodhara, Panchakarma
5. **Trust & Expertise** — Practitioner credentials
6. **Atmosphere** — Editorial gallery
7. **Reservations** — Booking invitation
8. **Contact** — Location and hours

## Accessibility

- Skip link for keyboard users
- AAA contrast (WCAG)
- Reduced motion support
- Semantic HTML5
- ARIA labels where appropriate

## License

Proprietary — Ananda Spa, Thrissur, Kerala
