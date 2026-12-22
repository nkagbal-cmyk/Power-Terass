import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  PhoneCall,
  X,
} from 'lucide-react'
import { navigation } from '../data'
import { Logo } from './Logo'
import { useArray, useCompany, useServices, useText } from './useSiteData'

function Header() {
  const company = useCompany()
  const ctaText = useText('header.cta', 'Devis gratuit')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const solid = scrolled || !isHome || open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className={`site-header ${solid ? 'is-solid' : ''}`}>
        <div className="container header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Navigation principale">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <a className="header-phone" href={company.phonePrimaryHref}>
              <Phone size={15} strokeWidth={2.2} />
              <span>{company.phonePrimary}</span>
            </a>
            <Link to="/contact" className="btn btn--primary btn--sm header-cta">
              {ctaText}
              <ArrowUpRight size={16} strokeWidth={2.4} />
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="mobile-menu-head">
          <span className="mobile-menu-label">Menu</span>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Fermer le menu"
            onClick={() => setOpen(false)}
          >
            <X size={24} />
          </button>
        </div>
        <nav className="mobile-nav" aria-label="Navigation mobile">
          {navigation.map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `mobile-link ${isActive ? 'is-active' : ''}`}
              style={{ transitionDelay: open ? `${90 + index * 45}ms` : '0ms' }}
              onClick={() => setOpen(false)}
            >
              <span className="mobile-link-index">0{index + 1}</span>
              {item.label}
              <ArrowUpRight size={22} />
            </NavLink>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <a href={company.phonePrimaryHref} className="mobile-contact">
            <PhoneCall size={18} /> {company.phonePrimary}
          </a>
          <a href={`mailto:${company.email}`} className="mobile-contact">
            <Mail size={18} /> {company.email}
          </a>
          <Link to="/contact" className="btn btn--primary btn--full" onClick={() => setOpen(false)}>
            Demander un devis
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </>
  )
}

function Footer() {
  const company = useCompany()
  const services = useServices()
  const tags: string[] = useArray('footer.tags', ['Terrassement', 'VRD', 'Réseaux', 'Engins BTP'])
  const footerText = useText(
    'company.footerText',
    company.footerText ??
      "Entreprise marocaine de terrassements généraux, VRD, réseaux et location d'engins BTP avec chauffeur. Basée à Témara, au service des promoteurs, entreprises et maîtres d'ouvrage.",
  )
  const servicesTitle = useText('footer.servicesTitle', 'Services')
  const companyTitle = useText('footer.companyTitle', 'Entreprise')
  const contactTitle = useText('footer.contactTitle', 'Contact')
  const rights = useText('footer.rights', 'Tous droits réservés')
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Logo />
          <p>{footerText}</p>
          <div className="footer-tags">
            {tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h3>{servicesTitle}</h3>
          <ul>
            {services.map((service) => (
              <li key={service.id}>
                <Link to={`/services#${service.id}`}>{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>{companyTitle}</h3>
          <ul>
            <li>
              <Link to="/a-propos">Qui sommes-nous</Link>
            </li>
            <li>
              <Link to="/realisations">Réalisations</Link>
            </li>
            <li>
              <Link to="/engins">Nos engins</Link>
            </li>
            <li>
              <Link to="/contact">Contact & devis</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col footer-contact">
          <h3>{contactTitle}</h3>
          <a href={company.phonePrimaryHref}>
            <Phone size={16} /> {company.phonePrimary}
          </a>
          <a href={company.phoneSecondaryHref}>
            <Phone size={16} /> {company.phoneSecondary}
          </a>
          <a href={`mailto:${company.email}`}>
            <Mail size={16} /> {company.email}
          </a>
          <p>
            <MapPin size={16} /> {company.address}
          </p>
          <p>
            <Clock size={16} /> {company.hours}
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {company.name} · {rights}
        </span>
        <span className="footer-legal">
          RC {company.rc} · IF {company.if} · ICE {company.ice}
        </span>
        <span>{company.website}</span>
      </div>
    </footer>
  )
}

export function Layout() {
  return (
    <div className="site">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
