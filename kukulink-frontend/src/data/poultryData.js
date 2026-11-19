export const POULTRY_CATEGORIES = [
  {
    id: 'kienyeji',
    name: 'Heritage & Free-Range Poultry',
    localName: 'Indigenous / Pasture-Raised',
    tag: 'High Market Demand',
    description: 'Traditional heritage breeds prized for natural disease resilience, organic foraging capability, rich meat quality, and distinctive robust flavor.',
    cycle: '5 - 7 Months to maturity',
    feedStrategy: 'Free-range foraging supplemented with natural grains, greens & protein mash',
    bestFor: 'Organic table meat, dual-purpose farming, resilient homesteads',
    highlight: 'Premium market price per mature bird across regional and international markets',
    image: '/images/breeds/breeds-hero-banner.jpg',
    popularBreeds: ['Spotted Heritage', 'Naked Neck', 'Frizzle Feather', 'Black Australorp Cross']
  },
  {
    id: 'broilers',
    name: 'Commercial Meat Broilers',
    localName: 'Fast-Growth Broiler Flocks',
    tag: 'Rapid Turnaround',
    description: 'Specially bred fast-growth birds optimized for intensive meat production with stringent feed conversion efficiency and rapid return on investment.',
    cycle: '33 - 42 Days to market weight (1.8kg - 2.4kg)',
    feedStrategy: 'Strict broiler starter crumbs (20% CP), grower pellets, finisher mash',
    bestFor: 'Commercial meat supply, rapid capital turnover, hospitality and processing off-takers',
    highlight: 'Quick cash-flow cycle with biosecure environmental and ventilation controls',
    image: '/images/breeds/broilers-category.jpg',
    popularBreeds: ['Cobb 500', 'Ross 308', 'Arbor Acres', 'Hubbard Classic']
  },
  {
    id: 'layers',
    name: 'Commercial Egg Layers',
    localName: 'High-Performance Egg Layers',
    tag: 'Daily Revenue Stream',
    description: 'Specialized brown and white egg-laying hens managed under pasture-based, barn, or enriched colony housing systems for high-volume, reliable daily egg output.',
    cycle: '18 - 20 Weeks to first egg; lays for 72+ weeks',
    feedStrategy: 'Chick mash -> Growers mash -> High-calcium complete layer mash (3.8% Ca)',
    bestFor: 'Commercial egg distribution, daily farm revenue generation, table egg markets',
    highlight: 'Peak laying efficiency reaching 92% - 96% peak rate with uniform brown shell strength',
    image: '/images/breeds/layers-category.jpg',
    popularBreeds: ['ISA Brown', 'Lohmann Brown', 'Hy-Line Brown', 'Novogen Brown']
  },
  {
    id: 'improved-kienyeji',
    name: 'Improved Dual-Purpose Breeds',
    localName: 'High-Yield Dual Purpose',
    tag: 'Farmer Favorite',
    description: 'Hardy dual-purpose purebreds and crossbreeds developed for diverse agro-climatic conditions, offering both high egg productivity and heavy table meat yields.',
    cycle: '4 - 5 Months to laying / maturity',
    feedStrategy: 'Balanced grower mash, free-range natural forage, calcium & grain supplements',
    bestFor: 'Semi-intensive commercial production, combined egg and meat enterprise',
    highlight: '220 - 280 eggs/year; mature table weight 2.5 - 3.8 kg with low disease vulnerability',
    image: '/images/breeds/dual-purpose-category.jpg',
    popularBreeds: ['Black Australorp', 'Kuroiler', 'Kenbro', 'Rainbow Rooster', 'Sasso']
  },
  {
    id: 'turkeys',
    name: 'Commercial & Heritage Turkeys',
    localName: 'Heavyweight Table Birds',
    tag: 'Premium Festive Market',
    description: 'Heavyweight birds highly prized for holiday seasons, high-end butcheries, premium catering, and lean, nutrient-dense poultry meat.',
    cycle: '20 - 24 Weeks to market weight (8kg - 16kg)',
    feedStrategy: 'High-protein turkey starter (28% CP), grower rations, and finishing whole grains',
    bestFor: 'Premium holiday sales, luxury hospitality meat supplies, high-margin meat production',
    highlight: 'Single mature bird commands top-tier culinary and commercial market value',
    image: '/images/breeds/turkeys-category.jpg',
    popularBreeds: ['Broad Breasted White', 'Broad Breasted Bronze', 'Bourbon Red', 'Beltsville Small White']
  },
  {
    id: 'ducks',
    name: 'Ducks & Waterfowl',
    localName: 'Hardy Commercial Waterfowl',
    tag: 'Resilient & Low Cost',
    description: 'Hardy poultry requiring minimal veterinary intervention, highly resistant to common avian diseases, and yielding rich large eggs and premium culinary red meat.',
    cycle: '8 - 12 Weeks (meat) / 24 Weeks (laying)',
    feedStrategy: 'Foraging, wet mash, whole grains, aquatic greens, waterfowl pellets',
    bestFor: 'Smallholder integrated farming, organic pest control, specialty culinary markets',
    highlight: 'Exceptional hardiness, near-zero Newcastle susceptibility, and high hatchability',
    image: '/images/breeds/ducks-category.jpg',
    popularBreeds: ['Pekin Duck', 'Muscovy Duck', 'Khaki Campbell', 'Rouen']
  },
  {
    id: 'breeders',
    name: 'Breeder Stock & Parent Flocks',
    localName: 'Genetic Multipliers',
    tag: 'Certified Genetics',
    description: 'Certified parent stock reared under stringent biosecurity protocols to produce fertile hatching eggs for commercial incubators and chick hatcheries.',
    cycle: 'Continuous certified production cycles',
    feedStrategy: 'Breeder developer & breeder layer rations with essential chelated minerals',
    bestFor: 'Licensed hatcheries, genetic multipliers, automated incubator operations',
    highlight: 'Egg fertility and hatchability targeted at 88% - 95% with pedigree traceability',
    image: '/images/commercial-house.jpg',
    popularBreeds: ['Parent Stock Broilers', 'Parent Stock Dual-Purpose Layers', 'Pureline Breeders']
  },
  {
    id: 'guinea-fowl',
    name: 'Guinea Fowl & Game Birds',
    localName: 'Game & Specialty Birds',
    tag: 'Game Meat Exotic',
    description: 'Exotic game poultry with ultra-lean meat and thick-shelled eggs. Excellent natural farm alarms and tick predators with minimal feed costs.',
    cycle: '16 - 20 Weeks to market',
    feedStrategy: 'Free-range insects, seeds, game bird developer crumbs',
    bestFor: 'Agro-tourism, specialty game meat licensing, luxury restaurant contracts',
    highlight: 'Natural immunity against common poultry parasites and high market margin',
    image: 'https://images.unsplash.com/photo-1598135753163-6167c1a1ad65?auto=format&fit=crop&w=800&q=80',
    popularBreeds: ['Helmeted Guinea Fowl', 'Pearl Grey', 'Royal Purple', 'White Guinea Fowl']
  }
];

