import { ArrowRight, ArrowUpRight, Check, FileCheck2, MapPinned, Phone, Ruler, ShieldCheck } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { company, projects, serviceCategories } from '../data';
import { ContactStrip } from '../components/ContactStrip';
import { CategoryIcon, Reveal, SectionHeader, TextLink } from '../components/Primitives';

const EngineeringScene = lazy(() =>
  import('../components/EngineeringScene').then((module) => ({ default: module.EngineeringScene })),
);

const values = [
  {
    icon: ShieldCheck,
    title: 'Licensed scope',
    body: 'Every enquiry is matched to one of the seven active activities on Dubai trade licence 1482760.',
  },
  {
    icon: Ruler,
    title: 'Measured first',
    body: 'Dimensions, access and existing conditions are reviewed before quantities and work sequences are confirmed.',
  },
  {
    icon: FileCheck2,
    title: 'Clear work plan',
    body: 'The quotation names the activity, the intended work and the information still needed from the site.',
  },
  {
    icon: MapPinned,
    title: 'Dubai based',
    body: 'The registered office is in Al Rajhi Building, Hor Al Anz, with direct phone and WhatsApp contact.',
  },
];

export function HomePage() {
  const featuredProject = projects[0];
  const heroRef = useRef<HTMLElement>(null);
  const heroDockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const dock = heroDockRef.current;
    if (!hero || !dock) return;
    const heroObserver = new IntersectionObserver(
      ([entry]) => document.body.classList.toggle('home-hero-in-view', entry.isIntersecting),
      { threshold: 0.05 },
    );
    const dockObserver = new IntersectionObserver(
      ([entry]) => document.body.classList.toggle('hero-dock-in-view', entry.isIntersecting),
      { threshold: 0.08 },
    );
    heroObserver.observe(hero);
    dockObserver.observe(dock);
    return () => {
      heroObserver.disconnect();
      dockObserver.disconnect();
      document.body.classList.remove('home-hero-in-view', 'hero-dock-in-view');
    };
  }, []);

  return (
    <>
      <section className="home-hero" ref={heroRef}>
        <div className="home-hero__image" aria-hidden="true" />
        <div className="home-hero__wash" aria-hidden="true" />
        <div className="home-hero__grid" aria-hidden="true" />
        <Suspense fallback={<div className="scene-loader">Preparing technical view</div>}>
          <EngineeringScene />
        </Suspense>
        <div className="shell home-hero__inner">
          <div className="home-hero__content">
            <p className="eyebrow"><span />Hor Al Anz · Dubai</p>
            <h1>Technical work, <em>scoped with clarity.</em></h1>
            <p className="hero-lead">
              One Dubai-licensed company for cooling and ventilation, plumbing, electrical fittings and coordinated interior finishes.
            </p>
            <div className="hero-mobile-dock" ref={heroDockRef}>
              <div className="hero-actions">
                <Link className="button button--primary" to="/contact">Request a site assessment <ArrowUpRight size={18} /></Link>
                <a className="button button--glass" href={`tel:${company.primaryPhoneHref}`}><Phone size={18} />Call {company.primaryPhone}</a>
              </div>
              <div className="hero-proof" aria-label="Company registration facts">
                <span><ShieldCheck size={17} />Dubai licence {company.license}</span>
                <span><FileCheck2 size={17} />7 active activities</span>
                <span><MapPinned size={17} />Hor Al Anz office</span>
              </div>
            </div>
          </div>
          <div className="hero-readout" aria-label="Wadi Al Shrouq registration details">
            <div className="hero-readout__signal"><i />Licence active</div>
            <dl>
              <div><dt>Activities</dt><dd>07</dd></div>
              <div><dt>Established</dt><dd>{company.established}</dd></div>
              <div><dt>City</dt><dd>DXB</dd></div>
            </dl>
            <span className="hero-readout__license">Commercial register {company.commercialRegister}</span>
          </div>
        </div>
      </section>

      <section className="promise-band">
        <div className="shell promise-band__inner">
          <div><Ruler size={19} /><strong>Start with the actual site condition</strong><span>Send the location, photos and required finish.</span></div>
          <a href={company.whatsappUrl} target="_blank" rel="noreferrer">Open WhatsApp <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="section services-overview grid-surface">
        <div className="shell">
          <Reveal>
            <SectionHeader
              eyebrow="Licensed activities"
              title="Seven services. No padded capability list."
              body="Each service below comes directly from the company’s active Dubai trade licence. The descriptions explain the practical scope without adding unlicensed categories."
            />
          </Reveal>
          <div className="service-card-grid service-card-grid--seven">
            {serviceCategories.map((category, index) => (
              <Reveal key={category.id} delay={index * 0.035}>
                <Link className="service-card" to={`/services#${category.id}`}>
                  <div className="service-card__top">
                    <span className="service-card__icon" style={{ '--service-color': category.accent } as React.CSSProperties}>
                      <CategoryIcon category={category} />
                    </span>
                    <span className="service-card__number">0{index + 1}</span>
                  </div>
                  <h3>{category.name}</h3>
                  <p>{category.short}</p>
                  <div className="service-card__footer">
                    <span>View scope</span>
                    <ArrowRight size={18} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="section-end-link"><TextLink to="/services">Read all licensed service scopes</TextLink></div>
        </div>
      </section>

      <section className="section featured-project">
        <div className="shell">
          <div className="featured-project__header">
            <Reveal>
              <SectionHeader
                eyebrow="How the work moves"
                title="A practical sequence before tools reach the wall."
                body="The Work Method page uses original technical diagrams, not borrowed project photography or unsupported client claims."
              />
            </Reveal>
            <Reveal delay={0.08}><TextLink to="/portfolio">See the work method</TextLink></Reveal>
          </div>
          <div className="featured-project__layout">
            <Reveal className="featured-project__main">
              <img src={featuredProject.photos[0].src} alt={featuredProject.photos[0].alt} loading="lazy" />
              <div className="image-index">PLAN 01</div>
            </Reveal>
            <div className="featured-project__details">
              <Reveal>
                <span className="tag">Typical service sequence</span>
                <h3>{featuredProject.title}</h3>
                <p>{featuredProject.description}</p>
                <ul className="check-list">
                  {featuredProject.scope.map((item) => <li key={item}><Check size={17} />{item}</li>)}
                </ul>
              </Reveal>
              <div className="featured-project__thumbs">
                {featuredProject.photos.slice(1).map((photo, index) => (
                  <Reveal key={photo.src} delay={index * 0.05}>
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="company-band dark-grid-surface">
        <div className="shell company-band__inner">
          <Reveal className="company-band__copy">
            <p className="eyebrow eyebrow--light"><span />Registered in Dubai</p>
            <h2>A compact technical company with a defined licence.</h2>
            <p>Wadi Al Shrouq Technical Services Co. L.L.C was established in 2025 as a single-owner limited liability company.</p>
            <p>Its registered activities cover the building systems and finish work clients most often need coordinated in one space: air, water, electrical fixtures, ceilings, partitions, plaster, paint and tiles.</p>
            <Link className="button button--signal" to="/about">Read the company profile <ArrowUpRight size={18} /></Link>
          </Reveal>
          <Reveal className="company-band__identity" delay={0.08}>
            <div className="company-band__logo-canvas">
              <img src="/brand/wadi-logo-source.png" alt="Wadi Al Shrouq Technical Services logo" />
            </div>
            <strong lang="ar" dir="rtl">{company.arabicName}</strong>
            <span>{company.name}</span>
            <small>Licence {company.license} · Register {company.commercialRegister}</small>
            <p>{company.address}</p>
          </Reveal>
        </div>
        <div className="shell company-stats">
          <div><strong>07</strong><span>Licensed activities</span></div>
          <div><strong>{company.established}</strong><span>Licence issue year</span></div>
          <div><strong>{company.chamberMembership}</strong><span>Chamber membership</span></div>
          <div><strong>{company.makani}</strong><span>Makani number</span></div>
        </div>
      </section>

      <section className="section values-section grid-surface">
        <div className="shell">
          <Reveal>
            <SectionHeader
              eyebrow="What you can verify"
              title="Specific facts before broad promises."
              body="The site leads with registration, address and licensed scope because those are the details a client should be able to check."
              align="center"
            />
          </Reveal>
          <div className="values-grid">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.05} className="value-item">
                <value.icon size={24} strokeWidth={1.7} />
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactStrip />
    </>
  );
}
