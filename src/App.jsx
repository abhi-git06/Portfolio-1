import { useEffect, useRef, useState } from 'react'
import HeroCanvas from './components/HeroCanvas'
import ProjectVisual from './components/ProjectVisual'
import ContactPanel from './components/ContactPanel'
import CountUp from './components/CountUp'
import { CERTIFICATIONS, EDUCATION, LINKS, PROJECTS, SKILL_GROUPS } from './data'

const NAV_ITEMS = [
  ['About', 'about'],
  ['Work', 'work'],
  ['Experience', 'experience'],
  ['Stack', 'skills'],
]

function Arrow({ direction = 'up-right' }) {
  return (
    <svg className={`arrow arrow-${direction}`} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 16 16 4M6 4h10v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Magnetic({ href, className = '', children, ...props }) {
  const ref = useRef(null)
  const Tag = href ? 'a' : 'button'
  const move = (event) => {
    if (document.documentElement.dataset.motion === 'off' || !window.matchMedia('(pointer: fine)').matches) return
    const rect = ref.current.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) * 0.12
    const y = (event.clientY - rect.top - rect.height / 2) * 0.12
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }
  const reset = () => { if (ref.current) ref.current.style.transform = '' }
  return <Tag ref={ref} href={href} className={`magnetic ${className}`} onMouseMove={move} onMouseLeave={reset} {...props}>{children}</Tag>
}

function SectionTag({ number, children, light = false }) {
  return <div className={`section-tag ${light ? 'section-tag-light' : ''}`} data-reveal><span>{number}</span><span>{children}</span><i /></div>
}

function ChennaiTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
    }).format(new Date()))
    update()
    const timer = setInterval(update, 1000)
    return () => clearInterval(timer)
  }, [])
  return <span>{time} IST</span>
}

function ProjectCard({ project, index }) {
  const visualRef = useRef(null)
  const tilt = (event) => {
    if (document.documentElement.dataset.motion === 'off' || !window.matchMedia('(pointer: fine)').matches) return
    const element = visualRef.current
    const rect = element.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    element.style.transform = `perspective(1100px) rotateX(${-y * 4}deg) rotateY(${x * 5}deg) scale(1.012)`
  }
  const reset = () => { if (visualRef.current) visualRef.current.style.transform = '' }

  return (
    <article className={`project-card tone-${project.tone} ${project.title.length > 38 ? 'project-long' : ''}`} style={{ '--project-i': index }} data-reveal>
      <div className="project-copy">
        <div className="project-kicker"><span>{project.number} / 06</span><span>{project.category}</span></div>
        <div className="project-title-block">
          <p className="project-context">{project.context}</p>
          <h3>{project.title}</h3>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-tech">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
        {project.link ? (
          <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
            <span>{project.linkLabel}</span><Arrow />
          </a>
        ) : (
          <div className="project-link project-link-static"><span>{project.context}</span><span>↗</span></div>
        )}
      </div>
      <div ref={visualRef} className="project-visual-wrap" data-cursor="EXPLORE" onMouseMove={tilt} onMouseLeave={reset}>
        <ProjectVisual type={project.visual} />
      </div>
    </article>
  )
}

