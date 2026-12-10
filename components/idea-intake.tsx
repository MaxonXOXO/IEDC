"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";

export function IdeaIntake() {
  const router = useRouter();
  const id = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = value.trim().replace(/\s+/g, " ");
    if (clean.length < 8) {
      setError("Add a few more words so the portal can start your draft.");
      return;
    }
    setError("");
    router.push(`/idea-portal?idea=${encodeURIComponent(clean)}`);
  }

  return (
    <div className="intake">
      <form className="intake__form" onSubmit={submit} noValidate>
        <label className="intake__label" htmlFor={id}>
          <span className="intake__tag">Form 01</span>
          <span>Idea intake</span>
        </label>
        <div className="intake__field">
          <input
            id={id}
            name="idea"
            type="text"
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              if (error) setError("");
            }}
            placeholder="One line: what do you want to build?"
            autoComplete="off"
            aria-describedby={`${id}-note ${id}-error`}
            aria-invalid={Boolean(error)}
          />
          <button type="submit" className="intake__submit">
            Start an idea
            <ArrowRight aria-hidden="true" size={18} />
          </button>
        </div>
        <p className="intake__note" id={`${id}-note`}>
          For groups of two or three students. You can add the detail in the portal.
        </p>
        <p className="intake__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      </form>
      <a className="intake__shelf" href="#problems">
        Or browse the problem shelf
        <ArrowRight aria-hidden="true" size={15} />
      </a>
    </div>
  );
}
