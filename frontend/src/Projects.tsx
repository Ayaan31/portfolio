import { useRef } from 'react'
import Icon from './Icon'
import { profile, projects, type Project } from './portfolio'
import './projects.css'

function ProjectGraphic({ id }: { id: Project['id'] }) {
  return (
    <div aria-hidden="true" className={'graphic ' + id}>
      {id === 'flight' && (
        <svg viewBox="0 0 360 150" fill="none" stroke="currentColor">
          <g className="radar">
            {[29, 53, 79, 109, 142].map(r => <circle key={r} cx="180" cy="76" r={r} />)}
            <path d="M0 76h360M180 0v150M100-4l160 160M260-4 100 156" />
          </g>
          <path d="M-10 130C67 129 100 117 153 89M211 60Q302 15 378 18" strokeWidth="1.6" strokeDasharray="5 6" />
          <g className="signal"><circle cx="86" cy="118" r="9" /><circle cx="86" cy="118" r="3" fill="currentColor" /></g>
          <g className="signal"><circle cx="285" cy="31" r="9" /><circle cx="285" cy="31" r="3" fill="currentColor" /></g>
          {/* Keep the fixed SVG position and rotation separate from the hover translation. */}
          <g className="plane-motion">
            <path className="plane" fill="currentColor" strokeLinejoin="round" strokeWidth="2"
              transform="translate(180 75) rotate(62)" d="M-3-16Q0-34 3-16L4-6 24 7v5L4 5 3 18 10 23v3L0 24-10 26v-3l7-5-1-13-20 7V7L-4-6Z" />
          </g>
        </svg>
      )}
      {id === 'keys' && (
        <div className="key-row">
          <span>Ctrl</span>
          <span><Icon name="up" size={24} /></span>
          <span>K</span>
        </div>
      )}
      {id === 'chip' && (
        <svg viewBox="0 0 360 150" fill="none" stroke="currentColor" strokeWidth="1.6">
          {[0, 180].map(angle => (
            <g key={angle} transform={'rotate(' + angle + ' 180 75)'}>
              <g className="traces">
                <path d="M147 52h-19L91 15H28M147 64h-30L99 46H78M147 75H50M147 86H91l-37 37H0M147 98h-27l-25 25H81M161 42V29L127-5M174 42V9m13 33V0m13 42v-8l17-17h30" />
                <circle cx="28" cy="15" r="3" /><circle cx="74" cy="46" r="4" /><circle cx="47" cy="75" r="3" />
                <circle cx="78" cy="123" r="3" /><circle cx="250" cy="17" r="3" />
              </g>
              <path d="M141 52h10m-10 12h10m-10 11h10m-10 11h10m-10 12h10M161 36v10m13-10v10m13-10v10m13-10v10" strokeWidth="3" />
            </g>
          ))}
          <rect x="151" y="46" width="58" height="58" rx="6" strokeWidth="2.4" />
          <rect className="silicon" x="163" y="58" width="34" height="34" rx="2" />
          <circle cx="158" cy="53" r="1.4" fill="currentColor" />
        </svg>
      )}
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const status = 'status' in project && <span className="project-status">{project.status}</span>

  return (
    <article className="project">
      <ProjectGraphic id={project.id} />
      <div className="card-copy">
        <h3>
          <button aria-haspopup="dialog" type="button" onClick={() => dialog.current?.showModal()}>
            <span>{project.title}{status}</span> <Icon name="arrow" />
          </button>
        </h3>
        <p>{project.summary}</p>
        <ul className="tags">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
      </div>
      <dialog ref={dialog} aria-labelledby={project.id + '-title'}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <div className="detail">
          <button className="icon-button close" type="button" aria-label="Close project"
            onClick={() => dialog.current?.close()}><Icon name="close" /></button>
          <span className="eyebrow">{project.category}</span>
          <h2 id={project.id + '-title'}>{project.title}{status}</h2>
          {project.details.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <a className="button primary" href={project.link} target="_blank" rel="noreferrer">
            {project.action} <Icon name="upRight" size={17} />
          </a>
        </div>
      </dialog>
    </article>
  )
}

export default function Projects() {
  return (
    <section className="container section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Featured projects</h2>
        <a className="text-link" href={profile.github + '?tab=repositories'} target="_blank" rel="noreferrer">
          View all on GitHub <Icon name="upRight" size={17} />
        </a>
      </div>
      <div className="project-grid">
        {projects.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  )
}
