import { useEffect, useRef, useState } from 'react'
import './App.css'

const featureItems = [
  {
    icon: 'mic',
    title: 'Real-Time Voice Translation',
    text: 'Instant speech-to-speech translation with zero perceptible delay.',
  },
  {
    icon: 'school',
    title: 'Education Communication Support',
    text: 'Teachers and students speak freely across language barriers.',
  },
  {
    icon: 'health_and_safety',
    title: 'Healthcare Language Solutions',
    text: 'Doctors communicate diagnoses clearly to every patient.',
  },
  {
    icon: 'work',
    title: 'Business Communication Intelligence',
    text: 'Close deals and build partnerships without language friction.',
  },
  {
    icon: 'account_balance',
    title: 'Government & Public Services',
    text: 'Inclusive governance that reaches every citizen in their language.',
  },
  {
    icon: 'translate',
    title: 'Local Dialect to Local Dialect',
    text: 'Ewe to Twi, Ga to Dagbani direct local translation.',
  },
]

const problemItems = [
  {
    icon: 'school',
    title: 'Education',
    text: 'Teachers cannot communicate with parents or students who speak different dialects, causing dropout and poor outcomes.',
  },
  {
    icon: 'health_and_safety',
    title: 'Healthcare',
    text: 'Patients misunderstand diagnoses. Doctors miss critical symptoms. Language gaps cost lives.',
    highlighted: true,
  },
  {
    icon: 'work',
    title: 'Business',
    text: 'SMEs lose deals and partnerships because of language friction in negotiations and customer service.',
  },
  {
    icon: 'account_balance',
    title: 'Government',
    text: "Public services, legal systems, and civic participation exclude millions who don't speak official languages.",
  },
]

const howItWorksSteps = [
  {
    number: '01',
    icon: 'mic',
    title: 'Person Speaks',
    text: 'A teacher, doctor, or business professional speaks naturally in English or a local language.',
  },
  {
    number: '02',
    icon: 'memory',
    title: 'AI Processes Instantly',
    text: "Everlag's AI detects language and translates speech in real time with dialect accuracy.",
    active: true,
  },
  {
    number: '03',
    icon: 'headset_mic',
    title: 'Listener Hears Locally',
    text: 'The listener receives the message in Twi, Ewe, Ga, Dagbani, or any supported language.',
  },
  {
    number: '04',
    icon: 'reply',
    title: 'Reply Comes Back',
    text: 'The listener responds in their language, and the original speaker hears it back in English.',
    active: true,
  },
]

const useCaseTabs = [
  {
    key: 'education',
    label: 'Education',
    icon: 'school',
    cardTitle: 'Education Solutions',
    image:
      'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80',
    bullets: [
      'Teacher explains lessons to students in their native dialect',
      'Parent-teacher meetings without language barriers',
      'School administration communicates with rural communities',
      'University lectures translated for non-English speakers',
    ],
  },
  {
    key: 'healthcare',
    label: 'Healthcare',
    icon: 'health_and_safety',
    cardTitle: 'Healthcare Solutions',
    image:
      'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80',
    bullets: [
      'Doctors diagnose patients who speak only local dialects',
      "Nurses give medication instructions in patient's language",
      'Mental health counseling in native tongue',
      'Emergency response teams communicate with any community',
    ],
  },
  {
    key: 'business',
    label: 'Business',
    icon: 'work',
    cardTitle: 'Business Solutions',
    image:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
    bullets: [
      'SMEs negotiate deals across language groups',
      'Customer service in local dialects',
      'Market vendors communicate with diverse buyers',
      'Corporate training delivered in multiple languages',
    ],
  },
  {
    key: 'government',
    label: 'Government',
    cardTitle: 'Government Solutions',
    icon: 'account_balance',
    image:
      'https://images.unsplash.com/photo-1573497491765-55d6f63f70f9?auto=format&fit=crop&w=1200&q=80',
    bullets: [
      'Public announcements in all local languages',
      'Court proceedings with real-time interpretation',
      'Community outreach programs reach every citizen',
      'Electoral information in native dialects',
    ],
  },
]

const impactMetrics = [
  { key: 'ghana', icon: 'location_on', label: 'Languages in Ghana', target: 80, suffix: '+' },
  {
    key: 'african',
    icon: 'public',
    label: 'African Languages',
    target: 2000,
    suffix: '+',
  },
  { key: 'dialects', icon: 'translate', label: 'Dialects Supported', target: 9, suffix: '' },
  { key: 'people', icon: 'groups', label: 'People to Reach', target: 100, suffix: 'M+' },
]

