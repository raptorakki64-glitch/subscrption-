import { SubscriptionTier, Category, Product, DispatchItem, CCTVCamera } from '../types';

export const SUBSCRIPTION_TIERS: SubscriptionTier[] = [
  {
    id: 'Plus',
    name: 'Plus Membership',
    price: 500000,
    priceFormatted: '₹5,00,000',
    tagline: 'Premium Earth Access',
    description: 'Entry into the elite private produce reserve. A hand-selected weekly harvest crate featuring fresh gourmet vegetables and essential seasonal orchard fruits.',
    keyBenefits: [
      'Weekly Standard Estate Harvest Box',
      'Exclusive category access to fresh vegetables & greens',
      'Live access to sorting and packing CCTV feeds',
      'Priority delivery within 24 hours of harvest',
      'Standard Member Digital Dashboard'
    ],
    dispatchBenefits: 'Standard weekly dispatch status tracking with climate-controlled cold chain.',
    transparencyAccess: 'Full CCTV access to Packing Zone & Dispatch Area. Real-time logging of soil fertility metrics.',
    orderingPrivileges: 'Access to organic staples, seasonal roots, and fresh custom baskets with up to ₹25,000 ordering limit weekly.',
    supportLevel: 'Dedicated Concierge Team via WhatsApp and Email (Response within 2 hours).',
    accentColor: '#6D8B5A'
  },
  {
    id: 'Pro',
    name: 'Pro Premium Reserve',
    price: 700000,
    priceFormatted: '₹7,00,000',
    tagline: 'Sovereign Gourmet Standard',
    description: 'The preferred tier for gourmet connoisseurs. Deepens your access with rare heirloom varieties, customizable box preferences, and expanded glasshouse fruits of exceptional caliber.',
    keyBenefits: [
      'Weekly Curated Double-Size Harvest Box with custom menu choices',
      'Priority access to rare Alphonso & Glasshouse Mango blocks',
      'Protected CCTV access to Orchard blocks & Cultivation suites',
      'Same-day express secure transport from orchard to table',
      'Direct contact line to Earth Steward & Senior Agronomist',
      'Temperature & environmental telemetry reports for each box'
    ],
    dispatchBenefits: 'First-priority dispatch routing. Pre-cooled packaging with live temperature telemetry.',
    transparencyAccess: 'Complete visual access to all CCTV zones, including live cameras in Orchard Zone and Hydroponic Labs.',
    orderingPrivileges: 'Unlimited seasonal ordering privileges, custom box substitutions, and priority reserve allocations.',
    supportLevel: 'Senior Earth Steward direct WhatsApp access + Private VIP Call Hotline.',
    accentColor: '#D9A441'
  },
  {
    id: 'Max',
    name: 'Max Imperial Reserve',
    price: 1000000,
    priceFormatted: '₹10,00,000',
    tagline: 'Apex Agricultural Exclusivity',
    description: 'The absolute height of estate agriculture. Exclusively limited to 50 members nationally. Complete customization of custom-assigned heirloom beds, private reserve rare items, and complete, unthrottled access.',
    keyBenefits: [
      'White-Glove bespoke harvest crates configured to your dietary specifications',
      'Guaranteed seasonal reserves of extreme rarities (e.g., Miyazaki Mangoes, White Truffles)',
      'Unrestricted 24/7 Premium CCTV authentication stream access',
      'Complimentary private helicopter/expedited cargo logistics where accessible',
      'Annual private estate visit and physical villa stay at the AK Farm reserve',
      'Dedicated private Client Executive on-call 24/7'
    ],
    dispatchBenefits: 'White-glove courier dispatch. Individually optimized humidity pods with automated inert gas capping for absolute freshness.',
    transparencyAccess: 'Sovereign 4K unthrottled access to all cameras including specialized research greenhouses and processing chambers.',
    orderingPrivileges: 'Absolute preemption on all specialty harvests; zero order limits. Absolute first custom booking.',
    supportLevel: 'Bespoke Executive Liaison & Personal Estate Steward available 24/7.',
    accentColor: '#1F4D3A'
  }
];

