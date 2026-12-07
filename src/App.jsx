import { useEffect, useState } from 'react'
import './App.css'
import AnimatedFavicon from './AnimatedFavicon'

const mottoPhrases = [
  "If it crashes, we ain't make it – we swim deeper.",
  'Our code is ocean-proof – it never sinks under pressure.',
  "We don't just build apps, we craft digital ecosystems.",
  'From concept to launch, we navigate the complex currents for you.',
  'We swim deeper so your business can float higher.',
  "Stability isn't an add-on, it's built into our DNA.",
  'Your success is our current – we ride the waves together.',
]

const homeServices = [
  { icon: 'fa-globe', title: 'Robust Websites', text: 'We build stunning, high-performance websites that work flawlessly across all devices. Our sites are optimized for speed, SEO, and user experience.', price: 'From $30' },
  { icon: 'fa-laptop-code', title: 'Web Applications', text: 'Custom web applications that solve complex business problems. Scalable, secure, and built with the latest technologies.', price: 'From $150' },
  { icon: 'fa-mobile-alt', title: 'Mobile Apps', text: 'Native and cross-platform mobile applications for iOS and Android. Intuitive designs with powerful functionality.', price: 'From $200' },
]

const services = [
  ...homeServices,
  { icon: 'fa-shopping-cart', title: 'E-commerce Solutions', text: 'Complete online store setups with payment integration, inventory management, and responsive design to maximize sales.', price: 'From $250' },
  { icon: 'fa-search', title: 'SEO & Digital Marketing', text: 'Improve your online visibility with comprehensive SEO services and digital marketing strategies that drive real results.', price: 'From $100/month' },
  { icon: 'fa-tools', title: 'Maintenance & Support', text: 'Ongoing website maintenance, security updates, and technical support to keep your digital presence running smoothly.', price: 'From $50/month' },
]

const portfolio = [
  ['fa-store', 'Oceanic Boutique', 'A complete e-commerce solution for a fashion retailer with inventory management, payment integration, and responsive design.', ['E-commerce', 'Responsive', 'WordPress']],
  ['fa-mobile-alt', 'Fitness Tracker App', 'A cross-platform mobile application for tracking workouts, nutrition, and progress with social sharing features.', ['Mobile App', 'React Native', 'Fitness']],
  ['fa-chart-line', 'Business Analytics Dashboard', 'A custom web application for visualizing business metrics, generating reports, and data analysis.', ['Web App', 'React', 'Data Visualization']],
  ['fa-utensils', 'Restaurant Booking System', 'Complete website with online booking, menu display, and table management system for a fine dining restaurant.', ['Website', 'Booking System', 'PHP']],
  ['fa-graduation-cap', 'Online Learning Platform', 'An educational platform with course management, video lessons, quizzes, and student progress tracking.', ['LMS', 'Web Application', 'Education']],
  ['fa-briefcase', 'Corporate Website Redesign', 'Complete redesign and optimization of a corporate website with improved SEO and user experience.', ['Redesign', 'SEO', 'Corporate']],
]

const navItems = ['Home', 'Services', 'Portfolio', 'About', 'Contact']
const basePath = import.meta.env.BASE_URL
const pagePaths = {
  home: basePath,
  services: `${basePath}services`,
  portfolio: `${basePath}portfolio`,
  about: `${basePath}about`,
  contact: `${basePath}contact`,
}

function getPageFromPath(pathname) {
  const route = pathname.startsWith(basePath)
    ? pathname.slice(basePath.length)
    : pathname.replace(/^\/+/, '')
  const slug = route.replace(/\/+$/, '')
  return Object.keys(pagePaths).find((key) => (key === 'home' ? slug === '' : slug === key)) ?? 'home'
}

function Jellyfish({ index }) {
  return (
    <div className={`jellyfish jellyfish-${index}`} aria-hidden="true">
      <div className="jellyfish-body"><div className="jellyfish-eyes"><i /><i /></div></div>
      <div className="jellyfish-tentacles">
        {Array.from({ length: 10 }, (_, tentacleIndex) => <i key={tentacleIndex} />)}
      </div>
    </div>
  )
}

function ServiceCard({ service }) {
  return (
    <article className="service-card">
      <i className={`fas ${service.icon}`} />
      <h3>{service.title}</h3>
      <p>{service.text}</p>
      <div className="price">{service.price}</div>
    </article>
  )
}

function PageTitle({ title, subtitle }) {
  return (
    <section className="page-title">
      <h1>{title} <span className="desktop-emoji">🪼</span></h1>
      <p className="page-subtitle">{subtitle}</p>
    </section>
  )
}

