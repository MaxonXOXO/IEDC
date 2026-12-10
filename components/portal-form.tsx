"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Mail, Plus, RotateCcw } from "lucide-react";
import { branches, years, type Problem } from "@/data/site";

const STORAGE_KEY = "iedc-idea-draft-v1";

type Values = Record<string, string>;

type SavedDraft = {
  code: string;
  savedAt: string;
  values: Values;
  problemId?: string;
};

type Props = {
  idea?: string;
  problem?: Problem | null;
};

const supportOptions = [
  { name: "support_mentor", label: "Mentorship" },
  { name: "support_print", label: "3D printing / prototyping" },
  { name: "support_ip", label: "IP and patent guidance" },
  { name: "support_lab", label: "Lab or workshop access" },
];

function buildInitialValues(idea?: string): Values {
  return {
    group: "",
    m1_name: "",
    m1_branch: "",
    m1_year: "",
    m1_email: "",
    m1_phone: "",
    m2_name: "",
    m2_branch: "",
    m2_year: "",
    m2_email: "",
    m2_phone: "",
    m3_name: "",
    m3_branch: "",
    m3_year: "",
    m3_email: "",
    m3_phone: "",
    idea_title: idea ?? "",
    idea_description: "",
    progress: "",
    support_mentor: "",
    support_print: "",
    support_ip: "",
    support_lab: "",
    consent: "",
  };
}

function makeCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let index = 0; index < bytes.length; index += 1) {
      bytes[index] = Math.floor(Math.random() * 256);
    }
  }
  const body = Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join("");
  return `IEDC-${body}`;
}

