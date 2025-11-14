export type CarTrim = {
  id: string;
  name: string;
  description: string;
  priceAdjustment: number;
  horsepower: number;
};

export type CarColorOption = {
  id: string;
  name: string;
  finish: string;
  swatchHex: string;
  priceAdjustment: number;
};

export type CarPackage = {
  id: string;
  name: string;
  description: string;
  priceAdjustment: number;
  features: string[];
};

export type CarModel = {
  id: string;
  name: string;
  tagline: string;
  heroImage: string;
  basePrice: number;
  range: number;
  zeroToSixty: number;
  drivetrain: string;
  fuelType: string;
  trims: CarTrim[];
  colors: CarColorOption[];
  packages: CarPackage[];
};

export const cars: CarModel[] = [
  {
    id: 'aurora-e1',
    name: 'Aurora E1',
    tagline: 'Flagship electric grand tourer',
    heroImage:
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1400&q=80',
    basePrice: 62450,
    range: 310,
    zeroToSixty: 3.9,
    drivetrain: 'Dual-Motor AWD',
    fuelType: 'All-electric',
    trims: [
      {
        id: 'elevation',
        name: 'Elevation',
        description: 'Premium AWD with adaptive air suspension',
        priceAdjustment: 0,
        horsepower: 402
      },
      {
        id: 'fusion',
        name: 'Fusion Performance',
        description: 'Performance tune with torque vectoring',
        priceAdjustment: 5200,
        horsepower: 462
      },
      {
        id: 'apex',
        name: 'Apex Launch Edition',
        description: 'Maximum performance and launch control',
        priceAdjustment: 9200,
        horsepower: 512
      }
    ],
    colors: [
      {
        id: 'arctic-white',
        name: 'Arctic White',
        finish: 'High-gloss',
        swatchHex: '#F5F5F5',
        priceAdjustment: 0
      },
      {
        id: 'midnight-cobalt',
        name: 'Midnight Cobalt',
        finish: 'Metallic',
        swatchHex: '#1D2A44',
        priceAdjustment: 750
      },
      {
        id: 'solar-flare',
        name: 'Solar Flare',
        finish: 'Pearl',
        swatchHex: '#D76B3C',
        priceAdjustment: 1200
      },
      {
        id: 'aurora-teal',
        name: 'Aurora Teal',
        finish: 'Satin',
        swatchHex: '#2BB6A2',
        priceAdjustment: 950
      }
    ],
    packages: [
      {
        id: 'premium-int',
        name: 'Premium Interior',
        description: 'Nappa leather seating, ambient lighting, heated & ventilated seats.',
        priceAdjustment: 2800,
        features: ['Microfiber headliner', '22-speaker immersive audio', 'Heated steering wheel']
      },
      {
        id: 'autonomy',
        name: 'Aurora Autonomy',
        description: 'Hands-free highway assist with lane change automation.',
        priceAdjustment: 3200,
        features: ['Adaptive cruise with predictive routing', '360º driver assistance suite']
      },
      {
        id: 'winter-guard',
        name: 'Winter Guard',
        description: 'Cold-weather enhancements for ultimate comfort.',
        priceAdjustment: 1450,
        features: ['Four-zone climate prep', 'Battery thermal management', 'Remote cabin warm-up']
      }
    ]
  },
  {
    id: 'lumen-s2',
    name: 'Lumen S2',
    tagline: 'Luxury plug-in hybrid sportback',
    heroImage:
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80',
    basePrice: 54890,
    range: 540,
    zeroToSixty: 4.6,
    drivetrain: 'E-AWD Hybrid',
    fuelType: 'Plug-in hybrid',
    trims: [
      {
        id: 'latitude',
        name: 'Latitude',
        description: 'Well-equipped with panoramic glass canopy',
        priceAdjustment: 0,
        horsepower: 389
      },
      {
        id: 'stratus',
        name: 'Stratus Touring',
        description: 'Adaptive chassis with comfort and sport calibrations',
        priceAdjustment: 4100,
        horsepower: 415
      },
      {
        id: 'zenith',
        name: 'Zenith Elite',
        description: 'Executive seating and extended electric range',
        priceAdjustment: 7800,
        horsepower: 432
      }
    ],
    colors: [
      {
        id: 'lunar-silver',
        name: 'Lunar Silver',
        finish: 'Metallic',
        swatchHex: '#CED4E2',
        priceAdjustment: 0
      },
      {
        id: 'obsidian',
        name: 'Obsidian Black',
        finish: 'Gloss',
        swatchHex: '#0D0D11',
        priceAdjustment: 650
      },
      {
        id: 'meridian-blue',
        name: 'Meridian Blue',
        finish: 'Metallic',
        swatchHex: '#3B68B0',
        priceAdjustment: 950
      },
      {
        id: 'ember-red',
        name: 'Ember Red',
        finish: 'Pearlescent',
        swatchHex: '#AA2E2E',
        priceAdjustment: 1100
      }
    ],
    packages: [
      {
        id: 'executive-lounge',
        name: 'Executive Lounge',
        description: 'Rear captain chairs with massage and entertainment.',
        priceAdjustment: 3600,
        features: ['Reclining rear seats', 'Dual 12" displays', 'Integrated tablet controls']
      },
      {
        id: 'drivers-collection',
        name: "Driver's Collection",
        description: 'Sport steering calibration and carbon ceramic braking.',
        priceAdjustment: 2900,
        features: ['Performance brake kit', 'Carbon exterior accents', 'Dynamic rear steer']
      },
      {
        id: 'clarity-tech',
        name: 'Clarity Tech Suite',
        description: 'Full augmented reality navigation and smart cabin.',
        priceAdjustment: 2100,
        features: ['AR windshield projection', 'Intelligent voice concierge', 'Predictive climate']
      }
    ]
  },
  {
    id: 'terra-xr',
    name: 'Terra XR',
    tagline: 'Adventure-ready luxury SUV',
    heroImage:
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1400&q=80',
    basePrice: 68840,
    range: 460,
    zeroToSixty: 4.8,
    drivetrain: 'Quad-Motor Terrain AWD',
    fuelType: 'Extended range electric',
    trims: [
      {
        id: 'summit',
        name: 'Summit',
        description: 'Trail ready with adaptive terrain response',
        priceAdjustment: 0,
        horsepower: 426
      },
      {
        id: 'expedition',
        name: 'Expedition Pro',
        description: 'Enhanced off-road hardware with sky roof',
        priceAdjustment: 5400,
        horsepower: 454
      },
      {
        id: 'signature',
        name: 'Signature Reserve',
        description: 'Hand-finished interior and 800V fast charging',
        priceAdjustment: 10200,
        horsepower: 508
      }
    ],
    colors: [
      {
        id: 'summit-sand',
        name: 'Summit Sand',
        finish: 'Satin',
        swatchHex: '#BBA580',
        priceAdjustment: 0
      },
      {
        id: 'pine-shadow',
        name: 'Pine Shadow',
        finish: 'Matte',
        swatchHex: '#2F3B32',
        priceAdjustment: 1250
      },
      {
        id: 'titanium',
        name: 'Titanium',
        finish: 'Metallic',
        swatchHex: '#8E8F96',
        priceAdjustment: 780
      },
      {
        id: 'glacier',
        name: 'Glacier Blue',
        finish: 'Pearl',
        swatchHex: '#83B8D7',
        priceAdjustment: 1150
      }
    ],
    packages: [
      {
        id: 'overland',
        name: 'Overland Expedition',
        description: 'Full off-grid capability upgrades.',
        priceAdjustment: 4200,
        features: ['On-board air compressor', 'Deployable solar awning', 'Trail navigation drone']
      },
      {
        id: 'guardian',
        name: 'Guardian Safety Shield',
        description: 'Advanced driver safety and emergency features.',
        priceAdjustment: 2400,
        features: ['Night vision HUD', 'Autonomous emergency braking', 'Predictive collision assist']
      },
      {
        id: 'studio',
        name: 'Studio Luxe Interior',
        description: 'Cabin designed for long-haul comfort.',
        priceAdjustment: 3100,
        features: ['Executive second row', 'Acoustic glass', 'Meridian surround audio']
      }
    ]
  }
];

