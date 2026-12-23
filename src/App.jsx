import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Menu, Volume2, VolumeX, X } from 'lucide-react'
import { siteContent } from './siteContent'
import { createSectionAudio } from './sectionAudio'

const logo = siteContent.hero.logoPoster

const fadeUp = (reduce, delay = 0) => ({
  initial: reduce ? false : { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: reduce ? 0 : 0.7, delay },
})

function useCompactMedia() {
  // Default true so phones never briefly pull the full desktop encodes.
  const [compact, setCompact] = useState(true)

  useEffect(() => {
    const narrow = window.matchMedia('(max-width: 800px)')
    const coarse = window.matchMedia('(pointer: coarse)')
    const sync = () => setCompact(narrow.matches || coarse.matches)
    sync()
    narrow.addEventListener?.('change', sync)
    coarse.addEventListener?.('change', sync)
    return () => {
      narrow.removeEventListener?.('change', sync)
      coarse.removeEventListener?.('change', sync)
    }
  }, [])

  return compact
}

function useForceLogoPlayback(deps = []) {
  useEffect(() => {
    const playAll = () => {
      document.querySelectorAll('video.logo-video').forEach((video) => {
        video.muted = true
        video.playsInline = true
        const start = () => video.play().catch(() => {})
        if (video.readyState >= 2) start()
        else video.addEventListener('loadeddata', start, { once: true })
      })
    }
    playAll()
    const onReveal = () => playAll()
    document.addEventListener('touchstart', onReveal, { once: true, passive: true })
    document.addEventListener('click', onReveal, { once: true })
    return () => {
      document.removeEventListener('touchstart', onReveal)
      document.removeEventListener('click', onReveal)
    }
  }, deps)
}

function BrandMark() {
  return (
    <img
      className="brand-video"
      src={logo}
      alt=""
      width="27"
      height="27"
      loading="eager"
      decoding="async"
      aria-hidden="true"
    />
  )
}

function LogoMotion({ reduce, compact }) {
  return (
    <div className="logo-stage" aria-label="Animated Peregen AI orbital logo">
      <div className="logo-halo logo-halo--one" />
      <div className="logo-halo logo-halo--two" />
      <motion.video
        className="logo-video"
        src={compact ? siteContent.hero.logoVideoMobile : siteContent.hero.logoVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={logo}
        aria-label="Peregen AI orbital logo animation"
        animate={reduce ? undefined : { y: [0, -8, 0], rotate: [-1, 1, -1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <span className="logo-caption">The architecture of persistent presence.</span>
    </div>
  )
}

function CapabilitiesMedia({ compact }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { rootMargin: '80px 0px', threshold: 0.15 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={videoRef}
      className="capabilities-video"
      src={compact ? siteContent.hero.backgroundVideoMobile : siteContent.hero.backgroundVideo}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    />
  )
}

function PremiseMedia() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined
    let visible = false
    const sync = () => {
      if (visible && !document.hidden) video.play().catch(() => {})
      else video.pause()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    }, { threshold: 0.15 })
    observer.observe(video)
    document.addEventListener('visibilitychange', sync)
    document.addEventListener('pointerdown', sync, { passive: true })
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      document.removeEventListener('pointerdown', sync)
      video.pause()
    }
  }, [])

  return <video ref={videoRef} className="manifesto-video" src="/premise-background-clean.mp4" poster="/premise-background-clean.jpg" muted loop playsInline preload="metadata" aria-hidden="true" />
}

function PrinciplesMedia() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { rootMargin: '80px 0px', threshold: 0.15 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={videoRef}
      className="principles-video"
      src={siteContent.principlesBackgroundVideo}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    />
  )
}

