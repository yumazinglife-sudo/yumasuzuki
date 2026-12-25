import { useState } from 'react'
import { career, contacts, education, profile, projects, skills } from '../content.js'
import { ContactLinks, Icon } from '../shared.jsx'
import './vscode.css'

const json = (value) => JSON.stringify(value, null, 2)
const link = (label) => contacts.find((contact) => contact.label === label).href

// Every file is written from the shared content, so all modes always say the same thing
const files = [
  {
    name: 'profile.md',
    language: 'Markdown',
    code: `# ${profile.name}\n\n**${profile.role}**\n${profile.location}\n\n${profile.specialties.map((item) => '- ' + item).join('\n')}\n\n> ${profile.lead}`,
    Preview: ProfilePreview,
  },
  { name: 'about.md', language: 'Markdown', code: `## About me\n\n${profile.about.join('\n\n')}` },
  { name: 'career.json', language: 'JSON', code: json(career) },
  { name: 'skills.yml', language: 'YAML', code: skills.map((group) => `${group.title}:\n${group.items.map((item) => '  - ' + item).join('\n')}`).join('\n\n') },
  {
    name: 'projects.ts',
    language: 'TypeScript',
    code: 'export const projects = ' + json(projects.map(({ title, type, description, highlights, stack, url }) => ({ title, type, description, highlights, stack, url }))).replace(/^(\s*)"(\w+)":/gm, '$1$2:'),
    Preview: ProjectsPreview,
  },
  { name: 'education.json', language: 'JSON', code: json(education) },
  { name: 'contact.json', language: 'JSON', code: json(Object.fromEntries(contacts.map((contact) => [contact.label.toLowerCase(), contact.href]))), Preview: ContactPreview },
]

function ProfilePreview({ open }) {
  return (
    <div className="preview-profile">
      <img src={profile.portrait} alt={profile.portraitAlt} width="833" height="831" />
      <h1>{profile.name}</h1>
      <p><strong>{profile.role}</strong></p>
      <p>{profile.location}</p>
      <ul>{profile.specialties.map((item) => <li key={item}>{item}</li>)}</ul>
      <blockquote>{profile.lead}</blockquote>
      <div className="preview-actions">
        <button type="button" onClick={() => open('projects.ts')}>View projects</button>
        <button type="button" className="quiet" onClick={() => open('contact.json')}>Get in touch</button>
      </div>
    </div>
  )
}

function ProjectsPreview() {
  return projects.map((project) => (
    <article key={project.title} className="preview-project">
      <h2>{project.title}</h2>
      {project.image && <a href={project.image} target="_blank" rel="noreferrer"><img src={project.image} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} /></a>}
      <p>{project.description}</p>
      <a href={project.url} target="_blank" rel="noreferrer">View repository</a>
    </article>
  ))
}

function ContactPreview() {
  return <div className="preview-contact"><h2>Get in touch</h2><ContactLinks /></div>
}

const rules = {
  Markdown: /(?<heading>^#+ .*)|(?<bold>\*\*.+?\*\*)|(?<quote>^> .*)|(?<mark>^- )/g,
  YAML: /(?<key>^[^\s-].*(?=:$))|(?<mark>^ {2}- )|(?<string>(?<=^ {2}- ).+)/g,
  JSON: /(?<key>"[^"]*"(?=:))|(?<string>"(?:[^"\\]|\\.)*")|(?<keyword>\btrue\b)/g,
  TypeScript: /(?<control>^export\b)|(?<keyword>\bconst\b)|(?<key>\b\w+(?=:\s))|(?<string>"(?:[^"\\]|\\.)*")|(?<variable>(?<=const )\w+)/g,
}

function Token({ kind, text }) {
  const [, before, url, after] = text.match(/^(")((?:https?:|mailto:)[^"]+)(")$/) ?? []
  if (!url) return <span className={'tok-' + kind}>{text}</span>
  return <span className="tok-string">{before}<a href={url} target={url.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{url}</a>{after}</span>
}

function CodeLine({ text, language }) {
  const parts = []
  let end = 0
  for (const match of text.matchAll(rules[language])) {
    if (match.index > end) parts.push(text.slice(end, match.index))
    const kind = Object.keys(match.groups).find((name) => match.groups[name] !== undefined)
    parts.push(<Token key={match.index} kind={kind} text={match[0]} />)
    end = match.index + match[0].length
  }
  // Wrapped lines keep their indentation
  return <div className="line" style={{ '--indent': text.match(/^\s*/)[0].length + 'ch' }}><code>{parts}{text.slice(end) || (parts.length ? '' : '\n')}</code></div>
}

export default function VSCode() {
  const [active, setActive] = useState(files[0].name)
  const file = files.find(({ name }) => name === active)
  const fileButton = (className) => ({ name }) => (
    <button key={name} type="button" className={className} aria-current={name === active ? 'page' : undefined} onClick={() => setActive(name)}>
      <span className={'file-icon ext-' + name.split('.')[1]} aria-hidden="true" />{name}
    </button>
  )

  return (
    <div className="vscode">
      <header className="titlebar">
        <span className="menus" aria-hidden="true"><b>Y</b><i>File</i><i>Edit</i><i>Selection</i><i>View</i><i>Go</i><i>Run</i></span>
        <span className="window-title">{active} — yumasuzuki</span>
      </header>

      <div className="activity-bar">
        <button type="button" aria-label="Profile" title="Profile" aria-current="page" onClick={() => setActive('profile.md')}><Icon name="files" /></button>
        <a href={link('GitHub')} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Icon name="github" /></a>
        <a href={link('LinkedIn')} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Icon name="linkedin" /></a>
        <a href={link('Email')} aria-label="Email" title="Email"><Icon name="mail" /></a>
      </div>

      <nav className="explorer" aria-label="Files">
        <p>Explorer</p>
        <p className="folder">yumasuzuki</p>
        {files.map(fileButton('file'))}
      </nav>

      <main className="editor">
        <nav className="tabs" aria-label="Open files">{files.map(fileButton('tab'))}</nav>
        <div className={file.Preview ? 'panes split' : 'panes'} key={active}>
          <div className="code" role="region" aria-label={active} tabIndex={0}>
            {file.code.split('\n').map((text, index) => <CodeLine key={index} text={text} language={file.language} />)}
          </div>
          {file.Preview && <section className="preview" aria-label={'Preview of ' + active}><file.Preview open={setActive} /></section>}
        </div>
        <section className="terminal" aria-label="Terminal">
          <p className="terminal-title">Terminal</p>
          <p><b>yuma@tokyo</b>:<i>~/portfolio</i>$ whoami</p>
          <p>{profile.name}, {profile.role}</p>
          <p><b>yuma@tokyo</b>:<i>~/portfolio</i>$ git remote get-url origin</p>
          <p><a href={link('GitHub')} target="_blank" rel="noreferrer">{link('GitHub')}</a></p>
          <p aria-hidden="true"><b>yuma@tokyo</b>:<i>~/portfolio</i>$ <span className="cursor" /></p>
        </section>
      </main>

      <footer className="statusbar">
        <span><Icon name="branch" /> main</span>
        <span className="status-end"><span>{profile.location}</span><span>UTF-8</span><span>{file.language}</span></span>
      </footer>
    </div>
  )
}