export const CORE_SERVICES = [
  {
    id: 'farm-mgmt',
    number: '01',
    category: 'Product',
    title: 'Smart Farm Records & Batch Tracking',
    iconName: 'LayoutDashboard',
    description: 'Register farms, organize birds into distinct batches, log initial populations, track daily mortality, and calculate farm survival curves with real-time analytics.',
    features: ['Batch lifespan tracking', 'Mortality & cull rates calculation', 'Bird age-to-weight monitoring', 'Financial expense & sales ledger']
  },
  {
    id: 'feeding-water',
    number: '02',
    category: 'Tool',
    title: 'Precision Feed & Water Optimization',
    iconName: 'Wheat',
    description: 'Access tailored nutritional guidelines per poultry age and breed. Estimate daily feed bags needed, avoid feed wastage, and keep feed costs within budget.',
    features: ['Age-calibrated feed calculators', 'Consumption variance alerts', 'Water quality & intake schedules', 'Feed conversion ratio (FCR) tools']
  },
  {
    id: 'health-vets',
    number: '03',
    category: 'Service',
    title: 'Livestock Consultation & Health Advisory',
    iconName: 'Stethoscope',
    description: 'Access automated vaccination schedules (Gumboro, Newcastle, Fowl Pox, Marek’s), track withdrawal periods, and consult certified veterinary professionals.',
    features: ['Automated vaccination calendar', 'Medication & withdrawal tracker', 'Symptom & disease reference guide', 'Direct access to verified veterinarians']
  },
  {
    id: 'incubation',
    number: '04',
    category: 'Service',
    title: 'Incubation & Chick Hatchery Management',
    iconName: 'Egg',
    description: 'Complete tools for natural and artificial incubation: candling logs, temperature & humidity monitoring, turning schedules, and hatchability analytics.',
    features: ['Egg setting & hatch countdown timer', 'Candling Day 7 & 14 record logs', 'Temperature / Humidity logs', 'Hatch success percentage reports']
  },
  {
    id: 'education',
    number: '05',
    category: 'Knowledge',
    title: 'Global Poultry Education Hub',
    iconName: 'GraduationCap',
    description: 'Practical, simplified agricultural guides covering biosecurity, brooder setup, ventilation, lighting schedules, and profitable farm management.',
    features: ['International poultry standards', 'Housing blueprints & lighting charts', 'Biosecurity & disease prevention', 'Farm business profit modeling']
  },
  {
    id: 'marketplace',
    number: '06',
    category: 'Network',
    title: 'Farmer Network & Trade Marketplace',
    iconName: 'Store',
    description: 'Direct trade connecting farmers with vetted feed manufacturers, equipment dealers, hatcheries selling day-old chicks, and bulk poultry buyers.',
    features: ['Verified seller credentials', 'Direct buyer inquiries', 'Transparent multi-currency pricing', 'Zero middleman brokerage']
  }
];

