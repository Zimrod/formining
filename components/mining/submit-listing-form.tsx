"use client";

import { FormEvent, useRef, useState } from "react";
import {
  agricultureCategories,
  commercialCategories,
  manufacturingCategories,
  miningCategories,
  searchOptions,
  type IndustryCategory,
} from "./definitions";
import { ArrowIcon } from "./icons";

type UploadKind = "documents" | "images";
type Industry = "mining" | "agriculture" | "commercial" | "manufacturing";

const stages = [
  ["01", "Project"],
  ["02", "Mandate"],
  ["03", "Evidence"],
] as const;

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

const categoryLabels: Record<Industry, string> = {
  mining: "Primary commodity",
  agriculture: "Agriculture category",
  commercial: "Commercial category",
  manufacturing: "Manufacturing category",
};

const projectSummaryPlaceholders: Record<Industry, string> = {
  mining: "Describe the asset, current status, resource case and near-term development objective.",
  agriculture: "Describe the operation, land or production base, infrastructure and near-term growth plan.",
  commercial: "Describe the site or service, current status, customers and near-term development plan.",
  manufacturing: "Describe the product, production capacity, facilities and near-term expansion plan.",
};

export function SubmitListingForm() {
  const [industry, setIndustry] = useState<Industry>("mining");
  const [activeSection, setActiveSection] = useState(0);
  const [selectedFiles, setSelectedFiles] = useState<Record<UploadKind, string[]>>({ documents: [], images: [] });
  const [submissionNotice, setSubmissionNotice] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const categories = categoriesByIndustry[industry];

  function selectIndustry(nextIndustry: Industry) {
    setIndustry(nextIndustry);
    setActiveSection(0);
    setSubmissionNotice(false);
  }

  function selectFiles(kind: UploadKind, files: FileList | null) {
    setSelectedFiles((current) => ({ ...current, [kind]: Array.from(files ?? []).map((file) => file.name) }));
  }

  function validateSection(index: number) {
    const panel = formRef.current?.querySelector<HTMLElement>(`[data-submission-step="${index}"]`);
    const invalidField = panel?.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(":invalid");
    if (!invalidField) return true;
    invalidField.reportValidity();
    invalidField.focus();
    return false;
  }

  function continueToNextSection() {
    if (!validateSection(activeSection)) return;
    setActiveSection((current) => Math.min(stages.length - 1, current + 1));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const panels = Array.from(formRef.current?.querySelectorAll<HTMLElement>(".submission-panel") ?? []);
    const firstInvalidIndex = panels.findIndex((panel) => panel.querySelector(":invalid"));

    if (firstInvalidIndex !== -1) {
      const invalidField = panels[firstInvalidIndex]?.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(":invalid");
      setActiveSection(firstInvalidIndex);
      window.requestAnimationFrame(() => {
        invalidField?.focus();
        invalidField?.reportValidity();
      });
      return;
    }

    setSubmissionNotice(true);
  }

  return (
    <div className="submission-intake">
      <div className="submission-industry-picker">
        <div>
          <p className="submission-industry-label">Choose project industry</p>
          <span>The intake fields will adapt to the selected industry.</span>
        </div>
        <div className="industry-switch" role="group" aria-label="Choose project industry">
          {industries.map((option) => (
            <button
              key={option.id}
              className={industry === option.id ? "industry-tab industry-tab-active" : "industry-tab"}
              type="button"
              aria-pressed={industry === option.id}
              onClick={() => selectIndustry(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="submission-layout">
        <aside className="submission-intro">
          <p className="eyebrow eyebrow-dark"><span />Opportunity intake</p>
          <h2>Present a project with the context serious capital needs.</h2>
          <p>Start with the project case, then add the mandate and supporting evidence. Your entry remains in this browser until the Supabase submission workflow is connected.</p>
          <ol className="submission-steps" aria-label="Listing preparation steps">
            {stages.map(([number, label], index) => (
              <li className={index === activeSection ? "submission-step-active" : ""} key={number}>
                <button
                  type="button"
                  aria-current={index === activeSection ? "step" : undefined}
                  onClick={() => setActiveSection(index)}
                >
                  <span>{number}</span>{label}
                </button>
              </li>
            ))}
          </ol>
          <div className="submission-support">
            <strong>For project owners and advisers</strong>
            <p>Use a clear mandate, factual project information and source documents. Publication and verification are not available in this preview.</p>
          </div>
        </aside>

        <form className="submission-form" ref={formRef} noValidate onSubmit={handleSubmit}>
          <input type="hidden" name="industry" value={industry} />
          <section
            className={activeSection === 0 ? "submission-panel submission-panel-active" : "submission-panel"}
            data-submission-step="0"
            aria-labelledby="project-details-title"
          >
            <div className="submission-panel-heading">
              <p>01 / Project profile</p>
              <h3 id="project-details-title">Establish the opportunity.</h3>
              <span>Required fields are marked with an asterisk.</span>
            </div>
            <div className="form-grid">
              <label className="input-field input-field-wide">
                Project name <sup>*</sup>
                <input name="projectName" required placeholder="e.g. Mavhunga Project" />
              </label>
              <label className="input-field">
                {categoryLabels[industry]} <sup>*</sup>
                <select key={industry} name="category" required defaultValue="">
                  <option value="" disabled>Select category</option>
                  {categories.map((item) => <option key={item.slug} value={item.name}>{item.name}</option>)}
                </select>
              </label>
              <label className="input-field">
                Project stage <sup>*</sup>
                <select name="stage" required defaultValue="">
                  <option value="" disabled>Select stage</option>
                  {searchOptions.stages.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="input-field">
                Country <sup>*</sup>
                <select name="country" required defaultValue="">
                  <option value="" disabled>Select country</option>
                  {searchOptions.countries.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="input-field">
                Province, region or district
                <input name="location" placeholder="e.g. Masvingo Province" />
              </label>
              <label className="input-field input-field-wide">
                Project summary <sup>*</sup>
                <textarea name="summary" required rows={5} placeholder={projectSummaryPlaceholders[industry]} />
              </label>
            </div>
          </section>

          <section
            className={activeSection === 1 ? "submission-panel submission-panel-active" : "submission-panel"}
            data-submission-step="1"
            aria-labelledby="mandate-title"
          >
            <div className="submission-panel-heading">
              <p>02 / Transaction mandate</p>
              <h3 id="mandate-title">Frame the capital requirement.</h3>
              <span>Investors need to understand what is being offered and why now.</span>
            </div>
            <div className="form-grid">
              <label className="input-field input-field-wide">
                Opportunity type <sup>*</sup>
                <select name="opportunityType" required defaultValue="">
                  <option value="" disabled>Select opportunity type</option>
                  {searchOptions.opportunityTypes.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="input-field">
                Indicative funding requirement
                <select name="fundingRequirement" defaultValue="">
                  <option value="">Select range</option>
                  {searchOptions.fundingRequirements.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="input-field">
                Currency
                <select name="currency" defaultValue="USD"><option>USD</option><option>ZAR</option><option>GBP</option><option>Other</option></select>
              </label>
              <label className="input-field input-field-wide">
                Use of funds / transaction rationale <sup>*</sup>
                <textarea name="useOfFunds" required rows={4} placeholder="Outline the capital purpose, proposed transaction structure and milestones it will unlock." />
              </label>
              <label className="input-field input-field-wide">
                Key investment highlights
                <textarea name="highlights" rows={4} placeholder="Add material facts such as customers, infrastructure, permits, operating history or strategic positioning." />
              </label>
            </div>
          </section>

          <section
            className={activeSection === 2 ? "submission-panel submission-panel-active" : "submission-panel"}
            data-submission-step="2"
            aria-labelledby="evidence-title"
          >
            <div className="submission-panel-heading">
              <p>03 / Supporting evidence</p>
              <h3 id="evidence-title">Prepare the review pack.</h3>
              <span>Files are selected locally only and are not uploaded in this preview.</span>
            </div>
            <div className="upload-grid">
              <label className="upload-zone">
                <input type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx" onChange={(event) => selectFiles("documents", event.target.files)} />
                <span className="upload-mark" aria-hidden="true">+</span>
                <strong>Project documents</strong>
                <small>Information memoranda, technical reports, permits or financial models. PDF, DOCX, XLSX.</small>
              </label>
              <label className="upload-zone">
                <input type="file" multiple accept="image/png,image/jpeg,image/webp" onChange={(event) => selectFiles("images", event.target.files)} />
                <span className="upload-mark" aria-hidden="true">+</span>
                <strong>Project imagery</strong>
                <small>Site, facilities and project imagery. PNG, JPG or WebP.</small>
              </label>
            </div>
            {(selectedFiles.documents.length > 0 || selectedFiles.images.length > 0) && (
              <div className="selected-files" aria-live="polite">
                {selectedFiles.documents.length > 0 && <p><strong>Documents:</strong> {selectedFiles.documents.join(", ")}</p>}
                {selectedFiles.images.length > 0 && <p><strong>Images:</strong> {selectedFiles.images.join(", ")}</p>}
              </div>
            )}
            <label className="consent-field">
              <input type="checkbox" name="consent" required />
              <span>I confirm that I am authorised to provide this project information and supporting material.</span>
            </label>
          </section>

          <div className="submission-actions">
            <button
              className="button button-outline"
              type="button"
              onClick={() => setActiveSection((current) => Math.max(0, current - 1))}
              disabled={activeSection === 0}
            >
              Back
            </button>
            {activeSection < stages.length - 1
              ? <button className="button button-primary" type="button" onClick={continueToNextSection}>Continue <ArrowIcon /></button>
              : <button className="button button-primary" type="submit">Prepare submission <ArrowIcon /></button>}
          </div>
          {submissionNotice && (
            <p className="submission-alert" role="status">
              This page is ready for Supabase integration, but submissions and uploads are not stored yet. No project has been sent.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
