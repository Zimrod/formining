export type MiningCategory = {
  name: string;
  slug: string;
  description: string;
  icon:
    | "gold"
    | "lithium"
    | "pgm"
    | "copper"
    | "diamond"
    | "coal"
    | "chrome"
    | "nickel"
    | "other"
    | "crops"
    | "livestock"
    | "horticulture"
    | "processing"
    | "irrigation"
    | "aquaculture"
    | "inputs"
    | "forestry"
    | "commercial"
    | "warehouse"
    | "hospitality"
    | "healthcare"
    | "education"
    | "energy"
    | "food"
    | "materials"
    | "consumer"
    | "packaging"
    | "textiles"
    | "machinery";
};

export type IndustryCategory = {
  name: string;
  slug: string;
  description: string;
  icon: MiningCategory["icon"];
};

export type MiningListing = {
  slug: string;
  projectName: string;
  commodity: string;
  country: string;
  location: string;
  opportunityType: string;
  stage: string;
  fundingRequirement?: string;
  status: "Illustrative project" | "Information memorandum pending";
  image: string;
  imageAlt: string;
};

export type MiningFilters = {
  mineral?: string;
  country?: string;
  opportunity?: string;
  stage?: string;
  funding?: string;
};

export const miningCategories: MiningCategory[] = [
  { name: "Gold", slug: "gold", description: "Precious metals", icon: "gold" },
  { name: "Lithium", slug: "lithium", description: "Battery materials", icon: "lithium" },
  { name: "Platinum Group Metals", slug: "platinum-group-metals", description: "Strategic metals", icon: "pgm" },
  { name: "Copper", slug: "copper", description: "Energy transition", icon: "copper" },
  { name: "Diamonds", slug: "diamonds", description: "Gemstone assets", icon: "diamond" },
  { name: "Coal", slug: "coal", description: "Energy resources", icon: "coal" },
  { name: "Chrome", slug: "chrome", description: "Industrial minerals", icon: "chrome" },
  { name: "Nickel", slug: "nickel", description: "Critical minerals", icon: "nickel" },
  { name: "Other Minerals", slug: "other-minerals", description: "Diversified opportunities", icon: "other" },
];

export const agricultureCategories: IndustryCategory[] = [
  { name: "Field Crops", slug: "field-crops", description: "Grains, oilseeds and pulses", icon: "crops" },
  { name: "Livestock", slug: "livestock", description: "Cattle, poultry and dairy", icon: "livestock" },
  { name: "Horticulture", slug: "horticulture", description: "Fruits, vegetables and flowers", icon: "horticulture" },
  { name: "Agro-processing", slug: "agro-processing", description: "Value-added food production", icon: "processing" },
  { name: "Irrigation", slug: "irrigation", description: "Water systems and infrastructure", icon: "irrigation" },
  { name: "Aquaculture", slug: "aquaculture", description: "Fish farming and production", icon: "aquaculture" },
  { name: "Agricultural Inputs", slug: "agricultural-inputs", description: "Seed, fertilizer and equipment", icon: "inputs" },
  { name: "Forestry", slug: "forestry", description: "Sustainable timber and tree crops", icon: "forestry" },
];

export const commercialCategories: IndustryCategory[] = [
  { name: "Commercial Property", slug: "commercial-property", description: "Retail and office developments", icon: "commercial" },
  { name: "Logistics & Warehousing", slug: "logistics-warehousing", description: "Storage and distribution hubs", icon: "warehouse" },
  { name: "Hospitality & Tourism", slug: "hospitality-tourism", description: "Hotels, lodges and destinations", icon: "hospitality" },
  { name: "Healthcare Facilities", slug: "healthcare-facilities", description: "Clinics and specialist centres", icon: "healthcare" },
  { name: "Education & Training", slug: "education-training", description: "Schools and skills campuses", icon: "education" },
  { name: "Commercial Energy", slug: "commercial-energy", description: "Power and utility infrastructure", icon: "energy" },
];

