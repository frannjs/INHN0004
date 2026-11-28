// @vitest-environment happy-dom
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { chapterSections } from '../src/lib/courseText';
import { handleExamDownloads } from '../server/examDownloads';
import {
  formatPartRunningHead,
  formatPartsSpanTag,
  formatSyllabusHeading,
  formatSymbolDictionaryLead,
  formatTocChapterLabel,
} from '../src/data/syllabus';
import { getExamGroups } from '../src/data/pastExams';

afterEach(() => {
  cleanup();
  vi.resetModules();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
  window.history.replaceState(null, '', '/');
});

test('syllabus, TOC, section-ID, and exam-group helpers adapt dynamically to any course layout', () => {
  // 0-part flat course
  expect(formatPartsSpanTag([])).toBeUndefined();
  expect(formatSyllabusHeading([])).toBe('Course Syllabus');
  expect(formatSymbolDictionaryLead([])).toBe('Symbols, names, and meanings used throughout the course.');
  expect(formatPartRunningHead(undefined, [])).toBeTruthy();

  // 3-part numbered course
  const threeParts = [
    { part: '1', title: 'Part 1 · Signals', description: 'Signals', runningHead: 'Module 1 · Signals' },
    { part: '2', title: 'Part 2 · LTI Systems', description: 'Systems' },
    { part: '3', title: 'Part 3 · Transforms', description: 'Transforms' },
  ];
  expect(formatPartsSpanTag(threeParts)).toBe('1–3');
  expect(formatSyllabusHeading(threeParts)).toBe('Three-Part Syllabus');
  expect(formatSymbolDictionaryLead(threeParts)).toBe('Symbols, names, and meanings from all three parts.');
  expect(formatPartRunningHead('1', threeParts)).toBe('Module 1 · Signals');
  expect(formatPartRunningHead('2', threeParts)).toBe('Part 2');
  expect(formatPartRunningHead('Module A', threeParts)).toBe('Module A');

  // Flexible chapter labels & alphanumeric section headings
  expect(formatTocChapterLabel({ number: 'Chapter 3', title: 'Eigenvalues' })).toBe('3. Eigenvalues');
  expect(formatTocChapterLabel({ number: 'Lecture 1', title: 'Processes' })).toBe('Lecture 1 · Processes');
  expect(formatTocChapterLabel({ number: 'Appendix A', shortNumber: 'A', title: 'Norms' })).toBe('A. Norms');
  expect(chapterSections('## A.1 Matrix Calculus\nText\n## 10.2B Spectral Theorem')).toEqual([
    { id: 'sec-a-1', num: 'A.1', title: 'Matrix Calculus' },
    { id: 'sec-10-2b', num: '10.2B', title: 'Spectral Theorem' },
  ]);

  // Dynamic exam groups preserve configured order and append unlisted groups automatically
  expect(getExamGroups([
    { id: 'a', file: 'a.pdf', group: 'Spring 2026', title: 'Midterm', date: null, pages: 8, bytes: 1000 },
    { id: 'b', file: 'b.pdf', group: 'Fall 2027', title: 'Final', date: null, pages: 12, bytes: 2000 },
  ], ['Spring 2026'])).toEqual(['Spring 2026', 'Fall 2027']);
});