export const MARKETPLACE_ITEMS = [
  // --- VARIETY OF POULTRY MEDICINES, VACCINES & BIOSECURITY ---
  {
    id: 'med-intra',
    category: 'vet',
    categoryLabel: 'Veterinary Supplies',
    title: 'VB-Intracox 2.5 (Toltrazuril 25g/L) Oral Solution - 100ml',
    seller: 'VIBO Animal Health Distributors',
    location: 'Livestock Pharmaceutical Depot',
    verified: true,
    price: 1350,
    currency: 'KES',
    unit: '100ml bottle',
    minOrder: '1 bottle',
    badge: 'Coccidiosis / Eimeria Eradication',
    rating: 5.0,
    reviews: 142,
    image: '/images/vaccination/intracox-coccidiostat.jpg',
    description: 'Targeted veterinary treatment for all intracellular developmental stages of coccidiosis (schizogony and gametogonia) in chickens and turkeys. Stops bloody droppings and gut mortality. Dosage: 1ml per 3.5kg body weight on 3 consecutive days in drinking water. Meat withdrawal: 18 days.'
  },
  {
    id: 'med-worm',
    category: 'vet',
    categoryLabel: 'Veterinary Supplies',
    title: 'Wormicid Poultry 7.5% (Levamisole Hydrochloride) Oral Solution',
    seller: 'Cosmoe Animal Health Supplies',
    location: 'Central Agrovet Depot',
    verified: true,
    price: 680,
    currency: 'KES',
    unit: '100ml bottle',
    minOrder: '1 bottle',
    badge: 'Broad-Spectrum Dewormer',
    rating: 4.9,
    reviews: 118,
    image: '/images/vaccination/wormicid-dewormer.jpg',
    description: 'Fast-acting anthelmintic solution for complete eradication of gastrointestinal worms including roundworms (Ascaridia galli), cecal worms (Heterakis), and hairworms (Capillaria) in chickens, turkeys, and ducks. Administer at 6-8 weeks and before point-of-lay.'
  },
  {
    id: 'med-enro',
    category: 'vet',
    categoryLabel: 'Veterinary Supplies',
    title: 'Enrocin™ 10% Oral Solution (Enrofloxacin 100mg/ml) - 1 Litre by Zoetis',
    seller: 'Zoetis Veterinary Partner Depot',
    location: 'National Veterinary Supply Network',
    verified: true,
    price: 3400,
    currency: 'KES',
    unit: '1 Litre bottle',
    minOrder: '1 bottle',
    badge: 'CRD & Respiratory Infections',
    rating: 5.0,
    reviews: 189,
    image: '/images/vaccination/enrocin-enrofloxacin.jpg',
    description: 'Renowned veterinary fluoroquinolone antibacterial oral solution for the treatment of Chronic Respiratory Disease (CRD), Colibacillosis (E. coli), and Infectious Coryza in broilers and layers. Dosage: 10mg/kg daily in drinking water for 3 to 5 days.'
  },
  {
    id: 'med-durvet',
    category: 'vet',
    categoryLabel: 'Veterinary Supplies',
    title: 'Durvet Vitamins & Electrolytes for Poultry (100g Water-Soluble Formula)',
    seller: 'Durvet AgriHealth Supplies',
    location: 'Livestock Nutrition Center',
    verified: true,
    price: 750,
    currency: 'KES',
    unit: '100g jar',
    minOrder: '1 jar',
    badge: 'Pre/Post-Vaccine Anti-Stress',
    rating: 4.9,
    reviews: 215,
    image: '/images/vaccination/durvet-vitamins-electrolytes.jpg',
    description: 'Essential water-soluble micronutrient formula providing vitamins A, D3, E, K, B-complex and vital electrolytes (Sodium, Potassium, Magnesium). Administer for 24-48 hours before and after vaccinations or during heat stress to stimulate antibody response and minimize flock shock.'
  },
  {
    id: 'med-ultra',
    category: 'vet',
    categoryLabel: 'Veterinary Supplies',
    title: 'Ultraxide™ Broad-Spectrum Virucidal Disinfectant by Zagro (Bird Flu & Biosecurity)',
    seller: 'Zagro Biosecurity Chemical Depot',
    location: 'Industrial Biosecurity Center',
    verified: true,
    price: 2850,
    currency: 'KES',
    unit: '5 Litre can',
    minOrder: '1 can',
    badge: 'Bird Flu, Gumboro & Newcastle Virucide',
    rating: 5.0,
    reviews: 164,
    image: '/images/vaccination/ultraxide-disinfectant.jpg',
    description: 'Hospital-grade dual active disinfectant containing Glutaraldehyde 15% and Quaternary Ammonium Compound (QAC) 10%. Proven effective against Avian Influenza (Bird Flu), Newcastle Disease, Gumboro (IBD), and Salmonella. For spray sanitization, brooder disinfection, and footbaths.'
  },
  {
    id: 'med-1',
    category: 'vet',
    categoryLabel: 'Veterinary Supplies',
    title: 'Tylodox WS (Doxycycline 10% + Tylosin 10%) Soluble Powder',
    seller: 'Dawa FarmaVet Agrovet Supplies',
    location: 'Veterinary Distribution Depot',
    verified: true,
    price: 1250,
    currency: 'KES',
    unit: '100g sachet',
    minOrder: '1 sachet',
    badge: 'CRD & Respiratory Treatment',
    rating: 4.9,
    reviews: 134,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    description: 'Powerful synergistic dual-action water-soluble powder for treatment of Chronic Respiratory Disease (CRD), Mycoplasma gallisepticum, infectious coryza, and bacterial airsacculitis in broilers, layers, and indigenous birds.'
  },
  {
    id: 'med-3',
    category: 'vet',
    categoryLabel: 'Veterinary Supplies',
    title: 'Newcastle Disease Vaccine (LaSota Strain - 1,000 Doses)',
    seller: 'Kenya Vet Vaccines Institute Outlet',
    location: 'Cold-Chain Vaccine Depot',
    verified: true,
    price: 650,
    currency: 'KES',
    unit: '1,000 dose vial',
    minOrder: '1 vial (Cold Pack)',
    badge: 'Cold-Chain Certified',
    rating: 4.9,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80',
    description: 'Live freeze-dried viral vaccine for immunization against Newcastle Disease in chickens of all ages. Administered via eye drop or drinking water. Shipped in strict temperature-controlled cold packs.'
  },
  {
    id: 'med-5',
    category: 'vet',
    categoryLabel: 'Veterinary Supplies',
    title: 'Gumboro (IBD Intermediate Plus) Vaccine - 1,000 Doses',
    seller: 'National Animal Health Laboratories',
    location: 'Regional Biosecurity Center',
    verified: true,
    price: 780,
    currency: 'KES',
    unit: '1,000 dose vial',
    minOrder: '1 vial',
    badge: 'Day 10 & 21 Protocol',
    rating: 4.9,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80',
    description: 'Freeze-dried live vaccine for early protection of chicks against Infectious Bursal Disease (Gumboro). Recommended for administration on Day 10-14 and booster on Day 21 in drinking water with skimmed milk stabilizer.'
  },
  {
    id: 'med-6',
    category: 'vet',
    categoryLabel: 'Veterinary Supplies',
    title: 'Piperazine / Levamisole Poultry Dewormer Powder (Ascarex)',
    seller: 'FarmPharma Agrovet Supplies',
    location: 'Veterinary Products Hub',
    verified: true,
    price: 450,
    currency: 'KES',
    unit: '50g sachet',
    minOrder: '2 sachets',
    badge: 'Roundworm & Tapeworm',
    rating: 4.8,
    reviews: 92,
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=600&q=80',
    description: 'Water-soluble broad anthelmintic for elimination of roundworms (Ascaridia galli), caecal worms (Heterakis gallinarum), and hairworms (Capillaria) in poultry. Administer every 6-8 weeks for clean digestive health.'
  },
  {
    id: 'med-7',
    category: 'vet',
    categoryLabel: 'Veterinary Supplies',
    title: 'Aminovit Liquid Amino Acids & B-Complex Egg Booster',
    seller: 'BioVet Nutrition Labs',
    location: 'Specialized Animal Health',
    verified: true,
    price: 1850,
    currency: 'KES',
    unit: '1 Litre bottle',
    minOrder: '1 bottle',
    badge: 'Egg Production Booster',
    rating: 5.0,
    reviews: 142,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    description: 'Highly concentrated oral liquid solution of essential amino acids, B-complex vitamins, and trace minerals. Stimulates peak egg laying rate, prevents egg drops, combats heat stress, and accelerates post-moult feather recovery.'
  },

  // --- DAY-OLD CHICKS, BIRDS & EQUIPMENT ---
  {
    id: 'chick-1',
    category: 'chicks',
    categoryLabel: 'Chicks & Birds',
    title: 'Vaccinated Day-Old Kuroiler & Dual-Purpose Chicks',
    seller: 'Valley Hatcheries International',
    location: 'Central Agricultural Hub',
    verified: true,
    price: 110,
    currency: 'KES',
    unit: 'per chick',
    minOrder: '50 chicks',
    badge: 'Marek’s Vaccinated',
    rating: 4.9,
    reviews: 64,
    image: '/images/brooder-chicks.jpg',
    description: 'Sturdy Day-Old chicks vaccinated against Marek’s disease at hatch. Outstanding growth rate and high disease resistance for open-range and intensive setups.'
  },
  {
    id: 'chick-2',
    category: 'mature',
    categoryLabel: 'Chicks & Birds',
    title: 'Ready-to-Lay Point of Lay Pullets (18 Weeks)',
    seller: 'Sunrise Commercial Poultry',
    location: 'Regional Poultry Cluster',
    verified: true,
    price: 750,
    currency: 'KES',
    unit: 'per bird',
    minOrder: '20 birds',
    badge: 'Fully Vaccinated',
    rating: 4.9,
    reviews: 38,
    image: '/images/broiler-flock.jpg',
    description: 'Healthy layer pullets vaccinated against all major viral diseases. Ready to begin laying eggs within 2 to 3 weeks of placement on your farm.'
  },
  {
    id: 'equip-1',
    category: 'equipment',
    categoryLabel: 'Farming Equipment',
    title: '528-Egg Automatic Solar/AC Hybrid Incubator',
    seller: 'SmartPoultry AgroTech Systems',
    location: 'Metro Industrial Tech Park',
    verified: true,
    price: 54000,
    currency: 'KES',
    unit: 'per unit',
    minOrder: '1 unit',
    badge: '1 Year Warranty',
    rating: 5.0,
    reviews: 29,
    image: '/images/commercial-house.jpg',
    description: 'Automatic temperature, humidity, egg roller turning every 2 hours with dual backup: runs seamlessly on solar 12V DC and standard AC electricity.'
  },
  {
    id: 'egg-1',
    category: 'eggs',
    categoryLabel: 'Eggs & Table Products',
    title: 'Farm-Fresh Commercial Table Eggs (Grade A Brown)',
    seller: 'Highland Layer Farm Co-op',
    location: 'Nairobi & Kiambu Distribution Depot',
    verified: true,
    price: 490,
    currency: 'KES',
    unit: 'per crate (30 eggs)',
    minOrder: '1 crate',
    badge: 'KES 490 / Crate',
    image: '/images/features/layer-egg-harvest.jpg',
    description: 'Clean, candled, fresh Grade A brown table eggs collected daily from healthy commercial layers. Packed securely in standard 30-egg pulp crates at direct farm-gate price of KES 490 per crate.'
  },
  {
    id: 'egg-2',
    category: 'eggs',
    categoryLabel: 'Eggs & Table Products',
    title: 'Free-Range Heritage / Kienyeji Table Eggs',
    seller: 'Siaya & Kisumu Organic Poultry Keepers',
    location: 'Kisumu & Western Region Depot',
    verified: true,
    price: 490,
    currency: 'KES',
    unit: 'per crate (30 eggs)',
    minOrder: '1 crate',
    badge: 'KES 490 / Crate',
    image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=600&q=80',
    description: 'Nutritious deep-golden yolk eggs from free-range foraging heritage flocks. 100% natural feed with no synthetic antibiotics. Fixed farm-gate price of KES 490 per crate.'
  },
  {
    id: 'egg-3',
    category: 'eggs',
    categoryLabel: 'Eggs & Table Products',
    title: 'Fertile High-Hatchability Improved Hatching Eggs',
    seller: 'GreenAcres Poultry Breeders',
    location: 'Nakuru & Rift Valley Breeding Center',
    verified: true,
    price: 490,
    currency: 'KES',
    unit: 'per crate (30 eggs)',
    minOrder: '1 crate',
    badge: 'KES 490 / Crate',
    image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=600&q=80',
    description: 'Carefully graded, properly sanitized fertile eggs from vaccinated parent breeding flocks with 88%+ hatchability rate. Fixed price of KES 490 per crate.'
  }
];

