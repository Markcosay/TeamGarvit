import { useEffect, useState } from 'react'
import { Link, Route, Routes, NavLink } from 'react-router-dom'
import './App.css'

// NOTE: For images/fonts, copy your existing `images` and font files
// into `garvit-react/public` and keep the same filenames so the paths below work.

const SLIDES = ['/images/g1.JPG', '/images/g2.jpg', '/images/g3.jpg']

function GarageDoorOverlay({ onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 2500)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="garage-door-overlay">
      <button className="powerbutton" onClick={onClose} aria-label="Enter site">
        <img src="/images/icon.png" alt="Power Button" />
      </button>
    </div>
  )
}

function HeroSlideshow() {
  const [index, setIndex] = useState(0)

  const next = () => setIndex((prev) => (prev + 1) % SLIDES.length)
  const prev = () => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)

  useEffect(() => {
    const id = setInterval(next, 4000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="hero-slideshow mb-4">
      {SLIDES.map((src, i) => (
        <div key={src} className={`hero-slide ${i === index ? 'active' : ''}`}>
          <img src={src} alt={`Slide ${i + 1}`} />
        </div>
      ))}
      <span className="hero-arrow left" onClick={prev}>
        &#10094;
      </span>
      <span className="hero-arrow right" onClick={next}>
        &#10095;
      </span>
    </div>
  )
}

function HomePage() {
  return (
    <>
      <HeroSlideshow />

      <section className="section-dark" id="about">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-lg-4">
              <article className="postcard blue h-100">
                <div className="postcard__img_col">
                  <img src="/images/g1.JPG" className="postcard__img" alt="Season 4.0" />
                </div>
                <div className="postcard__text_col postcard__text">
                  <h2 className="postcard__title">Season 4.0</h2>
                  <div className="postcard__bar" />
                  <p className="postcard__preview-txt">
                    This season has been incredibly rough for our team, marred by a series of accidents and scams that
                    tested our resilience. Despite the challenges, we refused to be deterred and pushed forward. Our
                    unwavering determination led us to overcome these obstacles and emerge stronger than ever. We
                    managed to design and build a remarkable new ATV, ready to compete in the upcoming Mega ATV
                    championship.
                  </p>
                </div>
              </article>
            </div>

            <div className="col-12 col-lg-4">
              <article className="postcard red h-100">
                <div className="postcard__img_col">
                  <img src="/images/g2.jpg" className="postcard__img" alt="Team GarVIT" />
                </div>
                <div className="postcard__text_col postcard__text">
                  <h2 className="postcard__title">Team GarVIT</h2>
                  <div className="postcard__bar" />
                  <p className="postcard__preview-txt">
                    Team GarVIT, the official E-Baja team of VIT Bhopal University, was founded in 2018. Every year we
                    showcase our engineering prowess and commitment to sustainability by building an Electric ATV from
                    scratch and competing against various other teams to achieve the best results.
                  </p>
                  <p className="mt-2">
                    <a
                      className="youtube-link"
                      href="https://youtu.be/D0ywuCKAgOc"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <b>Watch a short YouTube video on us</b>
                    </a>
                  </p>
                </div>
              </article>
            </div>

            <div className="col-12 col-lg-4">
              <article className="postcard green h-100">
                <div className="postcard__img_col">
                  <img src="/images/h3.jpg" className="postcard__img" alt="Our College" />
                </div>
                <div className="postcard__text_col postcard__text">
                  <h2 className="postcard__title">Our College</h2>
                  <div className="postcard__bar" />
                  <p className="postcard__preview-txt">
                    Our college has been a great supporter for us, providing quality mentorship and lab equipment to
                    build our ATVs. With a vision to impart futuristic technical education and instill high discipline
                    through dedicated staff, VIT Bhopal aims to make students technologically superior and ethically
                    strong.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <div className="redbar" />

      <section className="section-dark" id="achievements">
        <div className="container">
          <div className="row g-4 achievements-row">
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="card h-100 text-center p-3">
                <h5 className="text-danger mb-2">Made 5 vehicles</h5>
                <p>
                  It&apos;s been 5 years since the team started and we have made a new vehicle every year, bringing new
                  ideas with every build.
                </p>
              </div>
            </div>
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="card h-100 text-center p-3">
                <h5 className="text-danger mb-2">1.5K+ followers</h5>
                <p>
                  Our work is greatly appreciated across social media platforms, where we collectively have over 1.5k
                  followers.
                </p>
              </div>
            </div>
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="card h-100 text-center p-3">
                <h5 className="text-danger mb-2">Top 5, 5 times</h5>
                <p>
                  Through hard work our team has achieved top 5 positions in multiple international and national
                  competitions and sub events.
                </p>
              </div>
            </div>
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="card h-100 text-center p-3">
                <h5 className="text-danger mb-2">10+ Supporters</h5>
                <p>
                  We are supported by 10+ organisations who stand by us in both our gains and our challenges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="redbar" />

      <section className="section-dark" id="sponsors">
        <div className="container text-center">
          <h2 className="mb-4">Our Success Partners</h2>
          <div className="row justify-content-center g-4">
            <div className="col-6 col-md-3">
              <img src="/images/s1.png" alt="Sponsor 1" className="img-fluid rounded" />
            </div>
            <div className="col-6 col-md-3">
              <img src="/images/s2.png" alt="Sponsor 2" className="img-fluid rounded" />
            </div>
            <div className="col-6 col-md-3">
              <img src="/images/s3.png" alt="Sponsor 3" className="img-fluid rounded" />
            </div>
          </div>
        </div>
      </section>

      <div className="redbar" id="contact" />
    </>
  )
}

function AboutPage() {
  return (
    <section className="section-dark">
      <div className="container">
        <h2 className="mb-4 text-center">Our ATVs Timeline</h2>

        <article className="postcard mb-4">
          <div className="postcard__text_col postcard__text">
            <h3 className="postcard__title">TGR 1.0</h3>
            <div className="postcard__bar" />
            <p className="postcard__preview-txt">
              The first edition of Team GarVIT was established in 2018 at VIT Bhopal University. Despite being a new
              team without any past experience, we fabricated an electric ATV which lasted the entire endurance run of
              ATVC with zero breakdown, securing AIR 6 overall and 3rd position in endurance.
            </p>
          </div>
        </article>

        <article className="postcard mb-4">
          <div className="postcard__text_col postcard__text">
            <h3 className="postcard__title">TGR 2.0</h3>
            <div className="postcard__bar" />
            <p className="postcard__preview-txt">
              Carrying the legacy of TGR 1.0, TGR 2.0 reached new heights with AIR 5 overall, AIR 2 in render reveal
              challenge and AIR 3 in manufacturing presentation, along with several top-10 finishes across events.
            </p>
          </div>
        </article>

        <article className="postcard mb-4">
          <div className="postcard__text_col postcard__text">
            <h3 className="postcard__title">TGR 3.0 &amp; TGR 4.0</h3>
            <div className="postcard__bar" />
            <p className="postcard__preview-txt">
              TGR 3.0 created &quot;Vidyuth&quot;, an ATV that pushed the boundaries of design innovation, earning high
              international ranks in static events. TGR 4.0 continued the legacy with a four-wheel-drive electric ATV,
              achieving IR 2 in Sales and IR 14 in Design evaluations.
            </p>
          </div>
        </article>

        <article className="postcard">
          <div className="postcard__text_col postcard__text">
            <h3 className="postcard__title">TGR 5.0</h3>
            <div className="postcard__bar" />
            <p className="postcard__preview-txt">
              With each passing year, the team showcases its engineering brilliance and commitment to sustainability by
              building an Electric ATV and competing to achieve the best results. TGR 5.0 is currently preparing for
              Phase 3 of E‑Baja and has already achieved AIR 2 in Sales.
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}

function CampaignPage() {
  return (
    <section className="section-dark">
      <div className="container">
        <article className="postcard mb-4">
          <div className="postcard__text_col postcard__text">
            <h2 className="postcard__title">Go Green Initiative</h2>
            <div className="postcard__bar" />
            <p className="postcard__preview-txt">
              Driven by a love of invention, Team GarVIT is redefining off-road racing with state-of-the-art electric
              ATVs. At GarVIT, we prioritize safety and sustainability in off-road activities, creating innovative,
              high-performing electric ATVs that compete in events such as MegaATV, ATVC and SAE eBAJA.
            </p>
            <p className="postcard__preview-txt">
              Our goal is to develop future leaders and experts in the electric vehicle sector, advancing eco‑friendly
              transportation. Through campaigns like <b>#EVgoINDIA</b> and <b>#IT&apos;sELECTRIC</b>, we aim to build an
              ecosystem connecting sponsors, EV communities, enthusiasts and experts.
            </p>
            <p className="postcard__preview-txt mb-0">
              Your support to our crowdfunding efforts helps bring this vision to life and powers the future of
              electric off-road racing.
            </p>
          </div>
        </article>

        <div className="text-center mb-4">
          <a
            href="https://m-lp.co/yashmodi"
            className="btn btn-outline-success btn-lg"
            target="_blank"
            rel="noreferrer"
          >
            Buy Us Some Batteries...
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer-main section-dark pt-4">
      <div className="container">
        <div className="row mb-4">
          <div className="col-12 col-md-5 mb-4 mb-md-0">
            <h3 className="footer-title d-flex align-items-baseline">
              GarVIT <span className="footer-subtitle">Motorsports</span>
            </h3>
            <p className="footer-phrase mt-3">#IT&apos;sELECTRIC</p>
          </div>
          <div className="col-12 col-md-7">
            <div className="row">
              <div className="col-6 mb-3">
                <h5>Navigate</h5>
                <ul className="list-unstyled mt-2">
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                  <li>
                    <Link to="/about">About Us</Link>
                  </li>
                  <li>
                    <Link to="/campaign">Campaign</Link>
                  </li>
                </ul>
              </div>
              <div className="col-6 mb-3">
                <h5>Contact Us</h5>
                <ul className="list-unstyled mt-2">
                  <li>teamgarvit@vitbhopal.ac.in</li>
                  <li>
                    <a
                      href="https://goo.gl/maps/mZnxFjqvwQAwRead7"
                      target="_blank"
                      rel="noreferrer"
                      className="fa fa-map-marker"
                    >
                      {' '}
                      Locate Us
                    </a>
                  </li>
                  <li>+91 9110279715</li>
                  <li>+91 9319388850</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center social-media mb-3">
          <a href="https://www.facebook.com/teamgarvit/" title="facebook" target="_blank" rel="noreferrer">
            <i className="fa fa-facebook-square" aria-hidden="true" />
          </a>
          <a
            href="https://www.instagram.com/teamgarvitracing_tgr/?hl=en"
            title="instagram"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fa fa-instagram" aria-hidden="true" />
          </a>
          <a href="https://youtube.com/@garvitteam4256" title="youtube" target="_blank" rel="noreferrer">
            <i className="fa fa-youtube-square" aria-hidden="true" />
          </a>
          <a href="https://in.linkedin.com/company/team-garvit" title="linkedin" target="_blank" rel="noreferrer">
            <i className="fa fa-linkedin-square" aria-hidden="true" />
          </a>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between info-bar">
          <span>© Team GarVIT Motorsports, 2024</span>
          <span>Developed and Managed by SDC, Team GarVIT</span>
        </div>
      </div>
    </footer>
  )
}

function Layout({ children }) {
  return (
    <div className="app-root">
      <header className="bg-dark text-white sticky-top">
        <nav className="navbar navbar-expand-lg navbar-dark container py-3">
          <Link to="/" className="navbar-brand d-flex align-items-center">
            <img
              src="/images/logo1.png"
              alt="GarVIT logo"
              style={{ height: 60, width: 60, marginRight: '0.75rem' }}
            />
            <span>
              GARVIT <small className="d-block" style={{ fontSize: '0.7rem' }}>Motorsports</small>
            </span>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="mainNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink to="/" end className="nav-link">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/about" className="nav-link">
                  About Us
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/campaign" className="nav-link">
                  Campaign
                </NavLink>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      <main>{children}</main>

      <Footer />
    </div>
  )
}

function App() {
  const [showDoor, setShowDoor] = useState(true)

  return (
    <>
      {showDoor && <GarageDoorOverlay onClose={() => setShowDoor(false)} />}
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/campaign" element={<CampaignPage />} />
        </Routes>
      </Layout>
    </>
  )
}

export default App