export const manufacturingCategories: IndustryCategory[] = [
  { name: "Food & Beverage", slug: "food-beverage", description: "Food processing and production", icon: "food" },
  { name: "Building Materials", slug: "building-materials", description: "Cement, steel and construction products", icon: "materials" },
  { name: "Consumer Goods", slug: "consumer-goods", description: "Everyday products and household goods", icon: "consumer" },
  { name: "Packaging", slug: "packaging", description: "Paper, glass and flexible packaging", icon: "packaging" },
  { name: "Textiles & Apparel", slug: "textiles-apparel", description: "Fabric, garments and technical textiles", icon: "textiles" },
  { name: "Industrial Components", slug: "industrial-components", description: "Parts and precision components", icon: "machinery" },
];

export const searchOptions = {
  minerals: ["Gold", "Lithium", "Platinum Group Metals", "Copper", "Diamonds", "Coal", "Chrome", "Nickel"],
  countries: ["Zimbabwe", "Zambia", "South Africa", "Botswana", "Namibia", "Tanzania", "Democratic Republic of the Congo"],
  opportunityTypes: ["Full acquisition", "Equity investment", "Joint venture", "Project financing", "Offtake opportunity"],
  stages: ["Exploration", "Resource definition", "Development", "Operational", "Expansion"],
  fundingRequirements: ["Under US$1m", "US$1m–5m", "US$5m–20m", "US$20m+"],
} as const;

export const portfolioSlides = [
  {
    industry: "Mining",
    industryId: "mining",
    label: "Open-pit development",
    eyebrow: "Resource development",
    title: "Find mining projects ready for investment.",
    copy: "Explore illustrative opportunities across minerals, project stages and investment mandates.",
    image: "https://images.unsplash.com/photo-1675794211730-96d449bcebf0?auto=format&fit=crop&fm=jpg&q=82&w=2400",
    imageAlt: "Aerial view of a large open-pit mine.",
  },
  {
    industry: "Agriculture",
    industryId: "agriculture",
    label: "Agricultural production",
    eyebrow: "Growing food systems",
    title: "Back the next generation of agricultural projects.",
    copy: "Discover illustrative opportunities across field crops, livestock, horticulture and the infrastructure that helps farms grow.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&fm=jpg&q=82&w=2400",
    imageAlt: "Cultivated green fields used to represent agricultural projects.",
  },
  {
    industry: "Commercial",
    industryId: "commercial",
    label: "Commercial development",
    eyebrow: "Places built for business",
    title: "Connect capital with commercial projects.",
    copy: "Discover illustrative opportunities in property, logistics, hospitality and essential services.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&fm=jpg&q=82&w=2400",
    imageAlt: "Modern commercial buildings in a city business district.",
  },
  {
    industry: "Manufacturing",
    industryId: "manufacturing",
    label: "Manufacturing capacity",
    eyebrow: "Making what moves markets",
    title: "Support the next wave of manufacturing.",
    copy: "Explore illustrative production projects spanning food, materials, packaging and industrial components.",
    image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&fm=jpg&q=82&w=2400",
    imageAlt: "Industrial manufacturing equipment on a production floor.",
  },
];