function OrbitalCursor({ reduce }) {
  const [cursor, setCursor] = useState({ x: -100, y: -100 })
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined

    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const particles = []
    const cometImage = new Image()
    const cometBuffer = document.createElement('canvas')
    cometBuffer.width = 220
    cometBuffer.height = 220
    const cometBufferContext = cometBuffer.getContext('2d')
    let cometReady = false

    const prepareComet = () => {
      if (cometReady || !cometImage.complete || !cometImage.naturalWidth) return
      cometBufferContext.clearRect(0, 0, cometBuffer.width, cometBuffer.height)
      cometBufferContext.drawImage(cometImage, 0, 0, cometBuffer.width, cometBuffer.height)
      const cometPixels = cometBufferContext.getImageData(0, 0, cometBuffer.width, cometBuffer.height)
      for (let pixel = 0; pixel < cometPixels.data.length; pixel += 4) {
        const brightness = Math.max(cometPixels.data[pixel], cometPixels.data[pixel + 1], cometPixels.data[pixel + 2])
        cometPixels.data[pixel + 3] = brightness < 18 ? 0 : Math.min(255, Math.round((brightness - 18) * 1.8))
      }
      cometBufferContext.putImageData(cometPixels, 0, 0)
      cometReady = true
    }

    cometImage.onload = prepareComet
    cometImage.src = siteContent.interactions.cometAsset
    if (cometImage.complete) {
      prepareComet()
    }
    let cometDirection = 0
    let pointerPosition = { x: -100, y: -100 }
    let lastPointer = null
    let frame
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * pixelRatio
      canvas.height = window.innerHeight * pixelRatio
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }
    const handleMove = (event) => {
      setCursor({ x: event.clientX, y: event.clientY })
      pointerPosition = { x: event.clientX, y: event.clientY }
      if (!lastPointer) { lastPointer = { x: event.clientX, y: event.clientY }; return }
      const dx = event.clientX - lastPointer.x
      const dy = event.clientY - lastPointer.y
      const distance = Math.hypot(dx, dy)
      if (distance < 1) return
      const direction = Math.atan2(dy, dx)
      cometDirection = direction
      const perpendicular = direction + Math.PI / 2
      const count = reduce ? 4 : 17
      for (let index = 0; index < count; index += 1) {
        const tailDistance = Math.random() * Math.min(220, 36 + distance * 6)
        const spread = (Math.random() - 0.5) * Math.min(42, 4 + tailDistance * 0.34)
        const x = event.clientX - Math.cos(direction) * tailDistance + Math.cos(perpendicular) * spread
        const y = event.clientY - Math.sin(direction) * tailDistance + Math.sin(perpendicular) * spread
        const drift = (Math.random() - 0.5) * 0.75
        const speed = 0.18 + Math.random() * 0.9
        const hues = [190, 198, 210, 224, 244]
        particles.push({ x, y, vx: -Math.cos(direction) * speed + Math.cos(perpendicular) * drift, vy: -Math.sin(direction) * speed + Math.sin(perpendicular) * drift, life: 1, size: 0.45 + Math.random() * 1.65, hue: hues[Math.floor(Math.random() * hues.length)] })
      }
      lastPointer = { x: event.clientX, y: event.clientY }
    }

    const draw = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight)
      if (!cometReady && cometImage.complete) {
        prepareComet()
      }
      if (cometReady && pointerPosition.x >= 0 && pointerPosition.y >= 0) {
        const cometSize = reduce ? 105 : 185
        context.save()
        context.globalCompositeOperation = 'screen'
        context.globalAlpha = reduce ? 0.55 : 0.82
        context.translate(pointerPosition.x, pointerPosition.y)
        context.rotate(cometDirection + Math.PI + 0.42)
        context.drawImage(cometBuffer, -cometSize / 2, -cometSize / 2, cometSize, cometSize)
        context.restore()
      }
      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index]
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vx *= 0.985
        particle.vy += 0.012
        particle.life -= reduce ? 0.03 : 0.015
        if (particle.life <= 0) { particles.splice(index, 1); continue }
        context.save()
        context.globalAlpha = particle.life * 0.82
        context.strokeStyle = `hsla(${particle.hue}, 100%, 78%, ${particle.life})`
        context.shadowColor = `hsla(${particle.hue}, 100%, 70%, .9)`
        context.shadowBlur = 8
        context.lineWidth = particle.size * 0.8
        context.beginPath()
        context.moveTo(particle.x, particle.y)
        context.lineTo(particle.x - particle.vx * 5, particle.y - particle.vy * 5)
        context.stroke()
        context.fillStyle = `hsla(${particle.hue}, 100%, 82%, ${particle.life})`
        context.beginPath()
        context.arc(particle.x, particle.y, particle.size * 0.8, 0, Math.PI * 2)
        context.fill()
        context.restore()
      }
      frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', handleMove)
    frame = requestAnimationFrame(draw)
    return () => { window.removeEventListener('resize', resize); window.removeEventListener('pointermove', handleMove); cancelAnimationFrame(frame) }
  }, [reduce])

  return (
    <div className="cursor-system" aria-label={siteContent.interactions.cursorLabel} aria-hidden="true">
      <canvas ref={canvasRef} className="cursor-canvas" aria-label={siteContent.interactions.cursorTrail} />
      <span className="cursor-orbit" style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }}><img src={logo} alt="" /></span>
    </div>
  )
}

