// Facts from the venue's Facebook page (see docs/CONTENT-SOURCES.md). Opening hours are not
// published there, so the site never states them.
export const site = {
  name: "The 'New' Globe Hotel",
  shortName: 'The Globe',
  wordmark: 'The Globe',
  tagline: "Bundy's home of live music",
  description:
    'A charming North Bundaberg pub with weekly live music in the established garden bar, raffles, cold drinks and a welcoming service.',
  locale: 'en_AU',
  address: {
    street: '77 Perry Street',
    suburb: 'Bundaberg North',
    region: 'QLD',
    postcode: '4670',
    country: 'Australia',
  },
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=77+Perry+Street+Bundaberg+North+QLD+4670',
  phone: { display: '0409 417 186', href: 'tel:+61409417186' },
  email: 'theglobehotel4670@gmail.com',
  social: {
    facebook: 'https://www.facebook.com/theglobelhotel/',
    instagram: 'https://www.instagram.com/thenewglobehotel/',
  },
} as const;

export const fullAddress = `${site.address.street}, ${site.address.suburb} ${site.address.region} ${site.address.postcode}`;
