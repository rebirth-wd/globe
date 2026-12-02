// Labels read by assistive technology and control text shared by the UI components.
export const headerLabels = {
  skipLink: 'Skip to content',
  home: 'Home',
  primaryNavigation: 'Main',
  socialNavigation: 'Social media',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  menu: 'Site menu',
  menuContact: 'Get in touch',
};

export const carouselLabels = {
  roleDescription: 'carousel',
  slideRoleDescription: 'slide',
  pagination: 'Choose a slide',
  slide: (position: number, total: number): string => `${position} of ${total}`,
  goToSlide: (position: number, total: number): string => `Show slide ${position} of ${total}`,
};