function SocialLinks() {
  return (
    <nav className="social-links" aria-label="Social media">
      <a href={siteContent.social.facebook} target="_blank" rel="noreferrer" aria-label="Peregen AI on Facebook">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-3.3 0-5 1.9-5 5v3H6v4h3v8h4v-8h3.3l.7-4H13V9c0-.7.3-1 1-1Z" fill="currentColor" /></svg>
      </a>
      <a href={siteContent.social.linkedin} target="_blank" rel="noreferrer" aria-label="Peregen AI on LinkedIn">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 7.1A2.1 2.1 0 1 0 5.2 3a2.1 2.1 0 0 0 0 4.1ZM3.4 21h3.6V9H3.4v12ZM9.2 9v12h3.6v-6.3c0-1.7.3-3.3 2.4-3.3 2 0 2 1.9 2 3.4V21h3.6v-6.9c0-3.4-.7-6-4.7-6-1.9 0-3.2 1-3.7 1.9h-.1V9H9.2Z" fill="currentColor" /></svg>
      </a>
    </nav>
  )
}

function BrandText({ children }) {
  return String(children).split(/(Peregen ?AI)/g).map((part, index) => part.match(/^Peregen ?AI$/) ? <span key={index}>Peregen <span className="brand-name-ai">AI</span></span> : part)
}

function PortfolioTrace() {
  return (
    <span className="portfolio-trace" aria-hidden="true">
      <i className="portfolio-trace-edge portfolio-trace-edge--t" />
      <i className="portfolio-trace-edge portfolio-trace-edge--r" />
      <i className="portfolio-trace-edge portfolio-trace-edge--b" />
      <i className="portfolio-trace-edge portfolio-trace-edge--l" />
    </span>
  )
}

function PortfolioOrbit() {
  return (
    <div className="portfolio-orbit" aria-hidden="true">
      <i className="portfolio-orbit-dot portfolio-orbit-dot--main" />
      <span className="portfolio-orbit-ring portfolio-orbit-ring--a"><i className="portfolio-orbit-dot" /></span>
      <span className="portfolio-orbit-ring portfolio-orbit-ring--b"><i className="portfolio-orbit-dot" /></span>
      <span className="portfolio-orbit-ring portfolio-orbit-ring--c"><i className="portfolio-orbit-dot" /></span>
    </div>
  )
}

