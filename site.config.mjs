// Business facts used across the page, the structured data and the contact buttons.
// Anything left as null is hidden, or falls back to the enquiry form, until you fill it in.
export default {
  name: 'Sukhi Homes',
  siteUrl: 'https://sukhihomesweb.netlify.app', // change this if you move to your own domain: canonical, sitemap and share images use it
  updated: '2026-12-23', // shown on the guides; change it when you revise them
  city: 'Bengaluru', region: 'Karnataka', country: 'IN',
  geo: { lat: 12.9716, lng: 77.5946 }, coords: '12.97° N, 77.59° E',
  street: null,          // '12, 3rd Cross, ...'
  postalCode: null,
  phone: null,           // '+919812345678' switches on Call Engineer
  whatsapp: null,        // '919812345678' (digits only) switches on WhatsApp Direct
  email: null,
  formEndpoint: null,    // URL that accepts a JSON POST (Formspree, your CRM, a serverless function)
  hours: { text: 'Monday to Saturday, 9:30 am to 6:30 pm', days: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '09:30', closes: '18:30' },
  areas: [
    { corridor: 'North', places: 'Hebbal, Yelahanka, Jakkur, Devanahalli' },
    { corridor: 'East', places: 'Whitefield, Varthur, Hoskote Road' },
    { corridor: 'South', places: 'Jayanagar, JP Nagar, Kanakapura Road' },
    { corridor: 'South-east', places: 'HSR Layout, Sarjapur Road, Electronic City' },
    { corridor: 'West', places: 'Rajajinagar, Nagarbhavi, Kengeri' },
  ],
  priceRange: '₹2,100 to ₹4,300 per sq. ft.',
  // Only add this from real, checkable reviews: { value: 4.8, count: 37 }
  rating: null,
  // DPR page headline numbers, for example { n: '120 km', t: 'of road surveyed' }. The strip stays hidden while this is empty.
  dprBenchmarks: [],
  // Home construction page headline numbers.
  benchmarks: [
    { n: '42+', t: 'homes handed over' },
    { n: '410-point', t: 'quality audit before handover' },
    { n: 'Fixed', t: 'price and timeline in the contract' },
    { n: 'Every stage', t: 'photographed and shared with you' },
  ],
};
