import { about, projects, skills } from '../data.js'
import { Social, Contact } from './Connect.jsx'

function About() {
  return (
    <>
      <p>{about.intro}</p>
      <h3>Education</h3><p>{about.education}</p>
      <h3>IT interests</h3><p>{about.interests}</p>
      <h3>Career goal</h3><p>{about.goal}</p>
    </>
  )
}

function Projects() {
  return (
    <div className="grid">
      {projects.map(p => (
        <article key={p.name}>
          {p.screenshot && <img src={p.screenshot} alt={p.name + ' screenshot'} />}
          <h3>{p.name}</h3>
          <p>{p.about}</p>
          <p><strong>Problem it solves:</strong> {p.problem}</p>
          <p><strong>Built with:</strong> {p.tech.join(', ')}</p>
          {p.link && <a href={p.link} target="_blank" rel="noreferrer">Open project</a>}
        </article>
      ))}
    </div>
  )
}

function Skills() {
  return (
    <div className="grid">
      {Object.entries(skills).map(([group, items]) => (
        <div key={group}>
          <h3>{group}</h3>
          <ul>{items.map(i => <li key={i}>{i}</li>)}</ul>
        </div>
      ))}
    </div>
  )
}

export default { about: About, projects: Projects, skills: Skills, social: Social, contact: Contact }
