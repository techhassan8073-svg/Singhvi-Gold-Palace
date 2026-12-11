import { useEffect, useRef, useState } from 'react'
import {
  SHOP, waLink, HERO_IMAGES, COLLECTIONS, GALLERY, STORE_IMAGE, STOREFRONT_IMAGE, BRIDAL_IMAGES, FEATURES, TESTIMONIALS,
} from './data'

const NAV = ['Home', 'About', 'Collections', 'Gallery', 'Enquiry', 'Contact']

/* ---------- Small building blocks ---------- */

function WhatsAppIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M16.04 3C9.4 3 4 8.38 4 15c0 2.12.56 4.18 1.62 6L4 29l8.2-1.6A12.05 12.05 0 0 0 16.04 27C22.66 27 28 21.62 28 15S22.66 3 16.04 3Zm0 21.8c-1.86 0-3.68-.5-5.27-1.45l-.38-.22-4.86.95.97-4.72-.25-.4A9.7 9.7 0 0 1 6.3 15c0-5.36 4.37-9.73 9.74-9.73 5.36 0 9.7 4.37 9.7 9.73 0 5.37-4.34 9.8-9.7 9.8Zm5.34-7.3c-.29-.15-1.73-.85-2-.95-.27-.1-.46-.15-.66.15-.2.29-.76.95-.93 1.14-.17.2-.34.22-.63.07-.29-.15-1.24-.46-2.36-1.46-.87-.78-1.46-1.74-1.63-2.03-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.08-.15-.66-1.58-.9-2.17-.24-.57-.48-.49-.66-.5h-.56c-.2 0-.51.07-.78.37-.27.29-1.02 1-1.02 2.43s1.05 2.82 1.2 3.02c.14.2 2.06 3.15 5 4.42.7.3 1.24.48 1.67.61.7.22 1.34.19 1.84.12.56-.08 1.73-.71 1.97-1.39.25-.68.25-1.27.17-1.39-.07-.12-.27-.2-.56-.34Z" />
    </svg>
  )
}

const PhoneIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8Z" />
  </svg>
)

const PinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
  </svg>
)

const MailIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
  </svg>
)

const ClockIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 10.4 3.5 2.1-.8 1.3L11 13V7h2v5.4Z" />
  </svg>
)

// Decorative gold mandala used behind the hero logo and in the bridal banner
function Mandala({ className }) {
  const ring = (n, r, rx, ry) =>
    Array.from({ length: n }).map((_, i) => (
      <ellipse key={i} cx="200" cy={200 - r} rx={rx} ry={ry} transform={`rotate(${(i * 360) / n} 200 200)`} />
    ))
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <circle cx="200" cy="200" r="196" />
      <circle cx="200" cy="200" r="186" strokeDasharray="2 7" />
      {ring(32, 160, 10, 30)}
      <circle cx="200" cy="200" r="128" />
      {ring(20, 104, 11, 26)}
      <circle cx="200" cy="200" r="76" strokeDasharray="3 5" />
      {ring(12, 52, 8, 20)}
      <circle cx="200" cy="200" r="22" />
    </svg>
  )
}

function Img({ src, alt, className, style }) {
  const [err, setErr] = useState(false)
  return err
    ? <div className={`img-fallback ${className || ''}`} aria-label={alt}><span>SGP</span></div>
    : <img src={src} alt={alt} className={className} style={style} loading="lazy" onError={() => setErr(true)} />
}

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (t) => {
        const p = Math.min(Math.max((t - start) / 1800, 0), 1)
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [to])
  return <strong ref={ref}>{v}{suffix}</strong>
}

function Logo({ small }) {
  return (
    <a href="#home" className={`logo ${small ? 'logo--small' : ''}`} aria-label="Singhvi Gold Palace – Home">
      <img src="/logo-mark.jpg" alt="" className="logo__mark" />
      <span className="logo__text">
        <strong>SINGHVI</strong>
        <strong>GOLD PALACE</strong>
      </span>
    </a>
  )
}

