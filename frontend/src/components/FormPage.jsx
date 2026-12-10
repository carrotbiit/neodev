import { useState } from 'react'
import Masthead from './Masthead'
import SunBackdrop from './SunBackdrop'
import CursorMascot from './CursorMascot'
import './Sponsor.css'
import './Form.css'

/*
 * The acceptance form page. The form itself is a Google Form, embedded; no
 * account needed. It borrows the sponsor page's frame — masthead, the sun
 * behind, the way home at the foot — from Sponsor.css, and sets the form in a
 * window cut from the same bevelled chrome as the sign-up page's desktop.
 *
 * Google's form cannot take this site's styles from inside the frame, so the
 * window around it carries the look, and a link opens the form in a tab of its
 * own for anyone whose browser or extensions block the frame.
 */

const FORM_ID = '1FAIpQLScJNTsa6Zy9XY1XyW2mQCuK5u9bu_3WVaNJzJuke0vJKQmc-Q'
const FORM_URL = `https://docs.google.com/forms/d/e/${FORM_ID}/viewform`
const FORM_EMBED_URL = `${FORM_URL}?embedded=true`

export default function FormPage() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <Masthead page="form" />

      <div className="sponsor-page">
        <SunBackdrop className="sponsor-sun" />

        <main className="sponsor-main form-main">
          <header className="form-head">
            <h1 className="sponsor-title">Acceptance Form</h1>
            <p className="form-lede">
              Accepted to Neodev? Fill out this form. No account needed.
            </p>
          </header>

          <section className="form-win" aria-labelledby="form-win-title">
            <header className="form-win-bar">
              <svg className="form-win-icon" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
                <path fill="var(--chrome-ink)" d="M2 2h12v13H2z" />
                <path fill="#fff" d="M3 3h10v11H3z" />
                <path fill="var(--gold)" d="M5 1h6v3H5z" />
                <path fill="var(--chrome-ink)" d="M5 6h1v1H5zM7 6h4v1H7zM5 9h1v1H5zM7 9h4v1H7zM5 12h1v1H5zM7 12h3v1H7z" />
              </svg>
              <h2 className="form-win-title" id="form-win-title">
                acceptance_form.exe
              </h2>
              <a className="form-win-out" href={FORM_URL} target="_blank" rel="noreferrer">
                Open in new tab ↗
              </a>
            </header>

            <div className="form-frame">
              {!loaded && (
                <p className="form-loading" role="status">
                  Loading form…
                </p>
              )}
              <iframe src={FORM_EMBED_URL} title="NeoDev Acceptance Form" onLoad={() => setLoaded(true)} />
            </div>
          </section>

          <footer className="sponsor-foot">
            <a className="sponsor-home" href="/">
              <svg className="sponsor-home-icon" aria-hidden="true">
                <use href="/icons.svg#home-icon" />
              </svg>
              Back to home page
            </a>
          </footer>
        </main>
      </div>

      <CursorMascot />
    </>
  )
}