export const sampleListings: MiningListing[] = [
  {
    slug: "makonde-gold-illustrative",
    projectName: "Makonde Gold Prospect",
    commodity: "Gold",
    country: "Zimbabwe",
    location: "Mashonaland West",
    opportunityType: "Equity investment",
    stage: "Resource definition",
    fundingRequirement: "US$5m–20m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1675794211730-96d449bcebf0?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Open-pit mine used as an illustrative project image.",
  },
  {
    slug: "northern-ridge-lithium-illustrative",
    projectName: "Northern Ridge Lithium Project",
    commodity: "Lithium",
    country: "Zimbabwe",
    location: "Matabeleland North",
    opportunityType: "Joint venture",
    stage: "Exploration",
    fundingRequirement: "US$1m–5m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1709489662983-3674d790b224?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Mining access road used as an illustrative project image.",
  },
  {
    slug: "kalahari-copper-illustrative",
    projectName: "Kalahari Copper Corridor",
    commodity: "Copper",
    country: "Botswana",
    location: "Ghanzi District",
    opportunityType: "Project financing",
    stage: "Development",
    fundingRequirement: "US$20m+",
    status: "Information memorandum pending",
    image: "https://images.unsplash.com/photo-1626710354066-737ccf2ceba5?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Mining equipment used as an illustrative project image.",
  },
  {
    slug: "midlands-pgm-illustrative",
    projectName: "Midlands PGM Asset",
    commodity: "Platinum Group Metals",
    country: "Zimbabwe",
    location: "Midlands Province",
    opportunityType: "Offtake opportunity",
    stage: "Operational",
    fundingRequirement: "US$20m+",
    status: "Information memorandum pending",
    image: "https://images.unsplash.com/photo-1626710354066-737ccf2ceba5?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Mine equipment used as an illustrative project image.",
  },
  {
    slug: "tuli-diamond-illustrative",
    projectName: "Tuli Diamond Target",
    commodity: "Diamonds",
    country: "Botswana",
    location: "Central District",
    opportunityType: "Full acquisition",
    stage: "Exploration",
    fundingRequirement: "US$1m–5m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1675794211730-96d449bcebf0?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Open-pit mine used as an illustrative project image.",
  },
  {
    slug: "northwest-chrome-illustrative",
    projectName: "Northwest Chrome Resource",
    commodity: "Chrome",
    country: "South Africa",
    location: "North West Province",
    opportunityType: "Equity investment",
    stage: "Development",
    fundingRequirement: "US$5m–20m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1709489662983-3674d790b224?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Haul road used as an illustrative project image.",
  },
  {
    slug: "katanga-copper-illustrative",
    projectName: "Katanga Copper Extension",
    commodity: "Copper",
    country: "Democratic Republic of the Congo",
    location: "Southern Copperbelt",
    opportunityType: "Joint venture",
    stage: "Expansion",
    fundingRequirement: "US$20m+",
    status: "Information memorandum pending",
    image: "https://images.unsplash.com/photo-1626710354066-737ccf2ceba5?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Mining machinery used as an illustrative project image.",
  },
  {
    slug: "namib-nickel-illustrative",
    projectName: "Namib Nickel District",
    commodity: "Nickel",
    country: "Namibia",
    location: "Erongo Region",
    opportunityType: "Project financing",
    stage: "Resource definition",
    fundingRequirement: "US$5m–20m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1709489662983-3674d790b224?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Mining landscape used as an illustrative project image.",
  },
  {
    slug: "tanzania-gold-illustrative",
    projectName: "Lake Belt Gold Prospect",
    commodity: "Gold",
    country: "Tanzania",
    location: "Lake Zone",
    opportunityType: "Equity investment",
    stage: "Development",
    fundingRequirement: "US$1m–5m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1675794211730-96d449bcebf0?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Open-pit landscape used as an illustrative project image.",
  },
];

export const agricultureSampleListings: MiningListing[] = [
  {
    slug: "midlands-grain-illustrative",
    projectName: "Midlands Grain & Oilseed Farm",
    commodity: "Field Crops",
    country: "Zimbabwe",
    location: "Midlands Province",
    opportunityType: "Project financing",
    stage: "Expansion",
    fundingRequirement: "US$1m–5m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Green agricultural fields used as an illustrative project image.",
  },
  {
    slug: "zambezi-horticulture-illustrative",
    projectName: "Zambezi Valley Horticulture",
    commodity: "Horticulture",
    country: "Zambia",
    location: "Southern Province",
    opportunityType: "Joint venture",
    stage: "Development",
    fundingRequirement: "US$5m–20m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Cultivated plants used as an illustrative project image.",
  },
  {
    slug: "eastern-highlands-dairy-illustrative",
    projectName: "Eastern Highlands Dairy",
    commodity: "Livestock",
    country: "Zimbabwe",
    location: "Manicaland",
    opportunityType: "Equity investment",
    stage: "Operational",
    fundingRequirement: "Under US$1m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&fm=jpg&q=76&w=1400&sat=-35",
    imageAlt: "Green farm fields used as an illustrative project image.",
  },
];

