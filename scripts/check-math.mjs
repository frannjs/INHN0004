import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import ts from 'typescript';
import katex from 'katex';

// Validate static JSX math literals, Markdown blocks, course metadata, and Symbol Dictionary entries.
let checked = 0;
const failures = [];

function check(math, location) {
  checked++;
  try {
    assert(!/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffd]/u.test(math), 'Damaged string escape or character');
    katex.renderToString(math, { throwOnError: true, strict: 'error' });
  } catch (error) {
    failures.push(`${location}: ${math}\n  ${error.message}`);
  }
}

async function importTsDataModule(path) {
  const transpiled = ts.transpileModule(readFileSync(path, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.ESNext },
  }).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(transpiled).toString('base64')}`);
}

const { parseCourseText, parseCourseLink, splitCourseInline, chapterSections, weeklySections } = await importTsDataModule('src/lib/courseText.ts');

const internalLinks = [];

function checkInline(text, path) {
  splitCourseInline(text).forEach((token, index) => {
    if (index % 2 === 0) {
      if (/(?<!\\)\$/.test(token)) failures.push(`${path}: unclosed inline math in ${text}`);
    } else if (token.startsWith('$')) check(token.slice(1, -1), path);
    else if (token.startsWith('[')) {
      const link = parseCourseLink(token);
      if (link) {
        internalLinks.push({ ...link, from: path });
        checkInline(link.label, path);
      }
    } else if (token.startsWith('*')) {
      const width = token.startsWith('**') ? 2 : 1;
      checkInline(token.slice(width, -width), path);
    }
  });
}

function checkBlocks(blocks, path) {
  for (const block of blocks) {
    switch (block.kind) {
      case 'math': check(block.text, path); break;
      case 'paragraph': case 'heading': case 'quote': checkInline(block.text, path); break;
      case 'list': block.items.forEach((text) => checkInline(text, path)); break;
      case 'table':
        if (block.rows.some((row) => row.length !== block.rows[0].length)) {
          failures.push(`${path}: uneven column counts in table ${block.rows[0].join(' | ')}`);
        }
        block.rows.flat().forEach((text) => checkInline(text, path));
        break;
      case 'practice':
        checkInline(block.title, path);
        checkBlocks(block.prompt, path);
        if (block.hint) checkBlocks(block.hint, path);
        checkBlocks(block.answer, path);
        break;
      case 'outline':
        checkInline(block.title, path);
        checkBlocks(block.body, path);
        break;
      case 'manim': checkBlocks(block.caption, path); break;
    }
  }
}

if (existsSync('src/chapters')) {
  for (const file of readdirSync('src/chapters', { recursive: true }).filter((name) => name.endsWith('.md'))) {
    const path = `src/chapters/${file}`;
    try { checkBlocks(parseCourseText(readFileSync(path, 'utf8')), path); }
    catch (error) { failures.push(`${path}: ${error.message}`); }
  }
}

const { COURSE_CONFIG: courseConfig } = await importTsDataModule('src/data/course.ts');
for (const text of [
  courseConfig.preface.lead,
  ...courseConfig.preface.paragraphs,
  ...(courseConfig.preface.studyGuide?.paragraphs ?? []),
  ...(courseConfig.preface.practiceSequenceNote ? [courseConfig.preface.practiceSequenceNote] : []),
]) {
  checkInline(text, 'src/data/course.ts');
}

const syllabusPath = 'src/data/syllabus.ts';
const syllabusSource = ts.createSourceFile(
  syllabusPath,
  readFileSync(syllabusPath, 'utf8'),
  ts.ScriptTarget.Latest,
  true,
  ts.ScriptKind.TS,
);
const syllabusPartIds = [];
const validPageSections = new Map([
  ['overview', new Set()],
  ['symbols', new Set()],
  ['exams', new Set()],
]);
function visitSyllabus(node) {
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer) {
    if (node.name.text === 'BOOK_PARTS' && ts.isArrayLiteralExpression(node.initializer)) {
      for (const element of node.initializer.elements) {
        if (!ts.isObjectLiteralExpression(element)) continue;
        for (const prop of element.properties) {
          if (!ts.isPropertyAssignment(prop) || !ts.isIdentifier(prop.name)) continue;
          if (prop.name.text === 'part' && ts.isStringLiteralLike(prop.initializer)) {
            syllabusPartIds.push(prop.initializer.text);
          } else if (['title', 'description'].includes(prop.name.text) && ts.isStringLiteralLike(prop.initializer)) {
            checkInline(prop.initializer.text, syllabusPath);
          }
        }
      }
      return;
    }
    if (node.name.text === 'chapterPlan' && ts.isArrayLiteralExpression(node.initializer)) {
      const checkObjectFields = (obj, chapterSectionsSet) => {
        let chapterId;
        for (const prop of obj.properties) {
          if (!ts.isPropertyAssignment(prop) || !ts.isIdentifier(prop.name)) continue;
          if (prop.name.text === 'id' && ts.isStringLiteralLike(prop.initializer)) {
            chapterId = prop.initializer.text;
            if (!chapterSectionsSet && !validPageSections.has(chapterId)) {
              validPageSections.set(chapterId, new Set());
            } else if (chapterSectionsSet) {
              chapterSectionsSet.add(chapterId);
            }
          } else if (['title', 'summary'].includes(prop.name.text) && ts.isStringLiteralLike(prop.initializer)) {
            checkInline(prop.initializer.text, syllabusPath);
          } else if (prop.name.text === 'sections' && ts.isArrayLiteralExpression(prop.initializer)) {
            const set = chapterId ? validPageSections.get(chapterId) : chapterSectionsSet;
            for (const sec of prop.initializer.elements) {
              if (ts.isObjectLiteralExpression(sec)) checkObjectFields(sec, set);
            }
          }
        }
      };
      for (const element of node.initializer.elements) {
        if (ts.isObjectLiteralExpression(element)) checkObjectFields(element, null);
      }
      return;
    }
  }
  ts.forEachChild(node, visitSyllabus);
}
visitSyllabus(syllabusSource);

if (existsSync('src/chapters/content')) {
  for (const file of readdirSync('src/chapters/content').filter((name) => name.endsWith('.md'))) {
    const id = file.replace(/\.md$/, '');
    const sections = validPageSections.get(id) ?? new Set();
    for (const sec of chapterSections(readFileSync(`src/chapters/content/${file}`, 'utf8'))) {
      sections.add(sec.id);
    }
    validPageSections.set(id, sections);
  }
}

if (existsSync('src/chapters/weeks')) {
  for (const file of readdirSync('src/chapters/weeks').filter((name) => name.endsWith('.md'))) {
    const id = file.replace(/\.md$/, '');
    const weekMatch = id.match(/^week(\d+)$/);
    const sections = validPageSections.get(id) ?? new Set();
    if (weekMatch) {
      for (const sec of weeklySections(readFileSync(`src/chapters/weeks/${file}`, 'utf8'), Number(weekMatch[1]))) {
        sections.add(sec.id);
      }
    }
    validPageSections.set(id, sections);
  }
}

if (existsSync('src/data/weeklyReaders.ts')) {
  const weeklyPath = 'src/data/weeklyReaders.ts';
  const weeklySource = ts.createSourceFile(weeklyPath, readFileSync(weeklyPath, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  function visitWeekly(node) {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === 'weeklyReaderPlan' && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
      for (const element of node.initializer.elements) {
        if (!ts.isObjectLiteralExpression(element)) continue;
        for (const prop of element.properties) {
          if (!ts.isPropertyAssignment(prop) || !ts.isIdentifier(prop.name)) continue;
          if (['title', 'summary'].includes(prop.name.text) && ts.isStringLiteralLike(prop.initializer)) {
            checkInline(prop.initializer.text, weeklyPath);
          } else if (prop.name.text === 'referenceLinks' && ts.isArrayLiteralExpression(prop.initializer)) {
            for (const linkObj of prop.initializer.elements) {
              if (!ts.isObjectLiteralExpression(linkObj)) continue;
              let page; let section; let label = '';
              for (const lp of linkObj.properties) {
                if (!ts.isPropertyAssignment(lp) || !ts.isIdentifier(lp.name) || !ts.isStringLiteralLike(lp.initializer)) continue;
                if (lp.name.text === 'page') page = lp.initializer.text;
                if (lp.name.text === 'section') section = lp.initializer.text;
                if (lp.name.text === 'label') label = lp.initializer.text;
              }
              if (page) internalLinks.push({ page, section, label, from: weeklyPath });
            }
          }
        }
      }
      return;
    }
    ts.forEachChild(node, visitWeekly);
  }
  visitWeekly(weeklySource);
}

for (const link of internalLinks) {
  const sections = validPageSections.get(link.page);
  if (!sections) {
    failures.push(`${link.from}: broken internal link target page "${link.page}" (${link.label})`);
  } else if (link.section && !sections.has(link.section)) {
    failures.push(`${link.from}: broken internal link target section "${link.page}#${link.section}" (${link.label})`);
  }
}

for (const file of readdirSync('src', { recursive: true }).filter((name) => name.endsWith('.tsx'))) {
  const path = `src/${file}`;
  const source = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  function visit(node) {
    if (ts.isJsxAttribute(node) && ['math', 'titleTex'].includes(node.name.text) && node.initializer) {
      let value = node.initializer;
      if (ts.isJsxExpression(value)) value = value.expression;
      const location = `${path}:${source.getLineAndCharacterOfPosition(node.getStart()).line + 1}`;
      if (value && (ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value))) {
        check(value.text, location);
      } else if (value && ts.isTaggedTemplateExpression(value) && value.tag.getText(source) === 'String.raw'
        && ts.isNoSubstitutionTemplateLiteral(value.template)) {
        check(value.template.rawText ?? value.template.text, location);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}

const { GLOBAL_SYMBOL_DICTIONARY: dictionary, NOTATION_SECTIONS: sections } = await importTsDataModule('src/data/notation.ts');
for (const entry of dictionary) {
  assert(entry.part && entry.name && entry.meaning, 'Missing dictionary field');
  check(entry.tex, entry.name);
  const segments = entry.meaning.split('$');
  assert(segments.length % 2 === 1, `Unclosed math delimiter in ${entry.name}`);
  for (let i = 1; i < segments.length; i += 2) check(segments[i], entry.name);
}

assert.equal(new Set(dictionary.map((entry) => entry.id)).size, dictionary.length, 'Duplicate notation IDs');
if (dictionary.length > 0 && syllabusPartIds.length > 0) {
  assert.equal(new Set(dictionary.map((entry) => entry.part)).size, syllabusPartIds.length, 'Missing a course part');
}
for (const section of sections) {
  assert(dictionary.some((entry) => entry.topic === section.id), `Empty notation group: ${section.title}`);
}
for (const entry of dictionary) {
  assert(sections.some((section) => section.id === entry.topic && section.part === entry.part), `Unclassified entry: ${entry.id}`);
  assert(Array.isArray(entry.aliases), `Missing search aliases: ${entry.id}`);
}

const entryFor = (id) => dictionary.find((entry) => entry.id === id || entry.covers?.includes(id));
let reviewedCount = 0;

if (existsSync('src/data/notationSources.ts')) {
  const {
    NOTATION_SOURCE_AUDIT: sourceAudit,
    AUDITED_NOTATION_IDS: auditedIds,
    NOTATION_OMISSIONS: omissions,
    NOTATION_AUDIT_CHECKS: auditChecks,
  } = await importTsDataModule('src/data/notationSources.ts');

  if (sourceAudit && auditedIds && omissions) {
    const coveredIds = dictionary.flatMap((entry) => [entry.id, ...(entry.covers ?? [])]);
    assert.equal(new Set(coveredIds).size, coveredIds.length, 'Repeated coverage mapping');
    for (const omission of omissions) assert(omission.ids.length && omission.reason, 'Unexplained notation exclusion');
    const reviewedIds = [...coveredIds, ...omissions.flatMap((omission) => omission.ids)];
    reviewedCount = reviewedIds.length;
    assert.equal(new Set(reviewedIds).size, reviewedIds.length, 'A notation variant was both retained and excluded');
    assert.deepEqual([...reviewedIds].sort(), [...auditedIds].sort(), 'Unreviewed notation change');
    assert.deepEqual(Object.keys(sourceAudit).sort(), sections.map((section) => section.id).sort(), 'Unmapped notation group');
    const hasLocalSources = existsSync('data');
    for (const section of sections) {
      const source = sourceAudit[section.id];
      const matchesPart = section.part === source.part || section.part === `Part ${source.part}`;
      assert(matchesPart, `Incorrect source part: ${section.id}`);
      for (const location of [source, ...(source.additionalSources ?? [])]) {
        assert(location.pdfPages && location.file, `Missing source reference: ${section.id}`);
        if (hasLocalSources) assert(existsSync(location.file), `Missing local source: ${section.id}`);
      }
    }
  }

  if (auditChecks) {
    for (const id of auditChecks.requiredIds ?? []) {
      assert(entryFor(id), `Missing reviewed notation: ${id}`);
    }
    for (const { name, tex } of auditChecks.exactTexByName ?? []) {
      assert.equal(dictionary.find((entry) => entry.name === name)?.tex.replace(/\s/g, ''), tex);
    }
    const { matchesNotation } = await importTsDataModule('src/data/notationSearch.ts');
    for (const [query, id] of auditChecks.searchMustMatch ?? []) {
      assert(matchesNotation(entryFor(id), query), `Cannot find ${id} using ${query}`);
    }
    for (const [query, id] of auditChecks.searchMustNotMatch ?? []) {
      assert(!matchesNotation(entryFor(id), query), `Search term ${query} must not match ${id}`);
    }
    for (const query of auditChecks.excludedGlossaryQueries ?? []) {
      assert(!dictionary.some((entry) => matchesNotation(entry, query)), `Excluded glossary term appears in symbol searches: ${query}`);
    }
  }
}

if (failures.length) {
  console.error(failures.join('\n\n'));
  process.exitCode = 1;
} else {
  console.log(`Validated ${checked} static mathematical expressions, ${dictionary.length} dictionary rows, ${reviewedCount} reviewed retain/exclude decisions, and symbol searches.`);
}
