import { useState, useEffect } from 'react'

// ─── Data ────────────────────────────────────────────────────────────────────

const services = [
  {
    num: '01',
    title: 'Brand Strategy',
    desc: 'We excavate what makes you matter. Positioning, voice, identity systems built to last a decade, not a news cycle.',
  },
  {
    num: '02',
    title: 'Digital Design',
    desc: 'Product interfaces, marketing sites, and design systems that convert and scale. Every pixel justified.',
  },
  {
    num: '03',
    title: 'Growth Marketing',
    desc: 'Paid search, social, and SEO campaigns engineered around your unit economics — not vanity metrics.',
  },
  {
    num: '04',
    title: 'Content Production',
    desc: 'Video, editorial, and social content that earns attention in a landscape tuned to ignore it.',
  },
  {
    num: '05',
    title: 'Web Development',
    desc: 'High-performance builds on modern stacks — Next.js, edge-first, accessible, and built to ship fast.',
  },
  {
    num: '06',
    title: 'Analytics & CRO',
    desc: 'End-to-end measurement architecture and relentless experimentation to turn traffic into revenue.',
  },
]

const results = [
  {
    stat: '340%',
    label: 'Revenue growth',
    client: 'Fenwick Foods',
    quote:
      "NorthPeak restructured our entire digital presence in four months. We hit targets we'd set for two years out.",
    person: 'Marisol Tran, CEO',
    img: 'photo-1560250097-0b93528c311a',
  },
  {
    stat: '2.1M',
    label: 'New users in 6 months',
    client: 'Luma Health',
    quote:
      'The growth architecture they built is the backbone of our Series B story. Investors noticed.',
    person: 'Dev Krishnaswamy, CPO',
    img: 'photo-1573496359142-b8d87734a5a2',
  },
  {
    stat: '68%',
    label: 'Reduction in CAC',
    client: 'Ardent Commerce',
    quote:
      "We'd burned through two agencies. NorthPeak found the leaks in our funnel on day one.",
    person: 'Jonah Osei, CMO',
    img: 'photo-1507003211169-0a1dd7228f2d',
  },
]

const plans = [
  {
    name: 'Launchpad',
    price: '4,800',
    freq: '/mo',
    tagline: 'For startups finding product-market fit',
    features: [
      'Brand audit & positioning doc',
      'Up to 2 active campaigns',
      '1 landing page per quarter',
      'Monthly analytics report',
      'Slack access (biz hours)',
    ],
    cta: 'Start here',
    accent: false,
  },
  {
    name: 'Ascent',
    price: '11,500',
    freq: '/mo',
    tagline: 'For growth-stage companies scaling fast',
    features: [
      'Full brand & identity system',
      'Unlimited active campaigns',
      'Dedicated design & dev sprints',
      'Weekly strategy calls',
      'Real-time Slack access',
      'Quarterly roadmap review',
    ],
    cta: 'Most popular',
    accent: true,
  },
  {
    name: 'Summit',
    price: 'Custom',
    freq: '',
    tagline: 'Enterprise retainers & integrated teams',
    features: [
      'Embedded agency team model',
      'Custom SLA & deliverables',
      'Multi-channel execution',
      'Executive reporting suite',
      '24/7 priority support',
      'Annual strategic planning',
    ],
    cta: "Let's talk",
    accent: false,
  },
]