function SectionTitle({ eyebrow, title, light, left }) {
  return (
    <div className={`section-title reveal ${light ? 'section-title--light' : ''} ${left ? 'section-title--left' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <div className="divider"><span /><b>◆</b><i>◆</i><b>◆</b><span /></div>
    </div>
  )
}

/* ---------- Sections ---------- */

function Preloader({ done }) {
  return (
    <div className={`preloader ${done ? 'is-done' : ''}`} aria-hidden={done}>
      <Mandala className="preloader__mandala" />
      <img src="/logo-mark.jpg" alt="" className="preloader__logo" />
      <p>Singhvi Gold Palace</p>
    </div>
  )
}

function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <span><PinIcon size={14} /> Gandhi Bazar Main Road, Hassan</span>
        <span className="topbar__mid">◆ BIS Hallmarked 916 Gold ◆</span>
        <span>
          <a href={`tel:+91${SHOP.phones[0]}`}><PhoneIcon size={14} /> +91 {SHOP.phones[0]}</a>
          <a href={`mailto:${SHOP.email}`}><MailIcon size={14} /> {SHOP.email}</a>
        </span>
      </div>
    </div>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      setScrolled(window.scrollY > 60)
      setProgress((window.scrollY / (h.scrollHeight - h.clientHeight)) * 100)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV.forEach((n) => { const el = document.getElementById(n.toLowerCase()); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__progress" style={{ width: `${progress}%` }} />
      <div className="container nav__inner">
        <Logo />
        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          <Mandala className="nav__mandala" />
          {NAV.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className={active === n.toLowerCase() ? 'is-active' : ''} onClick={() => setOpen(false)}>{n}</a>
          ))}
          <a href={`tel:+91${SHOP.phones[0]}`} className="btn btn--gold nav__cta"><PhoneIcon size={16} /> Call Now</a>
        </nav>
        <button className={`burger ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}

function Hero({ ready }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % HERO_IMAGES.length), 5000)
    return () => clearInterval(t)
  }, [])
  return (
    <section id="home" className={`hero ${ready ? 'is-ready' : ''}`}>
      {HERO_IMAGES.map((h, idx) => (
        <div key={h.src} className={`hero__bg ${idx === i ? 'is-active' : ''}`} style={{ backgroundImage: `url(${h.src})`, backgroundPosition: h.pos }} />
      ))}
      <div className="hero__overlay" />
      <div className="sparkles">
        {Array.from({ length: 22 }).map((_, k) => (
          <i key={k} style={{ '--d': `${(k * 0.41) % 4}s`, '--x': `${(k * 53) % 100}%`, '--y': `${(k * 37) % 100}%` }} />
        ))}
      </div>
      <span className="hero__corner hero__corner--tl" /><span className="hero__corner hero__corner--tr" />
      <span className="hero__corner hero__corner--bl" /><span className="hero__corner hero__corner--br" />

      <div className="container hero__content">
        <div className="hero__text">
          <div className="hero__emblem anim">
            <Mandala className="hero__mandala" />
            <img src="/logo-mark.jpg" alt="SGP" className="hero__logo" />
          </div>
          <p className="eyebrow anim">Hassan’s House of Fine Gold Jewellery</p>
          <h1 className="anim">
            Singhvi <span className="shine">Gold</span> Palace
          </h1>
          <p className="hero__tagline anim">{SHOP.tagline}</p>
          <div className="hero__actions anim">
            <a href="#collections" className="btn btn--gold">Explore Collections</a>
            <a href={waLink(`Hello ${SHOP.name}, I would like to know more about your jewellery collection.`)} target="_blank" rel="noreferrer" className="btn btn--outline">
              <WhatsAppIcon size={18} /> Enquire on WhatsApp
            </a>
          </div>
          <ul className="hero__chips anim">
            <li>◆ BIS Hallmarked</li>
            <li>◆ Old Gold Exchange</li>
            <li>◆ Custom Designs</li>
          </ul>
        </div>

        <div className="hero__showcase">
          <div className="hero__arch">
            {HERO_IMAGES.map((h, idx) => (
              <img key={h.src} src={h.src} alt={h.alt} className={idx === i ? 'is-active' : ''} />
            ))}
          </div>
          <div className="hero__float hero__float--a"><img src="/images/jhumkas.jpg" alt="Gold jhumkas" /></div>
          <div className="hero__float hero__float--b">
            <strong>916</strong><span>BIS Hallmarked</span>
          </div>
        </div>
      </div>
      <div className="hero__dots">
        {HERO_IMAGES.map((_, idx) => <button key={idx} className={idx === i ? 'is-active' : ''} onClick={() => setI(idx)} aria-label={`Slide ${idx + 1}`} />)}
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll down"><span /></a>
    </section>
  )
}

