import { ArrowUpRight, Check, MessageCircleMore } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { company, projects, serviceCategories } from '../data';
import { ContactStrip } from '../components/ContactStrip';
import { CategoryIcon, PageHero, Reveal, SectionHeader } from '../components/Primitives';

export function ServicesPage() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }, [location.hash]);

  return (
    <>
      <PageHero
        eyebrow="Active licence activities"
        title="The exact services Wadi Al Shrouq is registered to provide."
        body="Seven practical scopes for cooling, water, electrical fixtures and interior finishes, presented without unsupported service additions."
        meta={`Dubai trade licence ${company.license} · 7 active activities · Expiry ${company.licenceExpiry}`}
      />
      <section className="section service-directory">
        <div className="shell">
          <Reveal>
            <SectionHeader
              eyebrow="Service directory"
              title="Air, water, electrical fixtures and finishes."
              body="Choose the closest activity to your job. Each description explains the practical work without expanding beyond the registered licence."
            />
          </Reveal>
          <nav className="service-jump" aria-label="Jump to service category">
            {serviceCategories.map((category, index) => (
              <a key={category.id} href={`#${category.id}`}><span>0{index + 1}</span>{category.name}</a>
            ))}
          </nav>
        </div>
      </section>
      <section className="services-detail">
        {serviceCategories.map((category, categoryIndex) => (
          <article className="service-category" id={category.id} key={category.id}>
            <div className="shell service-category__inner">
              <Reveal className="service-category__intro">
                <span className="service-category__index">0{categoryIndex + 1}</span>
                <div className="service-category__icon" style={{ '--service-color': category.accent } as React.CSSProperties}>
                  <CategoryIcon category={category} size={26} />
                </div>
                <h2>{category.name}</h2>
                <p>{category.short}</p>
                <span className="tag">Active activity</span>
              </Reveal>
              <div className="service-category__list">
                {category.services.map((service, serviceIndex) => (
                  <Reveal key={service.name} delay={serviceIndex * 0.045} className="service-row">
                    <span className="service-row__number">{String(serviceIndex + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{service.name}</h3>
                      <p>{service.description}</p>
                    </div>
                    <Link to={`/contact?service=${encodeURIComponent(service.name)}`} aria-label={`Request a quote for ${service.name}`}>
                      <ArrowUpRight size={20} />
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="section ask-band dark-grid-surface">
        <div className="shell ask-band__inner">
          <Reveal>
            <p className="eyebrow eyebrow--light"><span />Unsure which activity applies?</p>
            <h2>Send the site details first.</h2>
            <p>A photo, location and short description are usually enough to identify the closest licensed scope and whether a site visit is needed.</p>
            <a className="button button--primary" href={company.whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircleMore size={18} />Send details on WhatsApp
            </a>
          </Reveal>
          <Reveal className="ask-band__image" delay={0.08}>
            <img src={projects[0].photos[1].src} alt={projects[0].photos[1].alt} loading="lazy" />
            <div>
              <span>Typical service sequence</span>
              <strong>Scope checked before pricing</strong>
              <ul>
                <li><Check size={15} />Location and access</li>
                <li><Check size={15} />Existing condition</li>
                <li><Check size={15} />Required finish</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
      <ContactStrip />
    </>
  );
}
