"use client";

import { useState } from "react";
import {
  agricultureCategories,
  commercialCategories,
  manufacturingCategories,
  miningCategories,
  type IndustryCategory,
} from "@/components/mining/definitions";
import { MineralIcon } from "@/components/mining/icons";

type Industry = "mining" | "agriculture" | "commercial" | "manufacturing";

const industries: { id: Industry; label: string }[] = [
  { id: "mining", label: "Mining" },
  { id: "agriculture", label: "Agriculture" },
  { id: "commercial", label: "Commercial" },
  { id: "manufacturing", label: "Manufacturing" },
];

const categoriesByIndustry: Record<Industry, IndustryCategory[]> = {
  mining: miningCategories,
  agriculture: agricultureCategories,
  commercial: commercialCategories,
  manufacturing: manufacturingCategories,
};

export function IndustryCategories() {
  const [industry, setIndustry] = useState<Industry>("mining");
  const categories = categoriesByIndustry[industry];

  return (
    <>
      <div className="industry-switch" role="group" aria-label="Choose an industry">
        {industries.map((option) => (
          <button
            key={option.id}
            className={industry === option.id ? "industry-tab industry-tab-active" : "industry-tab"}
            type="button"
            aria-pressed={industry === option.id}
            onClick={() => setIndustry(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="category-grid" aria-live="polite">
        {categories.map((category) => (
          <article className="category-card" key={category.slug}>
            <span className="category-icon">
              <MineralIcon type={category.icon} />
            </span>
            <span>
              <strong>{category.name}</strong>
              <small>{category.description}</small>
            </span>
          </article>
        ))}
      </div>
    </>
  );
}
