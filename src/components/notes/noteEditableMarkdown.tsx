import { renderToStaticMarkup } from 'react-dom/server';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';
import { findNoteNotation } from '../../lib/noteNotation';
import { lockNoteMathAtoms, prepareNoteMathFragment } from './noteEditableMath';
import {
  createNoteInlineCaret,
  editorTextWithoutCaret,
  noteInlineCaretSelector,
  preserveNoteLineBreaks,
  replaceNoteInlineRange,
} from './noteEditableSelection';
import { NoteMarkdown, type NoteMarkdownMark } from './NoteMarkdown';

interface SourceRange { start: number; end: number }

const atomSelector = '[data-note-math-source]';
let nextInlineId = 0;
const inlinePatterns = [
  { tag: 'code', pattern: /(?<![\\\x60])\x60([^\x60\r\n]+)\x60$/u },
  { tag: 'strong', pattern: /(?<![\\*])\*\*([^\s*](?:[^*\r\n]*[^\s*])?)\*\*$/u },
  { tag: 'em', pattern: /(?<![\\*])\*([^\s*](?:[^*\r\n]*[^\s*])?)\*$/u },
  { tag: 'strong', pattern: /(?<![\\_\w])__([^\s_](?:[^_\r\n]*[^\s_])?)__$/u },
  { tag: 'em', pattern: /(?<![\\_\w])_([^\s_](?:[^_\r\n]*[^\s_])?)_$/u },
  { tag: 'del', pattern: /(?<![\\~])~~([^\s~](?:[^~\r\n]*[^\s~])?)~~$/u },
];

const lineBlockSelector = 'div,p,ul,ol,blockquote,pre,table,h1,h2,h3,h4,h5,h6,hr,.note-math-block';

function isLineBoundary(node: Node | null): boolean {
  if (!node) return true;
  if (node.nodeName === 'BR') return true;
  return node instanceof Element && node.matches(lineBlockSelector);
}

function domOffsetToCleanOffset(rawText: Text, domOffset: number): number {
  let clean = 0;
  const limit = Math.min(domOffset, rawText.data.length);
  for (let i = 0; i < limit; i++) {
    if (rawText.data[i] !== '\u200b') clean++;
  }
  return clean;
}

function rawOffsetToDomOffset(rawText: Text, cleanTargetOffset: number): number {
  const data = rawText.data;
  let cleanSeen = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === '\u200b') continue;
    if (cleanSeen === cleanTargetOffset) return i;
    cleanSeen++;
  }
  return data.length;
}

