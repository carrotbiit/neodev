import { signupLink, useSignedIn } from '../signup/session'
import './Masthead.css'

/*
 * One entry per destination that exists. The section links are plain hash
 * anchors so that on the title screen `onNavClick` in WaveTransition can
 * intercept them and run the wave — it only ever looks at `a[href^="#"]`, so
 * the sponsor link below is left alone and navigates like any other link.
 */
const NAV = [
  { label: 'About', href: '#about-title' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

/**
 * The sponsor page is a separate document, not a section — hence no hash.
 *
 * Extensionless: `cleanUrls` in vercel.json serves sponsor.html here, and
 * sends anyone arriving on the old `/sponsor.html` to this address.
 */
const SPONSOR = { label: 'Sponsor', href: '/sponsor' }

/** The acceptance form: another document, open to anyone, no account needed. */
const FORM = { label: 'Form', href: '/form' }

/*
 * The sign-up page is another document, so this is a navigation like Sponsor.
 * Its words and address depend on whether the reader is signed in — Sign Up,
 * or View Application — and come from `signupLink`, which the hero's button
 * shares. The sign-up page has no masthead of its own, so this link is never
 * drawn on the page it points at.
 */

/** The title screen, for the section links to be relative to. */
const HOME = '/'

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/neodevleague/', icon: 'instagram-icon' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/neo-developer-leagues',
    icon: 'linkedin-icon',
  },
  { label: 'Discord', href: 'https://discord.gg/fvs3nGFhV', icon: 'discord-icon' },
]

/**
 * @param {'home' | 'sponsor' | 'form'} [page]
 *   Which of the site's documents this masthead is being drawn on. It is
 *   the one thing the bar cannot work out for itself, and both of the things
 *   below that make a link smart are decided by it.
 *
 *   It replaces the `base` prefix this used to take. That was the same fact
 *   told slantwise — `''` meant "on the title screen" and `'/'` meant "not" —
 *   and it could only answer the first of the two questions.
 */
export default function Masthead({ page = 'home' }) {
  const onSponsor = page === 'sponsor'
  const onForm = page === 'form'
  const onHome = page === 'home'

  /*
   * Section links point at the page the sections are actually on. From the
   * title screen that is this page, so they stay bare hashes and `onNavClick`
   * in WaveTransition intercepts them and scrolls. From any other page the
   * sections are not in this document at all, so they have to carry the
   * reader home first — the one case where a section link is a navigation,
   * and `jumpTo` puts them where they asked to go on arrival.
   */
  const base = onHome ? '' : HOME

  const signup = signupLink(useSignedIn())

  /*
   * Clicking Sponsor while already on the sponsor page (or Form on the form
   * page). Left alone it would
   * fetch and rebuild the page the reader is already looking at, which reads
   * as a link that does nothing but flicker. Ride to the top instead — the
   * same thing every other link in this bar does, which is scroll.
   *
   * Native smooth scrolling is right here and only here: the sponsor page is
   * an ordinary document with no wave and no virtual axis, so there is no
   * crossing for it to cut across. The title screen's links must go through
   * `seekTo`; see the scrolling section of CLAUDE.md.
   */
  const toTopIf = (here) => (event) => {
    if (!here) return
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    event.preventDefault()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' })
  }

  return (
    <header id="masthead">
      <nav aria-label="Primary">
        <ul className="nav-links">
          {NAV.map((item) => (
            <li key={item.label}>
              <a href={`${base}${item.href}`}>{item.label}</a>
            </li>
          ))}
          <li>
            <a
              href={SPONSOR.href}
              /* Screen readers announce the page the reader is on rather than
                 offering it as somewhere to go. */
              aria-current={onSponsor ? 'page' : undefined}
              onClick={toTopIf(onSponsor)}
            >
              {SPONSOR.label}
            </a>
          </li>
          <li>
            <a href={signup.href}>{signup.label}</a>
          </li>
          <li>
            <a href={FORM.href} aria-current={onForm ? 'page' : undefined} onClick={toTopIf(onForm)}>
              {FORM.label}
            </a>
          </li>
        </ul>
      </nav>

      <ul className="socials">
        {SOCIALS.map((item) => (
          <li key={item.label}>
            <a href={item.href} target="_blank" rel="noreferrer" title={item.label}>
              <svg className="social-icon" aria-hidden="true">
                <use href={`/icons.svg#${item.icon}`} />
              </svg>
              <span className="sr-only">{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
