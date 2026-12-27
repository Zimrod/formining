"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  agricultureCategories,
  commercialCategories,
  manufacturingCategories,
  miningCategories,
  miningSearchHref,
  searchOptions,
  toFilterSlug,
} from "./mining/definitions";
import { ArrowIcon } from "./mining/icons";

type Industry = "mining" | "agriculture" | "commercial" | "manufacturing";
type SearchFilters = {
  category: string;
  country: string;
  opportunity: string;
  stage: string;
  funding: string;
};

const industries: { id: Industry; label: string }[] = [
  { id: "mining", label: "Mining" },
  { id: "agriculture", label: "Agriculture" },
  { id: "commercial", label: "Commercial" },
  { id: "manufacturing", label: "Manufacturing" },
];

const categoriesByIndustry = {
  mining: miningCategories,
  agriculture: agricultureCategories,
  commercial: commercialCategories,
  manufacturing: manufacturingCategories,
};

const categoryLabels: Record<Industry, string> = {
  mining: "Mineral / commodity",
  agriculture: "Agriculture category",
  commercial: "Commercial category",
  manufacturing: "Manufacturing category",
};

function SubmitListingLink() {
  return (
    <Link className="button button-submit" href="/submit-listing">
      Submit listing <ArrowIcon />
    </Link>
  );
}

export function SiteHeader() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [industry, setIndustry] = useState<Industry>("mining");
  const [filters, setFilters] = useState<SearchFilters>({
    category: "",
    country: "",
    opportunity: "",
    stage: "",
    funding: "",
  });

  function setFilter(key: keyof SearchFilters, value: string) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (industry === "mining") {
      router.push(
        miningSearchHref({
          mineral: filters.category,
          country: filters.country,
          opportunity: filters.opportunity,
          stage: filters.stage,
          funding: filters.funding,
        })
      );
      return;
    }

    const params = new URLSearchParams({ industry });
    if (filters.category) params.set("category", toFilterSlug(filters.category));
    if (filters.country) params.set("country", toFilterSlug(filters.country));
    if (filters.opportunity) params.set("opportunity", toFilterSlug(filters.opportunity));
    if (filters.stage) params.set("stage", toFilterSlug(filters.stage));
    if (filters.funding) params.set("funding", toFilterSlug(filters.funding));

    router.push(`/?${params.toString()}#${industry}-listings`);
  }

  const categories = categoriesByIndustry[industry];

  return (
    <header className="site-header">
      <div className="page-shell nav-shell">
        <Link href="/" className="brand" aria-label="TerraScope investment intelligence home">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>Terra<span>Scope</span></span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="sr-only">Toggle navigation</span><i /><i />
        </button>
        <nav
          id="primary-navigation"
          className={menuOpen ? "primary-nav primary-nav-open" : "primary-nav"}
          aria-label="Primary navigation"
        >
          <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <details className="nav-industries">
            <summary>Industries <span aria-hidden="true">⌄</span></summary>
            <div className="nav-industry-dropdown" aria-label="Industry project pages">
              <Link href="/mining-landing" onClick={() => setMenuOpen(false)}>Mining</Link>
              <Link href="/agriculture-landing" onClick={() => setMenuOpen(false)}>Agriculture</Link>
              <Link href="/commercial-landing" onClick={() => setMenuOpen(false)}>Commercial</Link>
              <Link href="/manufacturing-landing" onClick={() => setMenuOpen(false)}>Manufacturing</Link>
            </div>
          </details>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <div className="search-menu">
            <button
              className="search-trigger"
              type="button"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen(!searchOpen)}
            >
              Search listings <span>{searchOpen ? "−" : "+"}</span>
            </button>
            {searchOpen && (
              <form className="search-panel" onSubmit={submitSearch}>
                <div className="search-panel-heading">
                  <div>
                    <p>Opportunity discovery</p>
                    <small>Choose an industry, then refine your search.</small>
                  </div>
                  <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search">×</button>
                </div>
                <div className="search-industry-tabs" role="group" aria-label="Filter by industry">
                  {industries.map((option) => (
                    <button
                      key={option.id}
                      className={industry === option.id ? "search-industry-tab search-industry-tab-active" : "search-industry-tab"}
                      type="button"
                      aria-pressed={industry === option.id}
                      onClick={() => {
                        setIndustry(option.id);
                        setFilter("category", "");
                      }}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
                <label>
                  {categoryLabels[industry]}
                  <select value={filters.category} onChange={(event) => setFilter("category", event.target.value)}>
                    <option value="">All categories</option>
                    {categories.map((category) => <option key={category.slug} value={category.name}>{category.name}</option>)}
                  </select>
                </label>
                <label>
                  Country / location
                  <select value={filters.country} onChange={(event) => setFilter("country", event.target.value)}>
                    <option value="">All locations</option>
                    {searchOptions.countries.map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <label>
                  Opportunity type
                  <select value={filters.opportunity} onChange={(event) => setFilter("opportunity", event.target.value)}>
                    <option value="">All opportunity types</option>
                    {searchOptions.opportunityTypes.map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <label>
                  Project stage
                  <select value={filters.stage} onChange={(event) => setFilter("stage", event.target.value)}>
                    <option value="">All stages</option>
                    {searchOptions.stages.map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <label>
                  Funding requirement
                  <select value={filters.funding} onChange={(event) => setFilter("funding", event.target.value)}>
                    <option value="">All requirements</option>
                    {searchOptions.fundingRequirements.map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <button className="button button-primary search-submit" type="submit">
                  Search {industry} projects <ArrowIcon />
                </button>
              </form>
            )}
          </div>
          <div className="nav-mobile-actions">
            <SubmitListingLink />
            <div className="auth-links"><Link href="/login">Log in</Link><Link href="/register">Register</Link></div>
          </div>
        </nav>
        <div className="nav-actions">
          <SubmitListingLink />
          <div className="auth-links"><Link href="/login">Log in</Link><Link href="/register">Register</Link></div>
        </div>
      </div>
    </header>
  );
}
