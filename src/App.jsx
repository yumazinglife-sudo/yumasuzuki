import portrait from './assets/profile.jpg'
import sonarioImage from './assets/sonario.png'
import finsentryImage from './assets/finsentry.png'
import openingImage from './assets/ninja-opening.jpg'
import { useCallback, useState } from 'react'
import OpeningScreen from './OpeningScreen.jsx'
import './App.css'

const iconPaths = {
  skills: 'M8 6 2 12l6 6 M16 6l6 6-6 6 M14 4l-4 16',
  education: 'M2 10l10-5 10 5-10 5z M6 12v6c3 3 9 3 12 0v-6 M22 10v7',
  pin: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  server: 'M3 3h18v7H3z M3 14h18v7H3z M7 6.5h.01 M7 17.5h.01 M12 6.5h5 M12 17.5h5',
  ai: 'M7 7h10v10H7z M9 2v5 M15 2v5 M9 17v5 M15 17v5 M2 9h5 M2 15h5 M17 9h5 M17 15h5 M10 10h4v4h-4z',
  up: 'M12 20V4 M5 11l7-7 7 7',
  arrow: 'M4 12h16 M13 5l7 7-7 7',
  external: 'M13 4h7v7 M20 4l-9 9 M10 4H4v16h16v-6',
  mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
  github: 'M9 19c-4.3 1.3-4.3-2.2-6-2.5 M15 22v-3.3c0-1 .1-1.6-.5-2.2 3-.3 6-1.5 6-6.5a5 5 0 0 0-1.4-3.5c.2-.9.1-2.1-.3-3.2 0 0-1.1-.4-3.7 1.4a13 13 0 0 0-6.7 0C5.8 2.9 4.7 3.3 4.7 3.3c-.4 1.1-.5 2.3-.3 3.2A5 5 0 0 0 3 10c0 5 3 6.2 6 6.5-.4.5-.6 1.1-.5 2.2V22',
  linkedin: 'M3 3h18v18H3z M7 10v7 M7 7h.01 M11 17v-7 M11 13c0-4 6-4 6 0v4',
}

function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  )
}

const philosophies = [
  'Simple is beautiful.',
  'Code fades with time. The way we learn, think, and build is the craft we carry forward.',
  'Caffeine fuels the work. Curiosity keeps the ideas alive.',
  'Life gathers momentum like a snowball. Keep moving, grow with every turn, and let go of what holds you back.',
]

const navigation = [
  ['about', 'Profile'],
  ['career', 'Career'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['contact', 'Contact'],
]

const contacts = [
  { icon: 'mail', label: 'Email', value: 'yumazinglife@gmail.com', href: 'mailto:yumazinglife@gmail.com' },
  { icon: 'github', label: 'GitHub', value: 'yumazinglife-sudo', href: 'https://github.com/yumazinglife-sudo', external: true },
  { icon: 'linkedin', label: 'LinkedIn', value: 'Yuma Suzuki', href: 'https://www.linkedin.com/in/yuma-suzuki-22918b455/', external: true },
]

const career = [
  {
    role: 'Senior Backend & Platform Engineer',
    company: 'SCSK Corporation',
    employment: 'Permanent',
    period: 'Jun 2024 – Present',
    location: 'Tokyo, Japan · Hybrid',
    current: true,
  },
  {
    role: 'Backend Software Engineer',
    company: 'NTT DATA',
    employment: 'Permanent',
    period: 'Aug 2020 – May 2024',
    location: 'Tokyo, Japan · On-site',
  },
  {
    role: 'Junior Software Engineer',
    company: 'System Support Inc',
    employment: 'Contract',
    period: 'Oct 2019 – Jul 2020',
    location: 'Tokyo, Japan · On-site',
  },
]

const skills = [
  { icon: 'skills', title: 'Languages & frameworks', items: ['Python', 'TypeScript', 'Next.js', 'React', 'FastAPI'] },
  { icon: 'server', title: 'Backend & platform', items: ['API design', 'Service architecture', 'Database optimization', 'Container-based delivery', 'Testing & automation'] },
  { icon: 'ai', title: 'AI & intelligent systems', items: ['AI applications', 'LLM evaluation', 'LangGraph', 'Ollama', 'Document analysis', 'Explainable ML'] },
]

const projects = [
  {
    type: 'AI application',
    title: 'Sonario',
    image: sonarioImage,
    imageWidth: 2200,
    imageHeight: 920,
    imageAlt: 'Sonario interface for document collection analysis and summarization',
    description: 'A local-first document analysis application that identifies recurring themes across collections and summarizes documents, web pages, and videos.',
    highlights: ['Collection-level analysis', 'Local and cloud AI models', 'Markdown and PDF report exports'],
    stack: ['Python', 'Ollama', 'Qwen3', 'OpenAI', 'Gemini'],
    url: 'https://github.com/yumazinglife-sudo/Sonario',
  },
  {
    type: 'Python research automation',
    title: 'Research Agent',
    description: 'A research assistant that decomposes questions, retrieves web and academic sources, and synthesizes findings into structured research reports.',
    highlights: ['Research planning and retrieval', 'Document summarization', 'Source citations and confidence scores'],
    stack: ['Python', 'LangGraph', 'Groq', 'Tavily', 'Streamlit'],
    url: 'https://github.com/yumazinglife-sudo/Research-Agent',
  },
  {
    type: 'Full-stack application',
    title: 'FinSentry',
    image: finsentryImage,
    imageWidth: 1918,
    imageHeight: 907,
    imageAlt: 'FinSentry investigation dashboard with a transaction network graph',
    description: 'A financial crime investigation platform that converts transaction data into investigative context through risk detection, graph analytics, and explainable machine learning.',
    highlights: ['Transaction risk detection', 'Graph-based investigation', 'Case management and SAR generation'],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'NetworkX', 'SHAP'],
    url: 'https://github.com/yumazinglife-sudo/FinSentry',
  },
]

