import React from "react";

// Shared layout for legal content pages (Privacy Policy, Terms of Use, ...).
// Header/Footer are rendered globally by App.tsx outside <Routes>, so this
// component is only the page content — keeps every legal page visually
// consistent (max-width, spacing, headings, paragraph rhythm).

export interface LegalBullet {
  text: string;
  href?: string;
}

export interface LegalSection {
  heading: string;
  intro?: string;
  bullets?: LegalBullet[];
  body?: string[]; // one entry per paragraph
}

interface Props {
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}

const LegalPageLayout: React.FC<Props> = ({ eyebrow, title, intro, sections }) => (
  <main className="legal">
    <div className="legal__shell">
      <p className="legal__eyebrow">{eyebrow}</p>
      <h1 className="legal__title">{title}</h1>
      <p className="legal__intro">{intro}</p>

      <div className="legal__sections">
        {sections.map((section) => (
          <section key={section.heading} className="legal__section">
            <h2 className="legal__heading">{section.heading}</h2>
            {section.intro && <p className="legal__body">{section.intro}</p>}
            {section.bullets && (
              <ul className="legal__list">
                {section.bullets.map((b) => (
                  <li key={b.text}>
                    {b.href ? <a href={b.href}>{b.text}</a> : b.text}
                  </li>
                ))}
              </ul>
            )}
            {section.body?.map((p) => (
              <p key={p} className="legal__body">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  </main>
);

export default LegalPageLayout;
