/**
 * Centralized brand and agency configuration.
 * Keep official contact details, legal policies, and API endpoints configurable
 * here so they can be replaced with live business credentials at launch.
 */
export const SITE_CONFIG = {
  brandName: 'Zolo Tours & Travels',
  shortName: 'ZOLO',
  tagline: 'Explore Earth in 3D · Curated International & Domestic Journeys',
  isDemoMode: true,
  demoNotice:
    'Sample itineraries, indicative pricing, and enquiry previews are shown for demonstration. Connect live inventory APIs before taking confirmed bookings.',
  contact: {
    phoneDisplay: 'Configure Official Phone',
    phoneHref: '',
    emailDisplay: 'concierge@example.com',
    emailHref: 'mailto:concierge@example.com',
    whatsappNumber: '', // Add official E.164 number (no +) to enable direct WhatsApp CTA
    officeHours: 'Mon – Sun · Configurable Concierge Hours',
    officeLocation: 'Headquarters address configurable prior to launch',
  },
  currency: {
    code: 'USD',
    symbol: '$',
  },
  api: {
    // Future integration hooks (leave empty for local frontend mode)
    enquiryEndpoint: '',
    flightsEndpoint: '',
    hotelsEndpoint: '',
    packagesEndpoint: '',
  },
};

export const THEME_COLORS = {
  bg: '#050608',
  text: '#F7F9FC',
  cyan: '#42E6D5',
  amber: '#F5B963',
};
