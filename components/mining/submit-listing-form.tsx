"use client";

import { FormEvent, useState } from "react";
import { searchOptions } from "./definitions";
import { ArrowIcon } from "./icons";

type UploadKind = "documents" | "images";

const stages = [
  ["01", "Project"],
  ["02", "Mandate"],
  ["03", "Evidence"],
] as const;

export function SubmitListingForm() {
  const [activeSection, setActiveSection] = useState(0);
  const [selectedFiles, setSelectedFiles] = useState<Record<UploadKind, string[]>>({ documents: [], images: [] });
  const [submissionNotice, setSubmissionNotice] = useState(false);

  function selectFiles(kind: UploadKind, files: FileList | null) {
    setSelectedFiles((current) => ({ ...current, [kind]: Array.from(files ?? []).map((file) => file.name) }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionNotice(true);
  }

  return (
    <div className="submission-layout">
      <aside className="submission-intro">
        <p className="eyebrow eyebrow-dark"><span />Opportunity intake</p>
        <h2>Present a project with the context serious capital needs.</h2>
        <p>Start with the investment case, then add the documents a reviewer will expect. Your entry remains in this browser until the Supabase submission workflow is connected.</p>
        <ol className="submission-steps" aria-label="Listing preparation steps">
          {stages.map(([number, label], index) => (
            <li className={index === activeSection ? "submission-step-active" : ""} key={number}>
              <button type="button" onClick={() => setActiveSection(index)}><span>{number}</span>{label}</button>
            </li>
          ))}
        </ol>
        <div className="submission-support">
          <strong>For project owners and advisers</strong>
          <p>Use a clear mandate, factual project information and source documents. Publication and verification are not available in this preview.</p>
        </div>
      </aside>

      <form className="submission-form" onSubmit={handleSubmit}>
        <section className={activeSection === 0 ? "submission-panel submission-panel-active" : "submission-panel"} aria-labelledby="project-details-title">
          <div className="submission-panel-heading"><p>01 / Project profile</p><h3 id="project-details-title">Establish the opportunity.</h3><span>Required fields are marked with an asterisk.</span></div>
          <div className="form-grid">
            <label className="input-field input-field-wide">Project name <sup>*</sup><input name="projectName" required placeholder="e.g. Mavhunga Lithium Project" /></label>
            <label className="input-field">Primary commodity <sup>*</sup><select name="commodity" required defaultValue=""><option value="" disabled>Select commodity</option>{searchOptions.minerals.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="input-field">Project stage <sup>*</sup><select name="stage" required defaultValue=""><option value="" disabled>Select stage</option>{searchOptions.stages.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="input-field">Country <sup>*</sup><select name="country" required defaultValue=""><option value="" disabled>Select country</option>{searchOptions.countries.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="input-field">Province, region or district <input name="location" placeholder="e.g. Masvingo Province" /></label>
            <label className="input-field input-field-wide">Project summary <sup>*</sup><textarea name="summary" required rows={5} placeholder="Describe the asset, its current status, the resource case and the near-term development objective." /></label>
          </div>
        </section>

        <section className={activeSection === 1 ? "submission-panel submission-panel-active" : "submission-panel"} aria-labelledby="mandate-title">
          <div className="submission-panel-heading"><p>02 / Transaction mandate</p><h3 id="mandate-title">Frame the capital requirement.</h3><span>Investors need to understand what is being offered and why now.</span></div>
          <div className="form-grid">
            <label className="input-field input-field-wide">Opportunity type <sup>*</sup><select name="opportunityType" required defaultValue=""><option value="" disabled>Select opportunity type</option>{searchOptions.opportunityTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="input-field">Indicative funding requirement <select name="fundingRequirement" defaultValue=""><option value="">Select range</option>{searchOptions.fundingRequirements.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="input-field">Currency <select name="currency" defaultValue="USD"><option>USD</option><option>ZAR</option><option>GBP</option><option>Other</option></select></label>
            <label className="input-field input-field-wide">Use of funds / transaction rationale <sup>*</sup><textarea name="useOfFunds" required rows={4} placeholder="Outline the capital purpose, proposed transaction structure and milestones it will unlock." /></label>
            <label className="input-field input-field-wide">Key investment highlights <textarea name="highlights" rows={4} placeholder="Add material facts such as mineralisation, infrastructure, licences, operating history or strategic positioning." /></label>
          </div>
        </section>

        <section className={activeSection === 2 ? "submission-panel submission-panel-active" : "submission-panel"} aria-labelledby="evidence-title">
          <div className="submission-panel-heading"><p>03 / Supporting evidence</p><h3 id="evidence-title">Prepare the review pack.</h3><span>Files are selected locally only and are not uploaded in this preview.</span></div>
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
              <small>Site, infrastructure and geological imagery. PNG, JPG or WebP.</small>
            </label>
          </div>
          {(selectedFiles.documents.length > 0 || selectedFiles.images.length > 0) && <div className="selected-files" aria-live="polite">
            {selectedFiles.documents.length > 0 && <p><strong>Documents:</strong> {selectedFiles.documents.join(", ")}</p>}
            {selectedFiles.images.length > 0 && <p><strong>Images:</strong> {selectedFiles.images.join(", ")}</p>}
          </div>}
          <label className="consent-field"><input type="checkbox" name="consent" required /> <span>I confirm that I am authorised to provide this project information and supporting material.</span></label>
        </section>

        <div className="submission-actions">
          <button className="button button-outline" type="button" onClick={() => setActiveSection(Math.max(0, activeSection - 1))} disabled={activeSection === 0}>Back</button>
          {activeSection < stages.length - 1 ? <button className="button button-primary" type="button" onClick={() => setActiveSection(activeSection + 1)}>Continue <ArrowIcon /></button> : <button className="button button-primary" type="submit">Prepare submission <ArrowIcon /></button>}
        </div>
        {submissionNotice && <p className="submission-alert" role="status">This page is ready for Supabase integration, but submissions and uploads are not stored yet. No project has been sent.</p>}
      </form>
    </div>
  );
}
