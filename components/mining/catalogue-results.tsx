"use client";

import Link from "next/link";
import type { MiningListing, MiningFilters } from "./definitions";
import { CatalogueListingCard } from "./catalogue-listing-card";
import { miningSearchHref } from "./definitions";

export function CatalogueResults({
  listings,
  currentListings,
  currentPage,
  pageCount,
  initialFilters,
  resetFilters,
}: {
  listings: MiningListing[];
  currentListings: MiningListing[];
  currentPage: number;
  pageCount: number;
  initialFilters: MiningFilters;
  resetFilters: () => void;
}) {
  function pageHref(page: number) {
    return miningSearchHref({
      ...initialFilters,
      page: String(page),
    });
  }

  return (
    <div className="catalogue-results">
      <div className="catalogue-results-head">
        <div>
          <p className="eyebrow eyebrow-dark">
            <span />
            Opportunity register
          </p>

          <h2>
            {listings.length} sample{" "}
            {listings.length === 1 ? "project" : "projects"}
          </h2>
        </div>

        <p>
          Illustrative catalogue data only. Project information,
          verification and investor access will be introduced with Supabase.
        </p>
      </div>

      <div className="catalogue-project-scroll">
        {currentListings.length > 0 ? (
          <div className="catalogue-cards">
            {currentListings.map((listing) => (
              <CatalogueListingCard
                key={listing.slug}
                listing={listing}
              />
            ))}
          </div>
        ) : (
          <div className="catalogue-empty">
            <p>No sample projects match these criteria.</p>

            <button
              type="button"
              className="text-link"
              onClick={resetFilters}
            >
              Clear filters and view all sample projects
            </button>
          </div>
        )}

        {listings.length > 6 && (
          <nav
            className="catalogue-pagination"
            aria-label="Catalogue pagination"
          >
            <Link
              aria-label="Previous page"
              className={
                currentPage === 1 ? "pagination-disabled" : undefined
              }
              href={pageHref(Math.max(1, currentPage - 1))}
            >
              ←
            </Link>

            {Array.from({ length: pageCount }, (_, index) => index + 1).map(
              (page) => (
                <Link
                  key={page}
                  className={
                    page === currentPage ? "pagination-current" : undefined
                  }
                  href={pageHref(page)}
                  aria-current={page === currentPage ? "page" : undefined}
                >
                  {page}
                </Link>
              )
            )}

            <Link
              aria-label="Next page"
              className={
                currentPage === pageCount
                  ? "pagination-disabled"
                  : undefined
              }
              href={pageHref(Math.min(pageCount, currentPage + 1))}
            >
              →
            </Link>
          </nav>
        )}
      </div>
    </div>
  );
}