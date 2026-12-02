// Routes shared by the smoke test and both regression gates. `sections` maps each data-section
// name on our page to the matching key in qa/reference/geometry.json, because our section names
// describe our content while the reference keys describe the reference site's.
export const routes = [
  {
    page: 'home',
    path: '/',
    reference: 'home',
    sections: {
      header: 'header',
      hero: 'hero',
      quotes: 'reviews',
      latest: 'news',
      'whats-on': 'opportunities',
      footer: 'footer',
    },
  },
  {
    page: 'social',
    path: '/social/',
    reference: 'social',
    sections: { title: 'title', posts: 'listing', 'load-more': 'more', footer: 'footer' },
  },
  {
    page: 'post',
    path: '/social/saltwater-cartel-garden-bar/',
    reference: 'post',
    sections: { 'post-title': 'title', 'post-content': 'content', footer: 'footer' },
  },
  {
    page: 'about',
    path: '/about/',
    reference: 'about',
    sections: {
      gallery: 'gallery',
      intro: 'oversized',
      banner: 'banner',
      highlights: 'cards',
      footer: 'footer',
    },
  },
  {
    page: 'events',
    path: '/events/',
    reference: 'events',
    sections: { listings: 'networks', footer: 'footer' },
  },
];

export const widths = [1680, 1280, 768, 390];
export const viewportHeight = 1000;
export const port = 4329;
export const baseUrl = `http://localhost:${port}`;
