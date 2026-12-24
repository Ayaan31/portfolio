import { useState } from 'react'
import Header from './Header'
import Icon from './Icon'
import Projects from './Projects'
import Timeline from './Timeline'
import { profile, roles, skills } from './portfolio'
import monument from './assets/islamabad.avif'
import monumentSmall from './assets/islamabad-small.avif'
import monumentFallback from './assets/islamabad.jpg'
import './App.css'

function SocialLinks() {
  return (
    <>
      <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Icon name="github" size={23} /></a>
      <a href={profile.linkedIn} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Icon name="linkedin" size={22} /></a>
    </>
  )
}

function About() {
  return (
    <section id="about" className="hero" aria-labelledby="name">
      <div className="monument" aria-hidden="true">
        <picture>
          <source type="image/avif" srcSet={monumentSmall + ' 960w, ' + monument + ' 1920w'}
            sizes="(max-width: 760px) 100vw, (max-width: 1570px) 62vw, 974px" />
          <img src={monumentFallback} alt="" fetchPriority="high" />
        </picture>
      </div>
      <div className="container">
        <div className="intro">
          <h1 id="name">{profile.name}</h1>
          <div className="bio">
            <p>
              I'm a <strong>computer science graduate</strong> passionate about building software and exploring new technologies.
              My interests include software development, cloud computing, data engineering and artificial intelligence.
            </p>
            <p>
              I'm passionate about building reliable, efficient, and scalable applications while exploring how artificial
              intelligence and emerging technologies can solve real-world problems. I enjoy working across the technology
              stack, from designing backend infrastructure to developing intuitive user-facing applications.
            </p>
          </div>
          <div className="actions">
            <a className="button primary" href="#projects">View projects <Icon name="down" size={18} /></a>
            <a className="button secondary" href="#contact"><Icon name="mail" size={18} /> Get in touch</a>
          </div>
          <div className="socials">
            <SocialLinks />
            <span className="location"><Icon name="pin" size={17} /> {profile.location}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="container section">
      <div className="section-heading">
        <h2 id="experience-title">Experience</h2>
        <a href={profile.resume} download className="text-link">Download Resume</a>
      </div>
      <Timeline roles={roles} />
    </section>
  )
}

function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="container section split">
      <h2 id="education-title">Education</h2>
      <div>
        <h3 className="school"><Icon name="education" size={28} />Rensselaer Polytechnic Institute</h3>
        <div className="degree">
          <p><strong>M.S. in Computer Science</strong>Concentration in Machine Learning</p>
          <time dateTime="2026-12">Dec 2026</time>
        </div>
        <div className="degree">
          <p><strong>B.S. in Computer Science and Information Technology and Web Science</strong>Dean’s Honor List · 3.61 GPA</p>
          <time dateTime="2025-12">Dec 2025</time>
        </div>
        <a className="text-link" href="https://www.coursera.org/account/accomplishments/verify/66S6T32JSQCJ"
          target="_blank" rel="noreferrer">IBM · Machine Learning with Apache Spark <Icon name="upRight" size={16} /></a>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="container section split">
      <h2 id="skills-title">Technical skills</h2>
      <dl className="skill-list">
        {skills.map(({ name, tools }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd><ul className="tags">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul></dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Contact() {
  const [message, setMessage] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setMessage('Email copied')
    } catch {
      setMessage('Select the email address to copy it manually.')
    }
    window.setTimeout(() => setMessage(''), 3000)
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="container section split">
      <h2 id="contact-title">Get in touch</h2>
      <div>
        <p>Have a question about my work or a project in mind? Send me an email.</p>
        <div className="email">
          <a href={'mailto:' + profile.email}>{profile.email}</a>
          <button type="button" className="icon-button" aria-label="Copy email address" onClick={copyEmail}>
            <Icon name={message === 'Email copied' ? 'check' : 'copy'} size={18} />
          </button>
          <span role="status">{message}</span>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <About />
        <Projects />
        <Experience />
        <Education />
        <Skills />
        <Contact />
      </main>
      <footer className="container">
        <div>
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <small className="credit">
            <a href="https://commons.wikimedia.org/wiki/File:National_Monument%2C_Islamabad%2C_Pakistan_by_ZILL_NIAZI.jpg">
              Pakistan Monument, Islamabad
            </a> by Zill Niazi · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
            {' '}· Resized with a gradient overlay
          </small>
        </div>
        <div className="socials"><SocialLinks /></div>
        <a href="#about">Back to top <Icon name="up" size={16} /></a>
      </footer>
    </>
  )
}
