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
    title: 'Security, design & NLP',
    entries: [
      {
        id: 'security',
        title: EXPERIENCES[2].role,
        org: EXPERIENCES[2].company,
        date: EXPERIENCES[2].period,
        text: 'Practiced vulnerability assessment and documented findings in a supervised college lab.',
      },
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
    entries: EXTRACURRICULARS.map((item) => ({
      id: item.id,
      title: item.role,
      org: item.organization,
      date: item.period,
      text: item.highlights[0],
    })),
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

export default function App() {
  const [portrait, setPortrait] = useState(false);
  const [lampOn, setLampOn] = useState(false);
  const atmosphere = useRef<HTMLDivElement>(null);
  const portraitFrame = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!lampOn) return;

    const background = atmosphere.current;
    const frame = portraitFrame.current;
    if (!background || !frame) return;

    const aim = (x: number, y: number) => {
      const bounds = frame.getBoundingClientRect();
      background.style.setProperty('--light-x', `${x}px`);
      background.style.setProperty('--light-y', `${y}px`);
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
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-18% 0px -61% 0px' },
    );
    sections.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className={lampOn ? 'portfolio lamp-on' : 'portfolio'}>
      <div className="atmosphere" ref={atmosphere} aria-hidden="true">
        <div className="uv-glow" />
        <div className="uv-traces" />
      </div>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <header className="masthead" id="top">
        <a className="wordmark" href="#top">
          <span>JS</span> Jesica Suthar
        </a>
        <div className="mast-links">
          <button
            className="lamp-toggle"
            type="button"
            aria-pressed={lampOn}
            aria-describedby="lamp-hint"
            onClick={() => setLampOn((value) => !value)}
          >
            <span className="lamp-indicator" aria-hidden="true" />
            UV lamp
          </button>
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
            </div>
            <figure>
              <button
                type="button"
                className="portrait"
                ref={portraitFrame}
                aria-pressed={portrait}
                aria-label="Reveal original portrait"
                onClick={() => setPortrait((value) => !value)}
              >
                <DottedPhotoCanvas
                  src="/profile.jpg"
                  alt="Dotted portrait of Jesica Suthar"
                  width={340}
                  height={400}
                  dotSpacing={5}
                  dotRadius={2.1}
                />
                <img
                  className={portrait ? 'revealed' : ''}
                  src="/profile.jpg"
                  alt=""
                />
              </button>
              <figcaption id="lamp-hint">
                {lampOn
                  ? 'Move the pointer or tap to aim the light. Select the portrait to see it in full.'
                  : 'Turn on the UV lamp to explore, or select the portrait to reveal it.'}
              </figcaption>
            </figure>
          </section>
          <section className="about-note" aria-label="About Jesica">
            <p>
              I’ve built UiPath automations, experimented with local
              retrieval-augmented generation, and co-authored research on
              multi-disease prediction. Outside tech, I write on{' '}
              <a href={MEDIUM}>Medium</a>, read, and bake.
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
                    {item.verifyUrl && (
                      <a
                        href={item.verifyUrl}
                        aria-label={'Verify ' + item.title}
                      >
                        Verify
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
            <div className="links contact-links">
              <a className="primary" href={'mailto:' + EMAIL}>
                Email me
              </a>
              <a href={'tel:' + PHONE.replace(/ /g, '')}>Call me</a>
              <a href={LINKEDIN}>LinkedIn</a>
              <a href={GH}>GitHub</a>
              <a href={RESEARCHGATE}>ResearchGate</a>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
