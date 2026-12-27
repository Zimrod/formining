
import { Suspense } from "react";
import { CatalogueExplorer } from "@/components/mining/catalogue-explorer";
import { RecentListingsSidebar } from "@/components/mining/recent-listings-sidebar";
import { SiteHeader } from "@/components/site-header";
import type { MiningFilters } from "@/components/mining/definitions";

type SearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined) {
  return typeof value === "string" ? value : undefined;
}

async function MiningLandingContent({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const query = await searchParams;

  const filters: MiningFilters = {
    mineral: firstValue(query.mineral),
    country: firstValue(query.country),
    opportunity: firstValue(query.opportunity),
    stage: firstValue(query.stage),
    funding: firstValue(query.funding),
  };

  const requestedPage = Number.parseInt(
    firstValue(query.page) ?? "1",
    10
  );

  const initialPage =
    Number.isFinite(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  return (
    <>
      <SiteHeader />

      <main>
        <section className="catalogue-hero">
          <div className="page-shell">
            <p className="eyebrow">
              <span />
              Mining investment intelligence
            </p>

            <h1>Explore the mining opportunity register.</h1>

            <p>
              Filter illustrative opportunities by commodity, location,
              mandate, stage and capital requirement.
            </p>
          </div>
        </section>

        <section className="catalogue-section">
          <div className="page-shell">
            <div className="industry-register-heading">
              <div>
                <p className="eyebrow eyebrow-dark"><span />Project register</p>
                <h2>Mining</h2>
              </div>
              <p>Illustrative mining opportunities organized for an initial review. Project information and verification have not been provided.</p>
            </div>
            <div className="catalogue-content">
              <CatalogueExplorer
                key={JSON.stringify({ filters, initialPage })}
                initialFilters={filters}
                initialPage={initialPage}
              />

              <RecentListingsSidebar />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="page-shell footer-shell">
          <p>
            <span>TerraScope</span> Mining investment intelligence.
          </p>

          <a href="mailto:hello@terrascope.example">
            hello@terrascope.example
          </a>

          <p>© 2026 TerraScope. Demonstration platform.</p>
        </div>
      </footer>
    </>
  );
}

export default function MiningLandingPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <Suspense
      fallback={
        <main className="page-shell">
          <p>Loading mining opportunities...</p>
        </main>
      }
    >
      <MiningLandingContent searchParams={searchParams} />
    </Suspense>
  );
}
