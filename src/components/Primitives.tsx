import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AirVent,
  ArrowRight,
  Bolt,
  BrickWall,
  Droplets,
  Grid2X2,
  PanelsTopLeft,
  PaintRoller,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ServiceCategory } from '../data';

const iconMap = {
  bolt: Bolt,
  droplet: Droplets,
  wind: AirVent,
  tiles: Grid2X2,
  paint: PaintRoller,
  partition: PanelsTopLeft,
  plaster: BrickWall,
};

export function CategoryIcon({ category, size = 22 }: { category: ServiceCategory; size?: number }) {
  const Icon = iconMap[category.icon];
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />;
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  body,
  align = 'left',
}: {
  eyebrow: string;
  title: string;
  body?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={`section-header section-header--${align}`}>
      <p className="eyebrow"><span />{eyebrow}</p>
      <h2>{title}</h2>
      {body && <p className="section-intro">{body}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, body, meta }: { eyebrow: string; title: string; body: string; meta?: string }) {
  return (
    <section className="page-hero dark-grid-surface">
      <div className="page-hero__glow" aria-hidden="true" />
      <div className="shell page-hero__inner">
        <Reveal>
          <p className="eyebrow"><span />{eyebrow}</p>
          <h1>{title}</h1>
          <p>{body}</p>
          {meta && <div className="page-hero__meta">{meta}</div>}
        </Reveal>
      </div>
    </section>
  );
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="text-link" to={to}>
      {children}<ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
}