function Skills() {
  const [open, setOpen] = useState(0)
  return (
    <div className="skills-list" data-reveal>
      {SKILL_GROUPS.map((group, index) => {
        const expanded = open === index
        return (
          <div className={`skill-item ${expanded ? 'skill-open' : ''}`} key={group.title}>
            <button type="button" onClick={() => setOpen(expanded ? -1 : index)} aria-expanded={expanded} aria-controls={`skill-panel-${index}`}>
              <span>{group.label}</span><strong>{group.title}</strong><i>{expanded ? '−' : '+'}</i>
            </button>
            <div className="skill-answer" id={`skill-panel-${index}`} aria-hidden={!expanded}>
              <div><div className="skill-pills">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function App() {
  const [contactOpen, setContactOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('about')
  const [toast, setToast] = useState('')
  const [intro, setIntro] = useState(() => {
    try {
      return !sessionStorage.getItem('abhishek-portfolio-intro') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    } catch { return false }
  })
  const [motion, setMotion] = useState(() => {
    try {
      const saved = localStorage.getItem('abhishek-portfolio-motion')
      return saved ? saved === 'on' : !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    } catch { return true }
  })
  const [theme, setTheme] = useState(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'))
  const progressRef = useRef(null)
  const cursorDotRef = useRef(null)
  const cursorRingRef = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('abhishek-portfolio-theme', theme) } catch { /* Storage is optional. */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f3f0e7' : '#11110f')
  }, [theme])

  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off'
    try { localStorage.setItem('abhishek-portfolio-motion', motion ? 'on' : 'off') } catch { /* Storage is optional. */ }
  }, [motion])

  useEffect(() => {
    if (!intro) return
    const timer = setTimeout(() => {
      setIntro(false)
      try { sessionStorage.setItem('abhishek-portfolio-intro', 'seen') } catch { /* Storage is optional. */ }
    }, 1450)
    return () => clearTimeout(timer)
  }, [intro])

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    if (!motion) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.07, rootMargin: '0px 0px -35px' })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [motion])

  useEffect(() => {
    let ticking = false
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update)
        ticking = true
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map(([, id]) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible[0]) setActive(visible[0].target.id)
    }, { rootMargin: '-20% 0px -55%', threshold: [0, 0.15, 0.35] })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!motion || !window.matchMedia('(pointer: fine)').matches) return
    const dot = cursorDotRef.current
    const frame = cursorRingRef.current
    if (!dot || !frame) return
    const label = frame.querySelector('.cursor-label')
    const SELECTOR = 'a, button, input, textarea, select, [data-cursor]'
    const labelFor = (el) => {
      if (el.dataset.cursor) return el.dataset.cursor
      if (el.matches('input, textarea, select')) return 'TYPE'
      if (el.matches('a[download]')) return 'SAVE'
      if (el.matches('a[target="_blank"]')) return 'OPEN'
      if (el.matches('a')) return 'GO'
      return 'CLICK'
    }
    let mx = -200
    let my = -200
    let cx = -200
    let cy = -200
    let cw = 34
    let ch = 34
    let target = null
    let visible = false
    const BG_ACCENT = '.contact, .tone-accent'
    const FILL_ACCENT = `${BG_ACCENT}, .button-accent, .header-contact, .profile-stamp`
    const DARK_INSIDE = '.contact-cta, .project-visual'
    const tone = (el) => {
      const node = el instanceof Element ? el : null
      frame.classList.toggle('on-accent', Boolean(node?.closest(BG_ACCENT)))
      dot.classList.toggle('on-fill', Boolean(node?.closest(FILL_ACCENT)) && !node.closest(DARK_INSIDE))
    }
    let inHero = false
    const refresh = (el) => {
      const node = el instanceof Element ? el : null
      tone(node)
      inHero = Boolean(node?.closest('.hero'))
      target = node ? node.closest(SELECTOR) : null
      frame.classList.toggle('cursor-active', Boolean(target))
      frame.classList.toggle('ring', inHero && !target)
      if (target) label.textContent = labelFor(target)
    }
    const onScroll = () => { if (visible) refresh(document.elementFromPoint(mx, my)) }
    let raf
    document.documentElement.classList.add('custom-cursor')
    const move = (event) => {
      mx = event.clientX
      my = event.clientY
      if (!visible) { cx = mx - 17; cy = my - 17; visible = true }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`
      dot.style.opacity = '1'
      frame.style.opacity = '1'
    }
    const over = (event) => refresh(event.target)
    const leave = () => { visible = false; frame.style.opacity = '0'; dot.style.opacity = '0' }
    const render = () => {
      const size = inHero && !target ? 40 : 34
      let tx = mx - size / 2
      let ty = my - size / 2
      let tw = size
      let th = size
      if (target && !document.contains(target)) target = null
      if (target) {
        const rect = target.getBoundingClientRect()
        if (rect.height < 520) {
          tx = rect.left - 7
          ty = rect.top - 7
          tw = rect.width + 14
          th = rect.height + 14
        }
      }
      cx += (tx - cx) * 0.22
      cy += (ty - cy) * 0.22
      cw += (tw - cw) * 0.22
      ch += (th - ch) * 0.22
      frame.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      frame.style.width = `${cw}px`
      frame.style.height = `${ch}px`
      raf = requestAnimationFrame(render)
    }
    document.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    document.documentElement.addEventListener('mouseleave', leave)
    window.addEventListener('scroll', onScroll, { passive: true })
    render()
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('custom-cursor')
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.documentElement.removeEventListener('mouseleave', leave)
      window.removeEventListener('scroll', onScroll)
    }
  }, [motion])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email)
      setToast('Email copied to clipboard')
    } catch {
      setToast(`Email: ${LINKS.email}`)
    }
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      {intro && <div className="intro-screen" aria-hidden="true"><div className="intro-index">PORTFOLIO / 2026</div><div className="intro-name"><span>ABHISHEK S</span></div><div className="intro-bottom"><span>CHENNAI, INDIA</span><span>FULL-STACK DEVELOPER</span></div></div>}
      <div className="scroll-progress" ref={progressRef} />
      <div className="cursor-dot" ref={cursorDotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={cursorRingRef} aria-hidden="true"><i /><i /><i /><i /><span className="cursor-label" /></div>

      <HeroCanvas enabled={motion} theme={theme} />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Abhishek S, back to top">AS<span>®</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map(([label, id]) => <a key={id} href={`#${id}`} className={active === id ? 'nav-active' : ''}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" type="button" onClick={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
            )}
          </button>
          <button className="motion-toggle" type="button" onClick={() => setMotion((value) => !value)} aria-pressed={motion} title="Toggle animations"><i className={motion ? 'motion-on' : ''} /><span>Motion {motion ? 'on' : 'off'}</span></button>
          <button className="header-contact" type="button" onClick={() => setContactOpen(true)}>Let’s talk <Arrow /></button>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-label="Toggle menu"><span /><span /></button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'menu-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-inner">
          <span className="mobile-menu-label">NAVIGATION / 2026</span>
          {NAV_ITEMS.map(([label, id], index) => <a key={id} href={`#${id}`} onClick={closeMenu}><span>0{index + 1}</span>{label}<Arrow /></a>)}
          <button type="button" onClick={() => { closeMenu(); setContactOpen(true) }}>Start a conversation <Arrow /></button>
        </div>
      </div>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-grid" aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
          <div className="hero-inner shell">
            <div className="hero-meta hero-enter">
              <span className="availability"><i /> OPEN TO INTERNSHIPS</span>
              <span>CHENNAI, INDIA</span>
              <ChennaiTime />
            </div>
            <h1 className="hero-title" aria-label="Abhishek S, Full-Stack Developer">
              <span className="hero-name-line"><span>ABHISHEK</span><span className="hero-initial">S</span></span>
              <span className="hero-sub-line"><small>FULL-STACK<br />DEVELOPER</small><i>EST. 2026</i></span>
            </h1>
            <div className="hero-statement hero-enter">
              <p>Useful software.<br /><em>Real-world impact.</em></p>
              <div className="hero-summary">
                <p>Computer Science undergraduate building full-stack, geospatial, and machine-learning products—from the first data pipeline to the final interface.</p>
                <div className="hero-buttons">
                  <Magnetic href="#work" className="button button-accent">Explore selected work <Arrow /></Magnetic>
                  <Magnetic href={LINKS.resume} className="button button-outline" download>Download résumé <span>↓</span></Magnetic>
                </div>
              </div>
            </div>
            <div className="hero-scroll" aria-hidden="true"><span>SCROLL TO DISCOVER</span><i>↓</i></div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true"><div className="ticker-track">
          {[0, 1].map((group) => <div className="ticker-group" key={group}>{['REACT', 'NODE.JS', 'TYPESCRIPT', 'POSTGRESQL', 'PYTHON', 'GOOGLE EARTH ENGINE', 'MEDIAPIPE', 'EXPRESS'].map((tech) => <span key={tech}>{tech}<i /></span>)}</div>)}
        </div></div>

        <section className="about section-paper" id="about">
          <div className="shell">
            <SectionTag number="01">PROFILE / EDUCATION</SectionTag>
            <div className="about-intro">
              <h2 data-reveal>Engineering ideas into<br /><em>useful, usable products.</em></h2>
              <div className="about-copy" data-reveal>
                <p>I’m Abhishek, a B.Tech Computer Science and Engineering student at SRM IST Ramapuram, Class of 2028. I work across full-stack web development, geospatial systems, and applied machine learning.</p>
                <p>At MSSRF, I built a live WebGIS platform that turns satellite-derived flood indices into an explorable map. I enjoy the space where solid data, thoughtful logic, and a clear interface meet.</p>
              </div>
            </div>
            <div className="about-grid">
              <figure className="profile-figure" data-reveal>
                <div className="profile-image profile-placeholder" role="img" aria-label="Portrait placeholder"><span>AS</span></div>
                <figcaption><span>ABHISHEK S / 2026</span><span>CHENNAI, TAMIL NADU</span></figcaption>
                <div className="profile-stamp" aria-hidden="true">
                  <svg viewBox="0 0 120 120"><defs><path id="stamp-path" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" /></defs><text><textPath href="#stamp-path" textLength="262" lengthAdjust="spacing">OPEN TO INTERNSHIPS • LET’S CONNECT •</textPath></text></svg>
                  <span>AS</span>
                </div>
              </figure>
              <div className="education-wrap" data-reveal>
                <div className="education-heading"><span>EDUCATION / ACADEMIC RECORD</span><span>03 ENTRIES</span></div>
                <div className="education-list">
                  {EDUCATION.map((item, index) => (
                    <div className="education-row" key={item.period}>
                      <div className="education-index">0{index + 1}</div>
                      <div><span className="education-period">{item.period}</span><h3>{item.school}</h3><p>{item.detail}</p></div>
                      <strong>{index === 0 ? <><CountUp end={9.49} decimals={2} /> <small>/ 10 CGPA</small></> : item.result}</strong>
                    </div>
                  ))}
                </div>
                <div className="education-note"><span>FOCUS</span><p>Full-stack systems, data-driven applications, and software built to be used beyond the classroom.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="work section-dark" id="work">
          <div className="shell">
            <SectionTag number="02" light>SELECTED WORK / 2025—2026</SectionTag>
            <div className="work-heading">
              <h2 data-reveal>Built to ship.<br /><em>Not just to show.</em></h2>
              <p data-reveal>Six projects across WebGIS, machine learning, backend architecture, client work, and civic technology. Scroll through the stack.</p>
            </div>
            <div className="project-stack">{PROJECTS.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
            <div className="work-footer" data-reveal><span>MORE CODE, EXPERIMENTS &amp; REPOSITORIES</span><Magnetic href={`${LINKS.github}?tab=repositories`} target="_blank" rel="noreferrer" className="button button-light">Explore GitHub <Arrow /></Magnetic></div>
          </div>
        </section>

        <section className="experience section-paper" id="experience">
          <div className="shell">
            <SectionTag number="03">EXPERIENCE / RESEARCH / CREDENTIALS</SectionTag>
            <div className="experience-layout">
              <div className="experience-heading" data-reveal><h2>Learning by<br /><em>building for real.</em></h2><p>Professional experience, peer-reviewed work, and continued study.</p></div>
              <div className="experience-content">
                <article className="internship" data-reveal>
                  <div className="internship-date"><span>JUN 2026 — JUL 2026</span><span>CHENNAI, IN</span></div>
                  <div className="internship-body"><span className="mini-label">GEOSPATIAL &amp; REMOTE SENSING INTERN</span><h3>M.S. Swaminathan<br />Research Foundation</h3><p>Built the Chennai Flood Vulnerability Index using React, Leaflet, Node.js, Express, and Google Earth Engine. Computed satellite-based flood and inundation indices and deployed the application on Vercel and Render.</p><div className="internship-links"><a href="https://drive.google.com/file/d/1YBy8ub9K_UkN9lajVmhlgF4esvxrz7nq/view?usp=sharing" target="_blank" rel="noreferrer">Internship certificate <Arrow /></a><a href="https://chennai-flood-vulnerability-index.vercel.app" target="_blank" rel="noreferrer">See the outcome <Arrow /></a></div></div>
                </article>

                <article className="publication" data-reveal>
                  <div className="publication-meta"><span>PUBLICATION / SEP 2026</span><span>ITM WEB OF CONFERENCES</span></div>
                  <h3>Blockchain-Based Agricultural Supply Chain Tracking System</h3>
                  <div className="publication-bottom"><p>Published at IC3AID 2026. A traceability system using Ethereum smart contracts, QR codes, and a full-stack web application to improve transparency and consumer trust.</p><a href="https://doi.org/10.1051/itmconf/20269004004" target="_blank" rel="noreferrer" aria-label="Read publication DOI"><span>READ DOI</span><Arrow /></a></div>
                </article>

                <div className="certifications" data-reveal>
                  <div className="cert-heading"><span>CERTIFICATIONS</span><span>NPTEL / 02</span></div>
                  {CERTIFICATIONS.map((cert) => <a className="cert-row" key={cert.id} href={cert.link} target="_blank" rel="noreferrer"><div className="cert-date">{cert.date}</div><div><h3>{cert.title}</h3><p>{cert.detail}</p><span>{cert.id}</span></div><Arrow /></a>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-dark" id="skills">
          <div className="shell">
            <SectionTag number="04" light>CAPABILITIES / LANGUAGES</SectionTag>
            <div className="skills-heading"><h2 data-reveal>A stack shaped by<br /><em>what I want to build.</em></h2><p data-reveal>From satellite imagery to database schemas, these are the tools I use to move an idea toward a working product.</p></div>
            <Skills />
            <div className="languages-block" data-reveal>
              <div className="languages-heading"><h3>Languages <em>I speak.</em></h3><p>Four languages, from native to conversational.</p></div>
              <div className="languages">
                {[['ENGLISH', 'Professional'], ['MALAYALAM', 'Native'], ['TAMIL', 'Fluent'], ['HINDI', 'Conversational']].map(([language, level], index) => <div key={language}><span>0{index + 1}</span><strong>{language}</strong><small>{level}</small></div>)}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="contact" id="contact">
        <div className="shell contact-inner">
          <div className="contact-topline" data-reveal><span>05 / START A CONVERSATION</span><span><i /> AVAILABLE FOR INTERNSHIPS</span></div>
          <h2 data-reveal>Have an idea?<br /><em>Let’s make it real.</em></h2>
          <div className="contact-middle" data-reveal>
            <div><p>Looking for an intern, building a product, or working on something interesting? My inbox is open.</p><button type="button" className="copy-email" data-cursor="COPY" onClick={copyEmail}>{LINKS.email}<span>COPY ↗</span></button></div>
            <Magnetic className="contact-cta" type="button" onClick={() => setContactOpen(true)}><span>LET’S<br />TALK</span><Arrow /></Magnetic>
          </div>
          <div className="footer-links" data-reveal>
            <div><span>FIND ME ONLINE</span><a href={LINKS.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a><a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a></div>
            <div><span>CONTACT</span><a href={`mailto:${LINKS.email}`}>Email <Arrow /></a><a href="tel:+917305328391">{LINKS.phone} <Arrow /></a></div>
            <div><span>DOCUMENTS</span><a href={LINKS.resume} download>Résumé / PDF <span>↓</span></a><a href="https://doi.org/10.1051/itmconf/20269004004" target="_blank" rel="noreferrer">Publication / DOI <Arrow /></a></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} ABHISHEK S</span><span>DESIGNED &amp; BUILT WITH INTENT</span><a href="#top">BACK TO TOP ↑</a></div>
        </div>
      </footer>

      <ContactPanel open={contactOpen} onClose={() => setContactOpen(false)} />
      {toast && <div className="toast" role="status">{toast}<button type="button" onClick={() => setToast('')} aria-label="Dismiss notification">×</button></div>}
    </>
  )
}