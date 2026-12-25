import Link from "next/link";
import { HeroPortfolio } from "@/components/mining/hero-portfolio";
import { miningCategories, miningSearchHref, sampleListings } from "@/components/mining/definitions";
import { MineralIcon } from "@/components/mining/icons";
import { MiningListingCard } from "@/components/mining/listing-card";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroPortfolio />
        <section className="category-section" aria-labelledby="category-heading">
          <div className="page-shell">
            <div className="section-heading category-heading"><div><p className="eyebrow eyebrow-dark"><span />Investment universe</p><h2 id="category-heading">Browse by category</h2></div><p>Start with the materials, mandates and project contexts that matter to your investment thesis.</p></div>
            <div className="category-grid">
              {miningCategories.map((category) => <Link key={category.slug} className="category-card" href={miningSearchHref({ mineral: category.slug })}><span className="category-icon"><MineralIcon type={category.icon} /></span><span><strong>{category.name}</strong><small>{category.description}</small></span><span className="category-arrow">↗</span></Link>)}
            </div>
          </div>
        </section>
        <section className="recent-section" id="recent-listings" aria-labelledby="recent-heading">
          <div className="page-shell">
            <div className="section-heading listing-heading"><div><p className="eyebrow eyebrow-dark"><span />Market watch</p><h2 id="recent-heading">Recent listings</h2></div><div><p className="sample-notice">Sample entries for interface demonstration only. They are not live investment opportunities and have not been verified.</p><Link className="button button-outline" href="/mining-landing">View all projects <span>↗</span></Link></div></div>
            <div className="listing-grid">{sampleListings.map((listing) => <MiningListingCard key={listing.slug} listing={listing} />)}</div>
          </div>
        </section>
      </main>
      <footer className="site-footer" id="contact"><div className="page-shell footer-shell"><p><span>TerraScope</span> Mining investment intelligence.</p><a href="mailto:hello@terrascope.example">hello@terrascope.example</a><p>© 2026 TerraScope. Demonstration platform.</p></div></footer>
    </>
  );
}
