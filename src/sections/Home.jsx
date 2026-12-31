import { profile } from '../data.js'

export default function Home() {
  return (
    <section id="home" className="home">
      <div>
        <h1>{profile.name}</h1>
        <p className="lead">{profile.intro}</p>
        <p>{profile.what}</p>
        <div className="actions">
          <a className="button primary" href="#projects">View my projects</a>
          <a className="button" href="#contact">Contact me</a>
        </div>
      </div>
      <div className="photo">
        {profile.photo
          ? <img src={profile.photo} alt={profile.name} />
          : <span role="img" aria-label="Profile picture placeholder">MLK</span>}
      </div>
    </section>
  )
}
