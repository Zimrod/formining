"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { filterSampleListings, miningSearchHref, searchOptions, type MiningFilters } from "./definitions";
import { MiningListingCard } from "./listing-card";

const PAGE_SIZE = 6;

function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: readonly string[]; onChange: (value: string) => void }) {
  return <label className="catalogue-filter"><span>{label}</span><select value={value} onChange={(event) => onChange(event.target.value)}><option value="">Any {label.toLowerCase()}</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>;
}

export function CatalogueExplorer({ initialFilters, initialPage }: { initialFilters: MiningFilters; initialPage: number }) {
  const router = useRouter();
  const [draftFilters, setDraftFilters] = useState<MiningFilters>(initialFilters);
  const listings = useMemo(() => filterSampleListings(initialFilters), [initialFilters]);
  const pageCount = Math.max(1, Math.ceil(listings.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(initialPage, 1), pageCount);
  const currentListings = listings.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function setFilter(key: keyof MiningFilters, value: string) { setDraftFilters((current) => ({ ...current, [key]: value })); }
  function applyFilters(event: FormEvent<HTMLFormElement>) { event.preventDefault(); router.push(miningSearchHref(draftFilters)); }
  function resetFilters() { setDraftFilters({}); router.push("/mining-landing"); }
  function pageHref(page: number) { return miningSearchHref({ ...initialFilters, page: String(page) }); }

  return (
    <div className="catalogue-layout">
      <aside className="catalogue-sidebar" aria-label="Filter mining projects">
        <div className="filter-sidebar-heading"><p>Refine results</p><button type="button" onClick={resetFilters}>Clear all</button></div>
        <form onSubmit={applyFilters}>
          <FilterSelect label="Mineral" value={draftFilters.mineral ?? ""} options={searchOptions.minerals} onChange={(value) => setFilter("mineral", value)} />
          <FilterSelect label="Country" value={draftFilters.country ?? ""} options={searchOptions.countries} onChange={(value) => setFilter("country", value)} />
          <FilterSelect label="Opportunity type" value={draftFilters.opportunity ?? ""} options={searchOptions.opportunityTypes} onChange={(value) => setFilter("opportunity", value)} />
          <FilterSelect label="Project stage" value={draftFilters.stage ?? ""} options={searchOptions.stages} onChange={(value) => setFilter("stage", value)} />
          <FilterSelect label="Funding requirement" value={draftFilters.funding ?? ""} options={searchOptions.fundingRequirements} onChange={(value) => setFilter("funding", value)} />
          <button className="button button-primary catalogue-filter-submit" type="submit">Apply filters</button>
        </form>
      </aside>
      <div className="catalogue-results">
        <div className="catalogue-results-head"><div><p className="eyebrow eyebrow-dark"><span />Opportunity register</p><h2>{listings.length} sample {listings.length === 1 ? "project" : "projects"}</h2></div><p>Illustrative catalogue data only. Project information, verification and investor access will be introduced with Supabase.</p></div>
        {currentListings.length > 0 ? <div className="catalogue-cards">{currentListings.map((listing) => <MiningListingCard key={listing.slug} listing={listing} />)}</div> : <div className="catalogue-empty"><p>No sample projects match these criteria.</p><button type="button" className="text-link" onClick={resetFilters}>Clear filters and view all sample projects</button></div>}
        {listings.length > PAGE_SIZE && <nav className="catalogue-pagination" aria-label="Catalogue pagination"><Link aria-label="Previous page" className={currentPage === 1 ? "pagination-disabled" : undefined} href={pageHref(Math.max(1, currentPage - 1))}>←</Link>{Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => <Link key={page} className={page === currentPage ? "pagination-current" : undefined} href={pageHref(page)} aria-current={page === currentPage ? "page" : undefined}>{page}</Link>)}<Link aria-label="Next page" className={currentPage === pageCount ? "pagination-disabled" : undefined} href={pageHref(Math.min(pageCount, currentPage + 1))}>→</Link></nav>}
      </div>
    </div>
  );
}
