import { useState } from 'react';
import { ME, SKILLS, PROJECTS, EXPERIENCE, EDUCATION } from './data.js';

const Ext = ({ href, className, children }) =>
  href ? <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a> : null;

export default function App() {
  const [open, setOpen] = useState(false);
  const links = [["LinkedIn", ME.linkedin], ["GitHub", ME.github], ["Credly", ME.credly]];

  return (
    <div className="container py-3">
      <nav className="navbar navbar-expand-md glass px-3 sticky-top" data-bs-theme="dark">
        <a className="navbar-brand" href="#home">
          <img src="favicon.svg" alt="John Paul Villanueva, home" width="40" height="40" />
        </a>
        <button className="navbar-toggler" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={"collapse navbar-collapse justify-content-end " + (open ? "show" : "")}>
          <ul className="navbar-nav">
            {["Skills", "Projects", "Certifications", "Contact"].map(s => (
              <li className="nav-item" key={s}>
                <a className="nav-link" href={"#" + s.toLowerCase()} onClick={() => setOpen(false)}>{s}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section id="home">
        <div className="glass p-4 p-md-5">
          <div className="row align-items-center g-4">
            <div className="col-md-8 order-2 order-md-1">
              <h1>{ME.name}</h1>
              <p className="lead my-4">IT professional who builds web and mobile apps, automates workflows with AI and n8n, and keeps networks and databases running.</p>
              <a className="btn btn-main me-2 mb-2" href="#projects">View projects</a>
              <a className="btn btn-outline-light mb-2" href="#contact">Contact me</a>
            </div>
            <div className="col-md-4 order-1 order-md-2 text-center">
              <img src="profile.png" alt={ME.name} className="profile-photo" />
            </div>
          </div>
        </div>
      </section>

      <section id="skills">
        <h2><i className="bi bi-tools section-icon" aria-hidden="true"></i> Skills</h2>
        <div className="row g-4">
          {SKILLS.map(s => (
            <div className="col-md-4" key={s.title}>
              <div className="glass p-4 h-100">
                <h3 className="h5">{s.title}</h3>
                <p>{s.text}</p>
                {s.tags.map(t => <span className="chip" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects">
        <h2><i className="bi bi-code-slash section-icon" aria-hidden="true"></i> Projects</h2>
        <div className="row g-4">
          {PROJECTS.map(p => (
            <div className="col-md-4" key={p.title}>
              <div className="glass p-4 h-100">
                <div className="project-icon"><i className={"bi " + p.icon} aria-hidden="true"></i></div>
                <h3 className="h5">{p.title}</h3>
                <p>{p.text}</p>
                {p.tags.map(t => <span className="chip" key={t}>{t}</span>)}
                <div><Ext href={p.link}>Open project</Ext></div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {[["experience", "Work experience", EXPERIENCE, "bi-briefcase"], ["education", "Education", EDUCATION, "bi-mortarboard"]].map(([id, heading, items, icon]) => (        <section id={id} key={id}>
          <h2><i className={"bi " + icon + " section-icon"} aria-hidden="true"></i>{heading}</h2>
          {items.map(i => (
            <div className="glass p-4 mb-3" key={i.title + i.dates}>
              <h3 className="h5">{i.title}</h3>
              <p className="mb-2">{i.place}, {i.dates}</p>
              <p className="mb-0">{i.text}</p>
            </div>
          ))}
        </section>
      ))}

      <section id="certifications">
        <h2><i className="bi bi-patch-check section-icon" aria-hidden="true"></i> Certifications</h2>
        <div className="glass p-4">
          <p className="mb-3">Verified badges and certifications are listed on Credly.</p>
          {ME.credly
            ? <Ext href={ME.credly} className="btn btn-main">View my Credly badges</Ext>
            : <p className="mb-0">Credly link coming soon.</p>}
        </div>
      </section>

      <section id="contact">
        <div className="glass p-4 p-md-5 text-center">
          <h2>Contact</h2>
          <p>Open to IT, development and automation opportunities.</p>
          {ME.email && <a className="btn btn-main m-1" href={"mailto:" + ME.email}>Email me</a>}
          {links.map(([label, url]) => <Ext key={label} href={url} className="btn btn-outline-light m-1">{label}</Ext>)}
        </div>
      </section>

      <footer className="text-center small py-3">© {new Date().getFullYear()} {ME.name}</footer>
    </div>
  );
}