/** Turn `- `, `* `, or `1. ` at the beginning of a line into a native editable list item, keeping any existing text and math on that line. */
export function startNoteBullet(editor: HTMLElement) {
  const document = editor.ownerDocument;
  const selection = document.getSelection();
  const initialAnchor = selection?.anchorNode;
  if (!selection?.isCollapsed || !(initialAnchor instanceof Text) || !editor.contains(initialAnchor)) return false;
  let text: Text = initialAnchor;
  const rawParent = text.parentElement;
  if (!rawParent || rawParent.closest('li,pre,code,a,table,th,td,' + atomSelector)) return false;

  // Convert any existing raw \n breaks in plain text nodes to <br> before switching the editor into Markdown mode.
  if (!editor.classList.contains('note-markdown')) {
    preserveNoteLineBreaks(editor);
    if (!(selection.anchorNode instanceof Text) || !editor.contains(selection.anchorNode)) return false;
    text = selection.anchorNode;
  }

  const parentAfterSplit = text.parentElement;
  if (!parentAfterSplit) return false;
  const inCaretSpan = parentAfterSplit.matches(noteInlineCaretSelector);
  const startNode: ChildNode = inCaretSpan ? parentAfterSplit : text;
  const lineContainer = startNode.parentElement;
  if (!lineContainer || (lineContainer !== editor && !lineContainer.matches('div,p,blockquote'))) return false;
  if (!isLineBoundary(startNode.previousSibling)) return false;

  const cleanText = editorTextWithoutCaret(text);
  const cleanOffset = domOffsetToCleanOffset(text, selection.anchorOffset);
  const markerPrefix = cleanText.slice(0, cleanOffset);
  const bulletMatch = /^ {0,3}([-*]|(\d+)\.)$/u.exec(markerPrefix);
  if (cleanOffset < 1 || !bulletMatch) return false;
  const isOrdered = Boolean(bulletMatch[2]);
  const listTag = isOrdered ? 'ol' : 'ul';

  // Strip the typed marker and at most one already-present space right after it so existing text has no leading gap.
  const remainder = cleanText.slice(cleanOffset).replace(/^ /, '');
  const itemContent = document.createDocumentFragment();
  if (remainder) itemContent.append(document.createTextNode(remainder));

  let cursor = startNode.nextSibling;
  while (cursor && !isLineBoundary(cursor)) {
    const next = cursor.nextSibling;
    if (cursor instanceof Element && cursor.matches(noteInlineCaretSelector)) {
      const inner = cursor.firstChild;
      const val = inner instanceof Text ? editorTextWithoutCaret(inner) : '';
      if (val) itemContent.append(document.createTextNode(val));
      cursor.remove();
    } else {
      itemContent.append(cursor);
    }
    cursor = next;
  }

  const li = document.createElement('li');
  const hadContent = Boolean(itemContent.childNodes.length);
  if (hadContent) li.append(itemContent);
  else li.append(document.createElement('br'));

  const prevBoundary = startNode.previousSibling;
  const nextBoundary = cursor;
  const createList = () => {
    const list = document.createElement(listTag);
    if (isOrdered && bulletMatch[2] !== '1') {
      list.setAttribute('start', bulletMatch[2]);
    }
    list.append(li);
    return list;
  };

  if (lineContainer !== editor && !prevBoundary && !nextBoundary) {
    const prevEl = lineContainer.previousElementSibling;
    if (prevEl?.tagName.toLowerCase() === listTag && lineContainer.previousSibling === prevEl) {
      prevEl.append(li);
      lineContainer.remove();
    } else {
      lineContainer.replaceWith(createList());
    }
  } else if (lineContainer !== editor) {
    const afterFrag = document.createDocumentFragment();
    if (nextBoundary?.nodeName === 'BR') {
      let tail = nextBoundary.nextSibling;
      nextBoundary.remove();
      while (tail) {
        const following = tail.nextSibling;
        afterFrag.append(tail);
        tail = following;
      }
    }
    startNode.remove();
    if (prevBoundary?.nodeName === 'BR') prevBoundary.remove();
    const list = createList();
    lineContainer.after(list);
    if (!lineContainer.childNodes.length) lineContainer.remove();
    if (afterFrag.childNodes.length) {
      const tailBlock = document.createElement(lineContainer.tagName.toLowerCase());
      tailBlock.append(afterFrag);
      list.after(tailBlock);
    }
  } else {
    if (prevBoundary?.nodeName === 'BR') prevBoundary.remove();
    if (nextBoundary?.nodeName === 'BR') nextBoundary.remove();
    const beforeTarget = startNode.previousSibling;
    if (beforeTarget instanceof Element && beforeTarget.tagName.toLowerCase() === listTag) {
      beforeTarget.append(li);
      startNode.remove();
    } else {
      startNode.replaceWith(createList());
    }
  }

  lockNoteMathAtoms(editor);
  li.normalize();
  if (hadContent && li.firstChild instanceof Text) {
    selection.collapse(li.firstChild, 0);
  } else {
    selection.collapse(li, 0);
  }
  return true;
}

/** Unwrap a list item cleanly back into a normal line on Backspace at offset 0 or Enter on an empty item. */
export function exitNoteListItem(editor: HTMLElement, li: HTMLElement): boolean {
  const list = li.parentElement;
  if (!list || !list.matches('ul,ol') || !editor.contains(list)) return false;
  const doc = editor.ownerDocument;
  const selection = doc.getSelection();
  if (!selection) return false;

  const block = doc.createElement('div');
  const contentNodes = Array.from(li.childNodes).filter((node) => node.nodeName !== 'BR');
  const hadContent = contentNodes.some((node) =>
    (node instanceof Text && editorTextWithoutCaret(node).length > 0) ||
    (node instanceof Element && !node.matches(noteInlineCaretSelector))
  );
  if (hadContent) {
    block.append(...contentNodes);
  } else {
    block.append(doc.createElement('br'));
  }

  const prevItems: Node[] = [];
  const nextItems: Node[] = [];
  let seenTarget = false;
  for (const child of Array.from(list.children)) {
    if (child === li) {
      seenTarget = true;
      continue;
    }
    if (!seenTarget) prevItems.push(child);
    else nextItems.push(child);
  }

  if (!prevItems.length && !nextItems.length) {
    list.replaceWith(block);
  } else if (!prevItems.length) {
    li.remove();
    list.before(block);
  } else if (!nextItems.length) {
    li.remove();
    list.after(block);
  } else {
    const tailList = doc.createElement(list.tagName.toLowerCase());
    tailList.append(...nextItems);
    li.remove();
    list.after(block, tailList);
  }

  block.normalize();
  if (hadContent && block.firstChild instanceof Text) {
    selection.collapse(block.firstChild, 0);
  } else {
    selection.collapse(block, 0);
  }
  return true;
}

