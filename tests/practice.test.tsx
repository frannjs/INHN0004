import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { existsSync } from 'node:fs';
import { CUSTOM_CHAPTERS } from '../src/data/courseComponents';
import {
  PRACTICE_CHECKPOINTS as checkpoints,
  formatCheckpointLabel,
} from '../src/data/practiceCheckpoints';
import {
  PRACTICE_AUDIT_CHECKS as auditChecks,
  PRACTICE_WEEK_REVIEW as review,
} from '../src/data/practiceProvenance';
import { getChapterContent, getSheetSolutions } from '../src/data/courseContent';
import { CHAPTERS } from '../src/data/syllabus';
import { PublishedChapter } from '../src/chapters/PublishedChapter';
import { CourseOverviewPage } from '../src/chapters/OverviewAndReference';
import { EXAM_FILES, EXAM_ZIP, getAllExamAssetFiles } from '../src/data/pastExams';

test('all configured weeks and sheets occur once, in order, with valid chapter and section anchors', () => {
  if (auditChecks?.expectedWeekCount !== undefined) {
    expect(checkpoints).toHaveLength(auditChecks.expectedWeekCount);
  }
  expect(checkpoints.map((p) => p.week)).toEqual(Array.from({ length: checkpoints.length }, (_, i) => i + 1));
  expect(checkpoints.map((p) => p.sheet)).toEqual(Array.from({ length: checkpoints.length }, (_, i) => i + 1));
  expect(new Set(checkpoints.map((p) => `${p.chapterId}/${p.afterSection ?? 'end'}`)).size).toBe(checkpoints.length);

  if (review.length > 0) {
    const years = Array.from(new Set(review.map((r) => r.sourceYear)));
    for (const year of years) {
      const dates = review.filter((r) => r.sourceYear === year).map((r) => r.discussionWeek);
      expect(dates).toEqual([...dates].sort());
    }
  }

  for (const p of checkpoints) {
    expect(CHAPTERS.some((chapter) => chapter.id === p.chapterId)).toBe(true);
    if (p.afterSection) {
      expect(CHAPTERS.find((chapter) => chapter.id === p.chapterId)?.sections?.some((s) => s.id === p.afterSection)).toBe(true);
    }
    if (auditChecks?.expectedEditionForSheet && p.sourceYear !== undefined) {
      const edition = auditChecks.expectedEditionForSheet(p.sheet);
      expect(p.sourceYear).toBe(edition);
      if (auditChecks.sourceSheetPath) {
        const sheetPath = auditChecks.sourceSheetPath(p.sheet, edition);
        if (sheetPath) {
          const rootDir = sheetPath.split('/').slice(0, 2).join('/');
          if (existsSync(rootDir)) expect(existsSync(sheetPath)).toBe(true);
        }
      }
    }
    if (review.length > 0) {
      const reviewEntry = review.find((r) => r.sheet === p.sheet);
      expect(reviewEntry).toBeDefined();
      if (p.sourceYear !== undefined) expect(reviewEntry?.sourceYear).toBe(p.sourceYear);
      expect(reviewEntry?.homework.length).toBeGreaterThan(0);
    }
  }
});