// ─── Nav ─────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const links = ['Services', 'Results', 'Pricing', 'Contact']

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        borderBottom: scrolled ? '1px solid #2a2a2a' : '1px solid transparent',
        backgroundColor: scrolled ? 'rgba(11,11,11,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        transition: 'background-color 0.3s, border-color 0.3s',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '0 24px',
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <a href="#hero" style={{ textDecoration: 'none' }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: 22,
              letterSpacing: '0.04em',
              color: '#f0ede6',
              textTransform: 'uppercase',
            }}
          >
            North<span style={{ color: '#c9f23a' }}>Peak</span>
          </span>
        </a>

        {/* Desktop nav */}
        <ul
          style={{
            display: 'flex',
            gap: 36,
            listStyle: 'none',
            alignItems: 'center',
          }}
          className="hidden-mobile"
        >
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#9c9990',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#f0ede6')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#9c9990')}
              >
                {l}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              style={{
                display: 'inline-block',
                padding: '8px 20px',
                backgroundColor: '#c9f23a',
                color: '#0b0b0b',
                fontFamily: 'var(--font-sans)',
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.backgroundColor = '#a3c72e')}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.backgroundColor = '#c9f23a')}
            >
              Get Started
            </a>
          </li>
        </ul>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen(!open)}
          className="show-mobile"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 8,
            display: 'none',
          }}
          aria-label="Toggle menu"
        >
          <div
            style={{
              width: 24,
              height: 2,
              backgroundColor: '#f0ede6',
              marginBottom: 5,
              transition: 'transform 0.2s',
              transform: open ? 'rotate(45deg) translate(5px, 5px)' : 'none',
            }}
          />
          <div
            style={{
              width: 24,
              height: 2,
              backgroundColor: '#f0ede6',
              marginBottom: 5,
              opacity: open ? 0 : 1,
              transition: 'opacity 0.2s',
            }}
          />
          <div
            style={{
              width: 24,
              height: 2,
              backgroundColor: '#f0ede6',
              transition: 'transform 0.2s',
              transform: open ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
            }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            backgroundColor: '#141414',
            borderTop: '1px solid #2a2a2a',
            padding: '24px',
          }}
          className="show-mobile"
        >
          {[...links, 'Get Started'].map((l) => (
            <a
              key={l}
              href={`#${l === 'Get Started' ? 'contact' : l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              style={{
                display: 'block',
                padding: '12px 0',
                fontFamily: 'var(--font-sans)',
                fontSize: 16,
                fontWeight: l === 'Get Started' ? 600 : 400,
                color: l === 'Get Started' ? '#c9f23a' : '#f0ede6',
                textDecoration: 'none',
                borderBottom: '1px solid #2a2a2a',
              }}
            >
              {l}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '0 24px 80px',
        maxWidth: 1280,
        margin: '0 auto',
        position: 'relative',
      }}
    >
      {/* Grid lines overlay */}
      <div
        aria-hidden
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Eyebrow */}
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#c9f23a',
            marginBottom: 28,
          }}
        >
          Digital Agency — Est. 2017
        </p>

        {/* Main headline */}
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 'clamp(64px, 12vw, 160px)',
            lineHeight: 0.9,
            letterSpacing: '-0.01em',
            textTransform: 'uppercase',
            color: '#f0ede6',
            marginBottom: 48,
          }}
        >
          We Build
          <br />
          <span style={{ color: '#c9f23a' }}>Brands</span> That
          <br />
          Win Online.
        </h1>

        {/* Sub + CTA row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 48,
            flexWrap: 'wrap',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 17,
              fontWeight: 300,
              lineHeight: 1.6,
              color: '#9c9990',
              maxWidth: 440,
            }}
          >
            NorthPeak Digital is a full-service growth agency for companies that
            refuse to blend in. We turn brand ambition into measurable market
            position.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <a
              href="#contact"
              style={{
                display: 'inline-block',
                padding: '16px 40px',
                backgroundColor: '#c9f23a',
                color: '#0b0b0b',
                fontFamily: 'var(--font-sans)',
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'background-color 0.2s, transform 0.1s',
              }}
              onMouseEnter={(e) => {
                const el = e.target as HTMLElement
                el.style.backgroundColor = '#a3c72e'
                el.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                const el = e.target as HTMLElement
                el.style.backgroundColor = '#c9f23a'
                el.style.transform = 'none'
              }}
            >
              Start a Project
            </a>
            <a
              href="#services"
              style={{
                display: 'inline-block',
                padding: '16px 40px',
                backgroundColor: 'transparent',
                color: '#f0ede6',
                border: '1px solid #2a2a2a',
                fontFamily: 'var(--font-sans)',
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={(e) => {
                const el = e.target as HTMLElement
                el.style.borderColor = '#9c9990'
                el.style.color = '#c9f23a'
              }}
              onMouseLeave={(e) => {
                const el = e.target as HTMLElement
                el.style.borderColor = '#2a2a2a'
                el.style.color = '#f0ede6'
              }}
            >
              Our Work
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 1,
            backgroundColor: '#2a2a2a',
            marginTop: 80,
            borderTop: '1px solid #2a2a2a',
          }}
        >
          {[
            { n: '140+', l: 'Clients served' },
            { n: '$2.4B', l: 'Revenue generated' },
            { n: '8 yrs', l: 'Of craft' },
          ].map(({ n, l }) => (
            <div
              key={n}
              style={{
                backgroundColor: '#0b0b0b',
                padding: '28px 0',
                paddingLeft: 28,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 'clamp(28px, 4vw, 48px)',
                  color: '#f0ede6',
                  lineHeight: 1,
                }}
              >
                {n}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 12,
                  color: '#9c9990',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginTop: 6,
                }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Services ─────────────────────────────────────────────────────────────────

function Services() {
  return (
    <section
      id="services"
      style={{
        padding: 'clamp(80px, 10vw, 140px) 24px',
        maxWidth: 1280,
        margin: '0 auto',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: 64,
          flexWrap: 'wrap',
          gap: 24,
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 'clamp(40px, 6vw, 80px)',
            lineHeight: 0.95,
            textTransform: 'uppercase',
            color: '#f0ede6',
          }}
        >
          What We
          <br />
          Deliver
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 15,
            color: '#9c9990',
            maxWidth: 320,
            lineHeight: 1.6,
          }}
        >
          Six disciplines. One integrated team. No handoffs between agencies,
          no broken chains of accountability.
        </p>
      </div>

      <div className="services-grid" style={{ border: '1px solid #2a2a2a' }}>
        {services.map((s) => (
          <ServiceCard key={s.num} service={s} />
        ))}
        <style>{`
          .services-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
          }
          @media (max-width: 900px) {
            .services-grid { grid-template-columns: repeat(2, 1fr); }
          }
          @media (max-width: 560px) {
            .services-grid { grid-template-columns: 1fr; }
          }
        `}</style>
      </div>
    </section>
  )
}

function ServiceCard({
  service,
}: {
  service: (typeof services)[0]
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '40px 32px',
        borderRight: '1px solid #2a2a2a',
        borderBottom: '1px solid #2a2a2a',
        backgroundColor: hovered ? '#141414' : '#0b0b0b',
        transition: 'background-color 0.25s',
        cursor: 'default',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 900,
          fontSize: 11,
          letterSpacing: '0.2em',
          color: hovered ? '#c9f23a' : '#3a3a3a',
          textTransform: 'uppercase',
          marginBottom: 20,
          transition: 'color 0.25s',
        }}
      >
        {service.num}
      </div>
      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 26,
          letterSpacing: '0.02em',
          textTransform: 'uppercase',
          color: '#f0ede6',
          marginBottom: 16,
        }}
      >
        {service.title}
      </h3>
      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: 1.65,
          color: '#9c9990',
        }}
      >
        {service.desc}
      </p>

      <div
        style={{
          marginTop: 32,
          width: 32,
          height: 2,
          backgroundColor: hovered ? '#c9f23a' : '#2a2a2a',
          transition: 'background-color 0.25s, width 0.25s',
        }}
      />
    </div>
  )
}

// ─── Results / Testimonials ────────────────────────────────────────────────────

function Results() {
  const [active, setActive] = useState(0)
  const r = results[active]

  return (
    <section
      id="results"
      style={{
        backgroundColor: '#141414',
        padding: 'clamp(80px, 10vw, 140px) 24px',
        borderTop: '1px solid #2a2a2a',
        borderBottom: '1px solid #2a2a2a',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#c9f23a',
            marginBottom: 16,
          }}
        >
          Results
        </p>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 'clamp(40px, 6vw, 80px)',
            lineHeight: 0.95,
            textTransform: 'uppercase',
            color: '#f0ede6',
            marginBottom: 64,
          }}
        >
          Numbers Don't Lie
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 24,
            marginBottom: 64,
          }}
        >
          {results.map((res, i) => (
            <button
              key={res.client}
              onClick={() => setActive(i)}
              style={{
                background: 'none',
                border: `1px solid ${i === active ? '#c9f23a' : '#2a2a2a'}`,
                padding: '28px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'border-color 0.2s, background-color 0.2s',
                backgroundColor: i === active ? '#1e1e1e' : 'transparent',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 900,
                  fontSize: 52,
                  color: i === active ? '#c9f23a' : '#f0ede6',
                  lineHeight: 1,
                  transition: 'color 0.2s',
                }}
              >
                {res.stat}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 12,
                  color: '#9c9990',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginTop: 8,
                }}
              >
                {res.label}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 13,
                  color: i === active ? '#c9f23a' : '#5a5a5a',
                  marginTop: 12,
                  fontWeight: 600,
                  transition: 'color 0.2s',
                }}
              >
                {res.client}
              </div>
            </button>
          ))}
        </div>

        {/* Active testimonial */}
        <div
          key={active}
          style={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            gap: 40,
            borderTop: '1px solid #2a2a2a',
            paddingTop: 48,
            alignItems: 'center',
          }}
        >
          <img
            src={`https://images.unsplash.com/${r.img}?w=120&h=120&fit=crop&auto=format`}
            alt={r.person}
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid #c9f23a',
              flexShrink: 0,
              display: 'block',
            }}
          />
          <div>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(16px, 2vw, 22px)',
                lineHeight: 1.5,
                color: '#f0ede6',
                fontWeight: 300,
                marginBottom: 20,
                fontStyle: 'italic',
              }}
            >
              &ldquo;{r.quote}&rdquo;
            </p>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 13,
                color: '#9c9990',
                letterSpacing: '0.06em',
              }}
            >
              {r.person}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Pricing ──────────────────────────────────────────────────────────────────

