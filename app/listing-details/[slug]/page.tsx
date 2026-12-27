import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  allListingDetails,
  ListingDetailsPage,
} from "@/components/listing-details-page";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allListingDetails.map(({ listing }) => ({ slug: listing.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = allListingDetails.find((item) => item.listing.slug === slug);

  return {
    title: project ? `${project.listing.projectName} | TerraScope` : "Project details | TerraScope",
    description: "Illustrative project profile and investment information.",
  };
}

async function ListingDetailsContent({ params }: PageProps) {
  const { slug } = await params;
  const project = allListingDetails.find((item) => item.listing.slug === slug);

  if (!project) notFound();

  return <ListingDetailsPage project={project} />;
}

export default function ListingDetailsRoute({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <main className="listing-detail-page">
          <div className="page-shell recent-loading">Loading project details…</div>
        </main>
      }
    >
      <ListingDetailsContent params={params} />
    </Suspense>
  );
}
