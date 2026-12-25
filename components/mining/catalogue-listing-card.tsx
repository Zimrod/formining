// components/mining/catalogue-listing-card.tsx
import Image from "next/image";
import Link from "next/link";
import type { MiningListing } from "./definitions";
import { ArrowIcon } from "./icons";

export function CatalogueListingCard({
  listing,
}: {
  listing: MiningListing;
}) {
  return (
    <article className="catalogue-listing-card">
      <div className="catalogue-listing-image">
        <Image
          src={listing.image}
          alt={listing.imageAlt}
          fill
          sizes="(max-width: 560px) 100vw, 35vw"
        />
        <span className="listing-sample-label">
          {listing.status}
        </span>
      </div>

      <div className="catalogue-listing-body">
        <div className="listing-card-head">
          <p className="listing-commodity">{listing.commodity}</p>
          <span className="listing-stage">{listing.stage}</span>
        </div>

        <h3>{listing.projectName}</h3>

        <p className="listing-location">
          {listing.location}, {listing.country}
        </p>

        <dl className="listing-facts">
          <div>
            <dt>Mandate</dt>
            <dd>{listing.opportunityType}</dd>
          </div>

          <div>
            <dt>Capital</dt>
            <dd>{listing.fundingRequirement ?? "To be defined"}</dd>
          </div>
        </dl>

        <Link
          className="text-link"
          href={`/listing-details/${listing.slug}`}
        >
          View illustrative details <ArrowIcon />
        </Link>
      </div>
    </article>
  );
}