export const HOW_IT_WORKS_STEPS = {
  farmers: [
    {
      step: '01',
      title: 'Register Your Farm & Flock',
      description: 'Create your account in seconds. Enter your location, select your poultry breed (Free-Range, Broiler, Layer, etc.), and log initial batch counts.'
    },
    {
      step: '02',
      title: 'Follow Dynamic Schedules',
      description: 'Receive guided daily feeding programs and automated vaccination notifications calibrated to your birds’ exact age in days.'
    },
    {
      step: '03',
      title: 'Order Verified Inputs at Best Rates',
      description: 'Browse certified feeds, equipment, vaccines, or day-old chicks directly from trusted suppliers and hatcheries in your area.'
    },
    {
      step: '04',
      title: 'List Produce & Sell at Profit',
      description: 'Post your mature chickens, table eggs, or fertile eggs on the marketplace to connect with verified buyers and commercial bulk purchasers.'
    }
  ],
  suppliers: [
    {
      step: '01',
      title: 'Build Verified Business Profile',
      description: 'Register as an agrovet, feed manufacturer, equipment fabricator, or certified veterinary practitioner with proof of trade.'
    },
    {
      step: '02',
      title: 'Publish Product Catalog',
      description: 'List feeds, medicines, drinkers, feeders, or incubators with transparent pricing, specifications, and delivery options.'
    },
    {
      step: '03',
      title: 'Receive Direct Customer Inquiries',
      description: 'Engage serious poultry farmers directly via phone, messaging, and orders without costly middleman commissions.'
    },
    {
      step: '04',
      title: 'Expand Reach & Build Reputation',
      description: 'Build your brand reputation through genuine buyer reviews and ratings from active poultry cooperatives and commercial farmers.'
    }
  ],
  buyers: [
    {
      step: '01',
      title: 'Search Fresh Local Poultry',
      description: 'Locate genuine heritage chickens, broiler meat, and farm-fresh table eggs from certified farms near your establishment.'
    },
    {
      step: '02',
      title: 'Inspect Farm Health Records',
      description: 'Enjoy peace of mind with transparent flock information, vaccination history, and ethical farming verification before purchasing.'
    },
    {
      step: '03',
      title: 'Agree on Quantities & Terms',
      description: 'Deal directly with the poultry farmer. Arrange farm-gate pickups or consolidated transport to major hubs.'
    },
    {
      step: '04',
      title: 'Consistent, Reliable Supply',
      description: 'Establish recurring contracts with poultry farmers for guaranteed weekly egg crates and dressed chicken deliveries.'
    }
  ]
};

