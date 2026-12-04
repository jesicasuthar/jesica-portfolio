import type { FormEvent, PointerEvent as ReactPointerEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { DottedPhotoCanvas } from './components/DottedPhotoCanvas';
import {
  CERTIFICATIONS,
  EMAIL,
  EXPERIENCES,
  EXTRACURRICULARS,
  GH,
  LINKEDIN,
  LOCATION,
  MEDIUM,
  PHONE,
  PROJECTS,
  RESEARCHGATE,
  RESUME,
  SKILL_CATEGORIES,
} from './data';

const sections = [
  ['about', 'About'],
  ['experience', 'Journey'],
  ['work-experience', 'Work Experience'],
  ['extracurricular', 'Extracurricular'],
  ['projects', 'Projects'],
  ['skills', 'Toolkit'],
  ['certifications', 'Credentials'],
  ['contact', 'Contact'],
] as const;

const milestones = [
  {
    year: '2026',
    entries: [
      {
        title:
          'Graduated with a B.E. in Computer Science from the University of Mumbai',
        href: '',
      },
      {
        title: 'Co-authored research on multi-disease prediction',
        href: '#major-project',
      },
      {
        title: 'Joined Intelliqon Technologies as an RPA Analyst Intern',
        href: '#intelliqon',
      },
    ],
  },
  {
    year: '2025',
    entries: [
      {
        title:
          'Joined Karapuragaur.ai Technologies as a Design & Presales Intern',
        href: '#design',
      },
      {
        title: 'Worked on a healthcare chatbot for my university minor project',
        href: '#healthcare-chatbot',
      },
    ],
  },
  {
    year: '2024',
    entries: [
      {
        title: 'Helped organize HackHaven with the CSI student chapter',
        href: '#csi-head',
      },
    ],
  },
  {
    year: '2023',
    entries: [
      {
        title: 'Completed an in-house cybersecurity internship',
        href: '#security',
      },
      { title: 'Began serving as CSI Documentation Head', href: '#csi-head' },
      {
        title: 'Joined the Spotlight cultural team and volunteered with NSS',
        href: '#extracurricular',
      },
    ],
  },
];

const projects = [
  {
    id: 'urban-air-quality-assistant',
    display: 'Urban Air Quality Assistant',
    year: '2026',
    badge: 'Web app',
    summary:
      'A smog-day planner that combines city-level air quality forecasts with routines tailored to a household’s needs and travel habits. Its assistant uses Chrome’s on-device model where supported and offers built-in guidance on other devices.',
    tags: ['JavaScript', 'Open-Meteo', 'Chrome Prompt API'],
    liveLink: 'https://github.com/jesicasuthar/Urbain-Air-Quality-Assistant',
  },
  {
    ...PROJECTS[0],
    display: 'Multi-disease prediction',
    summary:
      'Our published research combined a clinical knowledge graph, graph neural networks, and ensemble models to study concurrent chronic disease prediction.',
  },
  {
    ...PROJECTS[1],
    display: 'Luminary Journal',
    summary:
      'A private, multi-turn AI journal that uses Gemini for guided reflection and Firebase to keep entries scoped to each user.',
    liveLink: 'https://github.com/jesicasuthar/luminary-journal',
    articleLink:
      'https://medium.com/@jesica.s.suthar/building-luminary-an-isolated-authenticated-ai-journal-powered-by-gemini-and-cloud-run-b8a4b696cb04',
  },
  {
    ...PROJECTS[2],
    display: 'Healthcare chatbot',
    summary:
      'A university NLP project exploring how BERT can classify the intent behind healthcare questions.',
  },
  {
    id: 'local-rag',
    display: 'Local RAG document assistant',
    year: '2026',
    badge: 'Personal project',
    summary:
      'A local document assistant that retrieves passages from 1,036 documents and answers questions with source references. I evaluated retrieval with SourceHitRate@3.',
    tags: ['Python', 'ChromaDB', 'SentenceTransformers', 'Streamlit'],
  },
];

const filters = [
  ['all', 'All'],
  ['cloud-ai', 'Cloud & AI'],
  ['uipath', 'UiPath'],
  ['leadership-sec', 'Security & leadership'],
] as const;

const mumbaiTime = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  dateStyle: 'medium',
  timeStyle: 'short',
});
const mumbaiYear = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
});

