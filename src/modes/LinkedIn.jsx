import { career, education, profile, projects, skills } from '../content.js'
import { ContactLinks, Icon, ProjectPreview, SectionHeading, SiteFooter, SiteHeader } from '../shared.jsx'
import './linkedin.css'

const navigation = [
  ['about', 'Profile', 'profile'],
  ['career', 'Career', 'career'],
  ['education', 'Education', 'education'],
  ['projects', 'Projects', 'projects'],
  ['skills', 'Skills', 'skills'],
  ['contact', 'Contact', 'mail'],
]

export default function LinkedIn() {
  return (
    <div id="top">
      <SiteHeader navigation={navigation} />

      <main id="main-content" className="page" tabIndex={-1}>
        <div className="main-column">
          <section id="about" className="card top-card" aria-labelledby="profile-heading">
            <div className="banner" aria-hidden="true" />
            <img className="avatar" src={profile.portrait} alt={profile.portraitAlt} width="833" height="831" fetchPriority="high" />
            <div className="top-card-body">
              <div>
                <h1 id="profile-heading">{profile.name}</h1>
                <p className="role">{profile.role}</p>
                <p className="specialties">{profile.specialties[0]}<br />{profile.specialties[1]}</p>
                <p className="location"><Icon name="pin" />{profile.location}</p>
              </div>
              <ul className="affiliations">
                <li><a href="#career"><span className="logo-tile"><Icon name="company" /></span>{career[0].company}</a></li>
                <li><a href="#education"><span className="logo-tile"><Icon name="education" /></span>{education.school}</a></li>
              </ul>
              <p className="hero-lead">{profile.lead}</p>
              <div className="hero-actions">
                <a className="button primary-button" href="#projects">View projects</a>
                <a className="button secondary-button" href="#contact">Get in touch</a>
              </div>
            </div>
          </section>

          <section className="card" aria-labelledby="intro-heading">
            <SectionHeading id="intro-heading" japanese="自己紹介" title="About me" />
            <div className="intro-copy">
              {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </section>

          <section id="career" className="card" aria-labelledby="career-heading">
            <SectionHeading id="career-heading" japanese="職務経歴" title="Career" />
            {career.map((job) => (
              <article className="entry" key={job.company}>
                <span className="logo-tile"><Icon name="company" /></span>
                <div>
                  <h3>{job.role}</h3>
                  <p className="company">{job.company} · {job.employment}</p>
                  <p className="entry-meta">
                    {job.period}
                    {job.current && <span className="current">Current position</span>}
                  </p>
                  <p className="entry-meta">{job.location}</p>
                </div>
              </article>
            ))}
          </section>

          <section id="education" className="card" aria-labelledby="education-heading">
            <SectionHeading id="education-heading" japanese="学歴" title="Education" />
            <article className="entry">
              <span className="logo-tile"><Icon name="education" /></span>
              <div>
                <h3>{education.school}</h3>
                <p className="company" lang="ja">{education.japanese}</p>
                <p className="entry-meta">{education.period}</p>
              </div>
            </article>
          </section>

          <section id="projects" className="card" aria-labelledby="projects-heading">
            <SectionHeading id="projects-heading" japanese="制作物" title="Selected projects" />
            {projects.map((project) => (
              <article className="project" key={project.title}>
                <ProjectPreview project={project} />
                <div>
                  <h3>{project.title}</h3>
                  <p className="entry-meta">{project.type}</p>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-highlights">
                    {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                  <ul className="project-stack" aria-label="Technology stack">
                    {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  <a className="button neutral-button" href={project.url} target="_blank" rel="noreferrer" aria-label={'View ' + project.title + ' repository'}>
                    View repository <Icon name="external" />
                  </a>
                </div>
              </article>
            ))}
          </section>

          <section id="skills" className="card" aria-labelledby="skills-heading">
            <SectionHeading id="skills-heading" japanese="技術スキル" title="Skills" />
            {skills.map((group) => (
              <article className="skill-group" key={group.title}>
                <h3><Icon name={group.icon} />{group.title}</h3>
                <ul>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </article>
            ))}
          </section>
        </div>

        <section id="contact" className="card contact-card" aria-labelledby="contact-heading">
          <SectionHeading id="contact-heading" japanese="連絡先" title="Get in touch" />
          <ContactLinks />
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
