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
  { key: 'dialects', icon: 'translate', label: 'Dialects Supported', target: 9, suffix: '+' },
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
const contactPhoneSecondary = '0362195550'
const formspreeEndpoint = 'https://formspree.io/f/xreojbvz'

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
    title: 'Phone (Primary)',
    text: contactPhone,
  },
  {
    icon: 'call',
    title: 'Phone (Secondary)',
    text: contactPhoneSecondary,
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
  const [navFeedback, setNavFeedback] = useState('')
  const [activePage, setActivePage] = useState(() => {
    if (window.location.pathname.startsWith('/about')) {
      return 'about'
    }

    if (window.location.pathname.startsWith('/gallery')) {
      return 'gallery'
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
  const [homeForm, setHomeForm] = useState({ fullName: '', email: '', message: '' })
  const [servicesForm, setServicesForm] = useState({ fullName: '', email: '', message: '' })
  const [partnerForm, setPartnerForm] = useState({ fullName: '', email: '', message: '' })
  const [homeFormState, setHomeFormState] = useState({ status: 'idle', message: '' })
  const [servicesFormState, setServicesFormState] = useState({ status: 'idle', message: '' })
  const [partnerFormState, setPartnerFormState] = useState({ status: 'idle', message: '' })
  const [isHomeSubmitting, setIsHomeSubmitting] = useState(false)
  const [isServicesSubmitting, setIsServicesSubmitting] = useState(false)
  const [isPartnerSubmitting, setIsPartnerSubmitting] = useState(false)
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false)
  const impactSectionRef = useRef(null)
  const homeEnquiryRef = useRef(null)
  const servicesEnquiryRef = useRef(null)
  const partnerModalRef = useRef(null)
  const lastFocusedElementRef = useRef(null)
  const feedbackTimerRef = useRef(0)
  const pendingScrollTargetRef = useRef('')
  const hasAnimatedImpact = useRef(false)
  const isAboutPage = activePage === 'about'
  const isServicesPage = activePage === 'services'
  const isGalleryPage = activePage === 'gallery'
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
      } else if (window.location.pathname.startsWith('/gallery')) {
        setActivePage('gallery')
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

  const showNavFeedback = (nextPage) => {
    const labels = {
      home: 'Now viewing Home',
      about: 'Now viewing About',
      services: 'Now viewing Services',
      gallery: 'Now viewing Gallery',
    }

    setNavFeedback(labels[nextPage] ?? 'Page updated')
    if (feedbackTimerRef.current) {
      window.clearTimeout(feedbackTimerRef.current)
    }

    feedbackTimerRef.current = window.setTimeout(() => {
      setNavFeedback('')
    }, 1700)
  }

  const goToPage = (page, smooth = true) => {
    const nextPath =
      page === 'about'
        ? '/about'
        : page === 'services'
          ? '/services'
          : page === 'gallery'
            ? '/gallery'
            : '/'

    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath)
    }

    setActivePage(page)
    setIsMobileMenuOpen(false)
    showNavFeedback(page)
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' })
  }

  const navigateTo = (page) => (event) => {
    event.preventDefault()
    goToPage(page, true)
  }

  const easeInOutCubic = (value) =>
    value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2

  const smoothScrollToElement = (element) => {
    if (!element) {
      return
    }

    const offset = window.innerWidth < 980 ? 74 : 90
    const start = window.scrollY
    const target = element.getBoundingClientRect().top + window.scrollY - offset
    const distance = target - start
    const duration = 760
    let startTime = 0

    const run = (timestamp) => {
      if (!startTime) {
        startTime = timestamp
      }

      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = easeInOutCubic(progress)
      window.scrollTo(0, start + distance * eased)

      if (progress < 1) {
        window.requestAnimationFrame(run)
      }
    }

    window.requestAnimationFrame(run)
  }

  const scrollToEnquiry = () => {
    if (isServicesPage) {
      smoothScrollToElement(servicesEnquiryRef.current)
      return
    }

    if (isHomePage) {
      smoothScrollToElement(homeEnquiryRef.current)
      return
    }

    pendingScrollTargetRef.current = 'home-enquiry'
    goToPage('home', false)
  }

  useEffect(() => {
    if (!pendingScrollTargetRef.current) {
      return
    }

    const token = pendingScrollTargetRef.current
    pendingScrollTargetRef.current = ''
    const targetElement =
      token === 'services-enquiry' ? servicesEnquiryRef.current : homeEnquiryRef.current

    const timer = window.setTimeout(() => {
      smoothScrollToElement(targetElement)
    }, 120)

    return () => {
      window.clearTimeout(timer)
    }
  }, [activePage])

  const isEmailValid = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  const submitToFormspree = async (payload) => {
    const response = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      throw new Error('Form submission failed')
    }
  }

  const handleHomeFormSubmit = async (event) => {
    event.preventDefault()

    const payload = {
      name: homeForm.fullName.trim(),
      email: homeForm.email.trim(),
      message: homeForm.message.trim(),
      formType: 'home-contact',
    }

    if (!payload.name || !payload.email || !isEmailValid(payload.email) || !payload.message) {
      setHomeFormState({
        status: 'error',
        message: 'Please provide your name, a valid email address, and a message.',
      })
      return
    }

    setIsHomeSubmitting(true)
    setHomeFormState({ status: 'idle', message: '' })

    try {
      await submitToFormspree(payload)
      setHomeForm({ fullName: '', email: '', message: '' })
      setHomeFormState({ status: 'success', message: 'Thanks. Your message has been sent.' })
    } catch {
      setHomeFormState({
        status: 'error',
        message: 'Submission failed. Please try again shortly.',
      })
    } finally {
      setIsHomeSubmitting(false)
    }
  }

  const handleServicesFormSubmit = async (event) => {
    event.preventDefault()

    const payload = {
      name: servicesForm.fullName.trim(),
      email: servicesForm.email.trim(),
      message: servicesForm.message.trim(),
      formType: 'services-enquiry',
    }

    if (!payload.name || !payload.email || !isEmailValid(payload.email) || !payload.message) {
      setServicesFormState({
        status: 'error',
        message: 'Please provide your name, a valid email address, and a message.',
      })
      return
    }

    setIsServicesSubmitting(true)
    setServicesFormState({ status: 'idle', message: '' })

    try {
      await submitToFormspree(payload)
      setServicesForm({ fullName: '', email: '', message: '' })
      setServicesFormState({ status: 'success', message: 'Thanks. Your message has been sent.' })
    } catch {
      setServicesFormState({
        status: 'error',
        message: 'Submission failed. Please try again shortly.',
      })
    } finally {
      setIsServicesSubmitting(false)
    }
  }

  const openPartnerModal = (event) => {
    lastFocusedElementRef.current = event?.currentTarget ?? null
    setPartnerFormState({ status: 'idle', message: '' })
    setIsPartnerModalOpen(true)
  }

  const closePartnerModal = () => {
    setIsPartnerModalOpen(false)
    window.setTimeout(() => {
      if (lastFocusedElementRef.current) {
        lastFocusedElementRef.current.focus()
      }
    }, 80)
  }

  const handlePartnerFormSubmit = async (event) => {
    event.preventDefault()

    const payload = {
      name: partnerForm.fullName.trim(),
      email: partnerForm.email.trim(),
      message: partnerForm.message.trim(),
      formType: 'partner-modal',
    }

    if (!payload.name || !payload.email || !isEmailValid(payload.email) || !payload.message) {
      setPartnerFormState({
        status: 'error',
        message: 'Please provide your name, a valid email address, and a message.',
      })
      return
    }

    setIsPartnerSubmitting(true)
    setPartnerFormState({ status: 'idle', message: '' })

    try {
      await submitToFormspree(payload)
      setPartnerForm({ fullName: '', email: '', message: '' })
      setPartnerFormState({
        status: 'success',
        message: 'Partnership request sent successfully.',
      })
    } catch {
      setPartnerFormState({
        status: 'error',
        message: 'Unable to submit right now. Please try again.',
      })
    } finally {
      setIsPartnerSubmitting(false)
    }
  }

  useEffect(() => {
    if (!isPartnerModalOpen) {
      document.body.style.overflow = ''
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closePartnerModal()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    const focusTimer = window.setTimeout(() => {
      const firstInput = partnerModalRef.current?.querySelector('input')
      firstInput?.focus()
    }, 60)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
    }
  }, [isPartnerModalOpen])

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) {
        window.clearTimeout(feedbackTimerRef.current)
      }
    }
  }, [])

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
      '.gallery-kicker',
      '.gallery-inner h1',
      '.gallery-copy',
      '.gallery-illustration',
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
      <p className={`nav-feedback${navFeedback ? ' is-visible' : ''}`} aria-live="polite" role="status">
        {navFeedback}
      </p>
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
            <li>
              <a
                className={activePage === 'gallery' ? 'active' : ''}
                href="/gallery"
                onClick={navigateTo('gallery')}
              >
                GALLERY
              </a>
            </li>
          </ul>

          <div className="cta-group">
            <button className="btn btn-ghost" type="button" onClick={scrollToEnquiry}>
              Learn More
            </button>
            <button className="btn btn-solid" type="button" onClick={scrollToEnquiry}>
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
            <a href="/gallery" onClick={navigateTo('gallery')}>
              Gallery
            </a>
            <button type="button" className="btn btn-ghost" onClick={scrollToEnquiry}>
              Learn More
            </button>
            <button type="button" className="btn btn-solid" onClick={scrollToEnquiry}>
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

              <button className="about-mission-cta" type="button" onClick={navigateTo('services')}>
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

                <button className="service-mode-cta" type="button" onClick={scrollToEnquiry}>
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
        <section className="contact-section" aria-label="For more enquiries" ref={servicesEnquiryRef}>
          <div className="contact-inner">
            <p className="section-kicker">For More Enquiries</p>
            <h2>Let&apos;s Start the Conversation</h2>
            <p className="section-subtitle contact-subtitle">
              Whether you&apos;re an investor, partner, or just curious we&apos;d love to
              hear from you.
            </p>

            <div className="contact-grid">
              <form className="contact-form" onSubmit={handleServicesFormSubmit} noValidate>
                <label>
                  Full Name
                  <input
                    type="text"
                    name="fullName"
                    value={servicesForm.fullName}
                    onChange={(event) =>
                      setServicesForm((prev) => ({ ...prev, fullName: event.target.value }))
                    }
                    placeholder="Your full name"
                    required
                  />
                </label>

                <label>
                  Email Address
                  <input
                    type="email"
                    name="email"
                    value={servicesForm.email}
                    onChange={(event) =>
                      setServicesForm((prev) => ({ ...prev, email: event.target.value }))
                    }
                    placeholder="your@email.com"
                    required
                  />
                </label>

                <label>
                  Message <small>(max 500 chars)</small>
                  <textarea
                    name="message"
                    value={servicesForm.message}
                    onChange={(event) =>
                      setServicesForm((prev) => ({ ...prev, message: event.target.value }))
                    }
                    rows="3"
                    maxLength="500"
                    placeholder="Tell us about your interest..."
                    required
                  ></textarea>
                </label>

                <button type="submit" className="contact-submit" disabled={isServicesSubmitting}>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    send
                  </span>
                  {isServicesSubmitting ? 'Sending...' : 'Send Message'}
                </button>

                {servicesFormState.message ? (
                  <p
                    className={`form-feedback is-${servicesFormState.status}`}
                    role="status"
                    aria-live="polite"
                  >
                    {servicesFormState.message}
                  </p>
                ) : null}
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
            <button className="hero-btn hero-btn-primary" type="button" onClick={scrollToEnquiry}>
              Request Demo
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </button>
            <button className="hero-btn hero-btn-secondary" type="button" onClick={openPartnerModal}>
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

      {/* <section className="founder-section" aria-label="Founder message">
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
      </section> */}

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

          <button className="investor-cta" type="button" onClick={openPartnerModal}>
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
            <button type="button" className="partnership-cta-btn" onClick={openPartnerModal}>
              Apply for Partnership
            </button>
          </article>
        </div>
      </section>

      <section className="contact-section" aria-label="Get in touch" ref={homeEnquiryRef}>
        <div className="contact-inner">
          <p className="section-kicker">Get In Touch</p>
          <h2>Let&apos;s Start the Conversation</h2>
          <p className="section-subtitle contact-subtitle">
            Whether you&apos;re an investor, partner, or just curious we&apos;d love to
            hear from you.
          </p>

          <div className="contact-grid">
            <form className="contact-form" onSubmit={handleHomeFormSubmit} noValidate>
              <label>
                Full Name
                <input
                  type="text"
                  name="fullName"
                  value={homeForm.fullName}
                  onChange={(event) =>
                    setHomeForm((prev) => ({ ...prev, fullName: event.target.value }))
                  }
                  placeholder="Your full name"
                  required
                />
              </label>

              <label>
                Email Address
                <input
                  type="email"
                  name="email"
                  value={homeForm.email}
                  onChange={(event) => setHomeForm((prev) => ({ ...prev, email: event.target.value }))}
                  placeholder="your@email.com"
                  required
                />
              </label>

              <label>
                Message <small>(max 500 chars)</small>
                <textarea
                  name="message"
                  value={homeForm.message}
                  onChange={(event) =>
                    setHomeForm((prev) => ({ ...prev, message: event.target.value }))
                  }
                  rows="3"
                  maxLength="500"
                  placeholder="Tell us about your interest..."
                  required
                ></textarea>
              </label>

              <button type="submit" className="contact-submit" disabled={isHomeSubmitting}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  send
                </span>
                {isHomeSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {homeFormState.message ? (
                <p className={`form-feedback is-${homeFormState.status}`} role="status" aria-live="polite">
                  {homeFormState.message}
                </p>
              ) : null}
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

      {isGalleryPage && (
        <section className="gallery-section" aria-label="Gallery page">
          <div className="gallery-inner">
            <p className="gallery-kicker">GALLERY</p>
            <h1>Moments We Will Share</h1>
            <p className="gallery-copy">
              Our journey is just beginning. This gallery will showcase key moments,
              investor meetings, and milestones as we grow across Africa.
            </p>

            <div className="gallery-illustration" aria-hidden="true">
              <div className="gallery-illustration-screen"></div>
              <div className="gallery-illustration-card"></div>
              <div className="gallery-illustration-users">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </section>
      )}

      <div
        className={`partner-modal-overlay${isPartnerModalOpen ? ' is-open' : ''}`}
        onClick={closePartnerModal}
        aria-hidden={!isPartnerModalOpen}
      >
        <section
          ref={partnerModalRef}
          className="partner-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Partner with us"
          onClick={(event) => event.stopPropagation()}
        >
          <button type="button" className="partner-modal-close" onClick={closePartnerModal}>
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>

          <p className="partner-modal-kicker">Partner With Us</p>
          <h2>Let&apos;s Build Language Access Together</h2>
          <p className="partner-modal-copy">
            Share your partnership interest and our team will reach out.
          </p>

          <form className="partner-modal-form" onSubmit={handlePartnerFormSubmit} noValidate>
            <label>
              Name
              <input
                type="text"
                value={partnerForm.fullName}
                onChange={(event) =>
                  setPartnerForm((prev) => ({ ...prev, fullName: event.target.value }))
                }
                placeholder="Your name"
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                value={partnerForm.email}
                onChange={(event) => setPartnerForm((prev) => ({ ...prev, email: event.target.value }))}
                placeholder="you@email.com"
                required
              />
            </label>

            <label>
              Message
              <textarea
                rows="3"
                maxLength="500"
                value={partnerForm.message}
                onChange={(event) =>
                  setPartnerForm((prev) => ({ ...prev, message: event.target.value }))
                }
                placeholder="Tell us about your organization"
                required
              ></textarea>
            </label>

            <button className="partner-modal-submit" type="submit" disabled={isPartnerSubmitting}>
              {isPartnerSubmitting ? 'Sending...' : 'Send Request'}
            </button>

            {partnerFormState.message ? (
              <p className={`form-feedback is-${partnerFormState.status}`} role="status" aria-live="polite">
                {partnerFormState.message}
              </p>
            ) : null}
          </form>
        </section>
      </div>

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
              <a href="/gallery" onClick={navigateTo('gallery')}>Gallery</a>
            </nav>

            <nav className="footer-links" aria-label="Contact links">
              <h3>Contact</h3>
              <a href={`mailto:${contactEmail}`}>Email Us</a>
              <a href={`tel:${contactPhone.replace(/\s+/g, '')}`}>Call Us</a>
              <a href="/about" onClick={navigateTo('about')}>Our Story</a>
              <a href="/services" onClick={navigateTo('services')}>What We Do</a>
              <a href="/gallery" onClick={navigateTo('gallery')}>Gallery</a>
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
              <p>
                <span className="material-symbols-outlined" aria-hidden="true">
                  call
                </span>
                {contactPhoneSecondary}
              </p>
            </section>
          </div>

          <div className="footer-bottom">
            <p>&copy; Everlag Africa. All rights reserved.</p>
            <p>
              Powered by{' '}
              <a href="https://elitron-portfolio.vercel.app/" target="_blank" rel="noreferrer">
                Elitron
              </a>
            </p>
          </div>
        </div>
      </footer>
      </div>
    </main>
  )
}

export default App
