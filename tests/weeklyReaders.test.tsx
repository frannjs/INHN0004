// @vitest-environment happy-dom
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { CHAPTERS } from '../src/data/syllabus';
import { COURSE_LABS } from '../src/data/courseComponents';
import { getWeeklyReaderContent } from '../src/data/courseContent';
import { PRACTICE_CHECKPOINTS } from '../src/data/practiceCheckpoints';
import { PRACTICE_WEEK_REVIEW } from '../src/data/practiceProvenance';
import { WEEKLY_READERS } from '../src/data/weeklyReaders';
import { WeeklyReaderPage } from '../src/chapters/WeeklyReaderPage';
import { parseCourseLink, splitCourseInline, type TextBlock } from '../src/lib/courseText';
import { App } from '../src/App';

vi.mock('../src/components/notes/ReaderNotes', () => ({ ReaderNotes: () => null }));
vi.mock('../src/lib/githubStars', async (importOriginal) => ({
  ...await importOriginal<typeof import('../src/lib/githubStars')>(),
  fetchGitHubStarCount: () => Promise.resolve(0),
}));

beforeEach(() => {
  window.history.replaceState(null, '', '/');
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function collectBlocks(blocks: TextBlock[]): TextBlock[] {
  const all: TextBlock[] = [];
  for (const block of blocks) {
    all.push(block);
    if (block.kind === 'practice') {
      all.push(...collectBlocks(block.prompt));
      if (block.hint) all.push(...collectBlocks(block.hint));
      all.push(...collectBlocks(block.answer));
    } else if (block.kind === 'outline') {
      all.push(...collectBlocks(block.body));
    } else if (block.kind === 'manim') {
      all.push(...collectBlocks(block.caption));
    }
  }
  return all;
}

test('all 14 weekly readers match sheet order, provisional markers, assets, and internal links', () => {
  expect(WEEKLY_READERS).toHaveLength(PRACTICE_CHECKPOINTS.length);
  expect(WEEKLY_READERS.map((w) => w.week)).toEqual(PRACTICE_CHECKPOINTS.map((p) => p.week));
  expect(WEEKLY_READERS.map((w) => w.sheet)).toEqual(PRACTICE_CHECKPOINTS.map((p) => p.sheet));

  const validPages = new Map<string, Set<string>>([
    ['overview', new Set()],
    ['symbols', new Set()],
    ['exams', new Set()],
  ]);
  for (const ch of CHAPTERS) validPages.set(ch.id, new Set(ch.sections.map((s) => s.id)));
  for (const wk of WEEKLY_READERS) validPages.set(wk.id, new Set(wk.sections.map((s) => s.id)));

  for (const reader of WEEKLY_READERS) {
    const checkpoint = PRACTICE_CHECKPOINTS.find((p) => p.sheet === reader.sheet)!;
    const review = PRACTICE_WEEK_REVIEW.find((r) => r.sheet === reader.sheet)!;

    // Older 2025/26 sheets are marked provisional; 2026/27 sheets are not
    expect(Boolean(reader.provisional)).toBe(checkpoint.sourceYear === 2025);
    expect(review.homework.length).toBeGreaterThan(0);

    // Stay concise enough for a 60-90 minute session (<= 2h cap) without compressing explanations
    const raw = readFileSync(`src/chapters/weeks/${reader.id}.md`, 'utf8');
    const wordCount = raw.trim().split(/\s+/).length;
    expect(wordCount, `${reader.id} word count`).toBeGreaterThan(700);
    expect(wordCount, `${reader.id} word count`).toBeLessThan(2800);
    expect(raw, `${reader.id} must not leak raw PDF page citations`).not.toMatch(/PDF\s+pp?\./i);
    expect(raw, `${reader.id} must stay within the closed course universe`).not.toMatch(/Hammack/i);

    const content = getWeeklyReaderContent(reader.id, reader.week);
    expect(content).not.toBeNull();
    expect(content!.sections.length).toBeGreaterThanOrEqual(3);

    const allBlocks = collectBlocks([
      ...content!.introduction,
      ...content!.sections.flatMap((section) => section.blocks),
    ]);

    for (const block of allBlocks) {
      if (block.kind === 'manim') {
        expect(existsSync(`public/animations/${block.file}`), `${reader.id}: ${block.file}`).toBe(true);
        expect(existsSync(`public/animations/${block.file.replace(/\.mp4$/, '.webp')}`), `${reader.id}: ${block.file}`).toBe(true);
      }
      if (block.kind === 'lab') {
        expect(block.name in COURSE_LABS, `${reader.id}: unknown lab ${block.name}`).toBe(true);
      }
      const texts = block.kind === 'paragraph' || block.kind === 'quote' || block.kind === 'heading'
        ? [block.text]
        : block.kind === 'list'
          ? block.items
          : block.kind === 'table'
            ? block.rows.flat()
            : [];
      for (const text of texts) {
        for (const token of splitCourseInline(text)) {
          if (!token.startsWith('[')) continue;
          const link = parseCourseLink(token);
          if (!link) continue;
          const sections = validPages.get(link.page);
          expect(sections, `${reader.id}: broken link page ${link.href}`).toBeDefined();
          if (link.section) {
            expect(sections!.has(link.section), `${reader.id}: broken link section ${link.href}`).toBe(true);
          }
        }
      }
    }

    for (const ref of reader.referenceLinks) {
      const sections = validPages.get(ref.page);
      expect(sections, `${reader.id}: broken ref page ${ref.page}`).toBeDefined();
      if (ref.section) {
        expect(sections!.has(ref.section), `${reader.id}: broken ref section ${ref.page}#${ref.section}`).toBe(true);
      }
    }

    const html = renderToStaticMarkup(<WeeklyReaderPage reader={reader} />);
    expect(html).not.toContain('katex-error');
    expect(html).not.toContain('Worked practice &amp; checks for Sheet');
    expect(html).not.toContain('Close practice');
    for (const section of reader.sections) {
      expect(html).toContain(`id="${section.id}"`);
    }
    if (reader.provisional) {
      expect(html).toContain('Provisional · 2025/26 sheet');
    }
  }
});

test('weekly reader is default on the course overview and links smoothly to Sheet 5 and reference chapters', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Weekly Lecture Readers' })).toBeTruthy();

  // Navigate to Week 5 from the default overview list
  fireEvent.click(screen.getByRole('button', { name: /Week 5 · Sheet 5/i }));
  expect(screen.getByRole('heading', { name: /Functions, Finite & Infinite Orders/i })).toBeTruthy();
  expect(window.location.search).toBe('?page=week05');
  expect(screen.getByText(/Next action · Open Sheet 5/i)).toBeTruthy();

  // Jump from Week 5 to detailed Chapter 5 lookup via reference pill
  fireEvent.click(screen.getByRole('link', { name: '§5.5 Bounds & lattices' }));
  expect(window.location.search).toBe('?page=ch05');
  expect(window.location.hash).toBe('#sec-5-5');
  expect(screen.getByRole('heading', { name: 'Equivalence Relations, Partial Orders, and Hasse Diagrams' })).toBeTruthy();

  // Jump back from Chapter 5 reference to Week 5 short reader via bridge
  fireEvent.click(screen.getByRole('link', { name: /Week 5 · Sheet 5/ }));
  expect(window.location.search).toBe('?page=week05');
});

test('Chapter 4 integrates with Weeks 3 and 4 readers and mounts its interactive labs cleanly', () => {
  window.history.replaceState(null, '', '/?page=week04');
  render(<App />);
  expect(screen.getByRole('heading', { name: /Endorelation Properties, Closure Growth, Myhill–Nerode/i })).toBeTruthy();

  // Jump to Chapter 4 reference and verify both weekly bridges appear
  fireEvent.click(screen.getByRole('link', { name: '§4.5 Properties of endorelations' }));
  expect(window.location.search).toBe('?page=ch04');
  expect(screen.getByRole('link', { name: /Week 3 · Sheet 3/ })).toBeTruthy();
  expect(screen.getByRole('link', { name: /Week 4 · Sheet 4/ })).toBeTruthy();
});

test('lexicographic Hasse cover contradiction in Ch 5 and Sheet 5 stays fixed', () => {
  const ch05 = readFileSync('src/chapters/content/ch05.md', 'utf8');
  const sheet05 = readFileSync('src/chapters/practice/sheet05.md', 'utf8');
  expect(ch05).not.toContain('leaving only the prefix covers $(u,ua)$ and $(u,ub)$');
  expect(ch05).toContain('H_{\\le_{\\mathrm{lex}}}=\\{(u,ua)\\mid u\\in\\{a,b\\}^*\\}');
  expect(sheet05).not.toContain('so $b<_{\\mathrm{lex}}ba$ fails because');
  expect(sheet05).toContain('still satisfy $b<_{\\mathrm{lex}}ba$');
});

test('forensic audit math, notation, and KV-map fixes stay enforced across weeks, chapters, and sheets', () => {
  const week02 = readFileSync('src/chapters/weeks/week02.md', 'utf8');
  const week09 = readFileSync('src/chapters/weeks/week09.md', 'utf8');
  const week10 = readFileSync('src/chapters/weeks/week10.md', 'utf8');
  const week11 = readFileSync('src/chapters/weeks/week11.md', 'utf8');
  const week13 = readFileSync('src/chapters/weeks/week13.md', 'utf8');
  const ch04 = readFileSync('src/chapters/Chapter4Relations.tsx', 'utf8');
  const ch13 = readFileSync('src/chapters/content/ch13.md', 'utf8');
  const sheet08 = readFileSync('src/chapters/practice/sheet08.md', 'utf8');
  const sheet11 = readFileSync('src/chapters/practice/sheet11.md', 'utf8');
  const sheet12 = readFileSync('src/chapters/practice/sheet12.md', 'utf8');

  // Week 2: no nonexistent intersection-over-union precedence rule
  expect(week02).not.toContain('intersection binds tighter than union');
  // Week 9: Eulerian cycles visit all vertices (no "ignoring isolated vertices" exception)
  expect(week09.toLowerCase()).not.toContain('ignoring isolated vertices');
  // Week 10: official two-pass EEA table (without spoiling Sheet 10's (17, 24) exercise)
  expect(week10).toMatch(/\\lfloor\s*b\s*\/\s*a\s*\\rfloor/);
  expect(week10).not.toContain('ch12_eea_bezout.mp4');
  // Ch 13: exact square-root counts for 2^a and Gauss's 4p failure case
  expect(ch13).toContain('4p');
  expect(ch13).toContain('2^{r+2}');
  // Week 11: stays lecture-first without spoiling Sheet 11's square-root table or S_n exponent
  expect(week11).not.toContain('2^{r+2}');
  expect(week11).not.toContain('\\lambda_{S_n}');
  // Week 13: DPLL uses empty clause set / empty clause, never resolution box symbol
  expect(week13).not.toContain('\\square');
  // Ch 4: no raw LaTeX string rendered outside <Tex>
  expect(ch04).not.toContain('Matrix M_R characterization');
  // Ch 12 lab: no sheet-numbered presets
  const ch12Lab = readFileSync('src/components/visuals/Ch12EeaAndModularLab.tsx', 'utf8');
  expect(ch12Lab).not.toContain('Sheet 11:');
  // Weekly readers never embed preset-spoiling labs or sheet-solving Manim clips
  const forbiddenWeeklyBlocks = [
    '::: lab ch01',
    '::: lab relation_closure',
    '::: lab relation_properties',
    '::: lab ch12',
    'ch05_infix_bounds.mp4',
    'ch06_permutation_cycles.mp4',
    'ch12_eea_bezout.mp4',
  ];
  for (const reader of WEEKLY_READERS) {
    const raw = readFileSync(`src/chapters/weeks/${reader.id}.md`, 'utf8');
    for (const forbidden of forbiddenWeeklyBlocks) {
      expect(raw, `${reader.id} must not embed ${forbidden}`).not.toContain(forbidden);
    }
    expect(raw, `${reader.id} must not mention Sheet/Homework/Tutorial in prose`).not.toMatch(/\b(Sheet\s+\d+|Homework|Tutorial)\b/i);
  }
  // Sheet 8 & Sheet 11 & Sheet 12 fixes
  expect(sheet08).not.toContain('connected component of size $7$ plus $v_1$');
  expect(sheet11).not.toContain('\\lambda(\\mathbb Z_{24}^*)');
  expect(sheet12).not.toContain('| 00 | 01 | 11 | 10 |');
  expect(sheet12).toContain('| 00 | 10 | 11 | 01 |');
});
