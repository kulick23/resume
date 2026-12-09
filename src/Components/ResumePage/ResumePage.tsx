
import React, { useEffect } from 'react';
import './ResumePage.scss';

const skillGroups = [
  {
    title: 'AI Engineering',
    skills: [
      'OpenAI Codex',
      'Claude Code',
      'AI-assisted development',
      'Multi-agent workflows',
      'Prompt design',
      'Agent testing',
    ],
  },
  {
    title: 'Frontend',
    skills: [
      'React',
      'TypeScript',
      'JavaScript',
      'Redux Toolkit',
      'RTK Query',
      'MobX',
      'React Router',
      'SCSS',
      'MUI',
      'Responsive UI',
    ],
  },
  {
    title: 'SAP & Backend',
    skills: [
      'SAP CAP',
      'SAP BTP',
      'Cloud Foundry',
      'Node.js',
      'CDS',
      'OData',
      'SAPUI5 / Fiori',
      'SAP HANA',
      'XSUAA',
      'REST APIs',
    ],
  },
  {
    title: 'Languages',
    languages: [
      ['English', 'Upper-Intermediate'],
      ['Polish', 'Intermediate'],
      ['Russian', 'Native'],
      ['Belarusian', 'Native'],
    ],
  },
];

const experience = [
  {
    role: 'Generative AI Engineer',
    company: 'Mifort',
    period: 'Dec 2026 — Present',
    location: 'Warsaw, Poland',
    bullets: [
      'Configure instructions, context and tools for agents on a multi-agent platform. Test requirements, planning and engineering workflows.',
      'Use Codex and Claude Code to implement and debug features, integrate APIs, and review and verify generated changes.',
    ],
  },
  {
    role: 'SAP Developer',
    company: 'Innowise',
    period: 'Jun 2026 — Nov 2026',
    location: 'Warsaw, Poland',
    bullets: [
      'Developed enterprise applications with SAP CAP, Node.js and TypeScript, including CDS models, service logic, validations and OData APIs.',
      'Worked with SAP BTP, Cloud Foundry, SAP HANA Cloud concepts, XSUAA and role-based authorization.',
      'Built and extended SAP Fiori / SAPUI5 interfaces and contributed to code review, testing and project demos.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'PAVEPO',
    period: 'Feb 2025 — Mar 2026',
    location: 'Minsk, Belarus',
    bullets: [
      'Owned frontend implementation for commercial web applications with React and TypeScript, from responsive UI to production delivery.',
      'Built SPAs with reusable components, routing, forms, authentication, state management, i18n and REST API integrations.',
      'Delivered corporate products and a Telegram Mini App CRM using Redux Toolkit, RTK Query, MobX, SCSS and Vite.',
    ],
  },
  {
    role: 'Student Lab',
    company: 'EPAM School of Digital Engineering',
    period: 'Oct 2022 — Feb 2026',
    location: 'Vilnius, Lithuania',
    bullets: [
      'Completed Bachelor-program Student Lab work across web applications, UI prototypes, databases, testing and team delivery.',
      'Built a software engineering foundation through academic and pet projects using Azure, Linux and backend fundamentals.',
    ],
  },
  {
    role: 'Frontend Developer — IT Camp',
    company: 'Betera',
    period: 'Oct 2025 — Nov 2025',
    location: 'Minsk, Belarus',
    bullets: [
      'Built frontend features for a corporate document portal: authentication, profiles, categories, forms, validation, i18n and PDF viewing.',
      'Integrated backend APIs and JWT-based flows using Redux Toolkit, RTK Query, Zustand and Docker-based delivery.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'CyberX',
    period: 'Apr 2024 — Nov 2024',
    location: 'Minsk, Belarus',
    bullets: [
      'Developed responsive React and TypeScript interfaces for gaming and digital services, including catalog, cart and account flows.',
      'Implemented Firebase Authentication, protected routes, Redux Toolkit state, multilingual UI and client-facing delivery support.',
    ],
  },
];

export const ResumePage: React.FC = () => {
  useEffect(() => {
    const previousTitle = document.title;

    document.title =
      'Danila Kulinkovich — AI Software Engineer';

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="resume-shell">
      <nav
        className="resume-toolbar"
        aria-label="Resume actions"
      >
        <a href={import.meta.env.BASE_URL}>
          Back to portfolio
        </a>

        <button
          type="button"
          onClick={() => window.print()}
        >
          Download PDF
        </button>
      </nav>

      <div
        className="resume-scroll"
        role="region"
        aria-label="Scrollable resume preview"
        tabIndex={0}
      >
        <article
          className="resume-page"
          aria-labelledby="resume-name"
        >
          <header className="resume-header">
            <div>
              <p className="resume-kicker">
                AI Software Engineer
              </p>

              <h1 id="resume-name">
                Danila Kulinkovich
              </h1>

              <p className="resume-headline">
                AI engineering, agent workflows and API integrations with TypeScript,
                React, Node.js and SAP CAP.
              </p>
            </div>

            <address className="resume-contact">
              <span>Warsaw, Poland</span>

              <a href="mailto:danek200326@gmail.com">
                danek200326@gmail.com
              </a>

              <a href="https://resume-psi-nine-61.vercel.app/">
                Portfolio
              </a>

              <a href="https://www.linkedin.com/in/danila-kulinkovich/">
                LinkedIn
              </a>

              <a href="https://github.com/kulick23">
                GitHub
              </a>

              <a href="https://t.me/kulick03">
                Telegram
              </a>
            </address>
          </header>

          <section
            className="resume-summary"
            aria-labelledby="summary-title"
          >
            <h2 id="summary-title">Profile</h2>

            <p>
              Software engineer working on AI-assisted development and
              multi-agent workflows, with experience delivering React and
              TypeScript interfaces and developing SAP CAP services in Node.js.
              I also took Monopoly, my multiplayer game, from concept to
              release and designed its game mechanics and economy.
            </p>

            <ul
              className="resume-metrics"
              aria-label="Career highlights"
            >
              <li>
                <strong>3+ years</strong>
                <span>hands-on development</span>
              </li>

              <li>
                <strong>25+ projects</strong>
                <span>Commercial, training and personal releases</span>
              </li>

              <li>
                <strong>AI Engineering</strong>
                <span>Open to AI, frontend and SAP CAP roles</span>
              </li>
            </ul>
          </section>

          <section
            className="resume-section resume-skills"
            aria-labelledby="skills-title"
          >
            <h2 id="skills-title">
              Core skills
            </h2>

            <div className="resume-skills__grid">
              {skillGroups.map((group) => (
                <div
                  className={`resume-skills__group${
                    group.languages
                      ? ' resume-skills__group--languages'
                      : ''
                  }`}
                  key={group.title}
                >
                  <h3>{group.title}</h3>

                  {group.languages ? (
                    <dl>
                      {group.languages.map(
                        ([language, level]) => (
                          <div key={language}>
                            <dt>{language}</dt>
                            <dd>{level}</dd>
                          </div>
                        )
                      )}
                    </dl>
                  ) : (
                    <ul>
                      {group.skills?.map((skill) => (
                        <li key={skill}>
                          {skill}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section
            className="resume-section resume-experience"
            aria-labelledby="experience-title"
          >
            <h2 id="experience-title">
              Experience
            </h2>

            <div className="resume-experience__list">
              {experience.map((item) => (
                <article
                  className="resume-job"
                  key={`${item.company}-${item.period}`}
                >
                  <div className="resume-job__heading">
                    <div>
                      <h3>{item.role}</h3>
                      <p>{item.company}</p>
                    </div>

                    <div className="resume-job__meta">
                      <time>
                        {item.period}
                      </time>
                      <span>
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <ul>
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section
            className="resume-section resume-education"
            aria-labelledby="education-title"
          >
            <h2 id="education-title">
              Education
            </h2>

            <div className="resume-education__grid">
              <article>
                <div>
                  <h3>
                    Bachelor — Software Engineering
                  </h3>

                  <p>
                    EHU / EPAM School of Digital Engineering
                  </p>
                </div>

                <time>
                  Oct 2022 — Feb 2026
                </time>
              </article>

              <article>
                <div>
                  <h3>
                    Software Development Program
                  </h3>

                  <p>
                    IT STEP Academy
                  </p>
                </div>

                <time>
                  Sep 2018 — Jun 2022
                </time>
              </article>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
};
