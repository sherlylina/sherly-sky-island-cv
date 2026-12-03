import Link from 'next/link';
import type { Metadata } from 'next';
import { cv } from '@/data/cv';
import { DownloadPdfButton } from '@/components/DownloadPdfButton';

export const metadata: Metadata = { title: `${cv.name} | CV` };

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function PlainCV() {
  return (
    <main className="plain">
      <nav className="plain-nav">
        <Link href="/">&larr; Back to the sky island</Link>
        <DownloadPdfButton />
      </nav>

      <h1>{cv.name}</h1>
      <p className="lead">
        {cv.title} &middot; {cv.location}
      </p>
      <p>
        <a href={`mailto:${cv.contact.email}`}>{cv.contact.email}</a>
        &middot;{' '}
        {cv.contact.links.map((l, i) => (
          <span key={l.url}>
            {i > 0 && ' · '}
            <a href={l.url} {...ext}>
              {l.label}
            </a>
          </span>
        ))}
      </p>

      <h2>Profile</h2>
      {cv.about.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}

      <h2>Experience</h2>
      {cv.experience.map((e) => (
        <section key={e.role + e.company}>
          <h3>
            {e.role}, {e.company} <span className="muted">{e.period}</span>
          </h3>
          <p className="muted">{e.location}</p>
          {'meta' in e && e.meta ? <p className="muted">{e.meta}</p> : null}
          <ul>
            {e.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <p className="muted">{e.tags.join(' · ')}</p>
        </section>
      ))}

      <h2>Projects</h2>
      {cv.projects.map((p) => (
        <section key={p.name}>
          <h3>{p.name}</h3>
          <p>
            {p.description} <span className="muted">{p.tags.join(' · ')}</span>
          </p>
          {p.links?.map((l) => (
            <p key={l.url}>
              <a href={l.url} {...ext}>
                {l.label}
              </a>
            </p>
          ))}
        </section>
      ))}

      <h2>Education</h2>
      {cv.education.map((e) => (
        <section key={e.school}>
          <h3>
            {e.degree}, {e.school} <span className="muted">{e.period}</span>
          </h3>
          {e.notes && <p>{e.notes}</p>}
          {e.links?.map((l) => (
            <p key={l.url}>
              <a href={l.url} {...ext}>
                {l.label}
              </a>
            </p>
          ))}
        </section>
      ))}

      <h2>Courses and Certificates</h2>
      {cv.certificates.map((c) => (
        <section key={c.title + c.issuer}>
          <h3>
            {c.title}, {c.issuer} <span className="muted">{c.period}</span>
          </h3>
          <p>{c.description}</p>
          {c.links?.map((l) => (
            <p key={l.url}>
              <a href={l.url} {...ext}>
                {l.label}
              </a>
            </p>
          ))}
        </section>
      ))}

      <h2>Skills</h2>
      {cv.skills.map((g) => (
        <p key={g.group}>
          <strong>{g.group}:</strong> {g.items.map((i) => i.name).join(', ')}
        </p>
      ))}
    </main>
  );
}