function Marquee() {
  const items = ['Gold Jewellery', 'Bridal Collection', 'BIS Hallmarked', 'Temple Jewellery', 'Silver Articles', 'Old Gold Exchange', 'Custom Designs']
  return (
    <div className="marquee">
      <div className="marquee__track">
        {[...items, ...items].map((t, k) => <span key={k}>{t} <b>✦</b></span>)}
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="section about pattern">
      <div className="container about__grid">
        <div className="about__media reveal">
          <div className="about__frame">
            <Img src={STORE_IMAGE} alt="Singhvi Gold Palace storefront on Gandhi Bazar Main Road, Hassan" className="about__img" />
          </div>
          <div className="about__badge">
            <strong>916</strong>
            <span>Hallmarked Gold</span>
          </div>
          <div className="about__ring"><Mandala /></div>
        </div>
        <div className="about__text">
          <SectionTitle eyebrow="Our Story" title="A Legacy of Purity & Trust" left />
          <p className="lead reveal">
            Where every piece tells a story of tradition, artistry and trust.
          </p>
          <p className="reveal">
            Welcome to <strong>Singhvi Gold Palace</strong>, in the heart of Hassan on Gandhi Bazar Main Road.
            We bring you an exquisite range of gold and silver jewellery — from everyday elegance to grand
            bridal collections — crafted with care and certified for purity.
          </p>
          <p className="reveal">
            Every piece reflects our promise: honest pricing, BIS hallmarked gold and a warm, personal shopping
            experience that makes your special moments shine brighter.
          </p>
          <div className="stats reveal">
            <div><Counter to={1000} suffix="+" /><span>Designs</span></div>
            <div><Counter to={100} suffix="%" /><span>Hallmarked</span></div>
            <div><Counter to={5} suffix="★" /><span>Customer Love</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Collections({ onEnquire }) {
  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -8}deg`)
    e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`)
  }
  const reset = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }

  return (
    <section id="collections" className="section section--dark">
      <div className="container">
        <SectionTitle eyebrow="Discover" title="Our Collections" light />
        <div className="collections">
          {COLLECTIONS.map((c, k) => (
            <article key={c.title} className="card reveal" onMouseMove={tilt} onMouseLeave={reset}>
              <div className="card__inner">
                <Img src={c.img} alt={c.title} className="card__img" style={{ objectPosition: c.pos }} />
                <span className="card__num">0{k + 1}</span>
                <div className="card__body">
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <button className="card__btn" onClick={() => onEnquire(c.title)}>
                    Enquire <span>→</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function BridalBanner() {
  return (
    <section className="bridal">
      <Mandala className="bridal__mandala" />
      <div className="container bridal__grid">
        <div className="bridal__content reveal">
          <span className="eyebrow">Exclusive</span>
          <h2>The Bridal <span className="shine">Collection</span></h2>
          <p>Make your big day unforgettable with handcrafted temple-style bridal sets: chokers, necklaces,
            long harams and matching jhumkas. Book an appointment with our jewellery experts.</p>
          <a href={waLink(`Hello ${SHOP.name}, I would like to book an appointment to see your Bridal Collection.`)} target="_blank" rel="noreferrer" className="btn btn--gold">
            <WhatsAppIcon size={18} /> Book an Appointment
          </a>
        </div>
        <div className="bridal__collage">
          {BRIDAL_IMAGES.map((src, k) => (
            <div key={src} className={`bridal__photo bridal__photo--${k} reveal`}>
              <Img src={src} alt={`Bridal jewellery set ${k + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="section features pattern">
      <div className="container">
        <SectionTitle eyebrow="Why Choose Us" title="The Singhvi Promise" />
        <div className="features__grid">
          {FEATURES.map((f) => (
            <div key={f.title} className="feature reveal">
              <div className="feature__icon"><span>{f.icon}</span></div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const [active, setActive] = useState(null)
  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((a) => (a + 1) % GALLERY.length)
      if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + GALLERY.length) % GALLERY.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])
  const step = (d) => (e) => { e.stopPropagation(); setActive((a) => (a + d + GALLERY.length) % GALLERY.length) }

  return (
    <section id="gallery" className="section section--dark">
      <div className="container">
        <SectionTitle eyebrow="Showcase" title="Jewellery Gallery" light />
        <div className="gallery">
          {GALLERY.map((src, k) => (
            <button key={src} className="gallery__item reveal" onClick={() => setActive(k)} aria-label={`View photo ${k + 1}`}>
              <Img src={src} alt={`Singhvi Gold Palace photo ${k + 1}`} />
              <span className="gallery__zoom">＋</span>
            </button>
          ))}
        </div>
      </div>
      {active !== null && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <button className="lightbox__close" aria-label="Close">×</button>
          <button className="lightbox__nav lightbox__nav--prev" onClick={step(-1)} aria-label="Previous">‹</button>
          <img src={GALLERY[active]} alt="Jewellery" onClick={(e) => e.stopPropagation()} />
          <button className="lightbox__nav lightbox__nav--next" onClick={step(1)} aria-label="Next">›</button>
          <span className="lightbox__count">{active + 1} / {GALLERY.length}</span>
        </div>
      )}
    </section>
  )
}

function Testimonials() {
  return (
    <section className="section testimonials pattern">
      <div className="container">
        <SectionTitle eyebrow="Happy Customers" title="What People Say" />
        <div className="testimonials__grid">
          {TESTIMONIALS.map((t) => (
            <blockquote key={t.name} className="quote reveal">
              <div className="quote__stars">★★★★★</div>
              <p>“{t.text}”</p>
              <cite><span>{t.name[0]}</span>{t.name}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

function Enquiry({ interest, setInterest }) {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [error, setError] = useState('')
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setError('Please enter your name.')
    if (form.phone && !/^[0-9+\s-]{10,15}$/.test(form.phone.trim())) return setError('Please enter a valid phone number.')
    setError('')
    const msg = [
      `*New Enquiry – ${SHOP.name}*`,
      '',
      `*Name:* ${form.name.trim()}`,
      form.phone.trim() ? `*Phone:* ${form.phone.trim()}` : null,
      `*Interested in:* ${interest}`,
      form.message.trim() ? `*Message:* ${form.message.trim()}` : null,
    ].filter((l) => l !== null).join('\n')
    window.open(waLink(msg), '_blank')
  }

  return (
    <section id="enquiry" className="section enquiry">
      <div className="container enquiry__grid">
        <div className="enquiry__info">
          <SectionTitle eyebrow="Get in Touch" title="Send Us an Enquiry" left />
          <p className="reveal">
            Looking for a particular design, today’s gold rate or a custom piece? Fill in the form and your
            enquiry opens directly in <strong>WhatsApp</strong> — we’ll reply right away.
          </p>
          <ul className="enquiry__list reveal">
            {SHOP.phones.map((p) => (
              <li key={p}><span><PhoneIcon size={18} /></span><a href={`tel:+91${p}`}>+91 {p}</a></li>
            ))}
            <li><span><MailIcon size={18} /></span><a href={`mailto:${SHOP.email}`}>{SHOP.email}</a></li>
          </ul>
        </div>
        <form className="form reveal" onSubmit={submit}>
          <h3 className="form__title">Quick Enquiry</h3>
          <div className="form__row">
            <label>
              Your Name *
              <input value={form.name} onChange={update('name')} placeholder="Enter your name" autoComplete="name" />
            </label>
            <label>
              Phone Number
              <input value={form.phone} onChange={update('phone')} placeholder="10-digit mobile" inputMode="tel" autoComplete="tel" />
            </label>
          </div>
          <label>
            Interested In
            <select value={interest} onChange={(e) => setInterest(e.target.value)}>
              {['General Enquiry', ...COLLECTIONS.map((c) => c.title), 'Today’s Gold Rate', 'Old Gold Exchange', 'Custom Design'].map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label>
            Message
            <textarea rows="4" value={form.message} onChange={update('message')} placeholder="Tell us what you are looking for…" />
          </label>
          {error && <p className="form__error">{error}</p>}
          <button type="submit" className="btn btn--whatsapp">
            <WhatsAppIcon /> Send on WhatsApp
          </button>
          <p className="form__note">Opens WhatsApp with your enquiry ready to send.</p>
        </form>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section section--dark contact">
      <div className="container">
        <SectionTitle eyebrow="Visit Our Showroom" title="Find Us in Hassan" light />
        <div className="contact__grid">
          <div className="contact__cards">
            <figure className="storefront reveal">
              <Img src={STOREFRONT_IMAGE} alt="Singhvi Gold Palace signboard" />
              <figcaption>Look for our signboard on Gandhi Bazar Main Road</figcaption>
            </figure>
            <div className="info reveal">
              <span className="info__icon"><PinIcon /></span>
              <div>
                <h4>Address</h4>
                <p>{SHOP.address}</p>
                <a href={SHOP.mapLink} target="_blank" rel="noreferrer" className="info__link">Open in Google Maps →</a>
              </div>
            </div>
            <div className="info reveal">
              <span className="info__icon"><PhoneIcon /></span>
              <div>
                <h4>Phone</h4>
                {SHOP.phones.map((p) => <p key={p}><a href={`tel:+91${p}`}>+91 {p}</a></p>)}
              </div>
            </div>
            <div className="info reveal">
              <span className="info__icon"><MailIcon /></span>
              <div><h4>Email</h4><p><a href={`mailto:${SHOP.email}`}>{SHOP.email}</a></p></div>
            </div>
            <div className="info reveal">
              <span className="info__icon"><ClockIcon /></span>
              <div><h4>Store Hours</h4>{SHOP.hours.map((h) => <p key={h}>{h}</p>)}</div>
            </div>
          </div>
          <div className="map reveal">
            <iframe
              title="Singhvi Gold Palace location"
              src={`https://www.google.com/maps?q=${SHOP.mapCoords}&z=17&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a href={SHOP.mapLink} target="_blank" rel="noreferrer" className="btn btn--gold map__btn">
              <PinIcon size={16} /> Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <Mandala className="footer__mandala" />
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo small />
          <p className="footer__tag">{SHOP.tagline}</p>
          <p>BIS hallmarked gold & silver jewellery in the heart of Hassan.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>{NAV.map((n) => <li key={n}><a href={`#${n.toLowerCase()}`}>{n}</a></li>)}</ul>
        </div>
        <div>
          <h4>Collections</h4>
          <ul>{COLLECTIONS.map((c) => <li key={c.title}><a href="#collections">{c.title}</a></li>)}</ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="footer__contact">
            <li><PinIcon size={16} /><a href={SHOP.mapLink} target="_blank" rel="noreferrer">{SHOP.address}</a></li>
            {SHOP.phones.map((p) => <li key={p}><PhoneIcon size={16} /><a href={`tel:+91${p}`}>+91 {p}</a></li>)}
            <li><MailIcon size={16} /><a href={`mailto:${SHOP.email}`}>{SHOP.email}</a></li>
          </ul>
        </div>
      </div>
      <p className="footer__copy container">© {new Date().getFullYear()} {SHOP.name}, Hassan. All rights reserved.</p>
    </footer>
  )
}

function MobileBar() {
  return (
    <nav className="mobile-bar" aria-label="Quick actions">
      <a href={`tel:+91${SHOP.phones[0]}`}><PhoneIcon /> <span>Call</span></a>
      <a href={waLink(`Hello ${SHOP.name}, I have an enquiry.`)} target="_blank" rel="noreferrer" className="mobile-bar__wa">
        <WhatsAppIcon size={26} /> <span>WhatsApp</span>
      </a>
      <a href={SHOP.mapLink} target="_blank" rel="noreferrer"><PinIcon /> <span>Directions</span></a>
    </nav>
  )
}

function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 800)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <a href="#home" className={`to-top ${show ? 'is-shown' : ''}`} aria-label="Back to top">↑</a>
  )
}

export default function App() {
  const [interest, setInterest] = useState('General Enquiry')
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1300)
    return () => clearTimeout(t)
  }, [])

  // Scroll-reveal animations
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target) }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const enquireAbout = (item) => {
    setInterest(item)
    document.getElementById('enquiry').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Preloader done={loaded} />
      <TopBar />
      <Navbar />
      <main>
        <Hero ready={loaded} />
        <Marquee />
        <About />
        <Collections onEnquire={enquireAbout} />
        <BridalBanner />
        <Features />
        <Gallery />
        <Testimonials />
        <Enquiry interest={interest} setInterest={setInterest} />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <MobileBar />
      <a
        className="wa-float"
        href={waLink(`Hello ${SHOP.name}, I have an enquiry.`)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon size={30} />
        <span className="wa-float__label">Chat with us</span>
      </a>
    </>
  )
}