function App() {
  const reduce = useReducedMotion()
  const compact = useCompactMedia()
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [honey, setHoney] = useState('')
  const [signupStatus, setSignupStatus] = useState('idle')
  const [soundOn, setSoundOn] = useState(false)
  const sectionAudio = useRef(null)

  useEffect(() => {
    const audio = new Audio()
    audio.loop = true
    audio.preload = 'none'
    audio.dataset.sectionAudio = ''
    document.body.append(audio)
    sectionAudio.current = createSectionAudio(audio, [...document.querySelectorAll('main > section')])
    return () => {
      sectionAudio.current.dispose()
      audio.remove()
    }
  }, [])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('joined') !== '1') return
    setSignupStatus('sent')
    document.getElementById('contact')?.scrollIntoView()
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('compact-media', compact)
  }, [compact])

  useForceLogoPlayback([compact])

  const toggleSound = () => {
    const nextSoundState = !soundOn
    sectionAudio.current?.setEnabled(nextSoundState)
    setSoundOn(nextSoundState)
  }

  const submitEmail = (event) => {
    if (honey || signupStatus === 'sent') {
      event.preventDefault()
    }
  }

  return (
    <main className={`site-shell${compact ? ' site-shell--compact' : ''}`}>
      <div className="grain" aria-hidden="true" />
      <OrbitalCursor reduce={reduce} />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="PEREGEN AI home"><BrandMark /><span>PEREGEN <span className="brand-name-ai">AI</span></span></a>
        <nav className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`}>
          <a href="#why" onClick={() => setMenuOpen(false)}>Why <BrandText>Peregen AI</BrandText></a>
          <a href="#principles" onClick={() => setMenuOpen(false)}>Architecture</a>
          <a href="#portfolio" onClick={() => setMenuOpen(false)}>Products</a>
          <a href="#investors" onClick={() => setMenuOpen(false)}>Pricing</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>API Access</a>
        </nav>
        <button className={`sound-toggle ${soundOn ? 'sound-toggle--active' : ''}`} type="button" onClick={toggleSound} aria-pressed={soundOn} aria-label={soundOn ? siteContent.interactions.soundOff : siteContent.interactions.soundOn}><span className="sound-dot" />{soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}<span className="sound-label">{soundOn ? 'Sound on' : 'Sound off'}</span></button>
        <a className="header-cta" href="#contact">Request API Access <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" type="button" aria-label="Toggle menu" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <motion.p className="eyebrow" {...fadeUp(reduce)}>{siteContent.hero.eyebrow}</motion.p>
          <motion.h1 {...fadeUp(reduce, 0.08)}>{siteContent.hero.title}</motion.h1>
          <motion.p className="hero-description" {...fadeUp(reduce, 0.16)}><BrandText>{siteContent.hero.description}</BrandText></motion.p>
          <motion.div className="hero-actions" {...fadeUp(reduce, 0.24)}><a className="button button--dark" href="#contact">Request API Access <ArrowUpRight size={17} /></a><a className="text-link" href="#investors">View SaaS Pricing <ArrowDownRight size={16} /></a></motion.div>
        </div>
        <motion.div className="hero-visual" {...fadeUp(reduce, 0.18)}><LogoMotion reduce={reduce} compact={compact} /><div className="hero-index">01 <span>/</span> 06</div></motion.div>
        <div className="hero-footer"><span>From digital companions to physical robotics: building the architecture of presence.</span><span className="scroll-note">Scroll for more ↓</span></div>
      </section>

      <section className="manifesto section-pad" id="why">
        <PremiseMedia />
        <motion.div className="section-kicker" {...fadeUp(reduce)}>01 / The premise</motion.div>
        <div className="manifesto-grid"><motion.p className="manifesto-label" {...fadeUp(reduce, 0.08)}><BrandText>Most AI is stateless, disposable, and forgotten when the session ends.</BrandText></motion.p><motion.h2 {...fadeUp(reduce, 0.14)}>{siteContent.manifesto}</motion.h2></div>
      </section>

      <section className="principles section-pad" id="principles">
        <PrinciplesMedia />
        <motion.div className="section-heading" {...fadeUp(reduce)}><div className="section-kicker">02 / The approach</div><h2>Intelligence that endures.</h2></motion.div>
        <div className="principle-list">{siteContent.principles.map((principle, index) => <motion.article className={`principle-card principle-card--${principle.accent}`} key={principle.title} {...fadeUp(reduce, index * 0.08)}><span className="principle-number">{principle.number}</span><PortfolioOrbit /><div className="principle-copy"><h3>{principle.title}</h3><p><BrandText>{principle.description}</BrandText></p></div><ArrowUpRight className="principle-arrow" size={22} /></motion.article>)}</div>
      </section>

      <section className="capabilities section-pad" id="work">
        <CapabilitiesMedia compact={compact} />
        <motion.div className="capabilities-intro" {...fadeUp(reduce)}>
          <div className="section-kicker">03 / The work</div>
          <h2>The architecture of presence.</h2>
          <p>From persistent memory to embodied SDKs, <BrandText>Peregen AI</BrandText> builds the cognitive identity layer for what comes next.</p>
        </motion.div>
        <div className="capability-list">
          {siteContent.capabilities.map(([number, title, description]) => (
            <motion.a href="#contact" className="capability-row" key={number} {...fadeUp(reduce)}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ArrowUpRight size={19} />
            </motion.a>
          ))}
        </div>
      </section>

      <section className="portfolio section-pad" id="portfolio">
        <motion.div className="section-heading" {...fadeUp(reduce)}>
          <div className="section-kicker">04 / Products &amp; Live Testbeds</div>
          <h2>Cyclon 1, Pixan &amp; live testbeds.</h2>
        </motion.div>
        <div className="portfolio-list">
          {siteContent.portfolio.map((project, index) => {
            const isExternal = project.href.startsWith('http')
            return (
              <motion.a
                className={`portfolio-card portfolio-card--${project.accent}`}
                href={project.href}
                key={project.name}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                aria-label={isExternal ? `Visit ${project.name}` : `Explore ${project.name}`}
                {...fadeUp(reduce, index * 0.08)}
              >
                <PortfolioTrace />
                <span className="portfolio-number">{project.number}</span>
                <PortfolioOrbit />
                <div className="portfolio-copy">
                  <p className="portfolio-role">{project.role}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>
                <span className="portfolio-visit">{isExternal ? 'Visit live testbed' : 'Request Access'} <ArrowUpRight size={16} /></span>
              </motion.a>
            )
          })}
        </div>
      </section>

      <section className="investors section-pad" id="investors">
        <motion.div className="section-heading" {...fadeUp(reduce)}>
          <div className="section-kicker">{siteContent.investors.kicker}</div>
          <h2>{siteContent.investors.title}</h2>
        </motion.div>
        <motion.p className="investors-lede" {...fadeUp(reduce, 0.08)}>
          <BrandText>{siteContent.investors.lede}</BrandText>
        </motion.p>
        <div className="investors-grid">
          {siteContent.investors.pillars.map((pillar, index) => (
            <motion.div className="investor-card" key={pillar.title} {...fadeUp(reduce, index * 0.08)}>
              <div className="investor-card-header">
                <span className="investor-badge">{pillar.badge}</span>
                <span className="investor-metric">{pillar.metric}</span>
              </div>
              <h3>{pillar.title}</h3>
              <p><BrandText>{pillar.description}</BrandText></p>
            </motion.div>
          ))}
        </div>
        <motion.div className="investors-cta-bar" {...fadeUp(reduce, 0.24)}>
          <div className="investors-cta-copy">
            <h3>{siteContent.investors.cta.heading}</h3>
            <p>{siteContent.investors.cta.subheading}</p>
          </div>
          <div className="investors-cta-actions">
            <a
              className="button button--investor"
              href={`mailto:${siteContent.contact.email}?subject=${encodeURIComponent(siteContent.investors.cta.subject)}`}
            >
              {siteContent.investors.cta.actionText} <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>
        <div className="investor-facts-strip">
          {siteContent.investors.facts.map((fact) => (
            <div className="investor-fact-item" key={fact.label}>
              <span className="investor-fact-label">{fact.label}</span>
              <span className="investor-fact-value">{fact.value}</span>
            </div>
          ))}
        </div>
        <motion.div className="startup-programs-strip" {...fadeUp(reduce, 0.32)}>
          <div className="startup-programs-label">{siteContent.investors.partnersHeading}</div>
          <div className="startup-programs-marquee" role="region" aria-label={siteContent.investors.partnersHeading}>
            <div className="startup-programs-track">
              {[0, 1].map((dupIndex) => (
                <div className="startup-programs-group" key={dupIndex} aria-hidden={dupIndex === 1 ? 'true' : undefined}>
                  {siteContent.investors.partners.map((partner) => (
                    <div className="startup-program-item" key={`${dupIndex}-${partner.name}`} title={partner.name}>
                      <img src={partner.logo} alt={dupIndex === 0 ? partner.name : ''} className={`partner-logo partner-logo--${partner.type}`} />
                      {partner.type === 'icon' ? <span>{partner.name}</span> : null}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="contact section-pad" id="contact"><motion.div {...fadeUp(reduce)}><div className="section-kicker">06 / Begin</div><h2>The future of presence<br /><em>is persistent.</em></h2><p className="contact-lede">Building the memory and persona layers for digital companions and next-generation robotics. Join the early access circle.</p><form className="signup-form" action={`https://formsubmit.co/${siteContent.contact.email}`} method="POST" acceptCharset="UTF-8" onSubmit={submitEmail}><input type="hidden" name="_subject" value={siteContent.contact.signupSubject} /><input type="hidden" name="_template" value="table" /><input type="hidden" name="_captcha" value="false" /><input type="hidden" name="_next" value="https://peregenai.com/?joined=1#contact" /><input type="hidden" name="source" value="peregenai.com" /><label className="sr-only" htmlFor="email">Email address</label><input id="email" name="email" type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" disabled={signupStatus === 'sent'} required /><label className="sr-only" htmlFor="company">Company</label><input className="signup-honey" id="company" name="_honey" type="text" tabIndex={-1} autoComplete="off" value={honey} onChange={(event) => setHoney(event.target.value)} /><button className="button button--light" type="submit" disabled={signupStatus === 'sent'}>{signupStatus === 'sent' ? 'You’re on the list' : 'Get early access'} <ArrowUpRight size={17} /></button></form>{signupStatus === 'sent' ? <p className="signup-status" role="status">You’re on the list. We’ll reach you at the address you sent.</p> : null}<div className="contact-details"><a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a><address>{siteContent.contact.address}</address></div></motion.div></section>

      <footer className="site-footer"><div className="brand"><BrandMark /><span><BrandText>Peregen AI</BrandText></span></div><span>Persistent memory and persona engines for digital worlds and robotics.</span><SocialLinks /><span>© 2026 <BrandText>Peregen AI</BrandText></span></footer>
    </main>
  )
}

export default App
