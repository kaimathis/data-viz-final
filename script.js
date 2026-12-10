:root {
  --color-ink: #14251f;
  --color-green: #164936;
  --color-kelly: #4cbb17;
  --color-sage: #e4eee8;
  --color-lime: #d5ee69;
  --color-white: #ffffff;
  --color-muted: #263e2a;
  --color-line: #347f2b;
  --color-footer-muted: #dce8dc;
  --color-shadow: rgba(20, 37, 31, 0.18);
  --color-overlay: rgba(10, 28, 21, 0.68);

  --font-display: "DM Serif Display", Georgia, serif;
  --font-body: "DM Sans", Arial, sans-serif;

  --space-1: 0.5rem;
  --space-2: 1rem;
  --space-3: 1.5rem;
  --space-4: 2rem;
  --space-5: 3rem;
  --space-6: 4rem;

  --content-width: 72rem;
  --border-radius: 0.25rem;
  --card-shadow: 0 0.25rem 1rem var(--color-shadow);
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 5rem;
}

body {
  margin: 0;
  background: var(--color-kelly);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.7;
}

h1,
h2,
h3,
blockquote {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-weight: 400;
  line-height: 1.12;
}

h1 {
  max-width: 60rem;
  margin: var(--space-3) 0;
  color: var(--color-white);
  font-size: clamp(3rem, 8vw, 6.5rem);
}

h1 span {
  color: var(--color-lime);
}

h2 {
  margin-bottom: var(--space-3);
  font-size: clamp(2rem, 4vw, 3.5rem);
}

h3 {
  margin-bottom: var(--space-1);
  font-size: 1.5rem;
}

p {
  margin-bottom: var(--space-2);
}

a {
  color: var(--color-green);
  text-underline-offset: 0.2em;
}

a:hover {
  color: var(--color-ink);
}

:focus-visible {
  outline: 3px solid var(--color-lime);
  outline-offset: 3px;
}

.skip-link {
  position: absolute;
  top: -5rem;
  left: var(--space-2);
  z-index: 1000;
  padding: var(--space-1) var(--space-2);
  background: var(--color-white);
  color: var(--color-ink);
}

.skip-link:focus {
  top: var(--space-2);
}

.site-header {
  position: relative;
  z-index: 10;
  background: var(--color-kelly);
  border-bottom: 1px solid var(--color-line);
}

.navbar-brand {
  color: var(--color-ink);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-decoration: none;
}

.navbar-brand:hover {
  color: var(--color-white);
}

.nav-link {
  color: var(--color-ink);
  font-size: 0.9rem;
  font-weight: 700;
}

.nav-link:hover {
  color: var(--color-white);
}

.navbar-toggler {
  border-color: var(--color-ink);
}

.navbar-toggler:focus {
  box-shadow: 0 0 0 0.2rem rgba(20, 37, 31, 0.25);
}

.hero {
  position: relative;
  display: flex;
  min-height: 68vh;
  align-items: center;
  overflow: hidden;
  background: var(--color-ink);
  color: var(--color-white);
}

.hero::after {
  position: absolute;
  inset: 0;
  z-index: 0;
  background: linear-gradient(
    90deg,
    var(--color-overlay),
    rgba(10, 28, 21, 0.28)
  );
  content: "";
}

.hero-image {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
}

.hero-content {
  position: relative;
  z-index: 1;
  padding-top: clamp(3rem, 8vw, 5rem);
  padding-bottom: clamp(3rem, 8vw, 5rem);
}

