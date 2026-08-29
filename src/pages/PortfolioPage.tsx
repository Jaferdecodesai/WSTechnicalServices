import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Expand, Images, X } from 'lucide-react';
import { projects, type ProjectPhoto } from '../data';
import { ContactStrip } from '../components/ContactStrip';
import { PageHero, Reveal, SectionHeader } from '../components/Primitives';

type Filter = 'All' | 'Cooling & air flow' | 'Interior finishes';
type LightboxPhoto = ProjectPhoto & { projectTitle: string; index: number; total: number };

export function PortfolioPage() {
  const [filter, setFilter] = useState<Filter>('All');
  const [lightbox, setLightbox] = useState<LightboxPhoto | null>(null);

  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter);
  const allPhotos = useMemo(
    () => visibleProjects.flatMap((project) => project.photos.map((photo) => ({ ...photo, projectTitle: project.title }))),
    [visibleProjects],
  );

  function openPhoto(photo: ProjectPhoto, projectTitle: string) {
    const index = allPhotos.findIndex((item) => item.src === photo.src);
    setLightbox({ ...photo, projectTitle, index, total: allPhotos.length });
  }

  function movePhoto(direction: 1 | -1) {
    if (!lightbox) return;
    const nextIndex = (lightbox.index + direction + allPhotos.length) % allPhotos.length;
    const next = allPhotos[nextIndex];
    setLightbox({ ...next, index: nextIndex, total: allPhotos.length });
  }

  return (
    <>
      <PageHero
        eyebrow="Work method"
        title="The sequence matters as much as the finish."
        body="Original technical diagrams explain how Wadi Al Shrouq approaches two common workstreams. They are service-plan visuals, not borrowed project photography or fabricated case studies."
        meta="Site review · Scope confirmation · Coordinated work · Handover"
      />
      <section className="section portfolio-section grid-surface">
        <div className="shell">
          <Reveal>
            <SectionHeader
              eyebrow="Typical service plans"
              title="Two scopes, shown step by step."
              body="Filter by workstream, then open any diagram to read the planning note at full size."
            />
          </Reveal>
          <div className="portfolio-filters" role="group" aria-label="Filter portfolio">
            {(['All', 'Cooling & air flow', 'Interior finishes'] as Filter[]).map((item) => (
              <button key={item} type="button" className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, projectIndex) => (
              <motion.article
                className="project-block"
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.32 }}
              >
                <div className="project-block__brief">
                  <div className="project-block__index">0{projectIndex + 1}</div>
                  <span className="tag">{project.category}</span>
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                  <ul className="check-list">
                    {project.scope.map((item) => <li key={item}><Check size={17} />{item}</li>)}
                  </ul>
                  <div className="project-block__count">
                    <span><Images size={17} />{project.photos.length} technical diagrams</span>
                  </div>
                </div>
                <div className="portfolio-grid">
                  {project.photos.map((photo, photoIndex) => (
                    <button
                      className={`portfolio-photo ${photoIndex === 0 ? 'portfolio-photo--lead' : ''}`}
                      key={photo.src}
                      type="button"
                      onClick={() => openPhoto(photo, project.title)}
                      aria-label={`Open image: ${photo.caption}`}
                    >
                      <img src={photo.src} alt={photo.alt} loading={photoIndex < 2 ? 'eager' : 'lazy'} />
                      <span className="portfolio-photo__overlay"><Expand size={20} /></span>
                      <span className="portfolio-photo__caption"><b>{String(photoIndex + 1).padStart(2, '0')}</b>{photo.caption}</span>
                    </button>
                  ))}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </section>
      <ContactStrip />

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${lightbox.projectTitle} technical diagram`}
            onClick={() => setLightbox(null)}
          >
            <button className="lightbox__close" type="button" onClick={() => setLightbox(null)} aria-label="Close image"><X size={23} /></button>
            <button className="lightbox__nav lightbox__nav--prev" type="button" onClick={(event) => { event.stopPropagation(); movePhoto(-1); }} aria-label="Previous image"><ChevronLeft size={26} /></button>
            <motion.figure key={lightbox.src} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} onClick={(event) => event.stopPropagation()}>
              <img src={lightbox.src} alt={lightbox.alt} />
              <figcaption>
                <span>{lightbox.projectTitle}</span>
                <p>{lightbox.caption}</p>
                <b>{String(lightbox.index + 1).padStart(2, '0')} / {String(lightbox.total).padStart(2, '0')}</b>
              </figcaption>
            </motion.figure>
            <button className="lightbox__nav lightbox__nav--next" type="button" onClick={(event) => { event.stopPropagation(); movePhoto(1); }} aria-label="Next image"><ChevronRight size={26} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
