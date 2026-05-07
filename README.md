# India Visual Arts

A modern, lightweight MVP platform for Indian students and emerging artists to showcase and sell visual artwork.

## Tech Stack

- **HTML5** — Semantic, SEO-optimized markup
- **Tailwind CSS** (via CDN) + Custom CSS — Dark mode, modern art gallery aesthetic
- **Vanilla JavaScript** — No frameworks, lightweight and fast
- **Google Fonts** — Inter + Playfair Display
- **Formspree** — Form handling (free tier)

## Features

- Dark mode by default with gold accent palette
- Mobile-first responsive design
- Artist profiles with portfolio and WhatsApp contact
- Artwork gallery with pricing display
- Category-based browsing
- Search and filter functionality
- Artist of the Week feature
- Newsletter signup
- Lazy-loaded images
- Smooth scroll animations
- SEO-friendly with Open Graph tags and schema markup

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Homepage | `/` | Hero, featured artists, featured artworks, categories, artist of the week |
| Explore | `/explore.html` | Artist grid with search and category filters |
| Artist Profile | `/artist.html?id=slug` | Full artist profile with bio, gallery, contact |
| Artwork Detail | `/artwork.html?id=slug` | Artwork details, pricing, similar works |
| Submit | `/submit.html` | Artwork submission form (Formspree) |
| Categories | `/categories.html` | Category grid with artwork filtering |

## Project Structure

```
india-visual-arts/
├── index.html          # Homepage
├── explore.html        # Artist discovery
├── artist.html         # Artist profile (dynamic)
├── artwork.html        # Artwork detail (dynamic)
├── submit.html         # Submission form
├── categories.html     # Category browser
├── css/
│   └── style.css       # Custom styles + Tailwind overrides
├── js/
│   ├── data.js         # Mock artist/artwork data
│   ├── main.js         # Navigation, animations, utilities
│   ├── gallery.js      # Masonry layout, infinite scroll
├── images/             # Static images
├── netlify.toml        # Netlify deployment config
└── README.md
```

## Local Development

```bash
# Serve locally (any static server)
python -m http.server 8000
# or
npx serve .
# or
npx live-server
```

## Deployment

### Netlify (Recommended)
1. Push to GitHub
2. Connect repo on Netlify
3. Set publish directory to `.`
4. Deploy — no build step needed

### Vercel
1. Push to GitHub
2. Import project on Vercel
3. Framework preset: "Other"
4. Output directory: `.`

### GitHub Pages
1. Push to GitHub
2. Settings → Pages → Source: main branch / root
3. Site will be live at `yourusername.github.io/india-visual-arts`

### Cloudflare Pages
1. Push to GitHub
2. Connect via Cloudflare Pages dashboard
3. Build command: none (static)
4. Build output: `.`

## Customization

### Updating Artist Data
Edit `js/data.js` — the `ARTISTS` and `ARTWORKS` arrays contain all mock data.

### Changing Colors
Edit CSS variables in `css/style.css`:
- `--accent: #c9a84c;` (gold)
- `--bg-primary: #0a0a0a;` (background)
- `--text-primary: #f5f5f5;` (text)

### Form Setup
Replace `action` URL in `submit.html`:
```html
<form action="https://formspree.io/f/your-form-id" ...
```

## License

MIT
