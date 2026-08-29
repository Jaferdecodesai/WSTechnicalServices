import { ArrowUpRight, Check, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { company } from '../data';
import { Reveal } from './Primitives';

export function ContactStrip() {
  return (
    <section className="contact-strip">
      <div className="contact-strip__mesh" aria-hidden="true" />
      <div className="shell contact-strip__inner">
        <Reveal className="contact-strip__copy">
          <p className="eyebrow eyebrow--light"><span />Start with the site</p>
          <h2>Show us the space and the work you need priced.</h2>
          <p>Send the location, a short description and any useful photos. We will confirm the closest licensed activity and the next practical step.</p>
          <div className="contact-strip__proof">
            <span><Check size={16} />Seven licensed activities</span>
            <span><Check size={16} />Named scope before work</span>
            <span><Check size={16} />Dubai registered office</span>
          </div>
        </Reveal>
        <Reveal className="contact-strip__actions" delay={0.08}>
          <Link className="button button--signal" to="/contact">
            Request a site assessment <ArrowUpRight size={18} />
          </Link>
          <a className="button button--ghost-light" href={`tel:${company.primaryPhoneHref}`}>
            <Phone size={18} /> {company.primaryPhone}
          </a>
          <p><MapPin size={16} />{company.address}</p>
        </Reveal>
      </div>
    </section>
  );
}