function App() {
  const [page, setPage] = useState(() => getPageFromPath(window.location.pathname))
  const [mottoIndex, setMottoIndex] = useState(0)
  const [name, setName] = useState('')
  const [theme, setTheme] = useState(() => window.localStorage.getItem('jellyfishing-theme') || 'system')
  const [systemTheme, setSystemTheme] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  )
  const [formStatus] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.has('success')) return 'success'
    if (params.has('error')) return 'error'
    return ''
  })

  useEffect(() => {
    const timer = window.setInterval(() => {
      setMottoIndex((current) => (current + 1) % mottoPhrases.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const syncPage = () => setPage(getPageFromPath(window.location.pathname))
    window.addEventListener('popstate', syncPage)
    return () => window.removeEventListener('popstate', syncPage)
  }, [])

  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: dark)')
    const syncTheme = (event) => setSystemTheme(event.matches ? 'dark' : 'light')
    preference.addEventListener('change', syncTheme)
    return () => preference.removeEventListener('change', syncTheme)
  }, [])

  useEffect(() => {
    window.localStorage.setItem('jellyfishing-theme', theme)
  }, [theme])

  const activeTheme = theme === 'system' ? systemTheme : theme

  const showPage = (nextPage) => {
    const path = pagePaths[nextPage]
    if (path && window.location.pathname !== path) window.history.pushState({}, '', path)
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell" data-theme={activeTheme}>
      <AnimatedFavicon />
      {Array.from({ length: 8 }, (_, index) => <Jellyfish index={index + 1} key={index} />)}
      <div className="container">
        <header>
          <a className="logo" href={pagePaths.home} onClick={(event) => { event.preventDefault(); showPage('home') }}>
            <i className="fas fa-fish" />
            <span>Jellyfishing Studios</span>
            <b className="desktop-emoji" aria-hidden="true">🪼</b>
          </a>
          <nav aria-label="Main navigation">
            <ul>
              {navItems.map((item) => (
                <li key={item}>
                  <a
                    href={pagePaths[item.toLowerCase()]}
                    className={`nav-link ${page === item.toLowerCase() ? 'active' : ''}`}
                    aria-current={page === item.toLowerCase() ? 'page' : undefined}
                    onClick={(event) => { event.preventDefault(); showPage(item.toLowerCase()) }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme(activeTheme === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch to ${activeTheme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${activeTheme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <i className={`fas ${activeTheme === 'dark' ? 'fa-sun' : 'fa-moon'}`} />
            <span>{theme === 'system' ? 'System' : activeTheme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </header>

        {page === 'home' && (
          <main>
            <section className="hero">
              <h1>Digital Solutions That Never Sink <span className="desktop-emoji">🪼</span></h1>
              <p className="tagline">We create robust websites, web apps, and mobile apps that withstand the currents of the digital ocean.</p>
              <button className="catchphrase" type="button" onClick={() => setMottoIndex((mottoIndex + 1) % mottoPhrases.length)}>
                <i className="fas fa-quote-left" /> "{mottoPhrases[mottoIndex]}" <i className="fas fa-quote-right" />
              </button>
              <button type="button" className="cta-button" onClick={() => showPage('contact')}>Start Your Project From $30</button>
            </section>
            <section className="services-home">{homeServices.map((service) => <ServiceCard service={service} key={service.title} />)}</section>
          </main>
        )}

        {page === 'services' && (
          <main>
            <PageTitle title="Our Services" subtitle="We offer a full spectrum of digital solutions to help your business thrive in the digital ocean." />
            <section className="services-section">{services.map((service) => <ServiceCard service={service} key={service.title} />)}</section>
          </main>
        )}

        {page === 'portfolio' && (
          <main>
            <PageTitle title="Our Portfolio" subtitle="See how we've helped businesses navigate the digital ocean successfully." />
            <section className="portfolio-section">
              <div className="portfolio-grid">
                {portfolio.map(([icon, title, text, tags]) => (
                  <article className="portfolio-item" key={title}>
                    <div className="portfolio-image"><i className={`fas ${icon}`} /></div>
                    <div className="portfolio-content">
                      <h3>{title}</h3><p>{text}</p>
                      <div className="portfolio-tags">{tags.map((tag) => <span className="portfolio-tag" key={tag}>{tag}</span>)}</div>
                    </div>
                  </article>
                ))}
              </div>
              <p className="portfolio-cta">Want to see more? <button type="button" className="home-link" onClick={() => showPage('contact')}>Contact us</button> for our full portfolio and case studies.</p>
            </section>
          </main>
        )}

        {page === 'about' && (
          <main>
            <PageTitle title="About Jellyfishing Studios" subtitle="Diving deep into digital solutions since 2020" />
            <section className="about-section">
              <div className="about-content">
                <h2>Our Story</h2>
                <p>Jellyfishing Studios was founded by <strong>Ralph Chiweshe</strong> with a simple philosophy: create digital solutions that are as resilient and adaptable as jellyfish in the ocean. Just like jellyfish have survived for millions of years by adapting to changing environments, we build websites and applications that stand the test of time and technology shifts.</p>
                <h3>What We Offer</h3>
                <ul>
                  <li><strong>Custom Website Development</strong> - Responsive, fast, and SEO-optimized sites</li>
                  <li><strong>Web Applications</strong> - Scalable solutions for complex business needs</li>
                  <li><strong>Mobile Applications</strong> - iOS and Android apps with intuitive UX/UI</li>
                  <li><strong>E-commerce Platforms</strong> - Complete online store solutions</li>
                  <li><strong>Digital Marketing & SEO</strong> - Strategies to increase visibility</li>
                  <li><strong>Ongoing Support</strong> - Maintenance and updates to keep assets secure</li>
                </ul>
                <h3>Our Approach</h3>
                <p>We believe in transparency, communication, and delivering beyond expectations. Every project begins with understanding your unique needs and ends with a solution that not only meets but exceeds your goals.</p>
              </div>
              <div className="founder-card">
                <div className="founder-avatar"><i className="fas fa-user" /></div>
                <h3>Ralph Chiweshe</h3><p className="founder-title">Founder & Lead Developer</p>
                <p>With over 5 years of experience in web and mobile development, Ralph started Jellyfishing Studios to bring affordable, high-quality digital solutions to businesses of all sizes.</p>
                <button className="submit-btn" type="button" onClick={() => showPage('contact')}>Contact Ralph</button>
              </div>
            </section>
          </main>
        )}

        {page === 'contact' && (
          <main>
            <PageTitle title="Contact Us" subtitle="Ready to start your project? Get in touch with us today!" />
            {formStatus === 'success' && <div className="success-message">Thank you! Your message has been sent successfully.</div>}
            {formStatus === 'error' && <div className="error-message">Please enter a valid email address.</div>}
            <section className="contact-section">
              <div className="contact-info">
                <h2>Get In Touch</h2>
                {[
                  ['fa-phone', 'Phone', '+263 77 410 9465', 'tel:+263774109465'],
                  ['fa-envelope', 'Email', 'jellyfishingdude@gmail.com', 'mailto:jellyfishingdude@gmail.com'],
                  ['fa-clock', 'Business Hours', 'Mon-Fri: 9am-6pm · Sat: 10am-2pm · Sun: Closed', null],
                  ['fa-map-marker-alt', 'Based In', 'Harare, Zimbabwe · Remote services worldwide', null],
                ].map(([icon, title, value, href]) => (
                  <div className="contact-item" key={title}>
                    <div className="contact-icon"><i className={`fas ${icon}`} /></div>
                    <div className="contact-details"><h4>{title}</h4>{href ? <p><a href={href}>{value}</a></p> : <p>{value}</p>}</div>
                  </div>
                ))}
                <div className="why-us"><h3>Why Choose Us?</h3><ul><li>Fast response time (usually within 2 hours)</li><li>Free initial consultation</li><li>Transparent pricing with no hidden fees</li><li>Ongoing support after project completion</li></ul></div>
              </div>
              <div className="contact-form">
                <h2>Send Message</h2>
                <form action="https://formspree.io/f/xojnlzqd" method="POST">
                  <input type="hidden" name="_subject" value="New message from Jellyfishing Studios" />
                  <div className="form-group"><label htmlFor="name">Full Name</label><input id="name" name="name" type="text" className="form-control" placeholder="Your name" value={name} onChange={(event) => setName(event.target.value)} required />{name.toLowerCase().includes('royce') && <p className="name-message">uri paden here?</p>}</div>
                  <div className="form-group"><label htmlFor="email">Email Address</label><input id="email" name="email" type="email" className="form-control" placeholder="your.email@example.com" required /></div>
                  <div className="form-group"><label htmlFor="phone">Phone Number (Optional)</label><input id="phone" name="phone" type="tel" className="form-control" placeholder="+263 77 410 9465" /></div>
                  <div className="form-group"><label htmlFor="service">Service Interested In</label><select id="service" name="service" className="form-control"><option value="">Select a service</option><option>Website Development</option><option>Web Application</option><option>Mobile App</option><option>E-commerce Solution</option><option>SEO & Digital Marketing</option><option>Maintenance & Support</option><option>Other</option></select></div>
                  <div className="form-group"><label htmlFor="message">Project Details</label><textarea id="message" name="message" className="form-control" placeholder="Tell us about your project, timeline, and budget..." required /></div>
                  <button type="submit" className="submit-btn">Send Message</button>
                </form>
              </div>
            </section>
          </main>
        )}

        <footer>
          <p>&copy; 2026 Jellyfishing Studios. All rights reserved. <span className="desktop-emoji">🪼</span></p>
          <p>Digital solutions that withstand the test of time and traffic.</p>
          <div className="footer-links"><a href="tel:+263774109465"><i className="fas fa-phone" /> +263 77 410 9465</a><a href="mailto:jellyfishingdude@gmail.com"><i className="fas fa-envelope" /> jellyfishingdude@gmail.com</a></div>
        </footer>
      </div>
    </div>
  )
}

export default App
