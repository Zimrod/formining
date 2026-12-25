export type MiningCategory = {
  name: string;
  slug: string;
  description: string;
  icon: "gold" | "lithium" | "pgm" | "copper" | "diamond" | "coal" | "chrome" | "nickel" | "other";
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

export const searchOptions = {
  minerals: ["Gold", "Lithium", "Platinum Group Metals", "Copper", "Diamonds", "Coal", "Chrome", "Nickel"],
  countries: ["Zimbabwe", "Zambia", "South Africa", "Botswana", "Namibia", "Tanzania", "Democratic Republic of the Congo"],
  opportunityTypes: ["Full acquisition", "Equity investment", "Joint venture", "Project financing", "Offtake opportunity"],
  stages: ["Exploration", "Resource definition", "Development", "Operational", "Expansion"],
  fundingRequirements: ["Under US$1m", "US$1m–5m", "US$5m–20m", "US$20m+"],
} as const;

export const portfolioSlides = [
  {
    label: "Open-pit development",
    eyebrow: "Resource development",
    title: "See opportunity from the ground up.",
    copy: "A clearer starting point for investors evaluating resource potential, infrastructure and development pathways.",
    image: "https://images.unsplash.com/photo-1675794211730-96d449bcebf0?auto=format&fit=crop&fm=jpg&q=82&w=2400",
    imageAlt: "Aerial view of a large open-pit mine.",
  },
  {
    label: "Critical mineral corridors",
    eyebrow: "Supply-chain intelligence",
    title: "Connect capital with the materials that move industry.",
    copy: "Explore projects through a consistent investment lens—from geology and stage to transaction mandate.",
    image: "https://images.unsplash.com/photo-1709489662983-3674d790b224?auto=format&fit=crop&fm=jpg&q=82&w=2400",
    imageAlt: "A haul truck on a mining access road.",
  },
  {
    label: "Operating assets",
    eyebrow: "Industrial scale",
    title: "Evaluate projects with context, not noise.",
    copy: "A purpose-built discovery layer for mining opportunities and the information that shapes a serious first review.",
    image: "https://images.unsplash.com/photo-1626710354066-737ccf2ceba5?auto=format&fit=crop&fm=jpg&q=82&w=2400",
    imageAlt: "Heavy machinery in an open-pit mining operation.",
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
