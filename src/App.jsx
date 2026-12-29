import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import './App.css'

const projects = [
  { number:'01', name:'ResolveNow', type:'Full-stack platform', description:'A complaint management platform that gives citizens, organizations, staff, and administrators a controlled path from submission to resolution.', stack:['React','Node.js','PostgreSQL','Socket.IO','Redis'], features:['Role-based complaint workflows','Protected uploads and authorization','Map-based complaint visualization','Validation, pagination, logging, and tests'], repo:'https://github.com/aadityasigdel/ResolveNow', accent:'teal' },
  { number:'02', name:'CodeNLearn', type:'Learning platform', description:'An interactive coding and learning platform built around practice, feedback, and measurable study progress.', stack:['React','Node.js','Express','PostgreSQL','Playwright'], features:['Browser-based coding exercises','Visible output, errors, tests, and timeouts','Progress, notes, bookmarks, and study tools','Vitest and Playwright coverage'], repo:'https://github.com/aadityasigdel/CodeNLearn', accent:'blue' },
  { number:'03', name:'AceUltimateTools', type:'Client-side utility suite', description:'A privacy-focused collection of document, image, and PDF utilities that keeps supported processing close to the user.', stack:['React','TypeScript','Vite','Zustand','PDF-Lib'], features:['Client-side document processing','File conversion workflows','PDF, image, and document utilities','Automated browser testing'], repo:'https://github.com/aadityasigdel/AceUltimateTools', accent:'amber' },
  { number:'04', name:'UltimumAI', type:'Local-first desktop workspace', description:'An experimental Electron workspace for local project context, SQLite persistence, and provider-isolated workflows.', stack:['Electron','React','TypeScript','SQLite','Playwright'], features:['Local project and memory workflows','SQLite persistence with better-sqlite3','Import and recovery flows','Desktop architecture with Vitest tests'], repo:'https://github.com/aadityasigdel/UltimumAI', accent:'purple' },
]
const skillGroups = [['Frontend','React','JavaScript','TypeScript','Redux Toolkit','Tailwind CSS'],['Backend','Node.js','Express','REST APIs','Socket.IO','Axios'],['Data & delivery','PostgreSQL','Prisma','Redis','Docker','Git'],['Quality','Playwright','Vitest','Validation','Logging','Accessibility']]
const Arrow = () => <span aria-hidden="true">↗</span>

function ParticleField() {
  const mountRef = useRef(null)
  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, mount.clientWidth / mount.clientHeight, 0.1, 100)
    camera.position.z = 5
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    mount.appendChild(renderer.domElement)
    const geometry = new THREE.BufferGeometry()
    const points = new Float32Array(900 * 3)
    for (let i = 0; i < points.length; i += 3) { points[i] = (Math.random() - 0.5) * 9; points[i + 1] = (Math.random() - 0.5) * 6; points[i + 2] = (Math.random() - 0.5) * 5 }
    geometry.setAttribute('position', new THREE.BufferAttribute(points, 3))
    const material = new THREE.PointsMaterial({ color: 0x4dffd2, size: 0.018, transparent: true, opacity: 0.8 })
    const particles = new THREE.Points(geometry, material)
    scene.add(particles)
    const pointer = { x: 0, y: 0 }
    const onMove = (event) => { pointer.x = (event.clientX / window.innerWidth - 0.5) * 0.18; pointer.y = (event.clientY / window.innerHeight - 0.5) * 0.12 }
    const onResize = () => { camera.aspect = mount.clientWidth / mount.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(mount.clientWidth, mount.clientHeight) }
    window.addEventListener('pointermove', onMove); window.addEventListener('resize', onResize)
    let frame
    const animate = () => { particles.rotation.y += 0.0008; particles.rotation.x += 0.00025; particles.position.x += (pointer.x - particles.position.x) * 0.025; particles.position.y += (-pointer.y - particles.position.y) * 0.025; renderer.render(scene, camera); frame = requestAnimationFrame(animate) }
    animate()
    return () => { cancelAnimationFrame(frame); window.removeEventListener('pointermove', onMove); window.removeEventListener('resize', onResize); geometry.dispose(); material.dispose(); renderer.dispose(); mount.removeChild(renderer.domElement) }
  }, [])
  return <div className="particle-field" ref={mountRef} aria-hidden="true" />
}

