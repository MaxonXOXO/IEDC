import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const items = [
  ["01", "Mandate", "#about"],
  ["02", "Problem shelf", "#problems"],
  ["03", "Capabilities", "#services"],
  ["04", "Workshop", "#workshop"],
  ["05", "Cohort", "#team"],
  ["06", "Register", "#startups"],
  ["07", "Record", "#record"],
  ["08", "Invitation", "#contact"],
];

export function Contents() {
  return (
    <nav className="contents-strip" aria-label="Page contents">
      <div className="shell contents__inner">
        <p className="contents__label">Contents</p>
        <ol className="contents__list">
          <li className="contents__home">
            <a href="#top">
              <span>00</span>
              Home
            </a>
          </li>
          {items.map(([number, label, href]) => (
            <li key={href}>
              <a href={href}>
                <span>{number}</span>
                {label}
              </a>
            </li>
          ))}
        </ol>
        <Link href="/idea-portal" className="contents__portal">
          Open the portal
          <ArrowUpRight aria-hidden="true" size={15} />
        </Link>
      </div>
    </nav>
  );
}