const impactPillars = [
  { icon: 'favorite', title: 'Inclusion', text: 'Every voice heard, every person valued' },
  { icon: 'link', title: 'Unity', text: 'Bridging communities across Ghana and Africa' },
  { icon: 'trending_up', title: 'Economic Growth', text: 'Unlocking markets through communication' },
  {
    icon: 'accessibility_new',
    title: 'Accessibility',
    text: 'Services reach every citizen in their language',
  },
]

const roadmapItems = [
  {
    number: '01',
    icon: 'flag',
    title: 'Ghana Launch',
    period: '2024 - 2025',
    points: [
      'Launch in Accra & major cities',
      'Support 9 core Ghanaian dialects',
      'Partner with 50+ schools & hospitals',
      'Seed funding secured',
    ],
    active: true,
    status: 'In Progress',
  },
  {
    number: '02',
    icon: 'map',
    title: 'West Africa Expansion',
    period: '2025 - 2026',
    points: [
      "Expand to Nigeria, Senegal, Cote d'Ivoire",
      'Add 30+ new languages',
      'Government partnerships',
      'Series A fundraising',
    ],
  },
  {
    number: '03',
    icon: 'public',
    title: 'Africa-Wide Scale',
    period: '2026 - 2028',
    points: [
      'Pan-African coverage',
      '500+ languages supported',
      'Enterprise & API platform',
      'IPO readiness',
    ],
  },
]

const founder = {
  name: 'Moses',
  role: 'Founder & CEO, Everlag Africa',
  image:
    'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=500&q=80',
  quote:
    "I grew up watching people in my community struggle to access healthcare, education, and justice simply because they couldn't communicate in English. Everlag Africa is my answer to that injustice. We are building the language bridge that Africa has always needed, starting with Ghana and scaling to every corner of the continent.",
}

const investorPoints = [
  {
    icon: 'pie_chart',
    title: 'Market Size',
    text: '1.4 billion people across Africa. 2,000+ languages. A $50B+ untapped communication market.',
  },
  {
    icon: 'rocket_launch',
    title: 'First Mover Advantage',
    text: 'No competitor offers real-time local dialect-to-dialect voice translation at this scale in Africa.',
  },
  {
    icon: 'equalizer',
    title: 'Scalability',
    text: 'SaaS model with API licensing. One platform, infinite language pairs, exponential revenue growth.',
  },
  {
    icon: 'public',
    title: 'Social Impact',
    text: 'Measurable SDG alignment quality education, good health, reduced inequalities, economic growth.',
  },
]

const partnershipTypes = [
  'Schools',
  'Hospitals',
  'Businesses',
  'NGOs',
  'Governments',
  'Tech Companies',
]

const contactEmail = 'everlagafrica@gmail.com'
const contactPhone = '+233 020 689 1111'

const contactCards = [
  {
    icon: 'location_on',
    title: 'Location',
    text: 'Accra, Ghana, West Africa',
  },
  {
    icon: 'mail',
    title: 'Email',
    text: contactEmail,
  },
  {
    icon: 'call',
    title: 'Phone',
    text: contactPhone,
  },
]

const aboutValues = [
  {
    icon: 'favorite',
    title: 'Inclusion First',
    text: 'Every person deserves to communicate in their own language, regardless of education or background.',
  },
  {
    icon: 'verified_user',
    title: 'Trust & Accuracy',
    text: 'We build AI that respects cultural nuance and delivers precise, context-aware translations.',
  },
  {
    icon: 'spa',
    title: 'African Identity',
    text: "We celebrate Africa's linguistic diversity as a strength, not a barrier.",
  },
  {
    icon: 'notifications_active',
    title: 'Bold Innovation',
    text: 'We move fast, think big, and build technology that has never existed before on this continent.',
  },
]

const serviceModes = [
  {
    icon: 'mic',
    title: 'English to Local Dialect',
    subtitle: 'Live Voice Translation',
    description:
      'Speak in English and your listener hears it instantly in their native Ghanaian dialect. Perfect for teachers, doctors, and business professionals.',
    points: [
      'Teacher explains lesson -> Student hears in Twi',
      'Doctor gives diagnosis -> Patient hears in Ewe',
      'Manager briefs team -> Staff hears in Ga',
    ],
    tag: 'Most Popular',
    variant: 'popular',
  },
  {
    icon: 'translate',
    title: 'Local Dialect to Local Dialect',
    subtitle: 'Direct Dialect Bridge',
    description:
      'Communicate directly between any two Ghanaian dialects without going through English. True peer-to-peer language connection.',
    points: [
      'Ewe speaker <-> Twi speaker',
      'Dagbani speaker <-> Ga speaker',
      'Hausa speaker <-> Fante speaker',
    ],
    tag: 'Unique to Everlag',
    variant: 'unique',
  },
]

