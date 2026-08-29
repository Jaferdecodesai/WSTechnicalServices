import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { company, serviceCategories } from '../data';
import { Chatbot } from './Chatbot';
import { ContactWidgets } from './ContactWidgets';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Work method' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Wadi Al Shrouq Technical Services home">
      <span className="brand__mark" aria-hidden="true">
        <img src="/brand/wadi-logo-source.png" alt="" />
      </span>
      <span className="brand__copy">
        <strong>WADI AL SHROUQ</strong>
        <small>Technical Services Co. L.L.C</small>
      </span>
    </Link>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="utility-bar">
        <div className="shell utility-bar__inner">
          <span lang="ar" dir="rtl">{company.arabicName}</span>
          <div>
            <a href={`tel:${company.primaryPhoneHref}`}><Phone size={14} />{company.primaryPhone}</a>
            <a href={`mailto:${company.email}`}><Mail size={14} />{company.email}</a>
            <span>Licence {company.license}</span>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="shell site-header__inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <a className="header-phone" href={`tel:${company.primaryPhoneHref}`} aria-label={`Call ${company.primaryPhone}`}>
              <Phone size={17} />
              <span>{company.primaryPhone}</span>
            </a>
            <Link className="button button--primary button--compact" to="/contact">
              Request assessment <ArrowUpRight size={17} />
            </Link>
            <button
              className="menu-toggle"
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="shell" aria-label="Mobile navigation">
              {navItems.map((item, index) => (
                <NavLink key={item.to} to={item.to} end={item.to === '/'}>
                  <span>0{index + 1}</span>{item.label}<ArrowUpRight size={18} />
                </NavLink>
              ))}
              <div className="mobile-nav__actions">
                <a className="button button--primary" href={`tel:${company.primaryPhoneHref}`}><Phone size={18} />Call office</a>
                <a className="button button--outline" href={company.whatsappUrl} target="_blank" rel="noreferrer">Open WhatsApp</a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      <main id="main-content">{children}</main>
      <footer className="site-footer">
        <div className="site-footer__top">
          <div className="shell footer-grid">
            <div className="footer-brand">
              <Brand />
              <p>Seven licensed technical activities for cooling, plumbing, electrical fixtures and interior finishes in Dubai.</p>
              <p className="footer-arabic" lang="ar" dir="rtl">{company.arabicName}</p>
              <span>Dubai trade licence {company.license} · Commercial register {company.commercialRegister}</span>
            </div>
            <div className="footer-column">
              <h2>Navigate</h2>
              {navItems.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
            </div>
            <div className="footer-column footer-column--services">
              <h2>Licensed activities</h2>
              {serviceCategories.map((category) => (
                <Link key={category.id} to={`/services#${category.id}`}>{category.name}</Link>
              ))}
            </div>
            <div className="footer-column footer-contact">
              <h2>Contact</h2>
              <a href={`tel:${company.primaryPhoneHref}`}><Phone size={17} />{company.primaryPhone}</a>
              <a href={`mailto:${company.email}`}><Mail size={17} />{company.email}</a>
              <a href={company.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={17} />{company.address}</a>
              <a className="footer-wa" href={company.whatsappUrl} target="_blank" rel="noreferrer">Open WhatsApp <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <div className="shell">
            <span>© 2026 Wadi Al Shrouq Technical Services Co. L.L.C</span>
            <span>Hor Al Anz · Dubai · United Arab Emirates</span>
          </div>
        </div>
      </footer>
      <ContactWidgets />
      <Chatbot />
    </div>
  );
}
