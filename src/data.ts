export type ServiceItem = {
  name: string;
  description: string;
};

export type ServiceCategory = {
  id: string;
  name: string;
  short: string;
  icon: 'bolt' | 'droplet' | 'wind' | 'tiles' | 'paint' | 'partition' | 'plaster';
  accent: string;
  services: ServiceItem[];
};

export type ProjectPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  id: string;
  category: 'Cooling & air flow' | 'Interior finishes';
  title: string;
  description: string;
  scope: string[];
  photos: ProjectPhoto[];
};

export const company = {
  name: 'Wadi Al Shrouq Technical Services Co. L.L.C',
  shortName: 'Wadi Al Shrouq',
  arabicName: 'وادي الشروق للخدمات الفنية شركة الشخص الواحد ذ.م.م',
  primaryPhone: '+971 55 275 1889',
  primaryPhoneHref: '+971552751889',
  email: 'habibali2751@gmail.com',
  address: 'Office 47, 3rd Floor, Al Rajhi Building, Hor Al Anz, Dubai, UAE',
  locationShort: 'Al Rajhi Building, Hor Al Anz, Dubai',
  makani: '31901 96677',
  parcel: '127-181',
  license: '1482760',
  commercialRegister: '2556321',
  chamberMembership: '604302',
  legalType: 'Limited Liability Company — Single Owner',
  licenceOwner: 'Shanti Khatun Shahab Uddin',
  registeredCapital: 'AED 200,000',
  established: '2025',
  licenceExpiry: '23 March 2027',
  hours: 'Enquiries by phone and WhatsApp',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Al+Rajhi+Building+Hor+Al+Anz+Dubai',
  whatsappUrl:
    'https://wa.me/971552751889?text=Hello%20Wadi%20Al%20Shrouq%2C%20I%20would%20like%20to%20request%20a%20site%20assessment.',
};

