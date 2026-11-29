import React, { useContext, useMemo } from 'react';
import { COURSE_CONFIG } from '../data/course';
import { getWeeklyReaderContent } from '../data/courseContent';
import type { WeeklyReaderMeta } from '../data/weeklyReaders';
import { CourseInline, CourseNavigateContext, CourseText } from '../components/chapter/CourseText';

export function WeeklyReaderPage({ reader }: { reader: WeeklyReaderMeta }) {
  const navigate = useContext(CourseNavigateContext);
  const content = useMemo(() => getWeeklyReaderContent(reader.id, reader.week), [reader.id, reader.week]);
  if (!content) throw new Error(`Missing weekly reader content for ${reader.id}`);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, page: string, section?: string) => {
    if (!navigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(page, section);
  };

  return (
    <article className="chapter-article course-chapter weekly-reader">
      <div className="chapter-running-head">
        <span>{COURSE_CONFIG.runningHead} · Weekly Reader</span>
        <span>{reader.number}</span>
      </div>

      <div className="week-eyebrow-row">
        <span className="chapter-number">{reader.number}</span>
        {reader.provisional && (
          <span className="week-provisional-tag">Provisional · 2025/26 sheet</span>
        )}
      </div>

      <h1 className="chapter-title">{reader.title}</h1>

      <div className="course-introduction"><CourseText blocks={content.introduction} /></div>

      {content.sections.map(({ meta, blocks }) => (
        <section className="section-block" key={meta.id} id={meta.id}>
          <h2 className="section-heading">
            <span className="section-num">{meta.num}</span>
            <span><CourseInline text={meta.title} /></span>
          </h2>
          <CourseText blocks={blocks} />
        </section>
      ))}

      <section className="week-handoff" aria-label={`Next action for Sheet ${reader.sheet}`}>
        <div className="week-handoff-label">Next action · Open Sheet {reader.sheet}</div>
        <p>
          Reference:{' '}
          <a
            href="?page=symbols"
            className="course-inline-link"
            onClick={(event) => handleLinkClick(event, 'symbols')}
          >
            Symbol Dictionary
          </a>
          {reader.referenceLinks.map((ref) => {
            const href = `?page=${ref.page}${ref.section ? `#${ref.section}` : ''}`;
            return (
              <React.Fragment key={`${ref.page}-${ref.section ?? ''}-${ref.label}`}>
                {' · '}
                <a
                  href={href}
                  className="course-inline-link"
                  onClick={(event) => handleLinkClick(event, ref.page, ref.section)}
                >
                  {ref.label}
                </a>
              </React.Fragment>
            );
          })}
        </p>
      </section>
    </article>
  );
}