function FooterMeta() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="footer-meta">
      <time dateTime={now.toISOString()}>
        Mumbai · {mumbaiTime.format(now)} IST
      </time>
      <small>
        © {mumbaiYear.format(now)} Jesica Suthar. All rights reserved.
      </small>
    </div>
  );
}

function composeFeedback(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const subject = encodeURIComponent('Portfolio feedback');
  const body = encodeURIComponent(
    String(fields.get('message')).trim().replace(/\r?\n/g, '\r\n'),
  );
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
}

function positionPortraitReveal({ currentTarget, clientX, clientY }: ReactPointerEvent<HTMLDivElement>) {
  const bounds = currentTarget.getBoundingClientRect();
  currentTarget.style.setProperty('--reveal-x', `${clientX - bounds.left}px`);
  currentTarget.style.setProperty('--reveal-y', `${clientY - bounds.top}px`);
}

export default function App() {
  const [lampOn, setLampOn] = useState(false);
  const atmosphere = useRef<HTMLDivElement>(null);
  const portraitFrame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lampOn) return;

    const background = atmosphere.current;
    const frame = portraitFrame.current;
    if (!background || !frame) return;

    let lastPosition: [number, number];
    const aim = (x: number, y: number) => {
      lastPosition = [x, y];
      const section = document.elementFromPoint(x, y)?.closest('section[id], footer[id]');
      if (section && sections.some(([id]) => id === section.id)) {
        background.dataset.pattern = section.id;
      }
      background.style.setProperty('--light-x', `${x}px`);
      background.style.setProperty('--light-y', `${y}px`);
      const bounds = frame.getBoundingClientRect();
      frame.style.setProperty('--portrait-light-x', `${x - bounds.left}px`);
      frame.style.setProperty('--portrait-light-y', `${y - bounds.top}px`);
    };
    const move = (event: PointerEvent) => aim(event.clientX, event.clientY);
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLampOn(false);
    };

    const bounds = frame.getBoundingClientRect();
    aim(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
    const reaim = () => aim(...lastPosition);
    window.addEventListener('scroll', reaim, { passive: true });
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', move, { passive: true });
    window.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('scroll', reaim);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', move);
      window.removeEventListener('keydown', escape);
    };
  }, [lampOn]);
  const [active, setActive] = useState<string>('about');
  const [filter, setFilter] = useState<(typeof filters)[number][0]>('all');

  useEffect(() => {
    const heading = document.querySelector('.masthead');
    const targets = sections.map(([id]) => document.getElementById(id));
    let frame = 0;
    const update = () => {
      const line = Math.max(100, window.innerHeight * 0.28);
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const section = atBottom
        ? targets[targets.length - 1]
        : targets
            .filter(
              (target) => target && target.getBoundingClientRect().top <= line,
            )
            .pop();
      setActive(section?.id ?? 'about');
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(() => {
      if (heading)
        document.documentElement.style.setProperty(
          '--header-height',
          `${heading.getBoundingClientRect().height}px`,
        );
      schedule();
    });
    if (heading) resize.observe(heading);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div
      className={lampOn ? 'portfolio lamp-on' : 'portfolio'}
      data-active={active}
      id="top"
    >
      <div className="atmosphere" ref={atmosphere} aria-hidden="true">
        <div className="uv-glow" />
        <div className="uv-traces" />
      </div>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <header className="masthead">
        <a className="wordmark" href="#top">
          <span className="monogram" aria-hidden="true">
            <i>J</i>
            <i>S</i>
          </span>{' '}
          Jesica Suthar
        </a>
        <div className="mast-links">
          <button
            className="lamp-toggle"
            type="button"
            aria-pressed={lampOn}
            onClick={() => setLampOn((value) => !value)}
          >
            <span className="lamp-indicator" aria-hidden="true" />
            UV lamp
          </button>
          <a
            className="header-email"
            href="#write-email"
            title="Go to the email form"
          >
            Email me <span aria-hidden="true">↗</span>
          </a>
          <a href={GH}>GitHub</a>
          <a href={LINKEDIN}>LinkedIn</a>
          <a href={RESUME} download>
            Résumé
          </a>
        </div>
      </header>
      <div className="layout">
        <aside className="sidebar">
          <nav aria-label="Portfolio sections">
            {sections.map(([id, label]) => (
              <a
                key={id}
                href={'#' + id}
                aria-current={active === id ? 'location' : undefined}
                onClick={() => setActive(id)}
              >
                {label}
              </a>
            ))}
          </nav>
        </aside>
        <main>
          <section className="hero" id="about">
            <div>
              <p className="eyebrow">
                {LOCATION} <span> / </span> Class of 2026
              </p>
              <h1>
                Jesica
                <br />
                Suthar
              </h1>
              <p className="intro">
                I’m a computer science graduate working across applied AI,
                automation, and cybersecurity.
              </p>
              <div className="links">
                <a className="primary" href="#projects">
                  Explore my work
                </a>
                <a href={RESUME} download>
                  Download résumé
                </a>
              </div>
              <p className="lamp-instruction">
                Sweep the UV lamp across the portfolio to reveal hidden details.
              </p>
            </div>
            <figure>
              <div
                className="portrait"
                ref={portraitFrame}
                onPointerEnter={positionPortraitReveal}
                onPointerMove={positionPortraitReveal}
              >
                <DottedPhotoCanvas
                  src="/profile.jpg"
                  alt="Dotted portrait of Jesica Suthar"
                  width={340}
                  height={400}
                  dotSpacing={5}
                  dotRadius={2.1}
                />
                <img className="portrait-photo" src="/profile.jpg" alt="" />
              </div>
            </figure>
          </section>
          <section className="about-note" aria-label="About Jesica">
            <p>
              I’ve built UiPath automations, experimented with local
              retrieval-augmented generation, and co-authored research on
              multi-disease prediction. Outside tech, I’m drawn to art, write on{' '}
              <a href={MEDIUM}>Medium</a> from time to time, and love reading,
              baking, traveling, and listening to music.
            </p>
          </section>
          <section className="folio-section" id="experience">
            <h2>Journey</h2>
            {milestones.map(({ year, entries }) => (
              <div className="chapter" key={year}>
                <h3 className="journey-year">{year}</h3>
                <ul className="journey-list">
                  {entries.map(({ title, href }) => (
                    <li key={title} id={href ? undefined : 'graduation'}>
                      {href ? <a href={href}>{title}</a> : title}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
          <section className="folio-section" id="work-experience">
            <h2>Work Experience</h2>
            {EXPERIENCES.map((internship) => (
              <article
                className="chapter experience-entry"
                id={internship.id}
                key={internship.id}
              >
                <div className="chapter-date">
                  <span>{internship.period}</span>
                  <p>{internship.location}</p>
                </div>
                <div>
                  <h3>{internship.role}</h3>
                  <p className="experience-company">{internship.company}</p>
                  <ul className="experience-details">
                    {internship.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <ul className="tags" aria-label="Skills used">
                    {internship.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </section>
          <section className="folio-section" id="extracurricular">
            <h2>Extracurricular</h2>
            {EXTRACURRICULARS.map((activity) => (
              <article
                className="chapter experience-entry"
                id={activity.id}
                key={activity.id}
              >
                <div className="chapter-date">
                  <span>{activity.period}</span>
                </div>
                <div>
                  <h3>{activity.role}</h3>
                  <p className="experience-company">{activity.organization}</p>
                  <p>{activity.highlights[0]}</p>
                </div>
              </article>
            ))}
          </section>
          <section className="folio-section" id="projects">
            <h2>Projects / Work</h2>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project" key={project.id} id={project.id}>
                  <p className="eyebrow">
                    {project.year} / {project.badge}
                  </p>
                  <h3>{project.display}</h3>
                  <p>{project.summary}</p>
                  {project.id === 'major-project' && (
                    <p className="results">
                      0.931 ROC-AUC · heart disease <span> / </span> 92.3%
                      accuracy · Parkinson’s
                    </p>
                  )}
                  <ul className="tags" aria-label="Technologies">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <div className="links project-links">
                    {'researchLink' in project && project.researchLink && (
                      <a href={project.researchLink}>Read the paper</a>
                    )}
                    {'articleLink' in project && (
                      <a href={project.articleLink}>Read on Medium</a>
                    )}
                    {'liveLink' in project && project.liveLink && (
                      <a href={project.liveLink}>View source on GitHub</a>
                    )}
                  </div>
                  {'videoSrc' in project && project.videoSrc && (
                    <details>
                      <summary>Watch the project demo</summary>
                      <video
                        controls
                        preload="none"
                        src={project.videoSrc}
                        aria-label="Multi-disease prediction project demo"
                      />
                    </details>
                  )}
                </article>
              ))}
            </div>
          </section>
          <section className="folio-section" id="skills">
            <h2>Toolkit</h2>
            <div className="toolkit">
              {SKILL_CATEGORIES.map((category) => (
                <article key={category.title}>
                  <h3>{category.title}</h3>
                  <ul className="tags">
                    {category.skills.map((skill) => (
                      <li key={skill.name}>{skill.name}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
          <section className="folio-section" id="certifications">
            <h2>Credentials</h2>
            <div className="filters" aria-label="Filter credentials">
              {filters.map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={filter === key}
                  onClick={() => setFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>
            <ul className="credential-list">
              {CERTIFICATIONS.filter(
                (item) => filter === 'all' || item.category === filter,
              ).map((item) => (
                <li key={item.id}>
                  <div>
                    <p className="eyebrow">
                      {item.issuer} / {item.date}
                    </p>
                    <h3>{item.title}</h3>
                  </div>
                  <div className="links">
                    {item.pdfUrl && (
                      <a
                        href={item.pdfUrl}
                        aria-label={'View PDF for ' + item.title}
                      >
                        PDF
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <footer className="folio-section" id="contact">
            <h2>Get in touch</h2>
            <p>
              I'm open to early-career roles in applied AI, automation, and
              cybersecurity.
            </p>
            <form
              className="feedback-form"
              id="write-email"
              onSubmit={composeFeedback}
            >
              <h3>Write me an email</h3>
              <p>
                Have a suggestion about the portfolio or one of my projects? I’d
                love to hear it.
              </p>
              <label>
                Feedback
                <textarea
                  name="message"
                  placeholder="Write your feedback…"
                  required
                  rows={4}
                  maxLength={1500}
                />
              </label>
              <button className="primary" type="submit">
                Open email draft
              </button>
            </form>
            <div className="links contact-links">
              <a href={'tel:' + PHONE.replace(/ /g, '')}>Call me</a>
              <a href={LINKEDIN}>LinkedIn</a>
              <a href={GH}>GitHub</a>
              <a href={RESEARCHGATE}>ResearchGate</a>
            </div>
            <div className="links footer-controls">
              {lampOn && (
                <button
                  type="button"
                  className="text-action"
                  onClick={() => setLampOn(false)}
                >
                  Turn off UV lamp
                </button>
              )}
              <a href="#top">Back to top</a>
            </div>
            <FooterMeta />
          </footer>
        </main>
      </div>
    </div>
  );
}
