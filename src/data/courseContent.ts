import { chapterSections, parseCourseText, weeklySections, type TextBlock } from '../lib/courseText';
import { PRACTICE_CHECKPOINTS } from './practiceCheckpoints';

const chapters = import.meta.glob('../chapters/content/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const weeks = import.meta.glob('../chapters/weeks/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const sheets = import.meta.glob('../chapters/practice/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export function getChapterOutline(chapterId: string) {
  const source = chapters[`../chapters/content/${chapterId}.md`];
  return source ? chapterSections(source) : undefined;
}

export function getChapterContent(chapterId: string) {
  const source = chapters[`../chapters/content/${chapterId}.md`];
  if (source === undefined) return null;
  const outline = chapterSections(source);
  const introduction: TextBlock[] = [];
  const sections: { meta: (typeof outline)[number]; blocks: TextBlock[] }[] = [];
  let target = introduction;
  let sectionIndex = 0;
  for (const block of parseCourseText(source)) {
    if (block.kind === 'heading' && block.level === 2) {
      const meta = outline[sectionIndex++];
      if (!meta || block.text !== `${meta.num} ${meta.title}`) throw new Error(`Unnumbered section in ${chapterId}`);
      target = [];
      sections.push({ meta, blocks: target });
    } else target.push(block);
  }
  return { introduction, sections };
}

export function getWeeklyReaderOutline(weekId: string, week: number) {
  const source = weeks[`../chapters/weeks/${weekId}.md`];
  return source ? weeklySections(source, week) : [];
}

export function getWeeklyReaderContent(weekId: string, week: number) {
  const source = weeks[`../chapters/weeks/${weekId}.md`];
  if (source === undefined) return null;
  const outline = weeklySections(source, week);
  const introduction: TextBlock[] = [];
  const sections: { meta: (typeof outline)[number]; blocks: TextBlock[] }[] = [];
  let target = introduction;
  let sectionIndex = 0;
  for (const block of parseCourseText(source)) {
    if (block.kind === 'heading' && block.level === 2) {
      const meta = outline[sectionIndex++];
      if (!meta || block.text !== `${meta.num} ${meta.title}`) throw new Error(`Unnumbered section in ${weekId}`);
      target = [];
      sections.push({ meta, blocks: target });
    } else target.push(block);
  }
  return { introduction, sections };
}

export function getSheetSolutions(sheet: number) {
  const configured = PRACTICE_CHECKPOINTS.find((entry) => entry.sheet === sheet)?.files;
  if (configured?.length) {
    return configured
      .map((file) => sheets[`../chapters/practice/${file}`])
      .filter(Boolean)
      .flatMap(parseCourseText);
  }
  const stem = `../chapters/practice/sheet${String(sheet).padStart(2, '0')}`;
  const splitParts = Object.keys(sheets)
    .filter((key) => key.startsWith(`${stem}-`) && key.endsWith('.md'))
    .sort()
    .map((key) => sheets[key]);
  return [...splitParts, sheets[`${stem}.md`]].filter(Boolean).flatMap(parseCourseText);
}
