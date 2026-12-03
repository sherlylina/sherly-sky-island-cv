'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cv, type Link, type ModalId } from '@/data/cv';
import { buildings } from '@/game/world';
import Icon, { sectionIcon } from './Icons';
import Portrait from './Portrait';

export const SECTION_LABEL: Record<ModalId, string> = {
  about: 'About',
  education: 'Education',
  certificates: 'Courses and Certificates',
  experience: 'Work Experience',
  projects: 'Projects',
  skills: 'Skills',
  contact: 'Contact',
};

function Pips({ level }: { level: number }) {
  return (
    <span className="pips" aria-label={`${level} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <i key={n} className={n <= level ? 'on' : ''} />
      ))}
    </span>
  );
}

function LinkButtons({ links }: { links?: Link[] }) {
  if (!links?.length) return null;
  return (
    <div className="link-row">
      {links.map((l) => (
        <a
          key={l.url}
          className="link-btn"
          href={l.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {l.label} &rarr;
        </a>
      ))}
    </div>
  );
}

function Tags({ tags }: { tags?: string[] }) {
  if (!tags?.length) return null;
  return (
    <div className="tags">
      {tags.map((t) => (
        <span key={t} className="tag">
          {t}
        </span>
      ))}
    </div>
  );
}

function Content({
  id,
  onQuest,
}: {
  id: ModalId;
  onQuest: (i: number) => void;
}): ReactNode {
  switch (id) {
    case 'about':
      return (
        <>
          <div className="ab-top">
            <div className="ab-portrait">
              <Portrait size={96} />
            </div>
            <dl className="ab-rows">
              <div>
                <dt>Name</dt>
                <dd>{cv.name}</dd>
              </div>
              {cv.about.rows.map((r) => (
                <div key={r.label}>
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="ab-stats">
            {cv.about.stats.map((s) => (
              <div key={s.label} className="ab-stat">
                <b className="px">{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          {cv.about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="px ab-label">Specialties</div>
          <Tags tags={cv.about.specialties} />
        </>
      );
    case 'education':
      return (
        <>
          {cv.education.map((e) => (
            <article key={e.school} className="entry">
              <h3>{e.degree}</h3>
              <div className="period">
                {e.school} &middot; {e.period}
              </div>
              {e.notes && <p>{e.notes}</p>}
              <LinkButtons links={e.links} />
            </article>
          ))}
        </>
      );
    case 'certificates':
      return (
        <>
          {cv.certificates.map((c) => (
            <article key={c.title + c.issuer} className="entry">
              <h3>
                {c.title} <span className="at">@ {c.issuer}</span>
              </h3>
              <div className="period">{c.period}</div>
              <p>{c.description}</p>
              {c.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="shot"
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${c.image}`}
                  alt={c.imageAlt ?? c.title}
                  loading="lazy"
                />
              )}
              <LinkButtons links={c.links} />
            </article>
          ))}
        </>
      );
    case 'experience':
      return (
        <>
          {cv.experience.map((e) => (
            <article key={e.role + e.company} className="entry">
              <h3>{e.role}</h3>
              <div className="at">{e.company}</div>
              <div className="period">
                {e.period} &middot; {e.location}
              </div>
              {'meta' in e && e.meta ? <p className="meta">{e.meta}</p> : null}
              <ul>
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <Tags tags={e.tags} />
            </article>
          ))}
        </>
      );
    case 'projects':
      return <Quests onQuest={onQuest} />;
    case 'skills':
      return (
        <>
          {cv.skills.map((g) => (
            <section key={g.group} className="entry">
              <h3>{g.group}</h3>
              <ul className="stats">
                {g.items.map((i) => (
                  <li key={i.name}>
                    <span>{i.name}</span>
                    <Pips level={i.level} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </>
      );
    case 'contact':
      return (
        <>
          <p>
            Let&apos;s connect! Email me or reach out on any of the links below
            and I&apos;ll get back to you.
          </p>
          <ul className="links">
            <li>
              <a href={`mailto:${cv.contact.email}`}>
                <b>Email</b> &middot; {cv.contact.email}
              </a>
            </li>
            {cv.contact.links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer">
                  <b>{l.label}</b>
                </a>
              </li>
            ))}
          </ul>
        </>
      );
  }
}

/** Projects are shown as quests: open one to read it (and earn XP). */
function Quests({ onQuest }: { onQuest: (i: number) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="quests">
      <p className="sub">Open a quest to read about it.</p>
      {cv.projects.map((p, i) => (
        <article key={p.name} className={'quest' + (open === i ? ' open' : '')}>
          <button
            className="quest-head"
            aria-expanded={open === i}
            onClick={() => {
              setOpen(open === i ? null : i);
              if (open !== i) onQuest(i);
            }}
          >
            <span className="px quest-n">Q{i + 1}</span>
            <span className="quest-title">{p.name}</span>
            <span className="px quest-arrow">
              {open === i ? '\u25B2' : '\u25BC'}
            </span>
          </button>
          {open === i && (
            <div className="quest-body">
              {p.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="shot"
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${p.image}`}
                  alt={p.imageAlt ?? p.name}
                  loading="lazy"
                />
              )}
              <p>{p.description}</p>
              <Tags tags={p.tags} />
              <LinkButtons links={p.links} />
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

export default function Modal({
  id,
  onClose,
  onQuest,
}: {
  id: ModalId;
  onClose: () => void;
  onQuest: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
  }, []);
  const house = buildings.find((b) => b.id === id)!;

  return (
    <div className="overlay" onClick={onClose} role="presentation">
      <div
        className="frame modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${house.name}: ${SECTION_LABEL[id]}`}
        onClick={(e) => e.stopPropagation()}
      >
        <header>
          <div className="mh-title">
            <span className="mh-ico">
              <Icon name={sectionIcon(id)} size={26} />
            </span>
            <div>
              <h2 className="px">{house.name}</h2>
              <div className="mh-sub">{SECTION_LABEL[id]}</div>
            </div>
          </div>
          <button
            ref={closeRef}
            className="px icon-btn"
            onClick={onClose}
            aria-label="Close"
          >
            X
          </button>
        </header>
        <div className="modal-body">
          <Content id={id} onQuest={onQuest} />
        </div>
      </div>
    </div>
  );
}