function formatSaved(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function PortalForm({ idea, problem }: Props) {
  const initial = buildInitialValues(idea);
  const [values, setValues] = useState<Values>(initial);
  const [tagged, setTagged] = useState<Problem | null>(problem ?? null);
  const [draft, setDraft] = useState<SavedDraft | null>(null);
  const [restoreAvailable, setRestoreAvailable] = useState(false);
  const [status, setStatus] = useState<{ tone: "idle" | "saved" | "error"; message: string }>({
    tone: "idle",
    message: "",
  });
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as SavedDraft;
      if (!parsed?.values) return;
      setDraft(parsed);
      setRestoreAvailable(true);
    } catch {
      // A blocked or full storage area should not stop the form from working.
    }
  }, []);

  function update(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const target = event.target;
    const isCheckbox = target instanceof HTMLInputElement && target.type === "checkbox";
    const value = isCheckbox ? (target.checked ? "yes" : "") : target.value;
    setValues((previous) => ({ ...previous, [target.name]: value }));
    if (status.tone !== "idle") setStatus({ tone: "idle", message: "" });
  }

  function restore() {
    if (!draft) return;
    setValues((previous) => ({ ...previous, ...draft.values }));
    if (draft.problemId) {
      // The saved draft keeps the tagged problem id; the page may not have it in the URL.
      // The readable title is stored in the values so the banner can stay honest.
      const savedTitle = draft.values.problem_title;
      if (savedTitle) {
        setTagged({
          id: draft.problemId,
          title: savedTitle,
          category: draft.values.problem_category ?? "Saved problem",
          theme: "",
          description: "",
        });
      }
    }
    setRestoreAvailable(false);
    setStatus({ tone: "saved", message: "Draft restored from this device." });
  }

  function validate() {
    const form = formRef.current;
    if (!form) return false;
    return form.reportValidity();
  }

  function collect() {
    const selected = supportOptions
      .filter((option) => values[option.name] === "yes")
      .map((option) => option.label);
    return { selected, summary: selected.length ? selected.join(", ") : "None selected" };
  }

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    const savedValues: Values = {
      ...values,
      consent: "yes",
    };
    delete savedValues.problem_title;
    delete savedValues.problem_category;

    if (tagged) {
      savedValues.problem_title = tagged.title;
      savedValues.problem_category = tagged.category;
    }

    const next: SavedDraft = {
      code: draft?.code ?? makeCode(),
      savedAt: new Date().toISOString(),
      values: savedValues,
      problemId: tagged?.id,
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setDraft(next);
      setRestoreAvailable(false);
      setStatus({
        tone: "saved",
        message: `Draft saved on this device. Your local draft code is ${next.code}.`,
      });
    } catch {
      setStatus({
        tone: "error",
        message:
          "The browser could not save this draft. Use “Email this draft” to send it to the team instead.",
      });
    }
  }

  function emailDraft() {
    if (!validate()) return;
    const { summary } = collect();
    const code = draft?.code ?? "Not saved yet";
    const lines = [
      `Big Idea Portal draft — ${code}`,
      "",
      `Group name: ${values.group || "—"}`,
      `Idea title: ${values.idea_title || "—"}`,
      `Tagged problem: ${tagged?.title ?? "Own problem"}`,
      "",
      "Problem and description:",
      values.idea_description || "—",
      "",
      "Current progress and insights:",
      values.progress || "—",
      "",
      "Team:",
      `1. ${values.m1_name || "—"} · ${values.m1_branch || "—"} · ${values.m1_year || "—"} · ${values.m1_email || "—"} · ${values.m1_phone || "—"}`,
      `2. ${values.m2_name || "—"} · ${values.m2_branch || "—"} · ${values.m2_year || "—"} · ${values.m2_email || "—"} · ${values.m2_phone || "—"}`,
    ];

    if (values.m3_name) {
      lines.push(
        `3. ${values.m3_name} · ${values.m3_branch || "—"} · ${values.m3_year || "—"} · ${values.m3_email || "—"} · ${values.m3_phone || "—"}`,
      );
    }

    lines.push("", `Support requested: ${summary}`, "", "Sent from the IEDC@SAINTGITS portal preview.");

    const subject = `Big Idea Portal draft — ${values.idea_title || values.group || "New idea"}`;
    window.location.href = `mailto:iedc@saintgits.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      lines.join("\n"),
    )}`;
    setStatus({
      tone: "saved",
      message: "Your email app should now hold the draft. Send it to the IEDC team to finish the submission.",
    });
  }

  return (
    <form className="portal-form" ref={formRef} onSubmit={save}>
      <div className="portal-form__head">
        <h2>Submit a group idea</h2>
        <p>
          Two or three Saintgits students. One idea per form. Save a draft now,
          or email it to the team.
        </p>
      </div>

      {restoreAvailable && draft ? (
        <div className="portal-draft-found">
          <p>
            A draft is saved on this device from {formatSaved(draft.savedAt)}.
          </p>
          <button type="button" onClick={restore}>
            <RotateCcw aria-hidden="true" size={14} />
            Restore draft
          </button>
        </div>
      ) : null}

      {tagged ? (
        <div className="portal-tagged">
          <div>
            <span className="portal-tagged__label">Tagged problem statement</span>
            <strong>{tagged.title}</strong>
          </div>
          <button
            type="button"
            className="portal-tagged__clear"
            onClick={() => setTagged(null)}
          >
            Clear
          </button>
        </div>
      ) : null}

      <div className="portal-section">
        <div className="portal-section__head">
          <span className="portal-step">01</span>
          <h3>The group</h3>
          <p>2–3 members</p>
        </div>
        <div className="portal-field">
          <label htmlFor="group">Group name</label>
          <input
            id="group"
            name="group"
            type="text"
            value={values.group}
            onChange={update}
            placeholder="e.g. The Kuttanad Unit"
            required
          />
        </div>

        <div className="portal-member">
          <div className="portal-member__head">
            <h4>Member 1</h4>
            <span>Team lead</span>
          </div>
          <div className="portal-grid-3">
            <div className="portal-field">
              <label htmlFor="m1_name">Full name</label>
              <input
                id="m1_name"
                name="m1_name"
                type="text"
                autoComplete="name"
                value={values.m1_name}
                onChange={update}
                required
              />
            </div>
            <div className="portal-field">
              <label htmlFor="m1_branch">Branch</label>
              <select id="m1_branch" name="m1_branch" value={values.m1_branch} onChange={update} required>
                <option value="">Choose</option>
                {branches.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
            </div>
            <div className="portal-field">
              <label htmlFor="m1_year">Year</label>
              <select id="m1_year" name="m1_year" value={values.m1_year} onChange={update} required>
                <option value="">Choose</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="portal-grid-2" style={{ marginTop: "0.75rem" }}>
            <div className="portal-field">
              <label htmlFor="m1_email">Saintgits email</label>
              <input
                id="m1_email"
                name="m1_email"
                type="email"
                autoComplete="email"
                value={values.m1_email}
                onChange={update}
                required
              />
            </div>
            <div className="portal-field">
              <label htmlFor="m1_phone">WhatsApp number</label>
              <input
                id="m1_phone"
                name="m1_phone"
                type="tel"
                autoComplete="tel"
                value={values.m1_phone}
                onChange={update}
                required
              />
            </div>
          </div>
        </div>

        <div className="portal-member">
          <div className="portal-member__head">
            <h4>Member 2</h4>
            <span>Required</span>
          </div>
          <div className="portal-grid-3">
            <div className="portal-field">
              <label htmlFor="m2_name">Full name</label>
              <input
                id="m2_name"
                name="m2_name"
                type="text"
                value={values.m2_name}
                onChange={update}
                required
              />
            </div>
            <div className="portal-field">
              <label htmlFor="m2_branch">Branch</label>
              <select id="m2_branch" name="m2_branch" value={values.m2_branch} onChange={update} required>
                <option value="">Choose</option>
                {branches.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
            </div>
            <div className="portal-field">
              <label htmlFor="m2_year">Year</label>
              <select id="m2_year" name="m2_year" value={values.m2_year} onChange={update} required>
                <option value="">Choose</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="portal-grid-2" style={{ marginTop: "0.75rem" }}>
            <div className="portal-field">
              <label htmlFor="m2_email">Saintgits email</label>
              <input
                id="m2_email"
                name="m2_email"
                type="email"
                value={values.m2_email}
                onChange={update}
                required
              />
            </div>
            <div className="portal-field">
              <label htmlFor="m2_phone">WhatsApp number</label>
              <input
                id="m2_phone"
                name="m2_phone"
                type="tel"
                value={values.m2_phone}
                onChange={update}
                required
              />
            </div>
          </div>
        </div>

        <details className="portal-optional">
          <summary>
            <span>Add a third member (optional)</span>
            <Plus aria-hidden="true" size={16} />
          </summary>
          <div className="portal-optional__body">
            <div className="portal-grid-3">
              <div className="portal-field">
                <label htmlFor="m3_name">Full name</label>
                <input
                  id="m3_name"
                  name="m3_name"
                  type="text"
                  value={values.m3_name}
                  onChange={update}
                />
              </div>
              <div className="portal-field">
                <label htmlFor="m3_branch">Branch</label>
                <select id="m3_branch" name="m3_branch" value={values.m3_branch} onChange={update}>
                  <option value="">Choose</option>
                  {branches.map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
              </div>
              <div className="portal-field">
                <label htmlFor="m3_year">Year</label>
                <select id="m3_year" name="m3_year" value={values.m3_year} onChange={update}>
                  <option value="">Choose</option>
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="portal-grid-2" style={{ marginTop: "0.75rem" }}>
              <div className="portal-field">
                <label htmlFor="m3_email">Saintgits email</label>
                <input
                  id="m3_email"
                  name="m3_email"
                  type="email"
                  value={values.m3_email}
                  onChange={update}
                />
              </div>
              <div className="portal-field">
                <label htmlFor="m3_phone">WhatsApp number</label>
                <input
                  id="m3_phone"
                  name="m3_phone"
                  type="tel"
                  value={values.m3_phone}
                  onChange={update}
                />
              </div>
            </div>
          </div>
        </details>
      </div>

      <div className="portal-section">
        <div className="portal-section__head">
          <span className="portal-step">02</span>
          <h3>The idea</h3>
          <p>Plain language</p>
        </div>
        <div className="portal-field">
          <label htmlFor="idea_title">Idea title</label>
          <input
            id="idea_title"
            name="idea_title"
            type="text"
            value={values.idea_title}
            onChange={update}
            placeholder="A short name for the idea"
            required
          />
        </div>
        <div className="portal-field" style={{ marginTop: "0.75rem" }}>
          <label htmlFor="idea_description">Problem and proposed idea</label>
          <textarea
            id="idea_description"
            name="idea_description"
            value={values.idea_description}
            onChange={update}
            placeholder="What is the problem, who faces it, and what do you want to build?"
            required
          />
        </div>
        <div className="portal-field" style={{ marginTop: "0.75rem" }}>
          <label htmlFor="progress">What have you built or tested so far?</label>
          <textarea
            id="progress"
            name="progress"
            value={values.progress}
            onChange={update}
            placeholder="Research, sketches, code, a prototype, a survey — anything real counts."
            required
          />
        </div>
      </div>

      <div className="portal-section">
        <div className="portal-section__head">
          <span className="portal-step">03</span>
          <h3>Support and consent</h3>
          <p>Optional</p>
        </div>
        <div className="portal-checks">
          {supportOptions.map((option) => (
            <label className="portal-check" key={option.name}>
              <input
                type="checkbox"
                name={option.name}
                checked={values[option.name] === "yes"}
                onChange={update}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
        <label className="portal-check portal-consent">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent === "yes"}
            onChange={update}
            required
          />
          <span>The IEDC team may contact me about this idea and its review.</span>
        </label>
      </div>

      <div className="portal-actions">
        <button type="submit" className="btn btn--maroon">
          Save draft on this device
          <Check aria-hidden="true" size={17} />
        </button>
        <button type="button" className="btn btn--ink" onClick={emailDraft}>
          <Mail aria-hidden="true" size={17} />
          Email this draft
        </button>
        <p className="portal-actions__note">
          This preview does not submit to the live Firebase portal yet. A saved
          draft stays in this browser; the email route reaches the IEDC team
          today.
        </p>
      </div>

      <p
        className={`portal-status${status.tone === "error" ? " is-error" : ""}`}
        role="status"
        aria-live="polite"
      >
        {status.message}
      </p>

      {draft ? (
        <div className="portal-saved">
          <div>
            <span className="portal-saved__label">Local draft code</span>
            <span className="portal-saved__code">{draft.code}</span>
            <span className="portal-saved__meta">
              Saved {formatSaved(draft.savedAt)} · {values.idea_title || "Untitled idea"}
            </span>
          </div>
          <p className="portal-saved__note">
            Keep this code for this device. It is not a review status yet — the
            live tracking feed returns with the portal migration.
          </p>
        </div>
      ) : null}
    </form>
  );
}
