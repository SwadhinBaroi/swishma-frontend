type Subcategory = string;

type Category = {
  title: string;
  subcategories: Subcategory[];
};

export const categories: Category[] = [
  {
    title: 'Trades & Specialized Crafts',
    subcategories: [
      'Electrician',
      'Carpenter/Joiner',
      'Painter',
      'Locksmith',
      'Excavation',
      'Traditional Plaster & Zellige',
      'Ironwork',
      'Plumber',
      'Roofer',
      'Tiler',
      'Sheet Metal Specialist',
      'Mason',
      'Concrete Walls',
    ],
  },
  {
    title: 'Exterior & Garden',
    subcategories: [
      'Paving',
      'Pergolas',
      'Fence & Gate',
      'Gardening',
      'Roof Repair',
      'Chimney Repair',
      'Demolition',
      'Water & Drainage',
      'A/C & Solar Heater',
      'Waterproofing',
      'Asphalting',
      'Facade & Painting',
      'Groundwork',
      'Landscaping',
      'Masonry & Concrete',
      'Deck & Patio',
      'Tree Care',
      'Windows & Doors',
      'Terrace Shade',
      'Water Tanks',
    ],
  },
  {
    title: 'New Construction & Permits',
    subcategories: [
      'Architect',
      'Contractor',
      'Structural Engineer',
      'Garage/House/Hut/Extension/Add-on',
      'Property Documentation',
      'Building',
      'Project Manager',
      'Full Renovation',
      'Permit Support & Legalization',
      'Land Surveying',
    ],
  },
  {
    title: 'Home Services & Installations',
    subcategories: [
      'Alarm & Security',
      'Car Services',
      'Cleaning & Move-Out Services',
      'Appliance Install & Assembly',
      'Sun Shading & Blinds',
      'Transport & Equipment Rental',
      'Waste Disposal',
      'EV Charger Install',
      'Pest Control',
      'Mechanical Workshops',
      'Surveyor/Valuation',
      'Solar Panels',
    ],
  },
  {
    title: 'Indoor Renovation',
    subcategories: [
      'Interior Architect',
      'Waterproofing',
      'Tiling',
      'Fireplace/Stove Installation',
      'Full Kitchen/Bathroom/Basement/Living Room/Staircase/Laundry Renovations',
      'Flooring',
      'Microcement',
      'Painting & Wallpapering',
      'Concrete Floor Breaking',
      'Rental-Unit Build-out',
    ],
  },
];

type HomeCategory = {
  path: string;
  title: string;
};

export const homeCategories: HomeCategory[] = [
  {
    path: '/assets/icons/category/tool.svg',
    title: 'Trades & Specialized Crafts',
  },
  { path: '/assets/icons/category/tree.svg', title: 'Exterior & Garden' },
  {
    path: '/assets/icons/category/home.svg',
    title: 'New Construction & Permits',
  },
  {
    path: '/assets/icons/category/service.svg',
    title: 'Home Services & Installations',
  },
  { path: '/assets/icons/category/indoor.svg', title: 'Indoor Renovation' },
  { path: '/assets/icons/category/categories.svg', title: 'All categories' },
];

type HowItWorksStep = {
  icon: string;
  title: string;
  desc: string;
};

export const howItWorks: HowItWorksStep[] = [
  {
    icon: '/assets/icons/serial/Group1.svg',
    title: 'Describe the project',
    desc: 'Tell us what you need help with, and we will send out the project to relevant companies.',
  },
  {
    icon: '/assets/icons/serial/Group2.svg',
    title: 'Receive Offer',
    desc: 'After a short time, you will receive non-binding offers from companies and professionals who will help you.',
  },
  {
    icon: '/assets/icons/serial/Group3.svg',
    title: 'Get started!',
    desc: 'The right company for the job. When the job is done, you can post an evaluation.',
  },
];

type Service = {
  icon: string;
  title: string;
  path: string;
};