export const CATEGORIES: Category[] = [
  {
    id: 'mangoes',
    name: 'Grand Reserve Mangoes',
    description: 'Sovereign Alphonso, Miyazaki, and premium Indian cultivars hand-harvested only at peak Brix rating.',
    imageUrl: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'fruits',
    name: 'Orchard & Glasshouse Fruits',
    description: 'Subtle, perfectly sweetened seasonal berries, Japanese melons, and soft stone fruits grown under optimal bio-filters.',
    imageUrl: 'https://images.unsplash.com/photo-1610832958506-ee5633619141?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'greens',
    name: 'Heritage Greens & Soil Herbs',
    description: 'Fresh-cut microgreens, structural romaine, and wild pesticide-free culinary herbs harvested at dawn.',
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'roots',
    name: 'Heirloom Soil Roots',
    description: 'Minerally rich golden carrots, volcanic beets, and exotic roots hand-sorted to maintain delicate skins.',
    imageUrl: 'https://images.unsplash.com/photo-1590868309235-ea34fed7db40?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'artisanal-boxes',
    name: 'Sovereign Crates & Collections',
    description: 'Curated weekly configurations blending the absolute finest specimens of soil, orchard, and leaf.',
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p-1',
    name: 'Royal Alphonso Box (Sovereign Selection)',
    category: 'mangoes',
    price: 15400,
    unit: 'Luxury Crates of 12 Select Mangoes',
    description: 'Certified organic Alphonso mangoes carrying an average Brix sugar count of 18. Each mango is wrapped in biological protective silk and nestled in sterile straw.',
    imageUrl: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=600',
    availability: 'Available',
    eligibleTiers: ['Plus', 'Pro', 'Max']
  },
  {
    id: 'p-2',
    name: 'Premium Emperor Miyazaki Pair',
    category: 'mangoes',
    price: 45000,
    unit: 'Set of 2 Gift-Boxed Miyazaki Specimens',
    description: 'Ultra-rare Ruby-skinned Miyazaki mangoes grown in climate-insulated orchard arches, yielding an incredible balance of sweetness and nectar. Individually registered.',
    imageUrl: 'https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=600',
    availability: 'Reserved',
    eligibleTiers: ['Pro', 'Max']
  },
  {
    id: 'p-3',
    name: 'Japanese Crown Cantaloupe Melon',
    category: 'fruits',
    price: 22000,
    unit: 'Bespoke Single Velvet-Padded Crate',
    description: 'Bespoke glasshouse musk melon. Hand-polished daily on the vine and restricted to one fruit per vine to concentrate all natural sugars. Signed and stamped by Earth Steward.',
    imageUrl: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&q=80&w=600',
    availability: 'Available',
    eligibleTiers: ['Pro', 'Max']
  },
  {
    id: 'p-4',
    name: 'Glasshouse Premium Berry Medley',
    category: 'fruits',
    price: 6800,
    unit: '1.2 kg Chilled Punnet Crate',
    description: 'A delicate selection of glasshouse-cultivated alpine strawberries, luxury raspberries, and plump biological high-bush blueberries. Hand-harvested with cotton gloves.',
    imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=600',
    availability: 'Available',
    eligibleTiers: ['Plus', 'Pro', 'Max']
  },
  {
    id: 'p-5',
    name: 'Prestige Microgreen hydroponic Flight',
    category: 'greens',
    price: 4200,
    unit: 'Cabinet Tray of 6 Organic Herbmixes',
    description: 'Alive, active hydroponic flight featuring purple radish, mustard gold, clean amaranth, and sweet basil. Delivered with root bed intact with micro-mist spray.',
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=600',
    availability: 'Available',
    eligibleTiers: ['Plus', 'Pro', 'Max']
  },
  {
    id: 'p-6',
    name: 'Volcanic Soil Heirloom Truffle-Roots',
    category: 'roots',
    price: 8900,
    unit: '2.5 kg Clean Earth Basket',
    description: 'Deep-flavoured heirloom violet and gold carrots, volcanic water baby beetroot, and wild earth truffles harvested by expert gatherers, kept fresh under rich damp cedar wood shavings.',
    imageUrl: 'https://images.unsplash.com/photo-1590868309235-ea34fed7db40?auto=format&fit=crop&q=80&w=600',
    availability: 'Available',
    eligibleTiers: ['Plus', 'Pro', 'Max']
  },
  {
    id: 'p-7',
    name: 'Sovereign Autumnal Harvest Crate',
    category: 'artisanal-boxes',
    price: 32000,
    unit: 'Elite Cedar wood Master Crate (15kg)',
    description: 'The definitive seasonal collection. An unparalleled selection of premium greens, heirloom tomatoes, exotic vegetables, and reserve tree fruits packed directly inside custom cedar vaults.',
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600',
    availability: 'Available',
    eligibleTiers: ['Plus', 'Pro', 'Max']
  },
  {
    id: 'p-8',
    name: 'Private Reserve Saffron-Infused Honey pot',
    category: 'artisanal-boxes',
    price: 18000,
    unit: '500g Fine Crystal Jar in Gold Wire',
    description: 'Incredibly scarce honey gathered from wild hives situated within our deep mountain orchards, infused with hand-plucked organic Kashmir Saffron threads. Truly elite.',
    imageUrl: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600',
    availability: 'Available',
    eligibleTiers: ['Pro', 'Max']
  }
];

