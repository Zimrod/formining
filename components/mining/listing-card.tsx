import Image from "next/image";
import Link from "next/link";
import type { MiningListing } from "./definitions";
import { ArrowIcon } from "./icons";

export function MiningListingCard({ listing }: { listing: MiningListing }) {
  return (
    <article className="listing-card">
      <div className="listing-image-wrap">
        <Image className="listing-image" src={listing.image} alt={listing.imageAlt} fill sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw" />
        <span className="listing-sample-label">{listing.status}</span>
      </div>
      <div className="listing-card-body">
        <div className="listing-card-head"><p className="listing-commodity">{listing.commodity}</p><span className="listing-stage">{listing.stage}</span></div>
        <h3>{listing.projectName}</h3>
        <p className="listing-location">{listing.location}, {listing.country}</p>
        <dl className="listing-facts"><div><dt>Mandate</dt><dd>{listing.opportunityType}</dd></div><div><dt>Capital</dt><dd>{listing.fundingRequirement ?? "To be defined"}</dd></div></dl>
        <Link className="text-link" href={`/listing-details/${listing.slug}`}>View illustrative details <ArrowIcon /></Link>
      </div>
    </article>
  );
}