export const commercialSampleListings: MiningListing[] = [
  {
    slug: "harare-business-quarter-illustrative",
    projectName: "Harare Business Quarter",
    commodity: "Commercial Property",
    country: "Zimbabwe",
    location: "Harare",
    opportunityType: "Equity investment",
    stage: "Development",
    fundingRequirement: "US$5m–20m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Modern commercial buildings used as an illustrative project image.",
  },
  {
    slug: "copperbelt-logistics-illustrative",
    projectName: "Copperbelt Logistics Park",
    commodity: "Logistics & Warehousing",
    country: "Zambia",
    location: "Copperbelt Province",
    opportunityType: "Project financing",
    stage: "Expansion",
    fundingRequirement: "US$1m–5m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Warehouse storage space used as an illustrative project image.",
  },
  {
    slug: "eastern-highlands-lodge-illustrative",
    projectName: "Eastern Highlands Lodge",
    commodity: "Hospitality & Tourism",
    country: "Zimbabwe",
    location: "Manicaland",
    opportunityType: "Joint venture",
    stage: "Operational",
    fundingRequirement: "Under US$1m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Hotel property used as an illustrative project image.",
  },
];

export const manufacturingSampleListings: MiningListing[] = [
  {
    slug: "mashonaland-food-works-illustrative",
    projectName: "Mashonaland Food Works",
    commodity: "Food & Beverage",
    country: "Zimbabwe",
    location: "Mashonaland Central",
    opportunityType: "Project financing",
    stage: "Development",
    fundingRequirement: "US$1m–5m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Manufacturing work area used as an illustrative project image.",
  },
  {
    slug: "bulawayo-building-products-illustrative",
    projectName: "Bulawayo Building Products",
    commodity: "Building Materials",
    country: "Zimbabwe",
    location: "Bulawayo",
    opportunityType: "Equity investment",
    stage: "Expansion",
    fundingRequirement: "US$5m–20m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&fm=jpg&q=76&w=1400",
    imageAlt: "Industrial production equipment used as an illustrative project image.",
  },
  {
    slug: "zambezi-packaging-illustrative",
    projectName: "Zambezi Packaging Plant",
    commodity: "Packaging",
    country: "Zambia",
    location: "Lusaka Province",
    opportunityType: "Joint venture",
    stage: "Operational",
    fundingRequirement: "US$1m–5m",
    status: "Illustrative project",
    image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&fm=jpg&q=76&w=1400&sat=-25",
    imageAlt: "Production floor used as an illustrative project image.",
  },
];

export function toFilterSlug(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function miningSearchHref(filters: Record<string, string | undefined>) {
  const parameters = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value) parameters.set(key, toFilterSlug(value));
  });

  const query = parameters.toString();
  return query ? `/mining-landing?${query}` : "/mining-landing";
}

export function filterSampleListings(filters: MiningFilters) {
  return sampleListings.filter((listing) => (
    (!filters.mineral || toFilterSlug(listing.commodity) === filters.mineral) &&
    (!filters.country || toFilterSlug(listing.country) === filters.country) &&
    (!filters.opportunity || toFilterSlug(listing.opportunityType) === filters.opportunity) &&
    (!filters.stage || toFilterSlug(listing.stage) === filters.stage) &&
    (!filters.funding || toFilterSlug(listing.fundingRequirement ?? "") === filters.funding)
  ));
}