export const CCTV_CAMERAS: CCTVCamera[] = [
  {
    id: 'cam-1',
    name: 'Orchard Zone Alpha (South Vault)',
    location: 'Open-Air Alphonso Archways',
    status: 'Active Live',
    fps: 30,
    resolution: '3840 x 2160 (4K UHD)',
    angleName: 'Canopy Broad View',
    description: 'Overlooking our prime organic Alphonso groves. Cameras confirm physical biological health monitoring and standard insect protective netting.',
    videoPlaceholderUrl: 'forest' // Handled dynamically in CSS with simulated live feedback
  },
  {
    id: 'cam-2',
    name: 'Hydroponics Glasshouse Suite VII',
    location: 'Indoor Climate-Vault 3',
    status: 'Active Live',
    fps: 24,
    resolution: '1920 x 1080 (1080p)',
    angleName: 'Vertical Bed Grid',
    description: 'Real-time observation of microgreens and premium leafy shoots. Verification of biological pure-water cycles and humidity ranges.',
    videoPlaceholderUrl: 'glasshouse'
  },
  {
    id: 'cam-3',
    name: 'Sorting & Biosecure Packing Corridor',
    location: 'Elite Processing Ctr Room B',
    status: 'Active Live',
    fps: 30,
    resolution: '3840 x 2160 (4K UHD)',
    angleName: 'Sanitized Station Zoom',
    description: 'Witness our professional packing staff handling delicate items in real-time, verifying strict biosecure pure-linen handling without chemical additives.',
    videoPlaceholderUrl: 'sorting'
  },
  {
    id: 'cam-4',
    name: 'Secure Dispatch Loading Deck',
    location: 'Dispatch Hub Gates 1 & 2',
    status: 'Active Live',
    fps: 30,
    resolution: '3840 x 2160 (4K UHD)',
    angleName: 'Cold Chain Ingress',
    description: 'Real-time oversight of our custom nitrogen-purged shipping cases entering nitrogen-controlled climate vehicles.',
    videoPlaceholderUrl: 'dispatch'
  }
];

export const INITIAL_DISPATCHES: DispatchItem[] = [
  {
    id: 'disp-w21',
    weekName: 'Week 22 Estate Harvest Crate',
    deliveryDate: 'Wednesday, June 3rd, 2026',
    status: 'In Transit',
    items: [
      { name: 'Royal Alphonso Box (Sovereign Selection)', qty: '1 Box (12 Pieces)' },
      { name: 'Glasshouse Premium Berry Medley', qty: '1 Crate (1.2 kg)' },
      { name: 'Prestige Microgreen hydroponic Flight', qty: '1 Flight Tray' },
      { name: 'Volcanic Soil Heirloom Truffle-Roots', qty: '1 Basket' }
    ],
    farmNote: 'This week features our finest Southern-slope Alphonso harvest! The solar heating blocks were highly stable, peaking fruit sugars wonderfully. Harvested with utmost care.',
    temperatureLog: 'Optimized @ 8.2°C stable (Dry-Ice Capped Pod VII)',
  },
  {
    id: 'disp-w20',
    weekName: 'Week 21 Estate Harvest Crate',
    deliveryDate: 'Wednesday, May 27th, 2026',
    status: 'Delivered',
    items: [
      { name: 'Royal Alphonso Box (Sovereign Selection)', qty: '1 Box' },
      { name: 'Prestige Microgreen hydroponic Flight', qty: '1 Flight Tray' },
      { name: 'Direct Field Asparagus Clusters', qty: '1.5 kg Pack' }
    ],
    farmNote: 'Heavy mist in the early dawn hours kept the asparagus stalks exceptionally crisp. Perfect for roasting paired with olive oil.',
    temperatureLog: 'Delivered @ 9.0°C stable',
  },
  {
    id: 'disp-w22',
    weekName: 'Week 23 Elite Selection (Next Harvest)',
    deliveryDate: 'Wednesday, June 10th, 2026',
    status: 'Preparing',
    items: [
      { name: 'Japanese Crown Cantaloupe Melons', qty: '1 Single Crate' },
      { name: 'Glasshouse Premium Berry Medley', qty: '1 Crate (1.2 kg)' },
      { name: 'Private Reserve Saffron-Infused Honey pot', qty: '1 pot (500g)' }
    ],
    farmNote: 'The master melon row is reaching state finality. We will hand-examine each skin texture next Monday under precision lights before committing them to the crates.',
    temperatureLog: 'Pending Active Pack (Stable Target 7.5°C)',
  }
];