// export const services: Service[] = [
//   { icon: '/assets/icons/services/plumber.svg', title: 'Plumber' },
//   { icon: '/assets/icons/services/electrician.svg', title: 'Electrician' },
//   {
//     icon: '/assets/icons/services/masonry.svg',
//     title: 'Masonry & Concrete Work',
//   },
//   { icon: '/assets/icons/services/floor.svg', title: 'Floor Laying' },
//   { icon: '/assets/icons/services/painting.svg', title: 'Painting' },
//   { icon: '/assets/icons/services/garden.svg', title: 'Garden & Landscaping' },
//   { icon: '/assets/icons/services/handyman.svg', title: 'Handyman' },
//   { icon: '/assets/icons/services/locksmit.svg', title: 'Locksmith' },
//   {
//     icon: '/assets/icons/services/bathroom.svg',
//     title: 'Renovating bathrooms',
//   },
//   { icon: '/assets/icons/services/window.svg', title: 'Windows & Doors' },
//   {
//     icon: '/assets/icons/services/solar.svg',
//     title: 'Solar Heater & AC Installation',
//   },
//   {
//     icon: '/assets/icons/services/renovation.svg',
//     title: 'Full Renovation / Buildout',
//   },
// ];
export const services: Service[] = [
  {
    icon: '/assets/icons/services/plumber.svg',
    title: 'Plumber',
    path: '/trades/plumber',
  },
  {
    icon: '/assets/icons/services/electrician.svg',
    title: 'Electrician',
    path: '/trades/electrician',
  },
  {
    icon: '/assets/icons/services/masonry.svg',
    title: 'Masonry & Concrete Work',
    path: '/trades/masonry-concrete-work',
  },
  {
    icon: '/assets/icons/services/floor.svg',
    title: 'Floor Laying',
    path: '/trades/floor-laying',
  },
  {
    icon: '/assets/icons/services/painting.svg',
    title: 'Painting',
    path: '/trades/painter',
  },
  {
    icon: '/assets/icons/services/garden.svg',
    title: 'Garden & Landscaping',
    path: '/trades/garden-landscaping',
  },
  {
    icon: '/assets/icons/services/handyman.svg',
    title: 'Handyman',
    path: '/trades/handyman',
  },
  {
    icon: '/assets/icons/services/locksmit.svg',
    title: 'Locksmith',
    path: '/trades/locksmith',
  },
  {
    icon: '/assets/icons/services/bathroom.svg',
    title: 'Renovating bathrooms',
    path: '/trades/renovating-bathrooms',
  },
  {
    icon: '/assets/icons/services/window.svg',
    title: 'Windows & Doors',
    path: '/trades/windows-doors',
  },
  {
    icon: '/assets/icons/services/solar.svg',
    title: 'Solar Heater & AC Installation',
    path: '/trades/solar-heater-ac-installation',
  },
  {
    icon: '/assets/icons/services/renovation.svg',
    title: 'Full Renovation / Buildout',
    path: '/trades/full-renovation-buildout',
  },
];

type CraftsmanInfo = {
  icon: string;
  title: string;
  details: string;
};

export const craftsmenInfo: CraftsmanInfo[] = [
  {
    icon: '/assets/icons/findCraftman/message.svg',
    title: 'Find skilled craftsmen',
    details:
      'Swish.ma makes it easy to find craftsmen, regardless of whether the job is large or small. You can contact companies directly, or let us find the right one!',
  },
  {
    icon: '/assets/icons/findCraftman/note.svg',
    title: 'Safe and reliable businesses',
    details:
      'Swish.ma quality assures that companies can perform your type of job. The evaluations tell you what experiences others have had with the company.',
  },
  {
    icon: '/assets/icons/findCraftman/tic.svg',
    title: 'Evaluations you can trust',
    details:
      'Evaluations can only be given for jobs that are posted on Mittanbud. To evaluate a job, the person posting the job must also BankID verify who they are.',
  },
];

type SkillData = {
  icon: string;
  title: string;
  desc: string;
  skills: string[];
};