const serviceDialects = [
  'Twi',
  'Ewe',
  'Ga',
  'Fante',
  'Dagbani',
  'Hausa',
  'Nzema',
  'Gonja',
  'Dagaare',
]

function App() {
  const [isNavScrolled, setIsNavScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isPageReady, setIsPageReady] = useState(false)
  const [scrollDepth, setScrollDepth] = useState(0)
  const [activePage, setActivePage] = useState(() => {
    if (window.location.pathname.startsWith('/about')) {
      return 'about'
    }

    if (window.location.pathname.startsWith('/services')) {
      return 'services'
    }

    return 'home'
  })
  const [activeUseCase, setActiveUseCase] = useState('education')
  const [impactValues, setImpactValues] = useState({
    ghana: 0,
    african: 0,
    dialects: 0,
    people: 0,
  })
  const impactSectionRef = useRef(null)
  const hasAnimatedImpact = useRef(false)
  const isAboutPage = activePage === 'about'
  const isServicesPage = activePage === 'services'
  const isHomePage = activePage === 'home'
  const isLoading = !isPageReady
  const loaderDurationMs = 3000

  const currentUseCase =
    useCaseTabs.find((item) => item.key === activeUseCase) ?? useCaseTabs[0]

  useEffect(() => {
    const onScroll = () => {
      const nextScroll = window.scrollY
      setIsNavScrolled(nextScroll > 14)
      setScrollDepth(nextScroll)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const readyTimer = window.setTimeout(() => {
      setIsPageReady(true)
    }, loaderDurationMs + 120)

    return () => {
      window.clearTimeout(readyTimer)
    }
  }, [loaderDurationMs])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 980) {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const onPopState = () => {
      if (window.location.pathname.startsWith('/about')) {
        setActivePage('about')
      } else if (window.location.pathname.startsWith('/services')) {
        setActivePage('services')
      } else {
        setActivePage('home')
      }

      setIsMobileMenuOpen(false)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }

    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigateTo = (page) => (event) => {
    event.preventDefault()

    const nextPath =
      page === 'about' ? '/about' : page === 'services' ? '/services' : '/'

    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath)
    }

    setActivePage(page)
    setIsMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const revealSelector = [
      '.about-hero-kicker',
      '.about-hero h1',
      '.about-hero-copy',
      '.about-mission-kicker',
      '.about-mission h2',
      '.about-mission-copy p',
      '.about-mission-cta',
      '.about-mission-image',
      '.about-values-kicker',
      '.about-values h2',
      '.about-value-icon',
      '.about-value-card h3',
      '.about-value-card p',
      '.about-value-card',
      '.services-hero-kicker',
      '.services-hero h1',
      '.services-hero-copy',
      '.service-mode-card',
      '.service-mode-icon',
      '.service-mode-tag',
      '.service-mode-card h3',
      '.service-mode-subtitle',
      '.service-mode-description',
      '.service-mode-list li',
      '.service-mode-cta',
      '.services-languages-kicker',
      '.services-languages h2',
      '.service-language-chip',
      '.hero-chip',
      '.hero-copy h1',
      '.hero-copy p',
      '.hero-actions',
      '.hero-stats',
      '.translation-card',
      '.section-kicker',
      'section h2',
      '.section-subtitle',
      '.feature-card',
      '.problem-card',
      '.step-card',
      '.works-interface',
      '.use-cases-tabs',
      '.use-point',
      '.impact-metric-card',
      '.impact-pillar-card',
      '.roadmap-card',
      '.founder-card',
      '.investor-card',
      '.partnership-pill',
      '.partnership-cta-block',
      '.contact-form',
      '.contact-card',
      '.contact-note',
      '.footer-brand-col',
      '.footer-socials a',
      '.footer-links h3',
      '.footer-links a',
      '.footer-contact h3',
      '.footer-contact p',
      '.footer-top',
      '.footer-bottom',
    ].join(', ')

    const revealTargets = document.querySelectorAll(revealSelector)

    if (!revealTargets.length) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' },
    )

    revealTargets.forEach((element, index) => {
      element.classList.add('scroll-reveal')
      element.style.setProperty('--reveal-delay', `${(index % 7) * 60}ms`)
      observer.observe(element)
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const section = impactSectionRef.current
    if (!section) {
      return undefined
    }

    let rafId = 0

    const runAnimation = () => {
      const duration = 1350
      let startTime = 0

      const tick = (timestamp) => {
        if (!startTime) {
          startTime = timestamp
        }

        const progress = Math.min((timestamp - startTime) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)

        setImpactValues({
          ghana: Math.round(impactMetrics[0].target * eased),
          african: Math.round(impactMetrics[1].target * eased),
          dialects: Math.round(impactMetrics[2].target * eased),
          people: Math.round(impactMetrics[3].target * eased),
        })

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick)
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedImpact.current) {
          hasAnimatedImpact.current = true
          runAnimation()
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(section)

    return () => {
      observer.disconnect()
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  const getImpactDisplay = (item) => {
    const value = impactValues[item.key]
    const formatted = item.key === 'african' ? value.toLocaleString() : value
    return `${formatted}${item.suffix}`
  }

  return (
    <main
      className="hero-surface"
      style={{
        '--parallax-shift': `${Math.min(scrollDepth * 0.34, 170)}px`,
        '--parallax-soft': `${Math.min(scrollDepth * 0.2, 110)}px`,
        '--loader-duration': `${loaderDurationMs}ms`,
      }}
    >
      <div className={`page-loader${isLoading ? ' is-visible' : ' is-hidden'}`} aria-hidden="true">
        <div className="page-loader-panel">
          <div className="page-loader-mark">
            <span className="page-loader-mark-inner" aria-hidden="true">
              文A
            </span>
          </div>
          <div className="page-loader-brand">
            <strong>
              Everlag <em>Africa</em>
            </strong>
            <p>One voice. All languages understood.</p>
          </div>
          <div className="page-loader-track" aria-hidden="true">
            <span className="page-loader-fill"></span>
          </div>
          <div className="page-loader-wave" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>

      <div className={`page-shell${isPageReady ? ' is-ready' : ''}`}>
      <header className={`top-nav-wrap${isNavScrolled ? ' is-scrolled' : ''}`}>
        <nav className="top-nav" aria-label="Main navigation">
          <a className="brand" href="/" aria-label="Everlag Africa home" onClick={navigateTo('home')}>
            <span className="brand-text">
              Everlag <em>Africa</em>
            </span>
          </a>

          <ul className="menu" role="list">
            <li>
              <a
                className={activePage === 'home' ? 'active' : ''}
                href="/"
                onClick={navigateTo('home')}
              >
                HOME
              </a>
            </li>
            <li>
              <a
                className={activePage === 'about' ? 'active' : ''}
                href="/about"
                onClick={navigateTo('about')}
              >
                ABOUT
              </a>
            </li>
            <li>
              <a
                className={activePage === 'services' ? 'active' : ''}
                href="/services"
                onClick={navigateTo('services')}
              >
                SERVICES
              </a>
            </li>
          </ul>

          <div className="cta-group">
            <button className="btn btn-ghost" type="button">
              Learn More
            </button>
            <button className="btn btn-solid" type="button">
              Request Demo
            </button>
          </div>

          <button
            className={`menu-toggle${isMobileMenuOpen ? ' is-open' : ''}`}
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>

          <div className={`mobile-nav${isMobileMenuOpen ? ' is-open' : ''}`}>
            <a href="/" onClick={navigateTo('home')}>
              Home
            </a>
            <a href="/about" onClick={navigateTo('about')}>
              About
            </a>
            <a href="/services" onClick={navigateTo('services')}>
              Services
            </a>
            <button type="button" className="btn btn-ghost">
              Learn More
            </button>
            <button type="button" className="btn btn-solid">
              Request Demo
            </button>
          </div>
        </nav>
      </header>

      {isAboutPage && (
        <section className="about-hero" aria-label="About page intro">
          <div className="about-hero-inner">
            <p className="about-hero-kicker">ABOUT US</p>
            <h1>
              We Are Building Africa&apos;s
              <span className="about-hero-accent">Language Bridge</span>
            </h1>
            <p className="about-hero-copy">
              Everlag Africa was born from a simple but powerful belief: that
              language should never be a barrier to opportunity, health, or
              justice. We are a Ghanaian tech startup on a mission to connect
              every voice across Africa.
            </p>
          </div>
        </section>
      )}

      {isAboutPage && (
        <section className="about-mission" aria-label="Our mission">
          <div className="about-mission-inner">
            <div className="about-mission-copy">
              <p className="about-mission-kicker">OUR MISSION</p>
              <h2>Breaking Barriers, Building Bridges</h2>
              <p>
                Africa is home to over 2,000 languages - a testament to the
                continent&apos;s rich cultural heritage. Yet this diversity creates
                real challenges in education, healthcare, business, and
                governance.
              </p>
              <p>
                Everlag Africa&apos;s real-time voice translation platform makes it
                possible for anyone to communicate with anyone, in any language,
                instantly. Starting with Ghana&apos;s 80+ languages, we are building
                the infrastructure for a truly connected Africa.
              </p>

              <button className="about-mission-cta" type="button">
                Explore Our Services
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>

            <div className="about-mission-image-wrap">
              <img
                className="about-mission-image"
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80"
                alt="Everlag Africa team in a meeting"
              />
            </div>
          </div>
        </section>
      )}

      {isAboutPage && (
        <section className="about-values" aria-label="Our values">
          <div className="about-values-inner">
            <p className="about-values-kicker">OUR VALUES</p>
            <h2>What Drives Us</h2>

            <div className="about-values-grid">
              {aboutValues.map((item) => (
                <article className="about-value-card" key={item.title}>
                  <div className="about-value-icon">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {item.icon}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {isServicesPage && (
        <section className="services-hero" aria-label="Services page intro">
          <div className="services-hero-inner">
            <p className="services-hero-kicker">OUR SERVICES</p>
            <h1>
              Translation Services
              <span className="services-hero-accent">Built for Africa</span>
            </h1>
            <p className="services-hero-copy">
              Two powerful translation modes covering Ghana&apos;s 9 major dialects
              with West Africa expansion coming soon.
            </p>
          </div>
        </section>
      )}

      {isServicesPage && (
        <section className="service-modes" aria-label="Service modes">
          <div className="service-modes-inner">
            {serviceModes.map((mode) => (
              <article className={`service-mode-card is-${mode.variant}`} key={mode.title}>
                <div className="service-mode-head">
                  <div className="service-mode-icon">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {mode.icon}
                    </span>
                  </div>
                  <p className="service-mode-tag">{mode.tag}</p>
                </div>

                <h3>{mode.title}</h3>
                <p className="service-mode-subtitle">{mode.subtitle}</p>
                <p className="service-mode-description">{mode.description}</p>

                <ul className="service-mode-list" role="list">
                  {mode.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <button className="service-mode-cta" type="button">
                  Request Demo
                  <span className="material-symbols-outlined" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      {isServicesPage && (
        <section className="services-languages" aria-label="Supported languages">
          <div className="services-languages-inner">
            <p className="services-languages-kicker">SUPPORTED LANGUAGES</p>
            <h2>Ghana&apos;s Major Dialects</h2>

            <div className="services-languages-grid">
              {serviceDialects.map((dialect) => (
                <article className="service-language-chip" key={dialect}>
                  <div className="service-language-icon">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      translate
                    </span>
                  </div>
                  <p>{dialect}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {isServicesPage && (
        <section className="contact-section" aria-label="For more enquiries">
          <div className="contact-inner">
            <p className="section-kicker">For More Enquiries</p>
            <h2>Let&apos;s Start the Conversation</h2>
            <p className="section-subtitle contact-subtitle">
              Whether you&apos;re an investor, partner, or just curious we&apos;d love to
              hear from you.
            </p>

            <div className="contact-grid">
              <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
                <label>
                  Full Name
                  <input type="text" name="fullName" placeholder="Your full name" />
                </label>

                <label>
                  Email Address
                  <input type="email" name="email" placeholder="your@email.com" />
                </label>

                <label>
                  Message <small>(max 500 chars)</small>
                  <textarea
                    name="message"
                    rows="3"
                    maxLength="500"
                    placeholder="Tell us about your interest..."
                  ></textarea>
                </label>

                <button type="submit" className="contact-submit">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    send
                  </span>
                  Send Message
                </button>
              </form>

              <div className="contact-aside">
                {contactCards.map((item) => (
                  <article className="contact-card" key={`services-${item.title}`}>
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {item.icon}
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </article>
                ))}

                <article className="contact-note">
                  <h3>Ready to invest or partner?</h3>
                  <p>
                    We&apos;re actively seeking seed investors and strategic partners to
                    help us scale across Ghana and West Africa.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>
      )}

      {isHomePage && (
        <>
      <section className="hero" aria-label="Hero section">
        <div className="hero-copy">
          <div className="hero-chip">
            <span className="chip-dot" aria-hidden="true"></span>
            Real-Time Voice Translation
          </div>

          <h1>
            Breaking Language
            <span className="hero-accent">Barriers Across</span>
            Ghana &amp; Africa
          </h1>

          <p>
            Africa has over <strong>2,000+ languages</strong> yet millions are left
            behind in education, healthcare, and business due to communication
            gaps. Everlag Africa bridges that divide with instant, intelligent voice
            translation.
          </p>

          <div className="hero-actions">
            <button className="hero-btn hero-btn-primary" type="button">
              Request Demo
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </button>
            <button className="hero-btn hero-btn-secondary" type="button">
              Partner With Us
            </button>
          </div>

          <ul className="hero-stats" role="list">
            <li>
              <strong>80+</strong>
              <span>Languages In Ghana</span>
            </li>
            <li>
              <strong>2000+</strong>
              <span>African Languages</span>
            </li>
            <li>
              <strong>9+</strong>
              <span>Dialects Supported</span>
            </li>
          </ul>
        </div>

        <aside className="translation-card" aria-label="Live translation preview">
          <div className="card-top">
            <span>Live Translation</span>
            <p>
              <span className="chip-dot" aria-hidden="true"></span>
              Active
            </p>
          </div>

          <div className="bubble bubble-source">
            <span className="material-symbols-outlined" aria-hidden="true">
              person
            </span>
            <div>
              <h3>"The patient needs immediate care."</h3>
              <small>English</small>
            </div>
          </div>

          <div className="wave" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="bubble bubble-target">
            <div>
              <h3>"Oyarefo no hia mmoa ntem."</h3>
              <small>Twi</small>
            </div>
            <span className="material-symbols-outlined" aria-hidden="true">
              person
            </span>
          </div>

          <ul className="language-pills" role="list">
            <li>Twi</li>
            <li>Ewe</li>
            <li>Ga</li>
            <li>Hausa</li>
            <li>Dagbani</li>
          </ul>
        </aside>
      </section>

      <section className="core-features" aria-label="Core features">
        <div className="core-features-inner">
          <p className="section-kicker">Core Features</p>
          <h2>Powered by Advanced AI Translation</h2>
          <p className="section-subtitle">
            Six pillars that make Everlag Africa the most comprehensive language
            solution on the continent.
          </p>

          <div className="features-grid">
            {featureItems.map((item) => (
              <article
                key={item.title}
                className={`feature-card${item.featured ? ' is-featured' : ''}`}
              >
                <div className="feature-icon">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {item.cta ? (
                  <a href="#" aria-label={`${item.cta} about ${item.title}`}>
                    {item.cta}
                    <span className="material-symbols-outlined" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="problem-section" aria-label="Communication crisis section">
        <div className="problem-inner">
          <div className="problem-copy">
            <p className="section-kicker">The Problem</p>
            <h2>The Communication Crisis In Africa</h2>
            <p className="problem-subtitle">
              Africa's linguistic diversity is a strength but without the right
              tools, it becomes a barrier that holds millions back from accessing
              education, healthcare, and economic opportunity.
            </p>

            <div className="problem-list">
              {problemItems.map((item) => (
                <article
                  key={item.title}
                  className={`problem-card${item.highlighted ? ' is-highlighted' : ''}`}
                >
                  <div className="problem-icon">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="problem-visual" aria-label="Language impact visual">
            <div className="problem-photo" role="img" aria-label="People in discussion"></div>
            <div className="problem-badge problem-badge-top">
              <strong>2,000+</strong>
              <span>African Languages</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="how-it-works" aria-label="How translation works">
        <div className="how-inner">
          <p className="section-kicker">How It Works</p>
          <h2>Translation in 4 Simple Steps</h2>
          <p className="how-subtitle">
            No training required. No setup complexity. Just speak and be
            understood.
          </p>

          <div className="steps-grid">
            {howItWorksSteps.map((step) => (
              <article
                key={step.number}
                className={`step-card${step.active ? ' is-active' : ''}`}
              >
                <p className="step-index">{step.number}</p>
                <div className="step-icon">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {step.icon}
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>

          <div className="works-interface" aria-label="Everlag translation interface">
            <div className="works-head">
              <p>Everlag Translation Interface</p>
              <div aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>

            <div className="works-bubble works-bubble-left">
              <span className="material-symbols-outlined" aria-hidden="true">
                person
              </span>
              <div>
                <h3>"Good morning. How are you feeling today?"</h3>
                <small>English · Doctor</small>
              </div>
            </div>

            <div className="works-wave" aria-hidden="true">
              <div className="wave">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
              <p>Translating...</p>
            </div>

            <div className="works-bubble works-bubble-right">
              <div>
                <h3>"Maakye. Mew ya w tirim."</h3>
                <small>Twi · Patient</small>
              </div>
              <span className="material-symbols-outlined" aria-hidden="true">
                person
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="use-cases" aria-label="Use cases">
        <div className="use-cases-inner">
          <p className="section-kicker">Use Cases</p>
          <h2>Transforming Every Sector</h2>
          <p className="section-subtitle use-cases-subtitle">
            From classrooms to clinics, boardrooms to government halls Everlag
            Africa works where it matters most.
          </p>

          <div className="use-cases-tabs" role="tablist" aria-label="Use case categories">
            {useCaseTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeUseCase === tab.key}
                className={`use-case-tab${activeUseCase === tab.key ? ' is-active' : ''}`}
                onClick={() => setActiveUseCase(tab.key)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  {tab.icon}
                </span>
                {tab.label}
              </button>
            ))}
          </div>

          <div className="use-cases-content">
            <div className="use-cases-points">
              {currentUseCase.bullets.map((point) => (
                <article className="use-point" key={point}>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    done
                  </span>
                  <p>{point}</p>
                </article>
              ))}
            </div>

            <aside className="use-cases-visual" aria-label={`${currentUseCase.label} visual`}>
              <div
                className="use-cases-photo"
                style={{ backgroundImage: `url(${currentUseCase.image})` }}
                role="img"
                aria-label={`${currentUseCase.label} illustration`}
              ></div>
              <div className="use-cases-footer">
                <span className="material-symbols-outlined" aria-hidden="true">
                  {currentUseCase.icon}
                </span>
                <div>
                  <h3>{currentUseCase.cardTitle}</h3>
                  <p>4 key use cases</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="impact-section" aria-label="Impact metrics" ref={impactSectionRef}>
        <div className="impact-inner">
          <p className="section-kicker">Our Impact</p>
          <h2>The Scale of the Opportunity</h2>

          <div className="impact-metrics">
            {impactMetrics.map((item) => (
              <article className="impact-metric-card" key={item.key}>
                <div className="impact-icon">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <p className="impact-number">{getImpactDisplay(item)}</p>
                <p className="impact-label">{item.label}</p>
              </article>
            ))}
          </div>

          <div className="impact-pillars">
            {impactPillars.map((item) => (
              <article className="impact-pillar-card" key={item.title}>
                <div className="impact-pillar-icon">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="roadmap-section" aria-label="Roadmap">
        <div className="roadmap-inner">
          <p className="section-kicker">Roadmap</p>
          <h2>Our Expansion Journey</h2>
          <p className="section-subtitle roadmap-subtitle">
            Three bold phases to connect every voice across the African
            continent.
          </p>

          <div className="roadmap-grid">
            {roadmapItems.map((item) => (
              <article
                className={`roadmap-card${item.active ? ' is-active' : ''}`}
                key={item.number}
              >
                <p className="roadmap-index">{item.number}</p>
                <div className="roadmap-icon">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p className="roadmap-period">{item.period}</p>

                <ul role="list">
                  {item.points.map((point) => (
                    <li key={point}>
                      <span className="material-symbols-outlined" aria-hidden="true">
                        done
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                {item.status ? <p className="roadmap-status">{item.status}</p> : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="founder-section" aria-label="Founder message">
        <div className="founder-inner">
          <p className="section-kicker">Founder</p>
          <h2>The Vision Behind Everlag</h2>

          <article className="founder-card">
            <div className="founder-avatar-wrap">
              <img src={founder.image} alt={founder.name} className="founder-avatar" />
            </div>

            <h3>{founder.name}</h3>
            <p className="founder-role">{founder.role}</p>
            <p className="founder-quote">"{founder.quote}"</p>

            <a
              className="founder-link"
              href={`mailto:${contactEmail}`}
              aria-label="Send an email to Moses"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                mail
              </span>
              Send an Email
            </a>
          </article>
        </div>
      </section>

      <section className="investors-section" aria-label="Investors">
        <div className="investors-inner">
          <p className="section-kicker">Investors</p>
          <h2>Join Africa&apos;s Language Revolution</h2>
          <p className="investor-amount">$250,000</p>
          <p className="investor-round">Seed Round Open</p>

          <div className="investor-grid">
            {investorPoints.map((item) => (
              <article className="investor-card" key={item.title}>
                <div className="investor-icon">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <button className="investor-cta" type="button">
            <span className="material-symbols-outlined" aria-hidden="true">
              calendar_month
            </span>
            Invest in Everlag Africa
          </button>
        </div>
      </section>

      <section className="partnerships-section" aria-label="Partnerships">
        <div className="partnerships-inner">
          <p className="section-kicker">Partnerships</p>
          <h2>Trusted by Leading Organizations</h2>
          <p className="section-subtitle partnerships-subtitle">
            We partner with institutions that share our mission to break language
            barriers across Africa.
          </p>

          <div className="partnership-pills" aria-label="Partner categories">
            {partnershipTypes.map((item) => (
              <span className="partnership-pill" key={item}>
                {item}
              </span>
            ))}
          </div>

          <article className="partnership-cta-block">
            <div>
              <h3>Become a Partner</h3>
              <p>
                Join schools, hospitals, businesses, and governments already
                transforming communication across Ghana and Africa.
              </p>
            </div>
            <button type="button" className="partnership-cta-btn">
              Apply for Partnership
            </button>
          </article>
        </div>
      </section>

      <section className="contact-section" aria-label="Get in touch">
        <div className="contact-inner">
          <p className="section-kicker">Get In Touch</p>
          <h2>Let&apos;s Start the Conversation</h2>
          <p className="section-subtitle contact-subtitle">
            Whether you&apos;re an investor, partner, or just curious we&apos;d love to
            hear from you.
          </p>

          <div className="contact-grid">
            <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
              <label>
                Full Name
                <input type="text" name="fullName" placeholder="Your full name" />
              </label>

              <label>
                Email Address
                <input type="email" name="email" placeholder="your@email.com" />
              </label>

              <label>
                Message <small>(max 500 chars)</small>
                <textarea
                  name="message"
                  rows="3"
                  maxLength="500"
                  placeholder="Tell us about your interest..."
                ></textarea>
              </label>

              <button type="submit" className="contact-submit">
                <span className="material-symbols-outlined" aria-hidden="true">
                  send
                </span>
                Send Message
              </button>
            </form>

            <div className="contact-aside">
              {contactCards.map((item) => (
                <article className="contact-card" key={item.title}>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}

              <article className="contact-note">
                <h3>Ready to invest or partner?</h3>
                <p>
                  We&apos;re actively seeking seed investors and strategic partners to
                  help us scale across Ghana and West Africa.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
        </>
      )}

      <footer className="site-footer" aria-label="Site footer">
        <div className="footer-inner">
          <div className="footer-top">
            <section className="footer-brand-col" aria-label="Brand">
              <a className="footer-brand" href="/" onClick={navigateTo('home')} aria-label="Everlag Africa home">
                <strong>
                  Everlag <em>Africa</em>
                </strong>
              </a>
              <p>"Building Ghana&apos;s Live Language Bridge"</p>
              <div className="footer-socials" aria-label="Contact links">
                <a href={`mailto:${contactEmail}`} aria-label="Send an email">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    mail
                  </span>
                </a>
                <a href={`tel:${contactPhone.replace(/\s+/g, '')}`} aria-label="Call us">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    call
                  </span>
                </a>
              </div>
            </section>

            <nav className="footer-links" aria-label="Pages links">
              <h3>Pages</h3>
              <a href="/" onClick={navigateTo('home')}>Home</a>
              <a href="/about" onClick={navigateTo('about')}>About</a>
              <a href="/services" onClick={navigateTo('services')}>Services</a>
            </nav>

            <nav className="footer-links" aria-label="Contact links">
              <h3>Contact</h3>
              <a href={`mailto:${contactEmail}`}>Email Us</a>
              <a href={`tel:${contactPhone.replace(/\s+/g, '')}`}>Call Us</a>
              <a href="/about" onClick={navigateTo('about')}>Our Story</a>
              <a href="/services" onClick={navigateTo('services')}>What We Do</a>
            </nav>

            <section className="footer-contact" aria-label="Footer contact details">
              <h3>Contact</h3>
              <p>
                <span className="material-symbols-outlined" aria-hidden="true">
                  location_on
                </span>
                Accra, Ghana, West Africa
              </p>
              <p>
                <span className="material-symbols-outlined" aria-hidden="true">
                  mail
                </span>
                {contactEmail}
              </p>
              <p>
                <span className="material-symbols-outlined" aria-hidden="true">
                  call
                </span>
                {contactPhone}
              </p>
            </section>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Everlag Africa. All rights reserved.</p>
            <p>Built for Africa</p>
          </div>
        </div>
      </footer>
      </div>
    </main>
  )
}

export default App
