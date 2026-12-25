"use client";

import type { FormEvent } from "react";
import { searchOptions, type MiningFilters } from "./definitions";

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
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Any {label.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export function CatalogueFilterSidebar({
  draftFilters,
  setFilter,
  resetFilters,
  applyFilters,
}: {
  draftFilters: MiningFilters;
  setFilter: (key: keyof MiningFilters, value: string) => void;
  resetFilters: () => void;
  applyFilters: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <aside
      className="catalogue-sidebar"
      aria-label="Filter mining projects"
    >
      <div className="filter-sidebar-heading">
        <p>Refine results</p>
        <button type="button" onClick={resetFilters}>
          Clear all
        </button>
      </div>

      <form onSubmit={applyFilters}>
        <FilterSelect
          label="Mineral"
          value={draftFilters.mineral ?? ""}
          options={searchOptions.minerals}
          onChange={(value) => setFilter("mineral", value)}
        />

        <FilterSelect
          label="Country"
          value={draftFilters.country ?? ""}
          options={searchOptions.countries}
          onChange={(value) => setFilter("country", value)}
        />

        <FilterSelect
          label="Opportunity type"
          value={draftFilters.opportunity ?? ""}
          options={searchOptions.opportunityTypes}
          onChange={(value) => setFilter("opportunity", value)}
        />

        <FilterSelect
          label="Project stage"
          value={draftFilters.stage ?? ""}
          options={searchOptions.stages}
          onChange={(value) => setFilter("stage", value)}
        />

        <FilterSelect
          label="Funding requirement"
          value={draftFilters.funding ?? ""}
          options={searchOptions.fundingRequirements}
          onChange={(value) => setFilter("funding", value)}
        />

        <button
          className="button button-primary catalogue-filter-submit"
          type="submit"
        >
          Apply filters
        </button>
      </form>
    </aside>
  );
}