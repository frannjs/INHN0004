import React, { useEffect, useState } from 'react';
import { COURSE_CONFIG } from '../data/course';
import {
  BOOK_PARTS,
  CHAPTERS,
  GLOBAL_SYMBOL_DICTIONARY,
  formatSyllabusHeading,
  formatSymbolDictionaryLead,
  matchesBookPart,
  type ChapterMeta,
} from '../data/syllabus';
import { PRACTICE_CHECKPOINTS } from '../data/practiceCheckpoints';
import { getActiveWeeklyReaders } from '../data/weeklyReaders';
import { Tex } from '../components/math/Tex';
import { CourseInline } from '../components/chapter/CourseText';
import { EXAM_FILES, EXAM_ZIP, getAllExamAssetFiles, getExamGroups } from '../data/pastExams';
import { matchesNotation } from '../data/notationSearch';
import { ChapterReadingPoints } from '../components/PracticeCheckpoint';
import { loadExamDownloadUrls } from '../lib/examAccess';
import { loadExamReviews, setExamReviewed } from '../lib/examReviews';

interface OverviewProps {
  onSelectChapter: (id: string, sectionId?: string) => void;
  resumeReading?: { href: string; onClick: React.MouseEventHandler<HTMLAnchorElement> };
}

function SyllabusChapterList({
  chapters,
  onSelectChapter,
}: {
  chapters: readonly ChapterMeta[];
  onSelectChapter: (id: string, sectionId?: string) => void;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {chapters.map((ch) => (
        <React.Fragment key={ch.id}>
          <button type="button" className="syllabus-chapter" onClick={() => onSelectChapter(ch.id)}>
            <span className="syllabus-chapter-title">
              <span className="syllabus-chapter-number">{ch.number}</span>{' '}
              {ch.title}
            </span>
            <span className="syllabus-chapter-summary"><CourseInline text={ch.summary} /></span>
          </button>
          <ChapterReadingPoints chapter={ch} onSelect={onSelectChapter} />
        </React.Fragment>
      ))}
    </div>
  );
}