/** Keep pasted prose in one item while preserving any explicit Markdown list. */
export function prepareNoteListPaste(fragment: DocumentFragment, markdown: boolean) {
  const document = fragment.ownerDocument;
  if (markdown) {
    let previousParagraph = false;
    for (const child of Array.from(fragment.childNodes)) {
      if (child instanceof Text && !child.data.trim()) { child.remove(); continue; }
      if (child instanceof HTMLParagraphElement) {
        if (previousParagraph) child.before(document.createElement('br'), document.createElement('br'));
        child.replaceWith(...child.childNodes);
        previousParagraph = true;
      } else previousParagraph = false;
    }
  }
  for (const child of Array.from(fragment.childNodes)) {
    if (!(child instanceof Text) || !/[\r\n]/u.test(child.data)) continue;
    const lines = child.data.split(/\r\n?|\n/u);
    const inline = document.createDocumentFragment();
    for (const [index, line] of lines.entries()) {
      if (index) inline.append(document.createElement('br'));
      if (line) inline.append(line);
    }
    child.replaceWith(inline);
  }
  return fragment;
}

/** Complete inline Markdown at the caret without `document.execCommand('insertHTML')` block splitting. */
export function completeNoteMarkdown(editor: HTMLElement) {
  const document = editor.ownerDocument;
  const selection = document.getSelection();
  const initialAnchor = selection?.anchorNode;
  if (!selection?.isCollapsed || !(initialAnchor instanceof Text) || !editor.contains(initialAnchor)
    || initialAnchor.parentElement?.closest('pre,code,a,' + atomSelector)) return false;
  let text: Text = initialAnchor;

  const cleanPrefix = editorTextWithoutCaret(text).slice(0, domOffsetToCleanOffset(text, selection.anchorOffset));
  const last = cleanPrefix.at(-1);
  if (last !== '*' && last !== '_' && last !== '~' && last !== '\x60') return false;
  const start = Math.max(0, cleanPrefix.length - 1024);
  for (const { tag, pattern } of inlinePatterns) {
    const match = pattern.exec(cleanPrefix.slice(start));
    if (!match) continue;

    if (!editor.classList.contains('note-markdown')) {
      preserveNoteLineBreaks(editor);
      if (!(selection.anchorNode instanceof Text) || !editor.contains(selection.anchorNode)) return false;
      text = selection.anchorNode;
    }

    const recomputedPrefix = editorTextWithoutCaret(text).slice(0, domOffsetToCleanOffset(text, selection.anchorOffset));
    const recomputedStart = Math.max(0, recomputedPrefix.length - 1024);
    const recomputedMatch = pattern.exec(recomputedPrefix.slice(recomputedStart));
    if (!recomputedMatch) return false;

    const id = String(nextInlineId++);
    const inline = document.createElement(tag);
    inline.dataset.noteInlineEditId = id;
    if (tag === 'code') inline.textContent = recomputedMatch[1];
    else inline.append(prepareNoteMathFragment(document, recomputedMatch[1]).fragment);
    const caret = createNoteInlineCaret(document, id);

    const replacement = document.createRange();
    replacement.setStart(text, rawOffsetToDomOffset(text, recomputedStart + recomputedMatch.index));
    replacement.setEnd(text, selection.anchorOffset);

    replaceNoteInlineRange(editor, replacement, [inline, caret], {
      textNode: caret.firstChild as Text,
      offset: (caret.firstChild as Text).data.length,
    });
    return true;
  }
  return false;
}

/** Project the saved source into the editor without ever interpreting pasted HTML. */
export function makeEditableMarkdown(document: Document, source: string, marks?: readonly NoteMarkdownMark[]) {
  const template = document.createElement('template');
  template.innerHTML = renderToStaticMarkup(<NoteMarkdown source={source} marks={marks} editable />);
  for (const atom of template.content.querySelectorAll(atomSelector)) {
    if (!atom.querySelector('.katex')) atom.replaceWith(document.createTextNode(atom.getAttribute('data-note-math-source') ?? ''));
  }
  return template.content;
}

