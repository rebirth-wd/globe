import { pages } from './pages';
import { site, fullAddress } from './site';

export interface NavigationLink {
  label: string;
  href: string;
  external?: boolean;
}

export type SocialNetwork = 'instagram' | 'facebook';

export interface SocialLink extends NavigationLink {
  network: SocialNetwork;
}

export interface NavigationGroup {
  label: string;
  links: NavigationLink[];
}

export const primaryNavigation: NavigationLink[] = [
  { label: 'About', href: pages.about.path },
  { label: 'Social', href: pages.social.path },
  { label: 'Upcoming events', href: pages.events.path },
];

/** Four-stop mobile wheel navigation. */
export const scrollWheelNavigation: NavigationLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Events', href: '/events' },
  { label: 'Social', href: '/social' },
  { label: 'Contact', href: '/contact' },
];

export const visitMenu: NavigationGroup = {
  label: 'Visit',
  links: [
    { label: 'Get directions', href: site.mapUrl, external: true },
    { label: `Call ${site.phone.display}`, href: site.phone.href },
    { label: 'Email us', href: `mailto:${site.email}` },
  ],
};

export const headerAction: NavigationLink = { label: "What's on", href: pages.events.path };

export const socialLinks: SocialLink[] = [
  { label: 'Instagram', href: site.social.instagram, external: true, network: 'instagram' },
  { label: 'Facebook', href: site.social.facebook, external: true, network: 'facebook' },
];

export const footerNavigation: NavigationLink[] = [
  { label: 'Home', href: pages.home.path },
  ...primaryNavigation,
  { label: 'Directions', href: site.mapUrl, external: true },
];

export const footerContact = {
  address: fullAddress,
  groups: [
    { heading: 'Call', label: site.phone.display, href: site.phone.href },
    { heading: 'Email', label: site.email, href: `mailto:${site.email}` },
  ],
};
