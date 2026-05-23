# CraigList Redesign

A modern, visually redesigned front-end for CraigList — built as a single-page application with vanilla HTML, CSS, and JavaScript. No backend/database — this is an MVP demo showcasing a fresh UI experience.

## Features

- **SPA Routing** — Client-side navigation between Home, Categories, Listings, Detail, Post, Favorites, and Search views
- **Category Browsing** — 9 main categories (Housing, For Sale, Jobs, Services, Community, Gigs, Resumes, Forums) with subcategories
- **Search** — Full-text search across listings with category filtering
- **Region Selector** — Bay Area region pills (SF, South Bay, East Bay, Peninsula, North Bay, Santa Cruz)
- **Listing Detail** — Full listing view with images, description, tags, and contact placeholders
- **Favorites** — Save listings to localStorage for later
- **Post Ad Form** — Multi-step form with category/subcategory cascading selects and image upload UI
- **Dark Mode** — Toggle dark/light theme with localStorage persistence
- **Responsive Design** — Mobile-first with hamburger nav, overlay menu, and adaptive grid layouts
- **Mock Data** — Procedurally generated listings, events, and category counts

## Tech Stack

- **HTML5** — Semantic markup with accessibility considerations
- **CSS3** — Custom properties (design tokens), Flexbox/Grid, animations, dark theme support
- **JavaScript (ES6+)** — Vanilla SPA router, state management, localStorage, mock data generation
- **Google Fonts** — Inter typeface family

## Project Structure

```
craig-list-new-ui/
├── index.html        # Main HTML — all views in a single document
├── css/
│   └── styles.css    # Complete stylesheet with design tokens
├── js/
│   └── app.js        # Application logic, routing, mock data
└── README.md
```

## Running

Open `index.html` directly in a browser — no build step required.

## Design Goals

- Modern, vibrant aesthetic with purple primary and orange accent
- Card-based listing layout with grid/list view toggle
- Smooth page transitions and micro-interactions
- Clear visual hierarchy with consistent spacing/tokens