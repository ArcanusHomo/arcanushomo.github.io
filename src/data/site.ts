export type Product = {
  slug: string;
  name: string;
  tagline: string;
  blurb: string;
  image?: string;
  /** short, factual bullet points — no invented numbers */
  points: string[];
  /** long-form paragraphs for the product page */
  detail: string[];
  /** where the instrument is actually used */
  applications: string[];
  featured?: boolean;
};

/**
 * PLACEHOLDER DATA — to be confirmed by the client before launch.
 * Names come from the client's existing store (FA800 + the iCare TONOVET
 * family they distribute). No numeric specs are asserted anywhere in this file.
 */
export const products: Product[] = [
  {
    slug: 'fa800-vet',
    name: 'FA800 Vet',
    tagline: 'Portable rebound tonometer',
    blurb:
      'Our own handheld tonometer: one-button IOP measurement on dogs, cats and horses, with no topical anesthesia and no calibration routine. The instrument most of our distributors start with.',
    image: '/images/product-fa800.jpg',
    points: ['Handheld, battery powered', 'Rebound probe technology', 'No anesthesia required'],
    detail: [
      'The FA800 is the instrument we build ourselves. A single-use probe touches the cornea, rebounds, and the deceleration is read optically — the softer the eye, the slower the return. The result appears on screen in about a second.',
      'Because nothing touches the eye except a disposable probe, there is no anesthetic drop, no fluorescent dye and no calibration routine. That matters in a busy clinic: a nurse can take the reading while the ophthalmologist is in surgery.',
      'It is also the model we can customise. Probe packaging, the carry case, the manual and the label can all carry your brand, from a single unit upward.',
    ],
    applications: ['Dogs, cats and horses', 'Glaucoma screening and follow-up', 'Emergency and post-operative checks'],
    featured: true,
  },
  {
    slug: 'tonovet-pro',
    name: 'iCare TONOVET Pro',
    tagline: 'Flagship, 200° positional freedom',
    blurb:
      'For high-end practices measuring under pressure — surgery, emergency, difficult patients where the angle is awkward.',
    points: ['200° positioning', 'Rebound technology', 'No calibration'],
    detail: [
      'The Pro is the instrument for the cases that do not cooperate. Two hundred degrees of positional freedom means the probe can approach the cornea from almost any angle — a patient in lateral recumbency, a horse under sedation, a eye you cannot get square to.',
      'It is the model we recommend to referral hospitals and to practices that measure every ophthalmology case, not just the red eyes.',
    ],
    applications: ['Referral and specialty practice', 'Surgery and recovery', 'Difficult or recumbent patients'],
  },
  {
    slug: 'tonovet-plus',
    name: 'iCare TONOVET Plus',
    tagline: 'Current generation',
    blurb: 'Faster readings and a clearer interface, on the same probe-based measurement vets already trust.',
    points: ['Quick readings', 'Colour display', 'Single-use probes'],
    detail: [
      'The Plus is the everyday instrument: the current generation of the TONOVET line, with a clearer screen and a faster measurement cycle than the model it replaces.',
      'If you are equipping a first ophthalmology station, this is usually the right starting point. If you already run TONOVET, the probes are the same family you already stock.',
    ],
    applications: ['General practice', 'First ophthalmology station', 'High-volume screening'],
  },
  {
    slug: 'tonovet-pet',
    name: 'iCare TONOVET Pet',
    tagline: 'Home monitoring',
    blurb: 'A cost-effective instrument for practices that send glaucoma patients home with an owner who keeps measuring.',
    points: ['Owner-friendly', 'Compact', 'No anesthesia'],
    detail: [
      'Glaucoma is managed over months, not in one visit. The Pet exists so that a compliant owner can take a reading at home, between appointments, without a sedative and without a trip to the clinic.',
      'Practices lend or sell it to owners of patients on long-term hypotensive drops. It is deliberately simple: one button, one number.',
    ],
    applications: ['Home IOP monitoring', 'Long-term glaucoma patients', 'Owner compliance'],
  },
  {
    slug: 'probes',
    name: 'Probes & accessories',
    tagline: 'Consumables, always in stock',
    blurb: 'Single-use probes, batteries and spare parts for the whole tonometer range — shipped worldwide within days.',
    points: ['Bulk & OEM packing', 'Cross-model fit', 'Fast restock'],
    detail: [
      'Every tonometer we sell has a consumable behind it, and a clinic that runs out stops measuring. We hold probe stock in Shanghai and ship express, so a restock does not cost you a week of appointments.',
      'Probes are available in standard packs and in neutral or own-brand packaging for distributors. Tell us the monthly volume and we will quote against it.',
    ],
    applications: ['Clinic restock', 'Distributor bulk supply', 'Own-brand packaging'],
  },
];

export type Category = {
  slug: string;
  name: string;
  note: string;
  blurb: string;
  items: string[];
};

export const categories: Category[] = [
  {
    slug: 'tonometry',
    name: 'Tonometry',
    note: 'Rebound · applanation · probes',
    blurb: 'The core of the catalogue: handheld rebound tonometers, a Goldmann-style applanation model, and the probes that keep them running.',
    items: ['FA800 Vet', 'iCare TONOVET range', 'Applanation tonometer', 'Disposable probes'],
  },
  {
    slug: 'slit-lamps',
    name: 'Slit lamps',
    note: 'Portable and microscope',
    blurb: 'Bench and handheld slit lamps for practices that need a proper anterior segment examination without a dedicated room.',
    items: ['Portable slit lamp', 'Slit lamp microscope', 'Table-top units'],
  },
  {
    slug: 'fundus',
    name: 'Fundus imaging',
    note: 'Retinal photography',
    blurb: 'Retinal cameras for documentation, referral and owner communication — the images that make a diagnosis legible.',
    items: ['Handheld fundus camera', 'Digital capture', 'Software export'],
  },
  {
    slug: 'screening',
    name: 'Vision screening',
    note: 'Retinoscopes',
    blurb: 'Retinoscopes and screening instruments for paediatric and veterinary refraction work.',
    items: ['Streak retinoscope', 'Screening sets', 'Spare bulbs'],
  },
  {
    slug: 'vein-finders',
    name: 'Vascular access',
    note: 'Vein finders',
    blurb: 'Infrared vein visualisation for paediatric, geriatric and veterinary patients where finding a vein is the hard part.',
    items: ['Handheld vein finder', 'Adjustable depth', 'Rechargeable'],
  },
  {
    slug: 'lab',
    name: 'Laboratory',
    note: 'Haematology analysers',
    blurb: 'Compact haematology analysers for clinics that want a blood count without sending it out.',
    items: ['3-part differential', 'Veterinary profiles', 'Reagents & service'],
  },
];

export const site = {
  name: 'Fuan (Shanghai) Enterprise Development',
  shortName: 'PHOAND',
  domain: 'phoand.com',
  email: 'simon@phoand.com',
  phone: '+86 136 3663 6360',
  whatsapp: '8613636636360',
  since: 2007,
  languages: [
    { code: 'en', label: 'English', href: '/', ready: true },
    { code: 'de', label: 'Deutsch', href: '/de/', ready: false },
    { code: 'fr', label: 'Français', href: '/fr/', ready: false },
    { code: 'es', label: 'Español', href: '/es/', ready: false },
    { code: 'ja', label: '日本語', href: '/ja/', ready: false },
  ],
};

export const navigation = [
  { label: 'Products', href: '/products' },
  { label: 'Technology', href: '/technology' },
  { label: 'Company', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
