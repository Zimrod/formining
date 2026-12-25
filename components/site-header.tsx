"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { miningSearchHref, searchOptions } from "./mining/definitions";
import { ArrowIcon } from "./mining/icons";

type SearchFilters = { mineral: string; country: string; opportunity: string; stage: string; funding: string };

function SubmitListingLink() {
  return <Link className="button button-submit" href="/submit-listing">Submit listing <ArrowIcon /></Link>;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({ mineral: "", country: "", opportunity: "", stage: "", funding: "" });
  function submitSearch(event: FormEvent<HTMLFormElement>) { event.preventDefault(); window.location.assign(miningSearchHref(filters)); }

  return (
    <header className="site-header">
      <div className="page-shell nav-shell">
        <Link href="/" className="brand" aria-label="TerraScope Mining Intelligence home"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span><span>Terra<span>Scope</span></span></Link>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}><span className="sr-only">Toggle navigation</span><i /><i /></button>
        <nav id="primary-navigation" className={menuOpen ? "primary-nav primary-nav-open" : "primary-nav"} aria-label="Primary navigation">
          <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link><Link href="/mining-landing" onClick={() => setMenuOpen(false)}>Mining Projects</Link><a href="#about" onClick={() => setMenuOpen(false)}>About</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <div className="search-menu">
            <button className="search-trigger" type="button" aria-expanded={searchOpen} onClick={() => setSearchOpen(!searchOpen)}>Search listings <span>+</span></button>
            {searchOpen && <form className="search-panel" onSubmit={submitSearch}>
              <div className="search-panel-heading"><p>Opportunity discovery</p><button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search">×</button></div>
              <label>Mineral / commodity<select value={filters.mineral} onChange={(event) => setFilters({ ...filters, mineral: event.target.value })}><option value="">All commodities</option>{searchOptions.minerals.map((option) => <option key={option}>{option}</option>)}</select></label>
              <label>Country / location<select value={filters.country} onChange={(event) => setFilters({ ...filters, country: event.target.value })}><option value="">All locations</option>{searchOptions.countries.map((option) => <option key={option}>{option}</option>)}</select></label>
              <label>Opportunity type<select value={filters.opportunity} onChange={(event) => setFilters({ ...filters, opportunity: event.target.value })}><option value="">All opportunity types</option>{searchOptions.opportunityTypes.map((option) => <option key={option}>{option}</option>)}</select></label>
              <label>Project stage<select value={filters.stage} onChange={(event) => setFilters({ ...filters, stage: event.target.value })}><option value="">All stages</option>{searchOptions.stages.map((option) => <option key={option}>{option}</option>)}</select></label>
              <label>Funding requirement<select value={filters.funding} onChange={(event) => setFilters({ ...filters, funding: event.target.value })}><option value="">All requirements</option>{searchOptions.fundingRequirements.map((option) => <option key={option}>{option}</option>)}</select></label>
              <button className="button button-primary search-submit" type="submit">Search opportunities <ArrowIcon /></button>
            </form>}
          </div>
          <div className="nav-mobile-actions"><SubmitListingLink /><div className="auth-links"><Link href="/login">Log in</Link><Link href="/register">Register</Link></div></div>
        </nav>
        <div className="nav-actions"><SubmitListingLink /><div className="auth-links"><Link href="/login">Log in</Link><Link href="/register">Register</Link></div></div>
      </div>
    </header>
  );
}
