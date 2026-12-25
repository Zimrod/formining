import { SubmitListingForm } from "@/components/mining/submit-listing-form";
import { SiteHeader } from "@/components/site-header";

export default function SubmitListingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="submit-hero">
          <div className="page-shell">
            <p className="eyebrow"><span />Project intake</p>
            <h1>Bring a mining opportunity into sharper focus.</h1>
            <p>Structure the project, mandate and supporting evidence so the right information is ready for future review.</p>
          </div>
        </section>
        <section className="submission-section"><div className="page-shell"><SubmitListingForm /></div></section>
      </main>
      <footer className="site-footer" id="contact"><div className="page-shell footer-shell"><p><span>TerraScope</span> Mining investment intelligence.</p><a href="mailto:hello@terrascope.example">hello@terrascope.example</a><p>© 2026 TerraScope. Demonstration platform.</p></div></footer>
    </>
  );
}