function Pricing() {
  return (
    <section
      id="pricing"
      style={{
        padding: 'clamp(80px, 10vw, 140px) 24px',
        maxWidth: 1280,
        margin: '0 auto',
      }}
    >
      <div style={{ marginBottom: 64 }}>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#c9f23a',
            marginBottom: 16,
          }}
        >
          Pricing
        </p>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 'clamp(40px, 6vw, 80px)',
            lineHeight: 0.95,
            textTransform: 'uppercase',
            color: '#f0ede6',
          }}
        >
          Transparent.
          <br />
          No Surprises.
        </h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 1,
          backgroundColor: '#2a2a2a',
          border: '1px solid #2a2a2a',
        }}
      >
        {plans.map((plan) => (
          <PricingCard key={plan.name} plan={plan} />
        ))}
      </div>
    </section>
  )
}

function PricingCard({ plan }: { plan: (typeof plans)[0] }) {
  return (
    <div
      style={{
        backgroundColor: plan.accent ? '#141414' : '#0b0b0b',
        padding: '48px 36px',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {plan.accent && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            backgroundColor: '#c9f23a',
          }}
        />
      )}

      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 13,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: plan.accent ? '#c9f23a' : '#9c9990',
          marginBottom: 16,
        }}
      >
        {plan.name}
      </div>

      <div style={{ marginBottom: 8 }}>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 52,
            color: '#f0ede6',
            lineHeight: 1,
          }}
        >
          {plan.price === 'Custom' ? '' : '$'}
          {plan.price}
        </span>
        {plan.freq && (
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 14,
              color: '#9c9990',
              marginLeft: 4,
            }}
          >
            {plan.freq}
          </span>
        )}
      </div>

      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 13,
          color: '#9c9990',
          marginBottom: 36,
          lineHeight: 1.5,
        }}
      >
        {plan.tagline}
      </p>

      <ul
        style={{
          listStyle: 'none',
          marginBottom: 40,
          flex: 1,
        }}
      >
        {plan.features.map((f) => (
          <li
            key={f}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 0',
              borderBottom: '1px solid #1e1e1e',
              fontFamily: 'var(--font-sans)',
              fontSize: 14,
              color: '#c8c4bc',
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                backgroundColor: '#c9f23a',
                flexShrink: 0,
              }}
            />
            {f}
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        style={{
          display: 'block',
          textAlign: 'center',
          padding: '14px',
          backgroundColor: plan.accent ? '#c9f23a' : 'transparent',
          color: plan.accent ? '#0b0b0b' : '#f0ede6',
          border: `1px solid ${plan.accent ? '#c9f23a' : '#2a2a2a'}`,
          fontFamily: 'var(--font-sans)',
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          textDecoration: 'none',
          transition: 'background-color 0.2s, color 0.2s, border-color 0.2s',
        }}
        onMouseEnter={(e) => {
          const el = e.target as HTMLElement
          if (plan.accent) {
            el.style.backgroundColor = '#a3c72e'
          } else {
            el.style.borderColor = '#c9f23a'
            el.style.color = '#c9f23a'
          }
        }}
        onMouseLeave={(e) => {
          const el = e.target as HTMLElement
          if (plan.accent) {
            el.style.backgroundColor = '#c9f23a'
          } else {
            el.style.borderColor = '#2a2a2a'
            el.style.color = '#f0ede6'
          }
        }}
      >
        {plan.cta}
      </a>
    </div>
  )
}