test('the course map renders all checkpoints and respects pinned homework placements', () => {
  for (const pinned of auditChecks?.pinnedPlacements ?? []) {
    expect(checkpoints.find((p) => p.sheet === pinned.sheet)).toMatchObject({
      chapterId: pinned.chapterId,
      ...(pinned.afterSection ? { afterSection: pinned.afterSection } : {}),
    });
  }
  for (const sheet of auditChecks?.midChapterSheets ?? []) {
    expect(checkpoints.find((p) => p.sheet === sheet)?.afterSection).toBeTruthy();
  }
  const html = renderToStaticMarkup(<CourseOverviewPage onSelectChapter={() => {}} />);
  expect((html.match(/class="sheet-checkpoint /g) ?? []).length).toBe(checkpoints.length);
  expect(html).not.toContain('after all the chapters');
});

test('custom TSX chapters mount all declared sections and place checkpoints accurately', () => {
  for (const [chapterId, CustomComponent] of Object.entries(CUSTOM_CHAPTERS)) {
    const chapter = CHAPTERS.find((entry) => entry.id === chapterId);
    expect(chapter, `Custom chapter ${chapterId} must exist in CHAPTERS`).toBeDefined();
    const html = renderToStaticMarkup(<CustomComponent />);
    expect(html).not.toContain('katex-error');
    for (const section of chapter!.sections) {
      expect(html).toContain(`id="${section.id}"`);
    }
    for (const pinned of (auditChecks?.pinnedPlacements ?? []).filter((p) => p.chapterId === chapterId)) {
      const checkpoint = checkpoints.find((p) => p.sheet === pinned.sheet)!;
      const labelAt = html.indexOf(formatCheckpointLabel(checkpoint));
      expect(labelAt).toBeGreaterThan(0);
      if (pinned.afterSection) {
        expect(labelAt).toBeGreaterThan(html.indexOf(`id="${pinned.afterSection}"`));
      }
      if (pinned.beforeSection) {
        expect(labelAt).toBeLessThan(html.indexOf(`id="${pinned.beforeSection}"`));
      }
    }
  }
});

test('published Markdown chapters render their reading sections, animations, and weekly checkpoints', () => {
  if (auditChecks?.expectedChapterCount !== undefined) {
    expect(CHAPTERS).toHaveLength(auditChecks.expectedChapterCount);
  }
  for (const chapter of CHAPTERS.filter((entry) => !(entry.id in CUSTOM_CHAPTERS))) {
    const content = getChapterContent(chapter.id);
    expect(content?.sections.length).toBeGreaterThan(0);
    const figures = content!.sections.flatMap((section) => section.blocks).filter((block) => block.kind === 'manim');
    for (const figure of figures) {
      expect(existsSync(`public/animations/${figure.file}`), figure.title).toBe(true);
      expect(existsSync(`public/animations/${figure.file.replace(/\.mp4$/, '.webp')}`), figure.title).toBe(true);
    }
    const html = renderToStaticMarkup(<PublishedChapter chapter={chapter} />);
    expect(html).not.toContain('katex-error');
    for (const section of chapter.sections) expect(html).toContain(`id="${section.id}"`);
    const expected = checkpoints.filter((p) => p.chapterId === chapter.id);
    expect((html.match(/class="sheet-checkpoint /g) ?? []).length).toBe(expected.length);
    for (const checkpoint of expected) {
      const at = html.indexOf(`${formatCheckpointLabel(checkpoint)}<`);
      expect(at).toBeGreaterThan(0);
      if (checkpoint.afterSection) {
        const start = html.indexOf(`id="${checkpoint.afterSection}"`);
        expect(at).toBeGreaterThan(start);
        const next = html.indexOf('<section ', start + 1);
        if (next !== -1) expect(at).toBeLessThan(next);
      }
    }
  }
});

test('custom chapter animations ship publicly while past-exam PDFs stay out of public/', () => {
  for (const name of auditChecks?.customChapterAnimations ?? []) {
    expect(existsSync(`public/animations/${name}.mp4`)).toBe(true);
    expect(existsSync(`public/animations/${name}.webp`)).toBe(true);
  }
  expect(existsSync('public/past_papers')).toBe(false);
  if (existsSync('data/past_papers/storage')) {
    for (const file of getAllExamAssetFiles(EXAM_FILES, EXAM_ZIP)) {
      expect(existsSync(`data/past_papers/storage/${file}`), file).toBe(true);
    }
  }
});

test('every weekly checkpoint opens self-contained practice with a worked answer', () => {
  for (const checkpoint of checkpoints) {
    const problems = getSheetSolutions(checkpoint.sheet).filter((block) => block.kind === 'practice');
    expect(problems.length, `Sheet ${checkpoint.sheet}`).toBeGreaterThan(0);
    for (const problem of problems) {
      expect(problem.prompt.length, problem.title).toBeGreaterThan(0);
      expect(problem.answer.length, problem.title).toBeGreaterThan(0);
    }
  }
});

test('configured interactive labs mount inside their chapters', () => {
  for (const check of auditChecks?.chapterTextAssertions ?? []) {
    const chapter = CHAPTERS.find((entry) => entry.id === check.chapterId)!;
    const html = renderToStaticMarkup(<PublishedChapter chapter={chapter} />);
    for (const expectedText of check.mustContain) {
      expect(html).toContain(expectedText);
    }
  }
});