export const USER_ROLES = [
  {
    role: 'Farmer',
    badge: 'Core Producer',
    desc: 'Manage your poultry flock, monitor vaccination schedules, track feed and mortality, and sell directly to buyers.',
    perks: ['Flock & batch tracker', 'Mortality & feeding records', 'Direct buyer market access', 'Vet consultation portal']
  },
  {
    role: 'Supplier',
    badge: 'Input Partner',
    desc: 'List quality feeds, agrochemicals, farming equipment, and automated drinkers for thousands of active farmers.',
    perks: ['Verified merchant badge', 'Direct order inquiries', 'Inventory showcase', 'Zero commission listings']
  },
  {
    role: 'Veterinary Professional',
    badge: 'Animal Health Specialist',
    desc: 'Offer professional flock health advisory, publish disease prevention guides, and consult poultry keepers in your region.',
    perks: ['Professional verified profile', 'Farmer health inquiries', 'Vaccination advisory alerts', 'Consultation bookings']
  },
  {
    role: 'Hatchery Operator',
    badge: 'Chick & Egg Producer',
    desc: 'Advertise vaccinated day-old chicks, point-of-lay pullets, and fertile hatching eggs to farmers scheduling new batches.',
    perks: ['Batch advance booking', 'Brood hatch schedules', 'High-volume buyer reach', 'Custom batch management']
  },
  {
    role: 'Buyer',
    badge: 'Market Off-Taker',
    desc: 'Source fresh farm-gate table eggs, dressed broilers, live heritage birds, and organic poultry products at competitive rates.',
    perks: ['Traceable farm origin', 'Bulk order negotiation', 'Region-by-region search', 'Freshness guaranteed']
  }
];

