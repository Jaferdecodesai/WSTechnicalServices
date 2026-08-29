import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageCircleMore,
  Phone,
  Send,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { buildLeadMailto, submitLead, type LeadPayload } from '../api';
import { allServices, company, serviceCategories } from '../data';
import { PageHero, Reveal, SectionHeader } from '../components/Primitives';

type FormState = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

const initialStatus = { type: 'idle' as 'idle' | 'submitting' | 'success' | 'error', message: '', delivered: false };

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service') || '';
  const selectedService = allServices.some((item) => item.name === requestedService) ? requestedService : '';
  const [form, setForm] = useState<FormState>({ name: '', phone: '', email: '', service: selectedService, message: '' });
  const [status, setStatus] = useState(initialStatus);
  const [mailFallbackUrl, setMailFallbackUrl] = useState('');

  const whatsappMessage = useMemo(() => {
    const text = form.service ? `Hello Wadi Al Shrouq, I would like to enquire about ${form.service}.` : 'Hello Wadi Al Shrouq, I would like to request a site assessment.';
    return `https://wa.me/${company.primaryPhoneHref.replace('+', '')}?text=${encodeURIComponent(text)}`;
  }, [form.service]);

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    if (status.type !== 'idle') setStatus(initialStatus);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ type: 'submitting', message: 'Sending your request to Wadi Al Shrouq.', delivered: false });
    try {
      const payload: LeadPayload = { ...form, source: 'contact-form' };
      const result = await submitLead(payload);
      setStatus({ type: 'success', message: result.message, delivered: result.delivered });
      setMailFallbackUrl(result.delivered ? '' : buildLeadMailto(payload));
      setForm({ name: '', phone: '', email: '', service: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', message: error instanceof Error ? error.message : 'Could not send the request.', delivered: false });
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start with the location and the work."
        body="Call the office or send the site details by WhatsApp. A short description and clear photos help the team identify the right licensed activity."
        meta={`${company.primaryPhone} · ${company.locationShort} · Makani ${company.makani}`}
      />
      <section className="section contact-page grid-surface">
        <div className="shell">
          <Reveal>
            <SectionHeader
              eyebrow="Enquiry channels"
              title="One direct number for calls and WhatsApp."
              body="Include the area, the part of the property involved and the finish or outcome you expect."
            />
          </Reveal>
          <div className="contact-page__layout">
            <Reveal className="contact-details">
              <div className="contact-line contact-line--primary">
                <span><Phone size={20} />Call or WhatsApp</span>
                <a href={`tel:${company.primaryPhoneHref}`}>{company.primaryPhone}</a>
                <div>
                  <a href={`tel:${company.primaryPhoneHref}`}>Call</a>
                  <a href={company.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={15} /></a>
                </div>
              </div>
              <div className="contact-info-row"><Mail size={20} /><span>Email</span><a href={`mailto:${company.email}`}>{company.email}</a></div>
              <div className="contact-info-row"><MapPin size={20} /><span>Registered office</span><p>{company.address}</p></div>
              <div className="contact-info-row"><Clock3 size={20} /><span>Contact</span><p>{company.hours}</p></div>
              <a className="button button--whatsapp" href={whatsappMessage} target="_blank" rel="noreferrer">
                <MessageCircleMore size={19} />Open WhatsApp
              </a>
              <a className="contact-map" href={company.mapsUrl} target="_blank" rel="noreferrer" aria-label="Open Wadi Al Shrouq office location in Google Maps">
                <div className="contact-map__grid" aria-hidden="true" />
                <span className="contact-map__pin"><MapPin size={20} /></span>
                <div><strong>Al Rajhi Building · Hor Al Anz</strong><span>3rd Floor · Office 47 · Makani {company.makani}</span></div>
              </a>
            </Reveal>

            <Reveal className="contact-form-wrap" delay={0.08}>
              <div className="contact-form__heading">
                <span>Site brief 01</span>
                <div><h2>Describe the work</h2><p>Fields marked * are required.</p></div>
              </div>
              <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="contact-name">Full name *</label>
                    <input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={(event) => updateField('name', event.target.value)} required placeholder="Your name" />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-phone">Phone / WhatsApp *</label>
                    <input id="contact-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} required placeholder="+971 XX XXX XXXX" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="contact-email">Email (optional)</label>
                    <input id="contact-email" name="email" type="email" autoComplete="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} placeholder="you@example.com" />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-service">Licensed activity *</label>
                    <select id="contact-service" name="service" value={form.service} onChange={(event) => updateField('service', event.target.value)} required>
                      <option value="" disabled>Select a service</option>
                      {serviceCategories.map((category) => (
                        <optgroup key={category.id} label={category.name}>
                          {category.services.map((service) => <option key={service.name}>{service.name}</option>)}
                        </optgroup>
                      ))}
                      <option>Something else</option>
                    </select>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea id="contact-message" name="message" rows={5} value={form.message} onChange={(event) => updateField('message', event.target.value)} required placeholder="Describe the job, location and what needs doing." />
                </div>
                <button className="button button--primary form-submit" type="submit" disabled={status.type === 'submitting'}>
                  {status.type === 'submitting' ? 'Sending request' : 'Send message'} <Send size={18} />
                </button>
                {status.type !== 'idle' && (
                  <div className={`form-status form-status--${status.type}`} role="status">
                    {status.type === 'success' && <CheckCircle2 size={19} />}{status.message}
                  </div>
                )}
                {status.type === 'success' && !status.delivered && mailFallbackUrl && (
                  <a className="mailto-fallback" href={mailFallbackUrl}>
                    <Mail size={17} /> Open a prefilled email to Wadi Al Shrouq
                  </a>
                )}
                <p className="form-privacy">Your details are used only to review and respond to this site enquiry.</p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