.eyebrow {
  margin-bottom: var(--space-1);
  color: var(--color-green);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.hero .eyebrow {
  color: var(--color-lime);
}

.hero-deck {
  max-width: 44rem;
  color: var(--color-white);
  font-size: clamp(1.1rem, 2vw, 1.35rem);
}

.byline {
  margin-top: var(--space-3);
  color: var(--color-white);
  font-size: 0.9rem;
}

.button-link {
  display: inline-block;
  margin-top: var(--space-2);
  padding: 0.8rem 1.2rem;
  border: 2px solid var(--color-lime);
  border-radius: var(--border-radius);
  background: var(--color-lime);
  color: var(--color-ink);
  font-weight: 700;
  text-decoration: none;
  transition: background-color 160ms ease, color 160ms ease;
}

.button-link:hover {
  background: transparent;
  color: var(--color-white);
}

.hero-credit {
  position: absolute;
  right: var(--space-2);
  bottom: 0;
  z-index: 1;
  max-width: 80%;
  padding: 0.35rem 0.6rem;
  background: rgba(20, 37, 31, 0.8);
  color: var(--color-white);
  font-size: 0.75rem;
}

.story-nav {
  position: sticky;
  top: 0;
  z-index: 5;
  background: var(--color-kelly);
  border-bottom: 1px solid var(--color-line);
}

.story-nav .container {
  display: flex;
  justify-content: center;
  gap: var(--space-4);
  padding-top: 0.7rem;
  padding-bottom: 0.7rem;
}

.story-nav a {
  color: var(--color-ink);
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
}

.story-nav a:hover {
  color: var(--color-white);
  text-decoration: underline;
}

.story-intro {
  padding-top: clamp(2.5rem, 6vw, 4rem);
  padding-bottom: clamp(1.5rem, 4vw, 3rem);
}

.lead {
  color: var(--color-green);
  font-size: 1.3rem;
  line-height: 1.5;
}

.story-section {
  padding-top: clamp(2rem, 5vw, 3.5rem);
  padding-bottom: clamp(2rem, 5vw, 3.5rem);
}

.photo-band {
  margin: var(--space-3) 0;
  background: var(--color-green);
}

.photo-band img {
  display: block;
  width: 100%;
  height: clamp(14rem, 38vw, 28rem);
  object-fit: cover;
  object-position: center;
}

figure {
  margin: 0;
}

figcaption,
.source-note {
  padding-top: 0.6rem;
  color: var(--color-muted);
  font-size: 0.78rem;
  line-height: 1.5;
}

.photo-band figcaption {
  padding: var(--space-1) var(--space-2);
  color: var(--color-white);
}

.timeline-section {
  padding-top: clamp(2rem, 5vw, 3.5rem);
  padding-bottom: var(--space-6);
}

.section-heading {
  max-width: 48rem;
  margin: 0 auto var(--space-4);
  text-align: center;
}

.timeline-filters {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: var(--space-1);
  margin-bottom: var(--space-4);
}

.filter-button {
  padding: 0.6rem 1rem;
  border: 2px solid var(--color-ink);
  border-radius: 999px;
  background: transparent;
  color: var(--color-ink);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.filter-button:hover,
.filter-button.is-active {
  background: var(--color-ink);
  color: var(--color-white);
}

.timeline-list {
  display: grid;
  gap: var(--space-2);
  max-width: 54rem;
  margin: 0 auto;
  padding: 0;
  list-style: none;
}

.timeline-item {
  display: grid;
  grid-template-columns: 6rem 1fr;
  gap: var(--space-3);
  padding: var(--space-3);
  border-left: 5px solid var(--color-green);
  border-radius: var(--border-radius);
  background: var(--color-white);
  box-shadow: var(--card-shadow);
}

.timeline-item[hidden] {
  display: none;
}

.timeline-year {
  color: var(--color-green);
  font-size: 1.15rem;
  font-weight: 700;
}

.timeline-item p {
  margin-bottom: 0;
}

.quote-section {
  padding: clamp(3rem, 7vw, 5rem) 0;
  background: var(--color-sage);
  border-left: 0.75rem solid var(--color-green);
}

blockquote {
  max-width: 55rem;
  margin: 0 auto;
  font-size: clamp(2rem, 5vw, 3.5rem);
  text-align: center;
}

blockquote cite {
  display: block;
  margin-top: var(--space-2);
  color: var(--color-muted);
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-style: normal;
  font-weight: 700;
}

.story-photo img,
.photo-grid img {
  display: block;
  width: 100%;
  height: clamp(13rem, 27vw, 20rem);
  border-radius: var(--border-radius);
  object-fit: cover;
  object-position: center;
}

.data-section {
  padding: clamp(3rem, 7vw, 5rem) 0;
  background: var(--color-kelly);
}

.data-card {
  height: 100%;
  padding: var(--space-2);
  border-radius: var(--border-radius);
  background: var(--color-white);
  box-shadow: var(--card-shadow);
}

.datawrapper-frame {
  display: block;
  width: 100%;
  height: 28rem;
  border: 0;
}

.map-frame {
  height: 28rem;
}

.yards-frame {
  height: 30rem;
}

.photo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
  padding-top: var(--space-4);
  padding-bottom: var(--space-6);
}

.site-footer {
  padding: var(--space-5) 0;
  background: var(--color-ink);
  color: var(--color-white);
}

.site-footer h2 {
  color: var(--color-white);
  font-size: 2rem;
}

.site-footer a {
  color: var(--color-lime);
}

.site-footer a:hover {
  color: var(--color-white);
}

.footer-small {
  margin-top: var(--space-3);
  color: var(--color-footer-muted);
  font-size: 0.85rem;
}

@media (max-width: 767.98px) {
  h1 {
    font-size: clamp(2.8rem, 13vw, 4.5rem);
  }

  .hero {
    min-height: 58vh;
  }

  .story-nav .container {
    justify-content: flex-start;
    gap: var(--space-2);
    overflow-x: auto;
  }

  .story-nav a {
    flex: 0 0 auto;
    white-space: nowrap;
  }

  .timeline-item {
    grid-template-columns: 1fr;
    gap: var(--space-1);
  }

  .photo-grid {
    grid-template-columns: 1fr;
  }

  .photo-band img {
    height: 16rem;
  }

  .story-photo img,
  .photo-grid img {
    height: 14rem;
  }

  .datawrapper-frame,
  .map-frame,
  .yards-frame {
    height: 26rem;
  }

  .hero-credit {
    max-width: calc(100% - 2rem);
  }
}

@media (min-width: 768px) and (max-width: 991.98px) {
  .hero {
    min-height: 62vh;
  }

  .story-photo img,
  .photo-grid img {
    height: 16rem;
  }

  .datawrapper-frame,
  .map-frame,
  .yards-frame {
    height: 28rem;
  }
}

@media (min-width: 992px) and (max-width: 1199.98px) {
  .hero {
    min-height: 65vh;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
  }
}