export function readEditableMarkdown(editor: HTMLElement): { source: string; underlines: SourceRange[] } {
  const clone = editor.cloneNode(true) as HTMLElement;
  for (const caret of clone.querySelectorAll(noteInlineCaretSelector)) {
    const text = caret.firstChild;
    if (text instanceof Text) text.data = editorTextWithoutCaret(text);
    caret.replaceWith(...caret.childNodes);
  }
  // Normalize non-breaking spaces and strip browser caret-placeholder trailing <br>s inside non-empty blocks.
  const textWalker = clone.ownerDocument.createTreeWalker(clone, NodeFilter.SHOW_TEXT);
  while (textWalker.nextNode()) {
    const t = textWalker.currentNode as Text;
    if (t.parentElement?.closest('pre,code,' + atomSelector)) continue;
    if (t.data.includes('\u00a0') || t.data.includes('\u200b')) {
      t.data = t.data.replace(/\u200b/g, '').replace(/\u00a0/g, ' ');
    }
  }
  for (const br of Array.from(clone.querySelectorAll('br'))) {
    const parent = br.parentElement;
    if (!parent || br.nextSibling) continue;
    if (parent === clone || parent.matches('li,p,div,blockquote,h1,h2,h3,h4,h5,h6,td,th')) {
      const hasOtherContent = Array.from(parent.childNodes).some((node) =>
        node !== br && ((node instanceof Text && node.data.length > 0) || node instanceof Element)
      );
      if (hasOtherContent || parent.tagName === 'LI') br.remove();
    }
  }

  const atoms = [...clone.querySelectorAll(atomSelector)];
  const mathSource = atoms.map((atom) => {
    const raw = atom.getAttribute('data-note-math-source') ?? '';
    if (!raw.includes('|') || !atom.closest('td,th')) return raw;
    const notation = findNoteNotation(raw);
    const math = notation.expressions[0];
    // Delimit shorthand containing pipes so it cannot split a Markdown table cell.
    return !notation.explicit.length && math?.start === 0 && math.end === raw.length
      ? '\\(' + math.math + '\\)' : raw;
  });
  const occupied = new Set((clone.textContent ?? '') + mathSource.join(''));
  const replacements = new Map<string, string>();
  let nextCodePoint = 0xf0000;
  function token() {
    let character = String.fromCodePoint(nextCodePoint++);
    while (occupied.has(character)) character = String.fromCodePoint(nextCodePoint++);
    return character;
  }

  // Replace typeset glyphs and hidden MathML with the exact source before serialization.
  atoms.forEach((atom, index) => {
    const marker = token();
    replacements.set(marker, mathSource[index]);
    atom.replaceWith(clone.ownerDocument.createTextNode(marker));
  });
  for (const table of clone.querySelectorAll('table')) {
    if (!table.rows[0]?.cells.length) table.remove();
  }

  const underlineStart = token();
  const underlineEnd = token();
  const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' });
  turndown.use(gfm);
  turndown.addRule('editorInlineMarks', {
    filter: (node) => node.nodeName === 'U' || (node.nodeName === 'SPAN' && (
      /^(?:bold|[6-9]00)$/.test(node.style.fontWeight) ||
      /^(?:italic|oblique)/.test(node.style.fontStyle) ||
      (node.style.textDecorationLine || node.style.textDecoration).includes('underline')
    )),
    replacement: (body, node) => {
      const { style } = node as HTMLElement;
      if (/^(?:bold|[6-9]00)$/.test(style.fontWeight)) body = '**' + body + '**';
      if (/^(?:italic|oblique)/.test(style.fontStyle)) body = '*' + body + '*';
      if (node.nodeName === 'U' || (style.textDecorationLine || style.textDecoration).includes('underline')) {
        body = underlineStart + body + underlineEnd;
      }
      return body;
    },
  });

  let source = '';
  let underlineDepth = 0;
  let underlineOffset = 0;
  const underlines: SourceRange[] = [];
  for (const character of turndown.turndown(clone)) {
    if (character === underlineStart) {
      if (!underlineDepth) underlineOffset = source.length;
      underlineDepth++;
    } else if (character === underlineEnd) {
      underlineDepth--;
      if (!underlineDepth && source.length > underlineOffset) underlines.push({ start: underlineOffset, end: source.length });
    } else {
      source += replacements.get(character) ?? character;
    }
  }
  return { source, underlines };
}