export const GLOBAL_STATS = [
  { value: '8+', label: 'Poultry Categories', sub: 'From Free-Range to Turkeys' },
  { value: '10,000+', label: 'Flocks Tracked', sub: 'Across diverse farms' },
  { value: '98.6%', label: 'Vaccination Accuracy', sub: 'Approved veterinary protocols' },
  { value: '0%', label: 'Middleman Markup', sub: 'Direct farmer-to-buyer trade' }
];

export const GLOBAL_REGIONS = [
  'East Africa Region',
  'Central Africa Region',
  'West Africa Region',
  'Southern Africa Region',
  'North America',
  'Europe',
  'Asia Pacific',
  'Other / International'
];

export const KENYA_COUNTIES = [
  'Baringo',
  'Bomet',
  'Bungoma',
  'Busia',
  'Elgeyo-Marakwet',
  'Embu',
  'Garissa',
  'Homa Bay',
  'Isiolo',
  'Kajiado',
  'Kakamega',
  'Kericho',
  'Kiambu',
  'Kilifi',
  'Kirinyaga',
  'Kisii',
  'Kisumu',
  'Kitui',
  'Kwale',
  'Laikipia',
  'Lamu',
  'Machakos',
  'Makueni',
  'Mandera',
  'Marsabit',
  'Meru',
  'Migori',
  'Mombasa',
  'Murang\'a',
  'Nairobi',
  'Nakuru',
  'Nandi',
  'Narok',
  'Nyamira',
  'Nyandarua',
  'Nyeri',
  'Samburu',
  'Siaya',
  'Taita–Taveta',
  'Tana River',
  'Tharaka-Nithi',
  'Trans Nzoia',
  'Turkana',
  'Uasin Gishu',
  'Vihiga',
  'Wajir',
  'West Pokot'
];
