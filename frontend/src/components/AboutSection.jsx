import photoOne from '../assets/2024/2024-3.webp'
import photoTwo from '../assets/2025/2025-1.webp'
import photoThree from '../assets/2025/2025-2.webp'
import photoFour from '../assets/2024/2024-4.webp'
import logoCodecrafters from '../assets/sponsorlogos/codecrafters.svg'
import logoN8n from '../assets/sponsorlogos/n8n.webp'
import logoYcf from '../assets/sponsorlogos/ycf.webp'
import logoWrightPlan from '../assets/sponsorlogos/wrightplan.webp'
import logoDominos from '../assets/sponsorlogos/dominos.webp'
import logoTheChefSignature from '../assets/sponsorlogos/thechefsignature.png'
import PalmTree from './PalmTree'
import usePopIn from './usePopIn'
import './About.css'

/** The about window's copy — one string per paragraph. */
const BRIEF = [
  "NeoDev started because we noticed that most hackathons follow the same format, and we knew we could do better. In 2024, the first NeoDev was a huge hit among high schoolers, with over 70 students attending.",
  "With AI constantly improving, too many hackathons have become less about working together and more about cranking out code the fastest. It's just not as fun.",
  "So how do we stand out? Big teams of up to ten, school versus school, and live pitching in front of judges and an audience. At our core, we're about collaboration and team dynamics.",
  "The past two years have been incredible, watching students build real connections and bring big ideas to life together. We can’t wait to see what you create this December."
]

/*
 * The logistics window under the drift. `href` turns a value into a link out.
 */
const DETAILS = [
  {
    key: 'Where',
    value: 'UW IDEAs Clinic',
    href: 'https://www.google.com/maps/place/Pearl+Sullivan+Engineering+Building+(PSE)/@43.4730453,-80.5420988,17z/data=!3m1!4b1!4m6!3m5!1s0x882bf403ba0150eb:0xebbfa4342ecc7943!8m2!3d43.4730414!4d-80.5395239!16s%2Fg%2F11bz_y_9ry?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
    link: 'Open in Google Maps',
  },
  { key: 'When', value: 'December 12', note: '8:00 AM – 10:00 PM' },
  { key: 'Teams', value: '6–10 people', note: 'School vs. school' },
  { key: 'Food', value: 'Breakfast, lunch & dinner', note: 'All provided' },
]

/** The three figures the front page leads with. */
const STATS = [
  { value: '$1000+', label: 'In prizes' },
  { value: '80+', label: 'Participants' },
  { value: '14', label: 'Hours' },
]

/*
 * The scattered polaroids. `area` maps to a grid slot in About.css. A slot
 * with a `src` shows that photograph cropped to the slot's ratio; one without
 * is still an empty frame waiting for a picture.
 */
const PHOTOS = [
  { area: 'one', ratio: '4 / 3', src: photoOne, alt: 'Neodev 2024' },
  { area: 'two', ratio: '1 / 1', src: photoTwo, alt: 'Neodev 2025' },
  { area: 'three', ratio: '3 / 4', src: photoThree, alt: 'Neodev 2025' },
  { area: 'four', ratio: '16 / 9', src: photoFour, alt: 'Neodev 2024' },
]

/*
 * The sponsor wall under the drift. `height` is the one size each logo is ever
 * painted at — tools/photos.mjs cuts the rasters to twice it — and is set per
 * logo so a wordmark and a round badge carry the same visual weight. `dark`
 * marks a logo drawn in black, which the night sand would swallow.
 */
const SPONSORS = [
  { name: 'CodeCrafters', href: 'https://codecrafters.io', src: logoCodecrafters, height: 96, dark: true },
  { name: 'n8n', href: 'https://n8n.io', src: logoN8n, height: 60 },
  { name: 'Youth Creativity Fund', href: 'https://youthcreativityfund.ca', src: logoYcf, height: 168, dark: true },
  { name: 'WrightPlan', href: 'https://wrightplan.com', src: logoWrightPlan, height: 90, dark: false },
  { name: 'Domino\'s Pizza', href: 'https://www.dominos.ca/', src: logoDominos, height: 150, dark: false },
  { name: 'The Chef Signature', href: 'https://thechefsignature.ca/', src: logoTheChefSignature, height: 168, dark: false },
]

/** Menu titles on the brief window. Decorative — they do not open anything. */
const MENUS = ['File', 'Edit', 'View', 'Help']

/**
 * Deterministic star field. Seeded by index rather than Math.random so the sky
 * does not reshuffle on every render.
 */
const STARS = Array.from({ length: 46 }, (_, i) => ({
  left: (i * 37.6) % 100,
  top: ((i * 61.3) % 46) + 1,
  size: (i % 3) + 1,
  delay: (i % 7) * 0.6,
}))