export const founder = {
  name: 'Mohammad Ali Dulal Miah',
  role: 'Founder',
  location: 'Dubai, United Arab Emirates',
  residencyDetail: 'UAE residence profession: Partner',
  profile:
    'Mohammad Ali Dulal Miah leads Wadi Al Shrouq with a direct, site-first approach. His UAE residence identifies his profession as Partner, reflecting the owner-level responsibility he brings to each enquiry, quotation and work programme.',
  note:
    'A named decision-maker stays visible from the first site discussion through scope confirmation and handover.',
  headshot: '/people/mohammad-ali-dulal-miah.jpg',
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'air-conditioning',
    name: 'Air-Conditioning & Ventilation',
    short: 'Installation and maintenance for cooling, ventilation and air-filtration systems.',
    icon: 'wind',
    accent: '#2A4A80',
    services: [
      {
        name: 'AC, Ventilation & Air Filtration',
        description:
          'Installation and maintenance for air-conditioning, ventilation and air-filtration systems, with attention to equipment access, condensate routes, airflow and a clean final finish.',
      },
    ],
  },
  {
    id: 'plumbing-sanitary',
    name: 'Plumbing & Sanitary Installation',
    short: 'Water lines, waste connections and sanitary fixtures fitted for dependable daily use.',
    icon: 'droplet',
    accent: '#5579A8',
    services: [
      {
        name: 'Plumbing & Sanitary Installation',
        description:
          'Hot and cold water pipework, drainage connections, valves, basins, WCs, mixers and related sanitary fittings installed with practical access for future maintenance.',
      },
    ],
  },
  {
    id: 'electrical-maintenance',
    name: 'Electrical Fittings & Fixtures',
    short: 'Repair and maintenance for everyday electrical fittings and connected fixtures.',
    icon: 'bolt',
    accent: '#BE9B5E',
    services: [
      {
        name: 'Electrical Repair & Maintenance',
        description:
          'Fault checks, repair and maintenance for switches, sockets, lighting points and electrical fixtures, followed by clear confirmation of the work completed.',
      },
    ],
  },
  {
    id: 'tiling',
    name: 'Floor & Wall Tiling',
    short: 'Measured setting-out, stable preparation and clean tile alignment for floors and walls.',
    icon: 'tiles',
    accent: '#8A97A8',
    services: [
      {
        name: 'Floor & Wall Tiling Works',
        description:
          'Surface preparation, measured tile setting-out, cutting, laying, joint alignment and grouting for kitchens, bathrooms, living areas and commercial interiors.',
      },
    ],
  },
  {
    id: 'false-ceilings-partitions',
    name: 'False Ceilings & Light Partitions',
    short: 'Lightweight interior systems coordinated around services, access and finish lines.',
    icon: 'partition',
    accent: '#6C7D94',
    services: [
      {
        name: 'False Ceiling & Partition Installation',
        description:
          'False ceilings, bulkheads and light partitions laid out around lighting, AC grilles and access points, then closed and prepared for the final decorative finish.',
      },
    ],
  },
  {
    id: 'painting',
    name: 'Painting Contracting',
    short: 'Careful preparation and even coatings for refreshed residential and commercial spaces.',
    icon: 'paint',
    accent: '#BE9B5E',
    services: [
      {
        name: 'Interior & Exterior Painting',
        description:
          'Protection, filling, sanding, priming and even paint application for walls, ceilings and selected exterior surfaces, with tidy edges and a clean work area.',
      },
    ],
  },
  {
    id: 'plaster',
    name: 'Plaster Works',
    short: 'Level surfaces and prepared backgrounds ready for paint, tiles or decorative finishes.',
    icon: 'plaster',
    accent: '#8A97A8',
    services: [
      {
        name: 'Plaster & Surface Preparation',
        description:
          'Plaster application, patch repair and surface levelling carried out to create a sound, consistent base for paint, tiles and other finishes.',
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'cooling-airflow-plan',
    category: 'Cooling & air flow',
    title: 'A typical cooling and ventilation service plan',
    description:
      'Every scope starts with the space, the equipment and the access available. The team then sets out the service route, completes the agreed work and checks operation before handover.',
    scope: [
      'Site condition and access review',
      'Equipment and service-route confirmation',
      'Installation or maintenance to the agreed scope',
      'Operational check and clean handover',
    ],
    photos: [
      {
        src: '/visuals/airflow-plan.svg',
        alt: 'Technical line illustration showing airflow through a room and ceiling duct route',
        caption: 'Airflow and equipment access considered before work begins.',
      },
      {
        src: '/visuals/service-check.svg',
        alt: 'Technical checklist illustration with measured service points',
        caption: 'Connections and service points reviewed against the agreed scope.',
      },
      {
        src: '/visuals/handover.svg',
        alt: 'Technical handover document illustration with a completed status mark',
        caption: 'Operation checked and the completed work explained at handover.',
      },
    ],
  },
  {
    id: 'interior-finishes-plan',
    category: 'Interior finishes',
    title: 'A coordinated interior finishes programme',
    description:
      'Tiling, plaster, paint, ceilings and light partitions work best as one measured sequence. Wadi Al Shrouq coordinates the order so completed surfaces stay protected.',
    scope: [
      'Dimensions, levels and substrate check',
      'Ceiling, partition and service coordination',
      'Plaster, tile or paint preparation',
      'Finish review, protection and handover',
    ],
    photos: [
      {
        src: '/visuals/interior-grid.svg',
        alt: 'Architectural line illustration showing tile modules, ceiling lines and a light partition',
        caption: 'Levels and module lines established before finishes are applied.',
      },
      {
        src: '/visuals/surface-layers.svg',
        alt: 'Exploded technical illustration showing layers of a prepared wall finish',
        caption: 'Each finish is only as reliable as the surface beneath it.',
      },
      {
        src: '/visuals/protection.svg',
        alt: 'Technical illustration of a protected finished floor and clean work zone',
        caption: 'Finished areas protected while the remaining sequence is completed.',
      },
    ],
  },
];

export const allServices = serviceCategories.flatMap((category) =>
  category.services.map((service) => ({ ...service, category: category.name })),
);
