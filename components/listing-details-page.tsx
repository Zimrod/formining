import Image from "next/image";
import Link from "next/link";
import {
  agricultureSampleListings,
  commercialSampleListings,
  manufacturingSampleListings,
  sampleListings,
  type MiningListing,
} from "@/components/mining/definitions";
import { SiteHeader } from "@/components/site-header";
import { ListingInquiryForm } from "@/components/listing-inquiry-form";
import { ArrowIcon } from "@/components/mining/icons";

export type ListingDetailRecord = {
  listing: MiningListing;
  industry: "Mining" | "Agriculture" | "Commercial" | "Manufacturing";
  industryId: "mining" | "agriculture" | "commercial" | "manufacturing";
};

export const allListingDetails: ListingDetailRecord[] = [
  ...sampleListings.map((listing) => ({ listing, industry: "Mining" as const, industryId: "mining" as const })),
  ...agricultureSampleListings.map((listing) => ({ listing, industry: "Agriculture" as const, industryId: "agriculture" as const })),
  ...commercialSampleListings.map((listing) => ({ listing, industry: "Commercial" as const, industryId: "commercial" as const })),
  ...manufacturingSampleListings.map((listing) => ({ listing, industry: "Manufacturing" as const, industryId: "manufacturing" as const })),
];

export function ListingDetailsPage({ project }: { project: ListingDetailRecord }) {
  const { listing, industry, industryId } = project;

  return (
    <>
      <SiteHeader />
      <main className="listing-detail-page">
        <div className="page-shell">
          <nav className="detail-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/#${industryId}-listings`}>{industry}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{listing.projectName}</span>
          </nav>

          <header className="detail-heading">
            <div>
              <div className="detail-kickers">
                <span className="detail-industry-tag">{industry}</span>
                <span className="detail-status-tag">{listing.status}</span>
              </div>
              <h1>{listing.projectName}</h1>
              <p className="detail-location">{listing.location}, {listing.country}</p>
            </div>
            <Link className="detail-back-link" href={`/#${industryId}-listings`}>
              Back to {industry.toLowerCase()} listings <ArrowIcon direction="left" />
            </Link>
          </header>

          <div className="detail-layout">
            <div className="detail-main">
              <figure className="detail-gallery">
                <Image
                  src={listing.image}
                  alt={listing.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 850px) 100vw, 70vw"
                />
                <figcaption>Illustrative project image</figcaption>
              </figure>

              <section className="detail-section" aria-labelledby="detail-overview-heading">
                <p className="detail-section-kicker">Project overview</p>
                <h2 id="detail-overview-heading">About this opportunity</h2>
                <p>
                  This is a sample {industry.toLowerCase()} listing for demonstrating the project information layout.
                  Project-specific documentation, operating data and investment terms have not been provided or verified.
                </p>
              </section>

              <section className="detail-section" aria-labelledby="detail-facts-heading">
                <p className="detail-section-kicker">Investment profile</p>
                <h2 id="detail-facts-heading">Project details</h2>
                <dl className="detail-facts">
                  <div><dt>Industry</dt><dd>{industry}</dd></div>
                  <div><dt>Category</dt><dd>{listing.commodity}</dd></div>
                  <div><dt>Project stage</dt><dd>{listing.stage}</dd></div>
                  <div><dt>Opportunity type</dt><dd>{listing.opportunityType}</dd></div>
                  <div><dt>Indicative funding</dt><dd>{listing.fundingRequirement ?? "Not provided"}</dd></div>
                  <div><dt>Location</dt><dd>{listing.location}, {listing.country}</dd></div>
                </dl>
              </section>

              <section className="detail-section detail-disclaimer" aria-label="Important information">
                <strong>Demonstration listing only</strong>
                <p>
                  This page is for interface demonstration. It is not a live investment offer, and no project information
                  or supporting documents have been verified.
                </p>
              </section>
            </div>

            <aside className="detail-sidebar">
              <div className="detail-inquiry-card">
                <p className="detail-section-kicker">Project enquiry</p>
                <h2>Interested in this opportunity?</h2>
                <p className="detail-inquiry-intro">
                  Send a request for information about {listing.projectName}.
                </p>
                <ListingInquiryForm projectName={listing.projectName} />
              </div>
            </aside>
          </div>
        </div>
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
