"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  searchOptions,
  toFilterSlug,
  type IndustryCategory,
  type MiningListing,
} from "@/components/mining/definitions";
import { CatalogueListingCard } from "@/components/mining/catalogue-listing-card";

type IndustryFilters = {
  category: string;
  country: string;
  opportunity: string;
  stage: string;
  funding: string;
};

const emptyFilters: IndustryFilters = {
  category: "",
  country: "",
  opportunity: "",
  stage: "",
  funding: "",
};

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="catalogue-filter">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Any {label.toLowerCase()}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}

export function IndustryCatalogueExplorer({
  industryName,
  categories,
  listings,
}: {
  industryName: string;
  categories: IndustryCategory[];
  listings: MiningListing[];
}) {
  const [draftFilters, setDraftFilters] = useState<IndustryFilters>(emptyFilters);
  const [appliedFilters, setAppliedFilters] = useState<IndustryFilters>(emptyFilters);

  const filteredListings = useMemo(
    () => listings.filter((listing) => (
      (!appliedFilters.category || toFilterSlug(listing.commodity) === toFilterSlug(appliedFilters.category)) &&
      (!appliedFilters.country || toFilterSlug(listing.country) === toFilterSlug(appliedFilters.country)) &&
      (!appliedFilters.opportunity || toFilterSlug(listing.opportunityType) === toFilterSlug(appliedFilters.opportunity)) &&
      (!appliedFilters.stage || toFilterSlug(listing.stage) === toFilterSlug(appliedFilters.stage)) &&
      (!appliedFilters.funding || toFilterSlug(listing.fundingRequirement ?? "") === toFilterSlug(appliedFilters.funding))
    )),
    [appliedFilters, listings]
  );

  function setFilter(key: keyof IndustryFilters, value: string) {
    setDraftFilters((current) => ({ ...current, [key]: value }));
  }

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAppliedFilters(draftFilters);
  }

  function resetFilters() {
    setDraftFilters(emptyFilters);
    setAppliedFilters(emptyFilters);
  }

  return (
    <div className="catalogue-layout">
      <aside className="catalogue-sidebar" aria-label={`Filter ${industryName.toLowerCase()} projects`}>
        <div className="filter-sidebar-heading">
          <p>Refine results</p>
          <button type="button" onClick={resetFilters}>Clear all</button>
        </div>
        <form onSubmit={applyFilters}>
          <FilterSelect
            label="Category"
            value={draftFilters.category}
            options={categories.map((category) => category.name)}
            onChange={(value) => setFilter("category", value)}
          />
          <FilterSelect
            label="Country"
            value={draftFilters.country}
            options={[...new Set(listings.map((listing) => listing.country))]}
            onChange={(value) => setFilter("country", value)}
          />
          <FilterSelect
            label="Opportunity type"
            value={draftFilters.opportunity}
            options={[...new Set(listings.map((listing) => listing.opportunityType))]}
            onChange={(value) => setFilter("opportunity", value)}
          />
          <FilterSelect
            label="Project stage"
            value={draftFilters.stage}
            options={searchOptions.stages}
            onChange={(value) => setFilter("stage", value)}
          />
          <FilterSelect
            label="Funding requirement"
            value={draftFilters.funding}
            options={searchOptions.fundingRequirements}
            onChange={(value) => setFilter("funding", value)}
          />
          <button className="button button-primary catalogue-filter-submit" type="submit">
            Apply filters
          </button>
        </form>
      </aside>

      <div className="catalogue-results">
        <div className="catalogue-results-head">
          <div>
            <p className="eyebrow eyebrow-dark"><span />{industryName} opportunity register</p>
            <h2>{filteredListings.length} sample {filteredListings.length === 1 ? "project" : "projects"}</h2>
          </div>
          <p>Illustrative catalogue data only. Project information and verification have not been provided.</p>
        </div>
        {filteredListings.length > 0 ? (
          <div className="catalogue-cards">
            {filteredListings.map((listing) => <CatalogueListingCard key={listing.slug} listing={listing} />)}
          </div>
        ) : (
          <div className="catalogue-empty">
            <p>No sample projects match these criteria.</p>
            <button type="button" className="text-link" onClick={resetFilters}>
              Clear filters and view all sample projects
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