function SectionHeading({ id, japanese, title }) {
  return (
    <div className="section-heading">
      <span lang="ja">{japanese}</span>
      <h2 id={id}>{title}</h2>
    </div>
  )
}

function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <a className="project-preview" href={project.image} target="_blank" rel="noreferrer" aria-label={'View ' + project.title + ' screenshot at full size'}>
        <img src={project.image} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} loading="lazy" decoding="async" />
        <span className="preview-caption">Application screenshot <Icon name="external" /></span>
      </a>
    )
  }

  return (
    <figure className="project-preview research-preview">
      <div className="workflow">
        <p className="workflow-label">Research workflow</p>
        <div className="workflow-steps">
          <span>Research question</span>
          <span>Plan &amp; search</span>
          <span>Retrieve &amp; summarize</span>
          <span>Report with citations</span>
        </div>
      </div>
      <figcaption className="preview-caption">Workflow overview</figcaption>
    </figure>
  )
}

function shouldShowOpening() {
  if (window.location.hash || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return sessionStorage.getItem('portfolio-intro-v3-seen') !== 'true'
  } catch {
    return true
  }
}

function App() {
  const [showOpening, setShowOpening] = useState(shouldShowOpening)

  const closeOpening = useCallback(() => {
    try {
      sessionStorage.setItem('portfolio-intro-v3-seen', 'true')
    } catch {
      // Storage may be unavailable in private browsing.
    }
    setShowOpening(false)
    requestAnimationFrame(() => document.getElementById('main-content')?.focus({ preventScroll: true }))
  }, [])

  return (
    <>
      {showOpening && <OpeningScreen quote={philosophies[0]} onFinish={closeOpening} />}
      <div id="top" inert={showOpening} aria-hidden={showOpening || undefined}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <header className="site-header">
          <div className="header-inner">
            <a className="wordmark" href="#top" aria-label="Yuma Suzuki, home">
              <span className="seal" aria-hidden="true">Y</span>
              Yuma Suzuki
            </a>
            <nav aria-label="Main navigation">
              {navigation.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
            </nav>
          </div>
        </header>

        <main id="main-content" className="page" tabIndex={-1}>
          <section id="about" className="hero" aria-labelledby="profile-heading">
            <div className="hero-copy">
              <p className="eyebrow"><Icon name="pin" /> Tokyo, Japan</p>
              <h1 id="profile-heading">Yuma<br />{' '}Suzuki<span className="name-dot" aria-hidden="true">.</span></h1>
              <p className="role">Senior Software Engineer</p>
              <p className="specialties">Python, TypeScript &amp; Next.js<br />AI applications &amp; LLM evaluation</p>
              <p className="hero-lead">I build dependable backend services, data-intensive systems, and intelligent applications.</p>
              <div className="hero-actions">
                <a className="button primary-button" href="#projects">View projects <Icon name="arrow" /></a>
                <a className="button secondary-button" href="#contact">Get in touch</a>
              </div>
            </div>
            <figure className="portrait">
              <div className="portrait-frame">
                <img src={portrait} alt="Yuma Suzuki in a Japanese street with cherry blossoms" width="833" height="831" fetchPriority="high" />
              </div>
            </figure>
          </section>

          <section className="section introduction" aria-labelledby="intro-heading">
            <SectionHeading id="intro-heading" japanese="自己紹介" title="About me" />
            <div className="intro-copy">
              <p>Software engineer focused on dependable service architecture, data-intensive applications and delivery automation.</p>
              <p>Experienced in designing API contracts, improving database access patterns and integrating intelligent processing into business systems. I combine Python and TypeScript development with container-based delivery, testing and operational troubleshooting.</p>
            </div>
          </section>

          <section id="career" className="section section-split" aria-labelledby="career-heading">
            <SectionHeading id="career-heading" japanese="職務経歴" title="Career" />
            <div className="career-list">
              {career.map((job) => (
                <article className="career-row" key={job.company}>
                  <div className="career-date">
                    <p>{job.period}</p>
                    {job.current && <span className="current"><span />Current position</span>}
                  </div>
                  <div className="career-details">
                    <h3>{job.role}</h3>
                    <p className="company">{job.company} <span>· {job.employment}</span></p>
                    <p className="location"><Icon name="pin" />{job.location}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="skills" className="section" aria-labelledby="skills-heading">
            <SectionHeading id="skills-heading" japanese="技術スキル" title="Skills" />
            <div className="skill-grid">
              {skills.map((group) => (
                <article className="skill-group" key={group.title}>
                  <h3><Icon name={group.icon} />{group.title}</h3>
                  <ul>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                </article>
              ))}
            </div>
          </section>

          <section id="projects" className="section" aria-labelledby="projects-heading">
            <SectionHeading id="projects-heading" japanese="制作物" title="Selected projects" />
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <ProjectPreview project={project} />
                  <div className="project-details">
                    <p className="project-type">{project.type}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-highlights">
                      {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                    <ul className="project-stack" aria-label="Technology stack">
                      {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                    <a className="project-link" href={project.url} target="_blank" rel="noreferrer">
                      View repository <Icon name="external" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="education" className="section section-split" aria-labelledby="education-heading">
            <SectionHeading id="education-heading" japanese="学歴" title="Education" />
            <article className="education-row">
              <span className="education-icon"><Icon name="education" /></span>
              <div>
                <h3>Tokyo Denki University</h3>
                <p className="company" lang="ja">東京電機大学</p>
              </div>
              <p className="education-date">2015 – 2019</p>
            </article>
          </section>

          <section id="philosophy" className="section philosophy" aria-labelledby="philosophy-heading">
            <div className="philosophy-copy">
              <SectionHeading id="philosophy-heading" japanese="哲学" title="Philosophy" />
              <blockquote>{philosophies[0]}</blockquote>
              <div className="philosophy-notes">
                {philosophies.slice(1).map((quote) => <p key={quote}>{quote}</p>)}
              </div>
            </div>
            <img src={openingImage} alt="Illustrated portrait of Yuma Suzuki as a shinobi working on a laptop beneath cherry blossoms, with a sheathed dagger nearby" width="1672" height="941" loading="lazy" decoding="async" />
          </section>

          <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
            <SectionHeading id="contact-heading" japanese="連絡先" title="Get in touch" />
            <div className="contact-grid">
              {contacts.map((contact) => (
                <a key={contact.label} href={contact.href} target={contact.external ? '_blank' : undefined} rel={contact.external ? 'noreferrer' : undefined}>
                  <Icon name={contact.icon} />
                  <span><strong>{contact.label}</strong><small>{contact.value}</small></span>
                  <Icon name={contact.external ? 'external' : 'arrow'} />
                </a>
              ))}
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="footer-inner">
            <span>© 2027 Yuma Suzuki</span>
            <div className="footer-links">
              <a href="#philosophy">Philosophy</a>
              <a href="#top">Back to top <Icon name="up" /></a>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

export default App






