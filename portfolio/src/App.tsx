import type { FormEvent } from 'react';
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
  ['experience', 'Timeline'],
  ['projects', 'Projects'],
  ['skills', 'Toolkit'],
  ['certifications', 'Credentials'],
  ['contact', 'Contact'],
] as const;

const milestones = [
  {
    year: '2026',
    title: 'Research & automation',
    entries: [
      {
        id: 'graduation',
        title: 'B.E. in Computer Science',
        org: 'University of Mumbai',
        date: '2026',
        text: 'Completed my computer science degree and co-authored a paper on multi-disease prediction.',
      },
      {
        id: 'intelliqon',
        title: EXPERIENCES[0].role,
        org: EXPERIENCES[0].company,
        date: EXPERIENCES[0].period,
        text: 'Built UiPath workflows for e-commerce operations and worked with Python and Excel for data processing.',
      },
    ],
  },
  {
    year: '2025',
    title: 'Design & NLP',
    entries: [
      {
        id: 'design',
        title: 'Design & Presales Intern',
        org: 'Karapuragaur.ai Technologies',
        date: EXPERIENCES[1].period,
        text: 'Designed brochures and LinkedIn content and supported the presales team.',
      },
      {
        id: 'minor',
        title: 'Healthcare chatbot',
        org: 'University minor project',
        date: '2025',
        text: 'Worked on a BERT-based chatbot for interpreting healthcare questions.',
      },
    ],
  },
  {
    year: '2023–24',
    title: 'Campus & community',
    entries: [
      {
        id: 'security',
        title: EXPERIENCES[2].role,
        org: EXPERIENCES[2].company,
        date: EXPERIENCES[2].period,
        text: 'Practiced vulnerability assessment and documented findings in a supervised college lab.',
      },
      ...EXTRACURRICULARS.map((item) => ({
        id: item.id,
        title: item.role,
        org: item.organization,
        date: item.period,
        text: item.highlights[0],
      })),
    ],
  },
];

const projects = [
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
  const subject = encodeURIComponent(String(fields.get('subject')).trim());
  const body = encodeURIComponent(
    String(fields.get('message')).trim().replace(/\r?\n/g, '\r\n'),
  );
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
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

    const aim = (x: number, y: number) => {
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
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', move, { passive: true });
    window.addEventListener('keydown', escape);
    return () => {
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
            aria-label="Write me an email"
            title="Write me an email"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m4 7 8 6 8-6" />
            </svg>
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
                Suthar<span>.</span>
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
              <div className="portrait" ref={portraitFrame}>
                <DottedPhotoCanvas
                  src="/profile.jpg"
                  alt="Dotted portrait of Jesica Suthar"
                  width={340}
                  height={400}
                  dotSpacing={5}
                  dotRadius={2.1}
                />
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
            <h2>Experience &amp; education</h2>
            {milestones.map((group) => (
              <div className="chapter" key={group.year}>
                <div className="chapter-date">
                  <span>{group.year}</span>
                  <h3>{group.title}</h3>
                </div>
                <div>
                  {group.entries.map((entry) => (
                    <article className="entry" key={entry.id} id={entry.id}>
                      <p className="eyebrow">{entry.date}</p>
                      <h4>{entry.title}</h4>
                      <p className="org">{entry.org}</p>
                      <p>{entry.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
            <span id="extracurricular" className="anchor-alias" />
          </section>
          <section className="folio-section" id="projects">
            <h2>Selected projects</h2>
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
                Subject
                <input
                  name="subject"
                  required
                  maxLength={120}
                  defaultValue="Portfolio feedback"
                />
              </label>
              <label>
                Message
                <textarea name="message" required rows={4} maxLength={1500} />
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
                  className="lamp-toggle"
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
