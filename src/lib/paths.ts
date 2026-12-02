const withTrailingSlash = (path: string): string => (path.endsWith('/') ? path : `${path}/`);

/** Whether a navigation link points at the page being rendered (ignoring a trailing slash). */
export const isCurrentPath = (href: string, pathname: string): boolean =>
  href.startsWith('/') && withTrailingSlash(href) === withTrailingSlash(pathname);
