"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import {
  filterSampleListings,
  miningSearchHref,
  type MiningFilters,
} from "./definitions";
import { CatalogueFilterSidebar } from "./catalogue-filter-sidebar";
import { CatalogueResults } from "./catalogue-results";

const PAGE_SIZE = 6;

export function CatalogueExplorer({
  initialFilters,
  initialPage,
}: {
  initialFilters: MiningFilters;
  initialPage: number;
}) {
  const router = useRouter();

  const [draftFilters, setDraftFilters] =
    useState<MiningFilters>(initialFilters);

  const listings = useMemo(
    () => filterSampleListings(initialFilters),
    [initialFilters]
  );

  const pageCount = Math.max(1, Math.ceil(listings.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(initialPage, 1), pageCount);

  const currentListings = listings.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function setFilter(key: keyof MiningFilters, value: string) {
    setDraftFilters((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(miningSearchHref(draftFilters));
  }

  function resetFilters() {
    setDraftFilters({});
    router.push("/mining-landing");
  }

  return (
    <div className="catalogue-layout">
      <CatalogueFilterSidebar
        draftFilters={draftFilters}
        setFilter={setFilter}
        resetFilters={resetFilters}
        applyFilters={applyFilters}
      />

      <CatalogueResults
        listings={listings}
        currentListings={currentListings}
        currentPage={currentPage}
        pageCount={pageCount}
        initialFilters={initialFilters}
        resetFilters={resetFilters}
      />
    </div>
  );
}