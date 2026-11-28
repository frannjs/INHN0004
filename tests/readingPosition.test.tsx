// @vitest-environment happy-dom
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { COURSE_CONFIG } from '../src/data/course';
import { CUSTOM_CHAPTERS } from '../src/data/courseComponents';
import { CHAPTERS, GLOBAL_SYMBOL_DICTIONARY } from '../src/data/syllabus';

const progress = vi.hoisted(() => ({
  load: vi.fn(),
  record: vi.fn(),
  flush: vi.fn(),
}));

vi.mock('../src/lib/readingPosition', async (importOriginal) => ({
  ...await importOriginal<typeof import('../src/lib/readingPosition')>(),
  loadReadingPosition: progress.load,
  createReadingPositionWriter: () => ({ record: progress.record, flush: progress.flush }),
}));
vi.mock('../src/components/notes/ReaderNotes', () => ({ ReaderNotes: () => null }));
vi.mock('../src/lib/githubStars', async (importOriginal) => ({
  ...await importOriginal<typeof import('../src/lib/githubStars')>(),
  fetchGitHubStarCount: () => Promise.resolve(0),
}));
vi.mock('../src/chapters/PublishedChapter', () => ({
  PublishedChapter: ({ chapter }: { chapter: { id: string; sections: { id: string }[] } }) => (
    <article><h1>{chapter.id}</h1>{chapter.sections.map(({ id }) => <section key={id} id={id} />)}</article>
  ),
}));

import { App } from '../src/App';

const markdownChapters = CHAPTERS.filter((c) => !(c.id in CUSTOM_CHAPTERS) && c.sections.length >= 2);
const savedChapter = markdownChapters[0];
const otherChapter = markdownChapters[1];
const penultimateChapter = CHAPTERS[CHAPTERS.length - 2];
const finalChapter = CHAPTERS[CHAPTERS.length - 1];
const savedSectionId = savedChapter.sections[1].id;
const otherSectionId = otherChapter.sections[1].id;
const position = { page_key: savedChapter.id, section_id: savedSectionId, section_progress: 2500 };

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  vi.resetAllMocks();
  progress.load.mockResolvedValue(position);
  progress.flush.mockResolvedValue(undefined);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test('the signed-in Preface offers a link back to the saved chapter and section progress', async () => {
  window.history.replaceState({ readerPosition: { userId: 'reader', position } }, '', '/');
  const { prototype } = HTMLElement;
  vi.spyOn(prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    const index = savedChapter.sections.findIndex((s) => s.id === this.id) + 1;
    return new DOMRect(0, index * 800, 100, 100);
  });
  const scroll = vi.spyOn(window, 'scrollTo');
  render(<App userId="reader" />);
  expect(screen.getByText(COURSE_CONFIG.preface.eyebrow)).toBeTruthy();
  fireEvent.click(await screen.findByRole('link', { name: 'Resume reading' }));
  expect(await screen.findByRole('heading', { name: savedChapter.id })).toBeTruthy();
  expect(progress.load).toHaveBeenCalledWith('reader', expect.any(AbortSignal));
  const lastScroll = scroll.mock.lastCall?.[0] as ScrollToOptions | undefined;
  expect(lastScroll?.behavior).toBe('instant');
  expect(lastScroll?.top).toBeCloseTo(1800, 0);
  expect(progress.record).not.toHaveBeenCalled();
});

test('an explicit chapter link takes precedence over the stored chapter', async () => {
  window.history.replaceState(null, '', `/?page=${otherChapter.id}#${otherSectionId}`);
  const scroll = vi.spyOn(HTMLElement.prototype, 'scrollIntoView');
  render(<App userId="reader" />);
  expect(await screen.findByRole('heading', { name: otherChapter.id })).toBeTruthy();
  expect(scroll.mock.contexts).toContain(document.getElementById(otherSectionId));
  expect(progress.load).not.toHaveBeenCalled();
});

test('a new account in the same tab only offers its own reading position', async () => {
  window.history.replaceState({
    readerPosition: {
      userId: 'previous-reader',
      position: { page_key: otherChapter.id, section_id: null, section_progress: 0 },
    },
  }, '', `/?page=${otherChapter.id}`);
  render(<App userId="reader" />);
  expect(screen.getByText(COURSE_CONFIG.preface.eyebrow)).toBeTruthy();
  fireEvent.click(await screen.findByRole('link', { name: 'Resume reading' }));
  expect(await screen.findByRole('heading', { name: savedChapter.id })).toBeTruthy();
  expect(window.location.search).toBe(`?page=${savedChapter.id}`);
  expect(progress.load).toHaveBeenCalledWith('reader', expect.any(AbortSignal));
  expect(progress.record).not.toHaveBeenCalled();
});

test('a guest opens the Preface by default without notes or saved-position loading, and can sign in', () => {
  const signIn = vi.fn().mockResolvedValue(undefined);
  render(<App onSignIn={signIn} />);
  expect(screen.getByText(COURSE_CONFIG.preface.eyebrow)).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Notes' })).toBeNull();
  expect(screen.queryByRole('button', { name: 'Sign out' })).toBeNull();
  expect(progress.load).not.toHaveBeenCalled();
  if (GLOBAL_SYMBOL_DICTIONARY.length > 0) {
    fireEvent.click(screen.getByRole('button', { name: 'Symbols' }));
    expect(screen.getByRole('heading', { name: COURSE_CONFIG.symbolDictionary?.title ?? 'Symbol Dictionary' })).toBeTruthy();
  }
  fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
  expect(signIn).toHaveBeenCalledOnce();
});

test('leaving the chapter records its place and reference pages leave it alone', async () => {
  window.history.replaceState(null, '', `/?page=${savedChapter.id}`);
  let scroll = 0;
  vi.spyOn(window, 'scrollY', 'get').mockImplementation(() => scroll);
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    const index = savedChapter.sections.findIndex((s) => s.id === this.id) + 1;
    return new DOMRect(0, index * 800 - scroll, 100, 100);
  });
  render(<App userId="reader" />);
  scroll = 1800;
  fireEvent.click(screen.getByRole('button', { name: 'Syllabus' }));
  expect(progress.record).toHaveBeenLastCalledWith(position);
  expect(progress.record).toHaveBeenCalledTimes(2);
  fireEvent(window, new Event('pagehide'));
  await waitFor(() => expect(progress.flush).toHaveBeenCalledOnce());
  expect(progress.record).toHaveBeenCalledTimes(2);
});

test('the next-chapter link opens the next chapter and saves that visit', async () => {
  window.history.replaceState(null, '', `/?page=${penultimateChapter.id}`);
  render(<App userId="reader" />);
  fireEvent.click(screen.getByRole('link', { name: /^Next chapter/ }));
  expect(await screen.findByRole('heading', { name: finalChapter.id })).toBeTruthy();
  expect(window.location.search).toBe(`?page=${finalChapter.id}`);
  expect(document.activeElement).toBe(screen.getByRole('main'));
  expect(screen.queryByRole('link', { name: /^Next chapter/ })).toBeNull();
  expect(progress.record.mock.lastCall?.[0].page_key).toBe(finalChapter.id);
});