function App() {
  return <div className="site-shell">
    <header className="topbar"><a className="wordmark" href="#top" aria-label="Aaditya Sigdel home"><span>AS</span> Aaditya Sigdel</a><nav aria-label="Primary navigation"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#about">About</a><a className="nav-cta" href="#contact">Let&apos;s talk <Arrow /></a></nav></header>
    <main id="top">
      <section className="hero wrap"><ParticleField /><div className="hero-copy"><p className="eyebrow"><span className="status-dot" /> SYSTEM ONLINE · AVAILABLE FOR OPPORTUNITIES</p><h1>Full-stack developer building <em>reliable</em> web and desktop applications.</h1><p className="hero-lede">I&apos;m Aaditya — a developer in Koshi, Nepal focused on thoughtful interfaces, dependable Node.js backends, and product decisions that hold up beyond the demo.</p><div className="hero-actions"><a className="button button-dark" href="#work">View projects <Arrow /></a><a className="button button-ghost" href="#contact">Contact me <Arrow /></a></div><div className="social-row"><a href="https://github.com/aadityasigdel" target="_blank" rel="noreferrer">GitHub <Arrow /></a><a href="https://www.linkedin.com/in/aaditya-sigdel-902539284/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a></div></div><div className="hero-aside" aria-label="Developer profile summary"><div className="profile-mark">AS</div><div><p className="aside-label">NODE / REACT / SYSTEMS</p><p className="aside-value">Koshi, Nepal</p></div><div className="aside-rule" /><div><p className="aside-label">CURRENT MODE</p><p className="aside-value">Building with intent_</p></div></div></section>
      <section id="about" className="intro-band"><div className="wrap intro-grid"><p className="section-kicker">01 / The short version</p><div><h2>I like the part where a product becomes dependable.</h2><p>I&apos;m completing a BSc (Hons) Computing degree while building full-stack systems that connect clear user flows to well-structured data and APIs. My strongest work sits at the intersection of frontend craft, backend reasoning, and a healthy respect for edge cases.</p></div></div></section>
      <section className="skills-section wrap"><div className="section-heading"><div><p className="section-kicker">02 / Toolkit</p><h2>Technical range, grounded in practice.</h2></div><p>These are the tools I reach for when turning an idea into something testable and useful.</p></div><div className="skills-grid">{skillGroups.map(([title,...items])=><div className="skill-group" key={title}><h3>{title}</h3><div className="skill-list">{items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div></section>
      <section id="work" className="work-section"><div className="wrap"><div className="section-heading"><div><p className="section-kicker">03 / Selected work</p><h2>Projects with a reason to exist.</h2></div><p>Each project is a chance to make a system clearer — for the person using it and the developer maintaining it.</p></div><div className="project-list">{projects.map(project=><article className={`project-card ${project.accent}`} key={project.name}><div className="project-top"><span className="project-number">{project.number}</span><span className="project-type">{project.type}</span><a className="project-link" href={project.repo} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>GitHub <Arrow /></a></div><div className="project-body"><div><h3>{project.name}</h3><p>{project.description}</p></div><div className="project-detail"><p className="detail-label">Built around</p><ul>{project.features.map(feature=><li key={feature}>{feature}</li>)}</ul></div></div><div className="stack">{project.stack.map(item=><span key={item}>{item}</span>)}</div></article>)}</div></div></section>
      <section id="experience" className="experience-section wrap"><div className="section-heading"><div><p className="section-kicker">04 / Experience</p><h2>Learning in production contexts.</h2></div></div><div className="experience-row"><div className="experience-date">Jun — Sep 2025</div><div><h3>Frontend Developer Intern <span>· A1 IT Innovation Pvt. Ltd.</span></h3><p>Built rider and vehicle management interfaces with React and Redux Toolkit, including paginated directories and location-based views. Integrated Google Maps, REST APIs, and Axios; contributed React and Electron features, responsive Tailwind pages, and email/OAuth-related functionality.</p></div></div><div className="experience-row education-row"><div className="experience-date">2022 — 2026</div><div><h3>BSc (Hons) Computing <span>· First-Class Honours</span></h3><p>Itahari International College · Affiliated with London Metropolitan University</p></div></div></section>
      <section className="capabilities-band"><div className="wrap capability-grid"><p className="section-kicker">05 / Engineering approach</p><div className="capability-list"><div><strong>Make the flow legible.</strong><span>Clear states, useful feedback, and interfaces that explain themselves.</span></div><div><strong>Keep the boundary honest.</strong><span>Authorization, validation, persistence, and failure paths are part of the feature.</span></div><div><strong>Leave a trail.</strong><span>Tests, logs, and small decisions make the next change safer.</span></div></div></div></section>
      <section id="contact" className="contact-section wrap"><p className="section-kicker">06 / Start a conversation</p><div className="contact-content"><p className="terminal-line">$ ./connect --with aaditya</p><h2>Have a product that needs a careful builder?</h2><a className="email-link" href="mailto:aadityasigdel953@gmail.com">aadityasigdel953@gmail.com <Arrow /></a><p>Koshi, Nepal · +977 9815874706</p></div></section>
    </main><footer className="footer wrap"><span>© 2025 Aaditya Sigdel</span><span>Built with React · Designed for clarity</span><a href="#top">Back to top ↑</a></footer>
  </div>
}
export default App