// ─── Contact ──────────────────────────────────────────────────────────────────

type FormErrors = {
  name?: string
  email?: string
  company?: string
  message?: string
}

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState('')

  function validate() {
    const e: FormErrors = {}
    if (!form.name.trim()) e.name = 'Your name is required'
    if (!form.email.trim()) {
      e.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email'
    }
    if (!form.company.trim()) e.company = 'Company name is required'
    if (!form.message.trim()) e.message = 'Tell us about your project'
    return e
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSubmitted(true)
  }

  const inputStyle = (field: string) => ({
    width: '100%',
    padding: '14px 16px',
    backgroundColor: '#141414',
    border: `1px solid ${errors[field as keyof FormErrors] ? '#ef4444' : focused === field ? '#c9f23a' : '#2a2a2a'}`,
    color: '#f0ede6',
    fontFamily: 'var(--font-sans)',
    fontSize: 14,
    outline: 'none',
    transition: 'border-color 0.2s',
  })

  const labelStyle = {
    display: 'block',
    fontFamily: 'var(--font-sans)',
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: '0.12em',
    textTransform: 'uppercase' as const,
    color: '#9c9990',
    marginBottom: 8,
  }

  if (submitted) {
    return (
      <section
        id="contact"
        style={{
          padding: 'clamp(80px, 10vw, 140px) 24px',
          maxWidth: 1280,
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            width: 64,
            height: 64,
            backgroundColor: '#c9f23a',
            marginBottom: 32,
          }}
        />
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 'clamp(36px, 5vw, 64px)',
            textTransform: 'uppercase',
            color: '#f0ede6',
            marginBottom: 16,
          }}
        >
          Message Sent.
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 16,
            color: '#9c9990',
            maxWidth: 400,
            margin: '0 auto',
          }}
        >
          We typically respond within one business day. Talk soon.
        </p>
      </section>
    )
  }

  return (
    <section
      id="contact"
      style={{
        backgroundColor: '#141414',
        borderTop: '1px solid #2a2a2a',
        padding: 'clamp(80px, 10vw, 140px) 24px',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 80,
          alignItems: 'start',
        }}
      >
        {/* Left */}
        <div>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#c9f23a',
              marginBottom: 16,
            }}
          >
            Contact
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: 'clamp(40px, 6vw, 80px)',
              lineHeight: 0.95,
              textTransform: 'uppercase',
              color: '#f0ede6',
              marginBottom: 32,
            }}
          >
            Let's Build
            <br />
            Something.
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 15,
              color: '#9c9990',
              lineHeight: 1.65,
              marginBottom: 48,
            }}
          >
            Ready to move? Fill out the brief or email us directly at{' '}
            <a
              href="mailto:hello@northpeak.digital"
              style={{ color: '#c9f23a', textDecoration: 'none' }}
            >
              hello@northpeak.digital
            </a>
            . We respond to every serious inquiry.
          </p>

          {[
            { l: 'New York', t: '—  135 W 29th St, Suite 1100' },
            { l: 'Austin', t: '—  701 Brazos St, Floor 8' },
          ].map((o) => (
            <div key={o.l} style={{ marginBottom: 16 }}>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 13,
                  color: '#f0ede6',
                  fontWeight: 600,
                }}
              >
                {o.l}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 13,
                  color: '#9c9990',
                  marginLeft: 8,
                }}
              >
                {o.t}
              </span>
            </div>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 16,
              marginBottom: 16,
            }}
          >
            <div>
              <label htmlFor="name" style={labelStyle}>
                Name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => {
                  setForm((f) => ({ ...f, name: e.target.value }))
                  if (errors.name) setErrors((er) => ({ ...er, name: undefined }))
                }}
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused('')}
                placeholder="Sarah Chen"
                style={inputStyle('name')}
              />
              {errors.name && (
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 12,
                    color: '#ef4444',
                    marginTop: 6,
                  }}
                >
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="company" style={labelStyle}>
                Company
              </label>
              <input
                id="company"
                type="text"
                value={form.company}
                onChange={(e) => {
                  setForm((f) => ({ ...f, company: e.target.value }))
                  if (errors.company)
                    setErrors((er) => ({ ...er, company: undefined }))
                }}
                onFocus={() => setFocused('company')}
                onBlur={() => setFocused('')}
                placeholder="Acme Corp"
                style={inputStyle('company')}
              />
              {errors.company && (
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 12,
                    color: '#ef4444',
                    marginTop: 6,
                  }}
                >
                  {errors.company}
                </p>
              )}
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label htmlFor="email" style={labelStyle}>
              Email
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => {
                setForm((f) => ({ ...f, email: e.target.value }))
                if (errors.email) setErrors((er) => ({ ...er, email: undefined }))
              }}
              onFocus={() => setFocused('email')}
              onBlur={() => setFocused('')}
              placeholder="sarah@acmecorp.com"
              style={inputStyle('email')}
            />
            {errors.email && (
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 12,
                  color: '#ef4444',
                  marginTop: 6,
                }}
              >
                {errors.email}
              </p>
            )}
          </div>

          <div style={{ marginBottom: 16 }}>
            <label htmlFor="budget" style={labelStyle}>
              Monthly Budget
            </label>
            <select
              id="budget"
              value={form.budget}
              onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
              onFocus={() => setFocused('budget')}
              onBlur={() => setFocused('')}
              style={{
                ...inputStyle('budget'),
                cursor: 'pointer',
                appearance: 'none',
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%239c9990' stroke-width='1.5' fill='none'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 16px center',
              }}
            >
              <option value="">Select a range</option>
              <option value="under-5k">Under $5,000/mo</option>
              <option value="5k-10k">$5,000 – $10,000/mo</option>
              <option value="10k-25k">$10,000 – $25,000/mo</option>
              <option value="25k+">$25,000+/mo</option>
            </select>
          </div>

          <div style={{ marginBottom: 28 }}>
            <label htmlFor="message" style={labelStyle}>
              Project Brief
            </label>
            <textarea
              id="message"
              value={form.message}
              onChange={(e) => {
                setForm((f) => ({ ...f, message: e.target.value }))
                if (errors.message)
                  setErrors((er) => ({ ...er, message: undefined }))
              }}
              onFocus={() => setFocused('message')}
              onBlur={() => setFocused('')}
              placeholder="Tell us what you're building, where you're stuck, and what success looks like."
              rows={5}
              style={{
                ...inputStyle('message'),
                resize: 'vertical',
              }}
            />
            {errors.message && (
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 12,
                  color: '#ef4444',
                  marginTop: 6,
                }}
              >
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '16px',
              backgroundColor: '#c9f23a',
              color: '#0b0b0b',
              border: 'none',
              fontFamily: 'var(--font-sans)',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.backgroundColor = '#a3c72e')}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.backgroundColor = '#c9f23a')}
          >
            Send Brief →
          </button>
        </form>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid #2a2a2a',
        backgroundColor: '#0b0b0b',
        padding: '40px 24px',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 24,
        }}
      >
        <div>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: 18,
              letterSpacing: '0.04em',
              color: '#f0ede6',
              textTransform: 'uppercase',
            }}
          >
            North<span style={{ color: '#c9f23a' }}>Peak</span> Digital
          </span>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 12,
              color: '#5a5a5a',
              marginTop: 6,
            }}
          >
            © 2024 NorthPeak Digital. All rights reserved.
          </p>
        </div>

        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 12,
            color: '#5a5a5a',
            textAlign: 'center',
          }}
        >
          Built for{' '}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#c9f23a', textDecoration: 'none' }}
          >
            Digital Heroes Training Task
          </a>
        </p>

        <div style={{ display: 'flex', gap: 24 }}>
          {['Privacy', 'Terms', 'Sitemap'].map((l) => (
            <a
              key={l}
              href="#"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 12,
                color: '#5a5a5a',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#9c9990')}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#5a5a5a')}
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div style={{ backgroundColor: '#0b0b0b', minHeight: '100vh' }}>
      <Nav />
      <Hero />
      <Services />
      <Results />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  )
}
