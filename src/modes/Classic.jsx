import { career, education, profile, projects, skills } from '../content.js'
import { ContactLinks, Icon, ProjectPreview, SectionHeading, SiteFooter, SiteHeader } from '../shared.jsx'
import './classic.css'
import './immersive.css'

const navigation = [
  ['about', 'Profile'],
  ['career', 'Career'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['contact', 'Contact'],
]

const [firstName, lastName] = profile.name.split(' ')

export default function Classic() {
  return (
    <div id="top">
      <SiteHeader navigation={navigation} />

      <main id="main-content" className="page" tabIndex={-1}>
        <section id="about" className="hero" aria-labelledby="profile-heading">
          <div className="hero-copy">
            <p className="eyebrow"><Icon name="pin" /> {profile.location}</p>
            <h1 id="profile-heading">{firstName}<br />{' '}{lastName}<span className="name-dot" aria-hidden="true">.</span></h1>
            <p className="role">{profile.role}</p>
            <p className="specialties">{profile.specialties[0]}<br />{profile.specialties[1]}</p>
            <p className="hero-lead">{profile.lead}</p>
            <div className="hero-actions">
              <a className="button primary-button" href="#projects">View projects <Icon name="arrow" /></a>
              <a className="button secondary-button" href="#contact">Get in touch</a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-frame">
              <img src={profile.portrait} alt={profile.portraitAlt} width="833" height="831" fetchPriority="high" />
            </div>
          </figure>
        </section>

        <section className="section introduction" aria-labelledby="intro-heading">
          <SectionHeading id="intro-heading" japanese="自己紹介" title="About me" />
          <div className="intro-copy">
            {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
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
              <h3>{education.school}</h3>
              <p className="company" lang="ja">{education.japanese}</p>
            </div>
            <p className="education-date">{education.period}</p>
          </article>
        </section>

        <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
          <SectionHeading id="contact-heading" japanese="連絡先" title="Get in touch" />
          <div className="contact-grid"><ContactLinks /></div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
