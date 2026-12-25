import { contacts, profile } from './content.js'

const iconPaths = {
  profile: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7',
  career: 'M3 8h18v12H3z M9 8V4h6v4 M3 13h18',
  projects: 'M3 5h7l2 3h9v11H3z',
  company: 'M4 21V3h10v18 M14 9h6v12 M2 21h20 M8 7h2 M8 11h2 M8 15h2 M17 13h.01 M17 17h.01',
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
  files: 'M8 3h8l4 4v10H8z M15 3v5h5 M16 17v4H4V8h4',
  branch: 'M9 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z M9 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z M19 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z M7 7v10 M17 10c0 4-6 3-10 6',
  modes: 'M12 3a9 9 0 1 0 0 18c1.7 0 2.2-1.2 1.6-2.4-.8-1.6.2-3.1 2-3.1H18a3 3 0 0 0 3-3C21 7 17 3 12 3Z M7.5 12h.01 M9.5 7.8h.01 M14.5 7.5h.01',
}

export function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  )
}

export function SiteHeader({ navigation }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" aria-label="Yuma Suzuki, home">
            <span className="seal" aria-hidden="true">Y</span>
            {profile.name}
          </a>
          <nav aria-label="Main navigation">
            {navigation.map(([id, label, icon]) => (
              <a key={id} href={'#' + id}>{icon && <Icon name={icon} />}{label}</a>
            ))}
          </nav>
        </div>
      </header>
    </>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>© 2027 {profile.name}</span>
        <div className="footer-links">
          <a href="#top">Back to top <Icon name="up" /></a>
        </div>
      </div>
    </footer>
  )
}

export function SectionHeading({ id, japanese, title }) {
  return (
    <div className="section-heading">
      <span lang="ja">{japanese}</span>
      <h2 id={id}>{title}</h2>
    </div>
  )
}

export function ProjectPreview({ project }) {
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

export function ContactLinks() {
  return contacts.map((contact) => (
    <a className="contact-link" key={contact.label} href={contact.href} target={contact.external ? '_blank' : undefined} rel={contact.external ? 'noreferrer' : undefined}>
      <Icon name={contact.icon} />
      <span><strong>{contact.label}</strong><small>{contact.value}</small></span>
      <Icon name={contact.external ? 'external' : 'arrow'} />
    </a>
  ))
}
