import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Michael Chilufya Sata College of Nursing & Midwifery" },
      {
        name: "description",
        content:
          "Michael Chilufya Sata College of Nursing and Midwifery in Mpika, Zambia. Preparing compassionate, capable health professionals for the communities they serve.",
      },
      { property: "og:title", content: "Michael Chilufya Sata College of Nursing & Midwifery" },
      { property: "og:description", content: "Ensuring health care in safe hands." },
      { property: "og:image", content: "/media/mcscn-seal.jpg" },
    ],
  }),
  component: Index,
});

const programmes = [
  {
    number: "01",
    title: "Diploma in Nursing",
    text: "A strong foundation in clinical care, health promotion and the professional practice of nursing.",
  },
  {
    number: "02",
    title: "Diploma in Midwifery",
    text: "Focused preparation for safe motherhood, newborn care and respectful support for every family.",
  },
  {
    number: "03",
    title: "Diploma in Public Health Nursing",
    text: "Training for nurses who want to strengthen prevention, education and primary care in communities.",
  },
];

const applicationSteps = [
  ["01", "Check the intake", "Review the current entry requirements and application notice."],
  [
    "02",
    "Prepare your documents",
    "Gather your school certificates, identification and supporting papers.",
  ],
  [
    "03",
    "Submit your application",
    "Follow the instructions provided by the college admissions office.",
  ],
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="notice-bar">
        <div className="page-width notice-inner">
          <span>Mpika, Muchinga Province, Zambia</span>
          <span className="notice-divider" aria-hidden="true" />
          <span>Ensuring health care in safe hands</span>
          <a href="#contact">
            Contact admissions <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <header className="site-header">
        <div className="page-width header-inner">
          <a className="brand" href="#top" aria-label="MCSCN home" onClick={closeMenu}>
            <img src="/media/mcscn-seal.jpg" alt="Michael Chilufya Sata College seal" />
            <span>
              <strong>MCSCN</strong>
              <small>
                College of Nursing
                <br />
                &amp; Midwifery
              </small>
            </span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
            <b>{menuOpen ? "Close" : "Menu"}</b>
          </button>
          <nav
            id="main-navigation"
            className={`main-nav ${menuOpen ? "is-open" : ""}`}
            aria-label="Main navigation"
          >
            <a href="#about" onClick={closeMenu}>
              About
            </a>
            <a href="#programmes" onClick={closeMenu}>
              Programmes
            </a>
            <a href="#admissions" onClick={closeMenu}>
              Admissions
            </a>
            <a href="#community" onClick={closeMenu}>
              Community
            </a>
            <a className="nav-apply" href="#contact" onClick={closeMenu}>
              Apply / enquire <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="page-width hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">A college for the care of others</p>
              <h1>
                Learn the work that makes a <em>difference.</em>
              </h1>
              <p className="hero-intro">
                Michael Chilufya Sata College of Nursing and Midwifery prepares thoughtful, capable
                health professionals for Zambia and the communities they call home.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#admissions">
                  Explore admissions <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link" href="#programmes">
                  View programmes <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-image-frame">
                <img
                  src="/media/health-sciences-team.webp"
                  alt="Health sciences students and staff in a teaching environment"
                />
              </div>
              <div className="hero-caption">
                <span>01 / 03</span>
                <p>Knowledge, discipline and compassion — from the classroom to the community.</p>
              </div>
              <div className="hero-seal">
                <img src="/media/mcscn-seal.jpg" alt="" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="intro-section section-light">
          <div className="page-width intro-grid">
            <p className="section-kicker">The MCSCN difference</p>
            <div>
              <h2>Where practical learning meets a clear sense of purpose.</h2>
              <p className="large-copy">
                We believe health education is at its best when it is rigorous, grounded and human.
                Our students learn to pair clinical knowledge with the judgement, humility and care
                that patients deserve.
              </p>
              <a className="text-link dark-link" href="#community">
                Discover our community <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section id="programmes" className="programmes-section">
          <div className="page-width">
            <div className="section-heading-row">
              <div>
                <p className="section-kicker">Study at MCSCN</p>
                <h2>Programmes with people at the centre.</h2>
              </div>
              <p className="heading-note">
                Build the skills to serve well, wherever your career takes you.
              </p>
            </div>
            <div className="programme-list">
              {programmes.map((programme) => (
                <a className="programme-row" href="#admissions" key={programme.number}>
                  <span className="programme-number">{programme.number}</span>
                  <h3>{programme.title}</h3>
                  <p>{programme.text}</p>
                  <span className="programme-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="community" className="feature-section">
          <div className="page-width feature-grid">
            <div className="feature-photo">
              <img
                src="/media/college-campus.webp"
                alt="College campus building and grounds in Zambia"
              />
              <span className="photo-label">A place to learn and belong</span>
            </div>
            <div className="feature-copy">
              <p className="section-kicker">Life beyond the lecture room</p>
              <h2>Rooted in Mpika. Connected to the wider world.</h2>
              <p>
                Our location gives students a close view of the realities that shape health care in
                Zambia. It is a setting where learning feels connected to people, place and public
                service.
              </p>
              <div className="feature-rule" />
              <div className="feature-details">
                <div>
                  <strong>Location</strong>
                  <span>Mpika, Muchinga Province</span>
                </div>
                <div>
                  <strong>Focus</strong>
                  <span>Nursing &amp; midwifery education</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="admissions" className="admissions-section section-light">
          <div className="page-width admissions-grid">
            <div>
              <p className="section-kicker">Your next step</p>
              <h2>Make your interest count.</h2>
              <p className="large-copy">
                Applications and intake information change. Contact the college directly for the
                latest guidance before making a payment or submitting documents.
              </p>
              <a className="button button-dark" href="#contact">
                Contact admissions <span aria-hidden="true">↗</span>
              </a>
            </div>
            <ol className="application-list">
              {applicationSteps.map(([number, title, text]) => (
                <li key={number}>
                  <span>{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="quote-section">
          <div className="page-width quote-inner">
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <blockquote>
              Education is not only preparation for a profession. It is preparation to be trusted by
              another human being.
            </blockquote>
            <span className="quote-line" />
            <p>MCSCN principle</p>
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <div className="page-width footer-grid">
          <div className="footer-brand">
            <img src="/media/mcscn-seal.jpg" alt="Michael Chilufya Sata College seal" />
            <h2>
              Michael Chilufya Sata
              <br />
              College of Nursing
              <br />
              &amp; Midwifery
            </h2>
          </div>
          <div>
            <p className="footer-label">Visit</p>
            <p>
              Mpika, Muchinga Province
              <br />
              Zambia
            </p>
          </div>
          <div>
            <p className="footer-label">Enquiries</p>
            <p>
              <a href="tel:+260978752020">+260 978 752 020</a>
              <br />
              <a href="https://www.facebook.com/61573452330234/" target="_blank" rel="noreferrer">
                Official Facebook page ↗
              </a>
            </p>
          </div>
          <div>
            <p className="footer-label">Navigate</p>
            <p>
              <a href="#programmes">Programmes</a>
              <br />
              <a href="#admissions">Admissions</a>
            </p>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2026 MCSCN</span>
          <span>Ensuring health care in safe hands.</span>
          <span>Images: public college pages / supplied college seal</span>
        </div>
      </footer>
    </div>
  );
}
