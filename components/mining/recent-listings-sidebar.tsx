import Image from "next/image";
import Link from "next/link";
import { sampleListings } from "./definitions";

export function RecentListingsSidebar() {
  return (
    <aside className="recent-sidebar" aria-labelledby="recent-sidebar-heading">
      <p className="eyebrow eyebrow-dark"><span />Market watch</p><h2 id="recent-sidebar-heading">Recent sample listings</h2>
      <div className="sidebar-listings">
        {sampleListings.slice(0, 3).map((listing) => <Link key={listing.slug} className="sidebar-listing" href={`/listing-details/${listing.slug}`}>
          <Image src={listing.image} alt="" width={88} height={76} sizes="88px" />
          <span><small>{listing.commodity} · {listing.stage}</small><strong>{listing.projectName}</strong><em>{listing.country}</em></span>
        </Link>)}
      </div>
      <p className="sidebar-disclaimer">Sample data only—not a verified project register.</p>
    </aside>
  );
}
