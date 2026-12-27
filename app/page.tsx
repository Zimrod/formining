import Link from "next/link";
import { Suspense } from "react";
import { IndustryCategories } from "@/components/industry-categories";
import { MiningListingCard } from "@/components/mining/listing-card";
import {
  agricultureSampleListings,
  commercialSampleListings,
  manufacturingSampleListings,
  sampleListings,
  toFilterSlug,
} from "@/components/mining/definitions";
import { HeroPortfolio } from "@/components/mining/hero-portfolio";
import { SiteHeader } from "@/components/site-header";

const industryListingRows = [
  {
    id: "mining",
    name: "Mining",
    listings: sampleListings.slice(0, 3),
    link: "/mining-landing",
    linkLabel: "Explore mining projects",
  },
  {
    id: "agriculture",
    name: "Agriculture",
    listings: agricultureSampleListings,
    link: undefined,
    linkLabel: undefined,
  },
  {
    id: "commercial",
    name: "Commercial",
    listings: commercialSampleListings,
    link: undefined,
    linkLabel: undefined,
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    listings: manufacturingSampleListings,
    link: undefined,
    linkLabel: undefined,
  },
];

type SearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined) {
  return typeof value === "string" ? value : undefined;
}

async function HomeRecentListings({
  searchParams,
}: {
  searchParams?: Promise<SearchParams>;
}) {
  const query = searchParams ? await searchParams : {};
  const requestedIndustry = firstValue(query.industry);
  const selectedIndustry = industryListingRows.some((row) => row.id === requestedIndustry)
    ? requestedIndustry
    : undefined;
  const filters = {
    category: firstValue(query.category),
    country: firstValue(query.country),
    opportunity: firstValue(query.opportunity),
    stage: firstValue(query.stage),
    funding: firstValue(query.funding),
  };
  const visibleListingRows = industryListingRows
    .filter((row) => !selectedIndustry || row.id === selectedIndustry)
    .map((row) => ({
      ...row,
      listings: row.listings.filter((listing) => (
        (!filters.category || toFilterSlug(listing.commodity) === filters.category) &&
        (!filters.country || toFilterSlug(listing.country) === filters.country) &&
        (!filters.opportunity || toFilterSlug(listing.opportunityType) === filters.opportunity) &&
        (!filters.stage || toFilterSlug(listing.stage) === filters.stage) &&
        (!filters.funding || toFilterSlug(listing.fundingRequirement ?? "") === filters.funding)
      )),
    }));

  return (
    <section className="recent-section" id="recent-listings" aria-labelledby="recent-heading">
      <div className="page-shell">
        <div className="section-heading listing-heading">
          <div>
            <p className="eyebrow eyebrow-dark"><span />Market watch</p>
            <h2 id="recent-heading">
              {selectedIndustry
                ? `Search results · ${visibleListingRows[0]?.name ?? "Projects"}`
                : "Recent listings"}
            </h2>
          </div>
          <div>
            <p className="sample-notice">
              Sample entries for interface demonstration only. They are not live investment opportunities and have not been verified.
            </p>
            {selectedIndustry
              ? <Link className="button button-outline" href="/">Clear search <span>×</span></Link>
              : <Link className="button button-outline" href="/mining-landing">Browse mining register <span>↗</span></Link>}
          </div>
        </div>
        <div className="industry-listings">
          {visibleListingRows.map((row) => (
            <section
              className="industry-listing-row"
              id={`${row.id}-listings`}
              aria-labelledby={`${row.id}-listings-heading`}
              key={row.id}
            >
              <div className="industry-row-heading">
                <h3 id={`${row.id}-listings-heading`}>{row.name}</h3>
                {row.link
                  ? <Link href={row.link}>{row.linkLabel} <span>↗</span></Link>
                  : <span>Illustrative opportunities</span>}
              </div>
              <div className="listing-grid">
                {row.listings.length > 0
                  ? row.listings.map((listing) => <MiningListingCard key={listing.slug} listing={listing} />)
                  : <p className="industry-search-empty">No illustrative listings match these filters. Try broadening your search.</p>}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home({
  searchParams,
}: {
  searchParams?: Promise<SearchParams>;
}) {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroPortfolio />
        <section className="category-section" aria-labelledby="category-heading">
          <div className="page-shell">
            <div className="section-heading category-heading">
              <div>
                <p className="eyebrow eyebrow-dark"><span />Investment universe</p>
                <h2 id="category-heading">Browse by category</h2>
              </div>
              <p>Switch between industry-specific categories across mining, agriculture, commercial development and manufacturing.</p>
            </div>
            <IndustryCategories />
          </div>
        </section>
        <Suspense
          fallback={
            <section className="recent-section" id="recent-listings">
              <div className="page-shell recent-loading">Loading sample opportunities…</div>
            </section>
          }
        >
          <HomeRecentListings searchParams={searchParams} />
        </Suspense>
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
