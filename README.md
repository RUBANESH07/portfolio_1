# Rubanesh Portfolio

React + Vite + Tailwind CSS. No backend.

```
npm install
npm run dev      # start locally
npm run build    # production build
```

## Class name guide

Every part of the page has a simple, readable class name at the start of its `className`
(the Tailwind classes after it do the styling). Pattern: `section-part`.

| Part of the site | Class names |
| --- | --- |
| Whole page | `app`, `page-content`, `page-sections`, `page-glow` |
| Menu bar | `menu-bar`, `menu-logo`, `menu-logo-name`, `menu-links`, `menu-link`, `menu-toggle-button`, `menu-mobile-list` |
| Home page | `home-page`, `home-page-image`, `home-page-image-box`, `home-page-image-fade`, `home-name`, `home-role`, `home-tagline`, `home-buttons`, `home-button-primary`, `home-button-cv`, `home-stack`, `home-stack-item`, `home-stats`, `home-stat-card` |
| About page | `about-page`, `about-bio-card`, `about-title`, `about-text`, `about-button`, `about-stats`, `about-stat-card`, `about-page-image`, `about-page-image-box` |
| Projects page | `projects-page`, `projects-title`, `projects-slider`, `projects-drum`, `projects-card`, `projects-card-image`, `projects-card-title`, `projects-card-text`, `projects-card-tags`, `projects-card-button`, `projects-arrow-button`, `projects-dots` |
| Skills page | `skills-page`, `skills-title`, `skills-filter-bar`, `skills-filter-button`, `skills-grid`, `skills-tile`, `skills-tile-icon`, `skills-tile-name` |
| Contact page | `contact-page`, `contact-card`, `contact-info`, `contact-title`, `contact-text`, `contact-info-row`, `contact-form`, `contact-label`, `contact-input`, `contact-message`, `contact-send-button` |
| Footer | `footer`, `footer-logo`, `footer-name`, `footer-tagline`, `footer-icons`, `footer-icon-button`, `footer-copyright` |

To style something with plain CSS, use its class name in `src/index.css`, for example:

```css
.home-page-image { filter: brightness(1.1); }
```

## Where to edit content

- Text, links, projects, skills: `src/data.ts` (GitHub / LinkedIn / email, each project's `github` and `site` URL)
- Images: `public/assets/`
- Colours and fonts: `tailwind.config.js`
