import Link from "next/link";
import {
  agricultureCategories,
  agricultureSampleListings,
  commercialCategories,
  commercialSampleListings,
  manufacturingCategories,
  manufacturingSampleListings,
  type IndustryCategory,
  type MiningListing,
} from "@/components/mining/definitions";
import { IndustryCatalogueExplorer } from "@/components/industry-catalogue-explorer";
import { RecentListingsSidebar } from "@/components/mining/recent-listings-sidebar";
import { SiteHeader } from "@/components/site-header";

type IndustryPageKey = "agriculture" | "commercial" | "manufacturing";

const pageContent: Record<
  IndustryPageKey,
  {
    name: string;
    description: string;
    categories: IndustryCategory[];
    listings: MiningListing[];
  }
> = {
  agriculture: {
    name: "Agriculture",
    description: "Explore illustrative projects across field crops, livestock, horticulture, irrigation and agro-processing.",
    categories: agricultureCategories,
    listings: agricultureSampleListings,
  },
  commercial: {
    name: "Commercial",
    description: "Browse sample opportunities in commercial property, logistics, hospitality, essential services and infrastructure.",
    categories: commercialCategories,
    listings: commercialSampleListings,
  },
  manufacturing: {
    name: "Manufacturing",
    description: "Explore sample projects across food production, building materials, consumer goods, packaging and industrial components.",
    categories: manufacturingCategories,
    listings: manufacturingSampleListings,
  },
};

export function IndustryProjectsPage({ industry }: { industry: IndustryPageKey }) {
  const content = pageContent[industry];

  return (
    <>
      <SiteHeader />
      <main>
        <section className={`catalogue-hero industry-register-hero ${industry}-register-hero`}>
          <div className="page-shell">
            <p className="eyebrow"><span />{content.name} investment intelligence</p>
            <h1>Explore the {content.name.toLowerCase()} project register.</h1>
            <p>{content.description}</p>
          </div>
        </section>

        <section className="catalogue-section industry-register-section" id="sample-projects">
          <div className="page-shell">
            <div className="industry-register-heading">
              <div>
                <p className="eyebrow eyebrow-dark"><span />Sample opportunities</p>
                <h2>{content.name}</h2>
              </div>
              <p>These entries are illustrative interface examples only. They are not live investment opportunities and have not been verified.</p>
            </div>
            <div className="catalogue-content">
              <IndustryCatalogueExplorer
                industryName={content.name}
                categories={content.categories}
                listings={content.listings}
              />
              <RecentListingsSidebar
                listings={content.listings}
                industryName={content.name}
              />
            </div>
            <Link className="industry-register-back" href="/">Back to all industries</Link>
          </div>
        </section>
      </main>
      <footer className="site-footer" id="contact">
        <div className="page-shell footer-shell">
          <p><span>TerraScope</span> Industry investment intelligence.</p>
          <a href="mailto:hello@terrascope.example">hello@terrascope.example</a>
          <p>© 2026 TerraScope. Demonstration platform.</p>
        </div>
      </footer>
    </>
  );
}
