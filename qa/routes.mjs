// Routes and section names shared by the smoke test and both regression gates. Section keys
// match the data-section attribute on each Section component and the reference keys in
// qa/reference/geometry.json.
export const routes = [
  { page: 'home', path: '/', reference: 'home' },
  { page: 'social', path: '/social/', reference: 'social' },
  { page: 'about', path: '/about/', reference: 'about' },
  { page: 'events', path: '/events/', reference: 'events' },
];

export const widths = [1680, 1280, 768, 390];
export const viewportHeight = 1000;
export const port = 4329;
export const baseUrl = `http://localhost:${port}`;