export const skillsData: SkillData[] = [
  {
    icon: '/assets/icons/category/tool.svg',
    title: 'Trades & Specialized Crafts',
    desc: 'Skilled craftsmanship experts for all your specialist needs. From plumbing and wiring to stunning traditional Moroccan plasterwork and bespoke iron details.',

    skills: [
      'Electrician',
      'Plumber',
      'Carpenter/Joiner',
      'Roofer',
      'Painter',
      'Tiler',
      'Locksmith',
      'Sheet Metal Specialist',
      'Excavation',
      'Mason',
      'Traditional Plaster & Zellige',
      'Concrete Walls',
      'Ironwork',
    ],
  },
  {
    icon: '/assets/icons/category/home.svg',
    title: 'New Construction & Permits',
    desc: 'Planning a new build? From architectural design and permits to full construction and property registration—find trusted experts to realize your dream home from the ground up.',
    skills: [
      'Architect',
      'Building',
      'Contractor',
      'Project Manager',
      'Structural Engineer',
      'Full Renovation',
      'Garage/House/ Hut/Extension/Add-on',
      'Permit Support & Legalization',
      'Property Documentation',
      'Land Surveying',
    ],
  },
  {
    icon: '/assets/icons/category/service.svg',
    title: 'Home Services & Installations',
    desc: 'Support services that keep your home running smoothly. From security systems and cleaning, to EV chargers, pest control and moving help.',
    skills: [
      'Alarm & Security',
      'Waste Disposal',
      'Car Services',
      'EV Charger Install',
      'Cleaning & Move-Out Services',
      'Pest Control',
      'Appliance Install & Assembly',
      'Mechanical Workshops',
      'Sun Shading & Blinds',
      'Surveyor/Valuation',
      'Transport & Equipment Rental',
      'Solar Panels',
    ],
  },
  {
    icon: '/assets/icons/category/tree.svg',
    title: 'Exterior & Garden',
    desc: 'Upgrade your outdoor spaces—curb appeal, functionality, and green living in mind. We connect you with experts for gardens, terraces, roofs, driveways, and supporting systems.',

    skills: [
      'Paving',
      'Asphalting',
      'Pergolas',
      'Facade & Painting',
      'Fence & Gate',
      'Groundwork',
      'Gardening',
      'Landscaping',
      'Roof Repair',
      'Masonry & Concrete',
      'Chimney Repair',
      'Deck & Patio',
      'Demolition',
      'Tree Care',
      'Water & Drainage',
      'Windows & Doors',
      'A/C & Solar Heater',
      'Terrace Shade',
      'Waterproofing',
      'Water Tanks',
    ],
  },

  {
    icon: '/assets/icons/category/indoor.svg',
    title: 'Indoor Renovation',
    desc: "Transform your interiors—whether modern upgrades, full remodels or cozy rental conversions. We'll help you find trusted craftsmen for every room.",
    skills: [
      'Interior Architect',
      'Flooring',
      'Waterproofing',
      'Microcement',
      'Tiling',
      'Painting & Wallpapering',
      'Fireplace/Stove Installation',
      'Concrete Floor Breaking',
      'Room Renovations',
      'Rental-Unit Build-out',
    ],
  },
];

export const statusOptions = [
  { label: 'All Post', value: 'all' },
  { label: 'Open', value: 'open' },
  { label: 'In Progress', value: 'in-progress' },
  { label: 'Completed', value: 'completed' },
];

// Sort options
export const sortOptions = [
  { label: 'Newest List', value: 'newest' },
  { label: 'Oldest List', value: 'oldest' },
];

type JobType = {
  jobTitle: string;
  jobDesc: string;
  postDate: string;
  noOfBids: number;
  status: string;
};

export const jobs: JobType[] = [
  {
    jobTitle: 'Home Renovation',
    jobDesc:
      'Complete kitchen and bathroom renovation needed for a 3-bedroom house',
    postDate: '15/01/2024',
    noOfBids: 5,
    status: 'Open',
  },
  {
    jobTitle: 'Electrical Repair',
    jobDesc: 'Fix faulty wiring in basement and install new outlets',
    postDate: '15/01/2024',
    noOfBids: 3,
    status: 'In progress',
  },
  {
    jobTitle: 'Garden Landscaping',
    jobDesc: 'Fix faulty wiring in basement and install new outlets',
    postDate: '15/01/2024',
    noOfBids: 3,
    status: 'Completed',
  },
];

// Bids

type BidType = {
  bidderName: string;
  bidAmount: string;
  description: string;
  timeline: string;
  placedDate: string;
  actions: string[];
};

export const bids: BidType[] = [
  {
    bidderName: 'John Smith',
    bidAmount: '$ 15,000',
    description:
      'I have 10+ years experience in home renovations. Can complete in 6 weeks.',
    timeline: '6 weeks',
    placedDate: '16/01/2024',
    actions: ['Accept', 'Reject', 'Message'],
  },
  {
    bidderName: 'Emily Johnson',
    bidAmount: '$ 12,500',
    description:
      'Experienced contractor with focus on quality finishes. Project ready immediately.',
    timeline: '5 weeks',
    placedDate: '17/01/2024',
    actions: ['Accept', 'Reject', 'Message'],
  },
  {
    bidderName: 'Michael Lee',
    bidAmount: '$ 18,000',
    description:
      'Specialist in full-house renovations. Includes premium materials in price.',
    timeline: '7 weeks',
    placedDate: '18/01/2024',
    actions: ['Accept', 'Reject', 'Message'],
  },
];

type BidderType = {
  bidderName: string;
  bidAmount: string;
  description: string;
  timeline: string;
  placedDate: string;
  telephone: string;
};

export const bidder: BidderType = {
  bidderName: 'John Smith',
  bidAmount: '$ 15,000',
  description:
    'I have 10+ years experience in home renovations. Can complete in 6 weeks.',
  timeline: '6 weeks',
  placedDate: '16/01/2024',
  telephone: '+1-234-567-8900',
};