test('renders a flat partless course without GitHub, Symbol Dictionary, or Past Exams cleanly', async () => {
  vi.doMock('../src/data/course', () => ({
    COURSE_CONFIG: {
      id: 'in0009',
      code: 'IN0009',
      title: 'Operating Systems',
      description: 'Processes, virtual memory, concurrency, and file systems.',
      tocSubtitle: 'IN0009 · Operating Systems',
      runningHead: 'Operating Systems (IN0009)',
      storagePrefix: 'os',
      githubRepo: null,
      preface: {
        runningHeadLeft: 'Operating Systems (IN0009)',
        runningHeadRight: 'Lecture Notes',
        eyebrow: 'Course Overview',
        lead: 'How does one CPU run a hundred programs safely?',
        paragraphs: ['We trace traps, page tables, and locks on concrete kernel structures.'],
        practiceSequenceNote: 'Try each lab checkpoint after finishing the section.',
      },
      checkpoints: {
        formatLabel: ({ week, sheet }) => `Week ${week} · Lab ${sheet}`,
      },
    },
  }));
  vi.doMock('../src/data/syllabus', async () => {
    const actual = await vi.importActual<typeof import('../src/data/syllabus')>('../src/data/syllabus');
    return {
      ...actual,
      BOOK_PARTS: [],
      GLOBAL_SYMBOL_DICTIONARY: [],
      NOTATION_SECTIONS: [],
      CHAPTERS: [
        {
          id: 'lec01',
          number: 'Lecture 1',
          title: 'Processes and System Calls',
          summary: 'Address spaces, fork, execve, and kernel transitions.',
          sections: [{ id: 'sec-1-1', num: '1.1', title: 'Process Creation' }],
        },
        {
          id: 'lec02',
          number: 'Lecture 2',
          title: 'Virtual Memory',
          summary: 'Multi-level page tables and TLB shootdowns.',
          sections: [{ id: 'sec-2-1', num: '2.1', title: 'Page Tables' }],
        },
      ],
    };
  });
  vi.doMock('../src/data/courseComponents', () => ({
    CUSTOM_CHAPTERS: {
      lec01: () => <article className="chapter-article"><h1>Custom Lecture 1</h1><section id="sec-1-1" /></article>,
    },
    COURSE_LABS: {},
  }));
  vi.doMock('../src/data/practiceCheckpoints', () => ({
    PRACTICE_CHECKPOINTS: [{ sheet: 1, week: 1, chapterId: 'lec01', afterSection: 'sec-1-1' }],
    formatCheckpointLabel: ({ week, sheet }: { week: number; sheet: number }) => `Week ${week} · Lab ${sheet}`,
  }));
  vi.doMock('../src/data/pastExams', async () => {
    const actual = await vi.importActual<typeof import('../src/data/pastExams')>('../src/data/pastExams');
    return { ...actual, EXAM_FILES: [], EXAM_ZIP: null, EXAM_GROUPS: [] };
  });
  vi.doMock('../src/lib/examAccess', () => ({
    USER_ACCESS_ROLES: ['base', 'privileged', 'admin'],
    fetchUserAccessRole: vi.fn().mockResolvedValue('privileged'),
    loadExamDownloadUrls: vi.fn(),
    listExamDashboardUsers: vi.fn(),
    setExamUserAccess: vi.fn(),
  }));
  vi.doMock('../src/lib/readingPosition', async () => {
    const actual = await vi.importActual<typeof import('../src/lib/readingPosition')>('../src/lib/readingPosition');
    return {
      ...actual,
      loadReadingPosition: vi.fn().mockResolvedValue(null),
      createReadingPositionWriter: () => ({ record: vi.fn(), flush: vi.fn().mockResolvedValue(undefined) }),
    };
  });
  vi.doMock('../src/components/notes/ReaderNotes', () => ({ ReaderNotes: () => null }));

  const { App } = await import('../src/App');
  const fetchSpy = vi.fn();
  vi.stubGlobal('fetch', fetchSpy);

  render(<App userId="student-1" userEmail="student@example.edu" />);
  expect(screen.getByRole('heading', { name: 'Operating Systems' })).toBeTruthy();
  expect(document.title).toBe('Operating Systems');
  expect(screen.getByText('Course Syllabus')).toBeTruthy();
  expect(screen.getByText('IN0009 · Operating Systems')).toBeTruthy();
  expect(screen.getAllByText('Week 1 · Lab 1').length).toBeGreaterThan(0);

  // Disabled/empty features stay completely absent from navigation
  expect(screen.queryByRole('button', { name: 'Symbols' })).toBeNull();
  expect(screen.queryByRole('link', { name: /Star on GitHub/i })).toBeNull();
  await waitFor(() => expect(screen.queryByRole('button', { name: /Past Exams/i })).toBeNull());
  expect(fetchSpy).not.toHaveBeenCalled();

  // Navigate to custom TSX lecture with non-chXX ID
  fireEvent.click(screen.getByRole('button', { name: /Lecture 1 Processes and System Calls/i }));
  expect(await screen.findByRole('heading', { name: 'Custom Lecture 1' })).toBeTruthy();
  expect(document.title).toBe('Operating Systems');
});

test('exam download handler supports custom storage buckets, zipless exam catalogs, and empty catalogs safely', async () => {
  const createClient = vi.fn().mockReturnValue({
    rpc: () => ({ abortSignal: vi.fn().mockResolvedValue({ data: true }) }),
    storage: {
      from: (bucket: string) => ({
        createSignedUrls: vi.fn().mockImplementation(async (files: string[]) => ({
          data: files.map((path) => ({
            path,
            signedUrl: `https://project.example.test/storage/v1/object/sign/${bucket}/${path}?token=tok123`,
          })),
        })),
      }),
    },
  });
  vi.doMock('@supabase/supabase-js', () => ({ createClient }));
  const { handleExamDownloads: isolatedHandler } = await import('../server/examDownloads');

  // Empty catalog rejects requests with 400 rather than throwing on missing ZIP
  const emptyPost = new Request('https://la.example.edu/api/exam-downloads', {
    method: 'POST',
    headers: { Authorization: 'Bearer token.abc' },
    body: JSON.stringify({ files: ['Midterm.pdf'], expiresIn: 3600 }),
  });
  const emptyRes = await isolatedHandler(emptyPost, 'https://project.example.test', 'sb_publishable_key', {
    files: [],
    zip: null,
  });
  expect(emptyRes.status).toBe(400);

  // Zipless catalog signs PDFs in a custom course bucket
  const customFiles = [
    { id: 'ss27-midterm', file: 'SS27_Midterm.pdf', group: 'SS 2027', title: 'Midterm', date: null, pages: 10, bytes: 12000 },
  ];
  const validPost = new Request('https://la.example.edu/api/exam-downloads', {
    method: 'POST',
    headers: { Authorization: 'Bearer token.abc' },
    body: JSON.stringify({ files: ['SS27_Midterm.pdf'], expiresIn: 1800 }),
  });
  const signedRes = await isolatedHandler(validPost, 'https://project.example.test', 'sb_publishable_key', {
    bucket: 'linear_algebra_papers',
    files: customFiles,
    zip: null,
  });
  expect(signedRes.status).toBe(200);
  expect(await signedRes.json()).toEqual({
    'SS27_Midterm.pdf': '/api/exam-downloads?file=SS27_Midterm.pdf&token=tok123',
  });
});