function PhotoSlot({ area, ratio, src, alt, code, order }) {
  return (
    <figure
      className={`photo photo--${area} pop`}
      style={{ '--ratio': ratio, '--pop-delay': `${order * 90}ms` }}
    >
      <span className="photo-tape photo-tape--l" aria-hidden="true" />
      <span className="photo-tape photo-tape--r" aria-hidden="true" />
      <div className={`photo-frame${src ? ' is-filled' : ''}`}>
        {src ? (
          <img src={src} alt={alt} loading="lazy" decoding="async" />
        ) : (
          <>
            <span className="photo-code">{code}</span>
            <span className="photo-hint">IMAGE</span>
          </>
        )}
      </div>
    </figure>
  )
}

export default function AboutSection() {
  const root = usePopIn()

  return (
    <section id="about" aria-labelledby="about-title" ref={root}>
      {/* ------------------------------------------------------- the scenery */}
      <div className="beach" aria-hidden="true">
        <div className="beach-sky">
          {STARS.map((star) => (
            <span
              key={`${star.left}-${star.top}`}
              className="star"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: star.size,
                height: star.size,
                animationDelay: `${star.delay}s`,
              }}
            />
          ))}
        </div>

        <div className="beach-ocean" />
        <div className="beach-sand" />

        <PalmTree className="palm--far-left" sway={9} delay={-2} />
        <PalmTree className="palm--left" sway={7.5} />
        <PalmTree className="palm--right" flip sway={8.5} delay={-3.5} />
        <PalmTree className="palm--far-right" flip sway={6.5} delay={-1.2} />
      </div>

      {/* The tide line the hero's grid floor washes into. */}
      <svg className="shoreline" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path
          className="shoreline-back"
          d="M0 62 C 180 18, 300 96, 480 68 C 660 40, 780 104, 960 74 C 1140 44, 1290 88, 1440 58 L1440 120 L0 120 Z"
        />
        <path
          className="shoreline-front"
          d="M0 84 C 200 48, 340 116, 520 90 C 700 64, 840 118, 1020 92 C 1200 66, 1320 106, 1440 82 L1440 120 L0 120 Z"
        />
      </svg>

      {/* ------------------------------------------------------- the content */}
      <div className="about-inner">
        <header className="sign">
          <h2 className="sign-title" id="about-title">
            Welcome to Neodev
          </h2>
        </header>

        <div className="drift">
          {PHOTOS.map((photo, i) => (
            <PhotoSlot key={photo.area} order={i} {...photo} />
          ))}

          {/* A window off an old desktop: bevelled chrome, title bar, menu bar. */}
          <article className="brief pop" style={{ '--pop-delay': '120ms' }}>
            <div className="window-bar">
              <span className="window-title">about.txt</span>
              <span className="window-buttons" aria-hidden="true">
                <i>_</i>
                <i>□</i>
                <i>✕</i>
              </span>
            </div>
            <div className="window-menu" aria-hidden="true">
              {MENUS.map((menu) => (
                <span key={menu}>{menu}</span>
              ))}
            </div>
            <div className="brief-body">
              {BRIEF.map((line) => (
                <p key={line.slice(0, 24)}>{line}</p>
              ))}
            </div>
          </article>

          <ul className="stats">
            {STATS.map((stat, i) => (
              <li key={stat.label + i} className="pop" style={{ '--pop-delay': `${i * 110}ms` }}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <article className="event pop" aria-labelledby="event-title">
          <div className="window-bar">
            <span className="window-title" id="event-title">
              event.txt
            </span>
            <span className="window-buttons" aria-hidden="true">
              <i>_</i>
              <i>□</i>
              <i>✕</i>
            </span>
          </div>
          <dl className="event-body">
            {DETAILS.map((item) => (
              <div key={item.key} className="event-item">
                <dt>{item.key}</dt>
                <dd>
                  <strong>{item.value}</strong>
                  {item.note && <span>{item.note}</span>}
                  {item.href && (
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      {item.link} ↗
                    </a>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </article>

        <section className="thanks" aria-labelledby="thanks-title">
          <h3 className="thanks-title" id="thanks-title">
            Thank you to our sponsors!
          </h3>
          <ul className="thanks-logos">
            {SPONSORS.map((sponsor, i) => (
              <li key={sponsor.name} className="pop" style={{ '--pop-delay': `${i * 110}ms` }}>
                <a className="thanks-link" href={sponsor.href} target="_blank" rel="noopener noreferrer">
                  <img
                    className={`thanks-logo${sponsor.dark ? ' thanks-logo--dark' : ''}`}
                    src={sponsor.src}
                    alt={sponsor.name}
                    style={{ height: sponsor.height }}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  )
}
