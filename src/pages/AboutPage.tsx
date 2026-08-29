import { Building2, FileBadge2, MapPinned, ScanLine, ShieldCheck, UserRoundCheck } from 'lucide-react';
import { company, founder } from '../data';
import { ContactStrip } from '../components/ContactStrip';
import { PageHero, Reveal, SectionHeader } from '../components/Primitives';

const facts = [
  { label: 'Legal form', value: company.legalType },
  { label: 'Trade licence', value: company.license },
  { label: 'Commercial register', value: company.commercialRegister },
  { label: 'Chamber membership', value: company.chamberMembership },
  { label: 'Registered capital', value: company.registeredCapital },
  { label: 'Licence expiry', value: company.licenceExpiry },
];

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Company profile"
        title="A defined scope. A named founder. A Dubai address."
        body="Wadi Al Shrouq is a single-owner technical services company established in Dubai in 2025 and licensed for seven active building-service activities."
        meta={`Trade licence ${company.license} · Commercial register ${company.commercialRegister} · Hor Al Anz`}
      />

      <section className="section founder-section">
        <div className="shell founder-grid">
          <Reveal className="founder-portrait-wrap">
            <div className="founder-portrait">
              <img src={founder.headshot} alt={`Portrait of ${founder.name}, founder of Wadi Al Shrouq Technical Services`} />
              <div className="founder-portrait__index">FOUNDER / 01</div>
            </div>
          </Reveal>
          <Reveal className="founder-copy" delay={0.08}>
            <p className="eyebrow"><span />Founder</p>
            <h2>{founder.name}</h2>
            <p className="founder-role">{founder.role}</p>
            <p>{founder.profile}</p>
            <div className="founder-principle"><span>Working principle</span><p>{founder.note}</p></div>
            <dl className="founder-meta">
              <div><dt>Base</dt><dd>{founder.location}</dd></div>
              <div><dt>Professional record</dt><dd>{founder.residencyDetail}</dd></div>
              <div><dt>Company role</dt><dd>Founder</dd></div>
            </dl>
            <p className="privacy-note">Personal residence numbers, identity numbers and document expiry details are intentionally not published.</p>
          </Reveal>
        </div>
      </section>

      <section className="section about-story grid-surface">
        <div className="shell about-story__inner">
          <Reveal className="about-story__copy">
            <SectionHeader eyebrow="Company record" title="Built around the work listed on the licence." />
            <p>Wadi Al Shrouq Technical Services Co. L.L.C operates from Hor Al Anz, Dubai. The company focuses on seven registered activities rather than presenting a broad, unsupported list.</p>
            <p>Cooling and ventilation, plumbing, electrical fittings, tiling, ceilings and light partitions, painting and plaster works can be planned as separate scopes or coordinated within one interior work sequence.</p>
            <p>The company’s legal owner recorded on the commercial licence is {company.licenceOwner}. The registered capital is {company.registeredCapital}.</p>
          </Reveal>
          <Reveal className="about-story__identity about-story__identity--wadi" delay={0.08}>
            <div className="about-story__rings" aria-hidden="true" />
            <div className="about-story__logo-canvas">
              <img src="/brand/wadi-logo-source.png" alt="Wadi Al Shrouq Technical Services logo" />
            </div>
            <span lang="ar" dir="rtl">{company.arabicName}</span>
            <strong>{company.name}</strong>
            <small>Dubai · UAE · Established {company.established}</small>
          </Reveal>
        </div>
      </section>

      <section className="section values-story">
        <div className="shell">
          <Reveal>
            <SectionHeader
              eyebrow="Registration details"
              title="The numbers behind the company name."
              body="These details are drawn from the Dubai commercial licence and company register supplied for the website."
              align="center"
            />
          </Reveal>
          <dl className="company-fact-grid">
            {facts.map((fact, index) => (
              <Reveal key={fact.label} className="company-fact" delay={index * 0.04}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="credentials-band dark-grid-surface">
        <div className="shell credentials-band__inner">
          <Reveal>
            <p className="eyebrow eyebrow--light"><span />Registered office</p>
            <h2>Hor Al Anz, Dubai.</h2>
            <p>{company.address}</p>
          </Reveal>
          <div className="credentials-list">
            <Reveal><ShieldCheck size={22} /><div><strong>Dubai trade licence</strong><span>No. {company.license}</span></div></Reveal>
            <Reveal delay={0.04}><FileBadge2 size={22} /><div><strong>Commercial register</strong><span>No. {company.commercialRegister}</span></div></Reveal>
            <Reveal delay={0.08}><Building2 size={22} /><div><strong>Parcel reference</strong><span>{company.parcel}</span></div></Reveal>
            <Reveal delay={0.12}><MapPinned size={22} /><div><strong>Makani</strong><span>{company.makani}</span></div></Reveal>
            <Reveal delay={0.16}><UserRoundCheck size={22} /><div><strong>Founder contact</strong><span>{founder.name}</span></div></Reveal>
            <Reveal delay={0.2}><ScanLine size={22} /><div><strong>Licensed activities</strong><span>7 active</span></div></Reveal>
          </div>
        </div>
      </section>
      <ContactStrip />
    </>
  );
}
