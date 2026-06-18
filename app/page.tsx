import SkyField from "./components/SkyField";
import Nav from "./components/Nav";
import Reveal from "./components/Reveal";
import LiveStatus from "./components/LiveStatus";

const TEL = "tel:+19736720404";
const PHONE = "(973) 672-0404";
const MAP =
  "https://www.google.com/maps?q=Able+Bail+Bonds,+City+of+Orange,+NJ+07050&output=embed";

const STEPS = [
  {
    t: "You call",
    d: "Any hour, any day. Tell us the name of the person in custody and where they are being held. You do not need to know anything about how bail works. That is what we are here for.",
  },
  {
    t: "We explain",
    d: "We find out the charges and the bail amount, then walk you through exactly what it means and what happens next, in plain language, with no judgment.",
  },
  {
    t: "We post the bond",
    d: "We handle the bond and the paperwork on your behalf so the release process can begin. You stay informed at every step.",
  },
  {
    t: "They come home",
    d: "Your person is released and back with the people who love them, free to prepare for what comes next from home instead of a cell.",
  },
];

const CARDS = [
  {
    t: "Posting bail",
    d: "We post bail for people held in the City of Orange, across Essex County, and throughout New Jersey.",
    ic: (
      <path d="M3 10.5 12 4l9 6.5M5 9.5V20h14V9.5M9.5 20v-5h5v5" />
    ),
  },
  {
    t: "Explaining the process",
    d: "Charges, bail amounts, court dates, next steps. We make the confusing part clear so you can think straight.",
    ic: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5v5m0 3h.01" />,
  },
  {
    t: "Confidential and judgment free",
    d: "This stays between us. We have heard every kind of situation, and we treat your family with respect.",
    ic: <path d="M12 3 4 6v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V6l-8-3Z" />,
  },
  {
    t: "Available any hour",
    d: "Arrests do not wait for business hours, and neither do we. The phone is answered day and night.",
    ic: <path d="M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" />,
  },
];

export default function Page() {
  return (
    <>
      <SkyField />
      <Reveal />
      <Nav />

      <a href={TEL} className="callpill" aria-label={"Call Able Bail Bonds at " + PHONE}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92Z" />
        </svg>
        Call now
      </a>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <span className="eyebrow">Orange, New Jersey · Essex County</span>
                <h1>
                  Get them <em>home</em><br />by morning.
                </h1>
                <p className="hero-lede">
                  When someone you love is locked up, every hour matters. Able Bail
                  Bonds answers the phone day or night and walks you through exactly
                  what to do next.
                </p>
                <div className="hero-actions">
                  <a href={TEL} className="btn btn-primary">Call {PHONE}</a>
                  <a href="#how" className="btn btn-ghost">How it works</a>
                </div>
                <div style={{ marginTop: 22 }}>
                  <LiveStatus />
                </div>
              </div>
              <figure className="hero-fig reveal">
                <img src="/img/home-night.jpg" alt="A house at night with its windows lit warm, waiting for someone to come home" />
                <figcaption>The lights stay on until everyone is home.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="assure wrap">
          <div className="panel reveal">
            <p>You do not have to understand how any of this works. That is our job.</p>
            <p className="small">
              Most people who call us have never needed a bail bondsman before. You
              are not supposed to know what to do. Tell us who is in custody, and we
              take it from there.
            </p>
          </div>
        </section>

        <section id="how" className="sec wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">From the call to the doorway</span>
            <h2>How it works</h2>
            <p>Four steps, from the moment you reach us to the moment they walk back through the door.</p>
          </div>
          <div className="steps">
            {STEPS.map((s, i) => (
              <div className="step reveal" key={s.t}>
                <div className="step-node">{i + 1}</div>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="help" className="sec wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">What we do</span>
            <h2>Here for the part nobody plans for</h2>
            <p>A bail bond lets a person be released while their case moves through court. Here is how we help your family through it.</p>
          </div>
          <div className="cards">
            {CARDS.map((c) => (
              <div className="card panel reveal" key={c.t}>
                <svg className="card-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {c.ic}
                </svg>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="stmt wrap">
          <blockquote className="reveal">
            Everyone deserves to face what comes next from <em>home</em>.
          </blockquote>
        </section>

        <section id="home" className="dawn wrap">
          <div className="dawn-card reveal">
            <div className="dawn-img">
              <img src="/img/dawn-home.jpg" alt="Morning sun rising warm over a neighborhood of homes" />
            </div>
            <div className="dawn-body">
              <span className="eyebrow">Home by morning</span>
              <h2>One call starts the way back.</h2>
              <p>
                It can feel like the longest night of your life. Make the call, and
                let us carry the part you were never meant to handle alone. The sooner
                you reach us, the sooner your person is back where they belong.
              </p>
              <div className="dawn-actions">
                <a href={TEL} className="btn btn-dawn">Call {PHONE}</a>
                <a href="#coverage" className="btn btn-dawn-ghost">Where we serve</a>
              </div>
            </div>
          </div>
        </section>

        <section id="coverage" className="sec coverage wrap">
          <div className="panel reveal">
            <div className="cov-grid">
              <div className="cov-info">
                <span className="eyebrow">Coverage</span>
                <h2>Based in Orange. Reaching all of Essex County.</h2>
                <p>Call any hour and we will tell you exactly where your person is held and what we can do.</p>
                <ul className="cov-list">
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                    City of Orange, New Jersey 07050
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21V7l9-4 9 4v14M9 21v-6h6v6" /></svg>
                    Serving Essex County and across New Jersey
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" /></svg>
                    Phones answered day and night
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.07 4.18 2 2 0 0 1 5.06 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92Z" /></svg>
                    <a href={TEL} style={{ color: "var(--accent)" }}>{PHONE}</a>
                  </li>
                </ul>
              </div>
              <div className="cov-map">
                <iframe src={MAP} title="Map of the City of Orange, New Jersey" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>
          </div>
        </section>

        <footer className="foot wrap">
          <div className="foot-row">
            <div>
              <div className="foot-brand"><span className="nav-mark" />Able Bail Bonds</div>
              <p className="foot-meta">
                City of Orange, New Jersey · Essex County<br />
                Day or night, the line is open.<br />
                Bail terms depend on the specifics of each case. Call for details about your situation.
              </p>
            </div>
            <div>
              <a href={TEL} className="foot-call">{PHONE}</a>
            </div>
          </div>
          <p className="foot-meta" style={{ marginTop: "1.4rem", opacity: 0.7 }}>
            <a href="https://bysemaj.com" target="_blank" rel="noreferrer" style={{ color: "inherit" }}>Built · bysemaj.com</a>
          </p>
        </footer>
      </main>
    </>
  );
}
