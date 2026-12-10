import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  number: string;
  name: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: "paper" | "deep" | "signal";
};

export function Section({
  id,
  number,
  name,
  title,
  intro,
  children,
  className = "",
  tone = "paper",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`section section--${tone} ${className}`.trim()}
      aria-labelledby={`${id}-title`}
    >
      <div className="shell section__grid">
        <div className="section__tab" aria-hidden="true">
          <span className="section__number">{number}</span>
          <span className="section__name">{name}</span>
          <span className="section__rule" />
        </div>
        <div className="section__body">
          <header className="section__head">
            <h2 id={`${id}-title`} className="section__title">
              {title}
            </h2>
            {intro ? <div className="section__intro">{intro}</div> : null}
          </header>
          {children}
        </div>
      </div>
    </section>
  );
}
