import { sampleListings } from "@/components/mining/definitions";
import { ListingDetailsPage } from "@/components/listing-details-page";

export default function ListingDetailsIndexPage() {
  return (
    <ListingDetailsPage
      project={{
        listing: sampleListings[0],
        industry: "Mining",
        industryId: "mining",
      }}
    />
  );
}