export const CourseOverviewPage: React.FC<OverviewProps> = ({ onSelectChapter, resumeReading }) => {
  const { preface } = COURSE_CONFIG;
  const weeklyReaders = getActiveWeeklyReaders(CHAPTERS);
  const knownParts = new Set(BOOK_PARTS.map((entry) => entry.part));
  const ungroupedChapters = BOOK_PARTS.length > 0
    ? CHAPTERS.filter((chapter) => !chapter.part || !knownParts.has(chapter.part))
    : CHAPTERS;

  return (
    <article className="chapter-article">
      <div className="chapter-running-head">
        <span>{preface.runningHeadLeft}</span>
        <span>{preface.runningHeadRight}</span>
      </div>

      <div className="chapter-number">{preface.eyebrow}</div>
      <h1 className="chapter-title">{COURSE_CONFIG.title}</h1>

      <p className="chapter-lead"><CourseInline text={preface.lead} /></p>

      {resumeReading && (
        <a className="chapter-resume ctrl-btn" href={resumeReading.href} onClick={resumeReading.onClick}>
          Resume reading <span aria-hidden="true">→</span>
        </a>
      )}

      {preface.paragraphs.map((paragraph, index) => (
        <p key={index}><CourseInline text={paragraph} /></p>
      ))}

      {preface.studyGuide && (
        <div className="math-block plain">
          <div className="math-block-header">
            <span className="math-block-label">{preface.studyGuide.label}</span>
          </div>
          {preface.studyGuide.paragraphs.map((paragraph, index) => (
            <p key={index}><CourseInline text={paragraph} /></p>
          ))}
        </div>
      )}

      {weeklyReaders.length > 0 && (
        <section className="section-block" style={{ marginTop: 44 }}>
          <h2 className="section-heading">
            <span>Weekly Lecture Readers</span>
          </h2>
          <p className="practice-sequence-note">
            Read one weekly chapter before opening its exercise sheet. Weeks marked provisional follow the 2025/26 sheet until the current sheet is published.
          </p>
          <div className="weekly-list">
            {weeklyReaders.map((wk) => (
              <button
                key={wk.id}
                type="button"
                className="syllabus-chapter weekly-card"
                onClick={() => onSelectChapter(wk.id)}
              >
                <span className="weekly-card-top">
                  <span className="syllabus-chapter-title">
                    <span className="syllabus-chapter-number">{wk.number}</span>{' '}
                    {wk.title}
                  </span>
                  <span className="weekly-card-meta">
                    {wk.provisional && <span className="week-provisional-tag">Provisional · 2025/26</span>}
                  </span>
                </span>
                <span className="syllabus-chapter-summary"><CourseInline text={wk.summary} /></span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="section-block" style={{ marginTop: 44 }}>
        <h2 className="section-heading">
          <span>{formatSyllabusHeading(BOOK_PARTS)}</span>
        </h2>
        {PRACTICE_CHECKPOINTS.length > 0 && preface.practiceSequenceNote && (
          <p className="practice-sequence-note">
            <CourseInline text={preface.practiceSequenceNote} />
          </p>
        )}

        {BOOK_PARTS.map((part) => {
          const partChapters = CHAPTERS.filter((chapter) => chapter.part === part.part);
          if (!partChapters.length) return null;
          const headingId = `syllabus-part-${part.part}`;
          return (
            <section key={part.part} className="syllabus-part" aria-labelledby={headingId}>
              <h3 id={headingId} className="syllabus-part-title">{part.title}</h3>
              <p className="syllabus-part-description"><CourseInline text={part.description} /></p>
              <SyllabusChapterList chapters={partChapters} onSelectChapter={onSelectChapter} />
            </section>
          );
        })}

        {ungroupedChapters.length > 0 && (
          <div className={BOOK_PARTS.length > 0 ? 'syllabus-part' : undefined}>
            <SyllabusChapterList chapters={ungroupedChapters} onSelectChapter={onSelectChapter} />
          </div>
        )}
      </section>
    </article>
  );
};

const MixedNote: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split('$');
  return (
    <>
      {parts.map((seg, i) =>
        i % 2 === 1 ? <Tex key={i} math={seg} /> : <React.Fragment key={i}>{seg}</React.Fragment>
      )}
    </>
  );
};

export const SymbolDictionaryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const filtered = GLOBAL_SYMBOL_DICTIONARY.filter((entry) => matchesNotation(entry, query));
  const symbolConfig = COURSE_CONFIG.symbolDictionary;
  const groups = BOOK_PARTS.length > 0
    ? (() => {
        const claimed = new Set<string>();
        const partGroups = BOOK_PARTS.map((part) => {
          const entries = filtered.filter((entry) => {
            const match = matchesBookPart(entry.part, part);
            if (match) claimed.add(entry.id);
            return match;
          });
          return { key: part.part, title: part.title, entries };
        }).filter((group) => group.entries.length > 0);
        const remaining = filtered.filter((entry) => !claimed.has(entry.id));
        if (remaining.length > 0) {
          partGroups.push({ key: 'other', title: 'General Notation', entries: remaining });
        }
        return partGroups;
      })()
    : Array.from(new Set(filtered.map((entry) => entry.part))).map((partTitle) => ({
        key: partTitle || 'all',
        title: partTitle,
        entries: filtered.filter((entry) => entry.part === partTitle),
      }));

  return (
    <article className="chapter-article">
      <div className="chapter-running-head">
        <span>{COURSE_CONFIG.runningHead}</span>
        <span>{symbolConfig?.runningHeadRight ?? 'Notation Reference'}</span>
      </div>
      <div className="chapter-number">{symbolConfig?.eyebrow ?? 'Global Notation'}</div>
      <h1 className="chapter-title">{symbolConfig?.title ?? 'Symbol Dictionary'}</h1>
      <p className="chapter-lead">{formatSymbolDictionaryLead(BOOK_PARTS)}</p>

      <div className="notation-controls">
        <label className="sr-only" htmlFor="notation-search">Search the symbol dictionary</label>
        <input
          id="notation-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Find a symbol…"
        />
      </div>

      {filtered.length === 0 ? (
        <p role="status">No symbols match this search.</p>
      ) : (
        <div className="symbol-box dictionary-box">
          <table className="symbol-table">
            <caption className="sr-only">Symbols, their names, and meanings</caption>
            <thead>
              <tr>
                <th scope="col" style={{ width: '28%' }}>Symbol</th>
                <th scope="col" style={{ width: '24%' }}>Read aloud</th>
                <th scope="col">Meaning</th>
              </tr>
            </thead>
            {groups.map((group) => (
              <tbody key={group.key}>
                {group.title && (
                  <tr className="notation-part-heading">
                    <th scope="rowgroup" colSpan={3}>{group.title}</th>
                  </tr>
                )}
                {group.entries.map((entry) => (
                  <tr key={entry.id}>
                    <td className="notation-symbol"><Tex math={entry.tex} /></td>
                    <td className="symbol-read">{entry.name}</td>
                    <td className="notation-meaning"><MixedNote text={entry.meaning} /></td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      )}
    </article>
  );
};

const formatSize = (bytes: number) => bytes < 1_000_000
  ? `${Math.round(bytes / 1000)} KB`
  : `${(bytes / 1_000_000).toFixed(1)} MB`;

const SIGNED_URL_TTL_SECONDS = 3600;
const SIGNED_URL_REFRESH_MS = 45 * 60 * 1000;

export const ExamPracticePage: React.FC<{ userId?: string }> = ({ userId }) => {
  const allExamFiles = getAllExamAssetFiles(EXAM_FILES, EXAM_ZIP);
  const examGroups = getExamGroups(EXAM_FILES);
  const examConfig = COURSE_CONFIG.pastExams;
  const [reviewed, setReviewed] = useState<Set<string>>(() => new Set());
  const [saving, setSaving] = useState<Set<string>>(() => new Set());
  const [saveErrors, setSaveErrors] = useState<Set<string>>(() => new Set());
  const [loading, setLoading] = useState(Boolean(userId));
  const [loadFailed, setLoadFailed] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [downloadUrls, setDownloadUrls] = useState<Map<string, string>>(() => new Map());
  const [urlsLoading, setUrlsLoading] = useState(allExamFiles.length > 0);
  const [urlsFailed, setUrlsFailed] = useState(false);
  const [urlAttempt, setUrlAttempt] = useState(0);

  useEffect(() => {
    const filesToSign = getAllExamAssetFiles(EXAM_FILES, EXAM_ZIP);
    if (!filesToSign.length) {
      setUrlsLoading(false);
      return;
    }
    let active = true;
    const fetchUrls = () => {
      setUrlsLoading(true);
      setUrlsFailed(false);
      void loadExamDownloadUrls(filesToSign, SIGNED_URL_TTL_SECONDS)
        .then((urls) => {
          if (!active) return;
          setDownloadUrls(urls);
          if (urls.size !== filesToSign.length) setUrlsFailed(true);
        })
        .catch(() => {
          if (active) setUrlsFailed(true);
        })
        .finally(() => {
          if (active) setUrlsLoading(false);
        });
    };
    fetchUrls();
    const refreshTimer = window.setInterval(fetchUrls, SIGNED_URL_REFRESH_MS);
    return () => {
      active = false;
      window.clearInterval(refreshTimer);
    };
  }, [urlAttempt]);

  useEffect(() => {
    if (!userId) return;
    const controller = new AbortController();
    setLoading(true);
    setLoadFailed(false);
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(6000)]);
    void loadExamReviews(userId, signal)
      .then((ids) => { if (!controller.signal.aborted) setReviewed(new Set(ids)); })
      .catch(() => { if (!controller.signal.aborted) setLoadFailed(true); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [userId, loadAttempt]);

  const toggleReview = async (id: string, checked: boolean) => {
    if (!userId || loading || loadFailed || saving.has(id)) return;
    const wasReviewed = reviewed.has(id);
    const updateReview = (value: boolean) => setReviewed((current) => {
      const next = new Set(current);
      if (value) next.add(id);
      else next.delete(id);
      return next;
    });
    setSaving((current) => new Set(current).add(id));
    setSaveErrors((current) => {
      const next = new Set(current);
      next.delete(id);
      return next;
    });
    updateReview(checked);
    try {
      await setExamReviewed(userId, id, checked);
    } catch {
      updateReview(wasReviewed);
      setSaveErrors((current) => new Set(current).add(id));
    } finally {
      setSaving((current) => {
        const next = new Set(current);
        next.delete(id);
        return next;
      });
    }
  };

  return (
    <article className="chapter-article">
      <div className="chapter-running-head">
        <span>{COURSE_CONFIG.runningHead}</span>
        <span>{examConfig?.runningHeadRight ?? 'Exam Archive'}</span>
      </div>
      <div className="chapter-number">{examConfig?.eyebrow ?? 'Past Papers'}</div>
      <h1 className="chapter-title">{examConfig?.title ?? 'Past Exams'}</h1>
      <p className="chapter-lead">
        {examConfig?.lead ?? 'Print-ready exams, retakes, and short tests grouped by academic year.'}
      </p>
      {EXAM_ZIP && (
        downloadUrls.has(EXAM_ZIP.file) ? (
          <a className="exam-download archive-download" href={downloadUrls.get(EXAM_ZIP.file)} download={EXAM_ZIP.file}>
            Download all papers <span>ZIP · {formatSize(EXAM_ZIP.bytes)}</span>
          </a>
        ) : (
          <span className="exam-download archive-download exam-download-disabled" aria-disabled="true">
            {urlsLoading ? 'Preparing archive…' : 'Archive unavailable'} <span>ZIP · {formatSize(EXAM_ZIP.bytes)}</span>
          </span>
        )
      )}
      {urlsFailed && <p className="exam-review-error exam-load-error" role="status">
        Could not prepare exam downloads. <button type="button" className="ctrl-btn" onClick={() => setUrlAttempt((attempt) => attempt + 1)}>Retry</button>
      </p>}
      {loadFailed && <p className="exam-review-error exam-load-error" role="status">
        Could not load review status. <button type="button" className="ctrl-btn" onClick={() => setLoadAttempt((attempt) => attempt + 1)}>Retry</button>
      </p>}

      {examGroups.map((group) => (
        <section className="section-block exam-year" key={group} aria-label={group}>
          <h2 className="section-heading">{group}</h2>
          <ul className="exam-list">
            {EXAM_FILES.filter((exam) => exam.group === group).map((exam) => (
              <li className="exam-row" key={exam.id}>
                <div className="exam-description">
                  <h3>{exam.title}</h3>
                  <p className="exam-meta">
                    {exam.date && `${exam.date} · `}{exam.pages} pages · {formatSize(exam.bytes)}
                  </p>
                  {exam.note && <p className="exam-meta">{exam.note}</p>}
                  {saveErrors.has(exam.id) && <p className="exam-review-error" role="status">Could not save review status. Try again.</p>}
                </div>
                <div className="exam-actions">
                  {userId && <label className="exam-reviewed" title={reviewed.has(exam.id) ? 'Unmark as reviewed' : 'Mark as reviewed'}>
                    <input className="sr-only" type="checkbox" aria-label={`Reviewed · ${group} · ${exam.title}`}
                      checked={reviewed.has(exam.id)} disabled={loading || loadFailed || saving.has(exam.id)}
                      onChange={(event) => void toggleReview(exam.id, event.currentTarget.checked)} />
                    <span className="exam-review-mark" aria-hidden="true" />
                  </label>}
                  {downloadUrls.has(exam.file) ? (
                    <a className="exam-download" href={downloadUrls.get(exam.file)} download={exam.file}>
                      Download PDF<span className="sr-only"> · {group} · {exam.title}</span>
                    </a>
                  ) : (
                    <span className="exam-download exam-download-disabled" aria-disabled="true">
                      {urlsLoading ? 'Preparing…' : 'Unavailable'}<span className="sr-only"> · {group} · {exam.title}</span>
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
};
