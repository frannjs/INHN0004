import React, { useContext, useMemo } from 'react';
import { formatPartRunningHead, type ChapterMeta } from '../data/syllabus';
import { getChapterContent } from '../data/courseContent';
import { getWeeklyReadersForChapter } from '../data/weeklyReaders';
import { CourseInline, CourseNavigateContext, CourseText } from '../components/chapter/CourseText';
import { PracticeCheckpoint } from '../components/PracticeCheckpoint';

export function PublishedChapter({ chapter }: { chapter: ChapterMeta }) {
  const navigate = useContext(CourseNavigateContext);
  const content = useMemo(() => getChapterContent(chapter.id), [chapter.id]);
  const weeklyLinks = useMemo(() => getWeeklyReadersForChapter(chapter.id), [chapter.id]);
  if (!content) throw new Error(`Missing content for ${chapter.id}`);

  return (
    <article className="chapter-article course-chapter">
      <div className="chapter-running-head">
        <span>{formatPartRunningHead(chapter.part)}</span>
        <span>{chapter.number}</span>
      </div>
      <div className="chapter-number">{chapter.number} · Full Reference</div>
      <h1 className="chapter-title">{chapter.title}</h1>
      {weeklyLinks.length > 0 && (
        <div className="chapter-weekly-bridge">
          <span>Weekly reader:</span>
          {weeklyLinks.map((week) => (
            <a
              key={week.id}
              href={`?page=${week.id}`}
              className="week-ref-link"
              onClick={(event) => {
                if (!navigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                navigate(week.id);
              }}
            >
              {week.number}
            </a>
          ))}
        </div>
      )}
      <div className="course-introduction"><CourseText blocks={content.introduction} /></div>
      {content.sections.map(({ meta, blocks }) => (
        <section className="section-block" key={meta.id} id={meta.id}>
          <h2 className="section-heading"><span className="section-num">{meta.num}</span><span><CourseInline text={meta.title} /></span></h2>
          <CourseText blocks={blocks} />
          <PracticeCheckpoint chapterId={chapter.id} sectionId={meta.id} showSolutions />
        </section>
      ))}
      <PracticeCheckpoint chapterId={chapter.id} showSolutions />
    </article>
  );
}
