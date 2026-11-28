import katex from 'katex';
import type { NoteMath } from '../../lib/noteMath';
import { findNoteNotation } from '../../lib/noteNotation';
import {
  createNoteInlineCaret,
  editorTextWithoutCaret,
  noteInlineCaretSelector,
  replaceNoteInlineRange,
} from './noteEditableSelection';

const sourceAttribute = 'data-note-math-source';
export const noteMathSeparators = /^[\s,.;:!?]+$/u;
const atomSelector = '[' + sourceAttribute + ']';
const literalSelector = 'pre,code,a,' + atomSelector;
const internallyEditing = new WeakSet<HTMLElement>();

interface InlineSegment {
  node: Node;
  raw: string;
  start: number;
  end: number;
}

export function noteMathSource(element: Element) {
  return element.getAttribute(sourceAttribute);
}

function placeCaretAfterAtom(document: Document, selection: Selection, atom: Element) {
  const next = atom.nextSibling;
  if (next instanceof HTMLElement && next.matches(noteInlineCaretSelector) && next.firstChild instanceof Text) {
    selection.collapse(next.firstChild, Math.min(1, next.firstChild.data.length));
    return;
  }
  if (next instanceof Text && next.data.length > 0) {
    selection.collapse(next, 0);
    return;
  }
  const continuation = createNoteInlineCaret(document);
  atom.parentNode?.insertBefore(continuation, atom.nextSibling);
  selection.collapse(continuation.firstChild!, 1);
}

export function lockNoteMathAtoms(container: HTMLElement) {
  for (const atom of container.querySelectorAll<HTMLElement>(atomSelector)) {
    if (atom.contentEditable !== 'false') atom.contentEditable = 'false';
  }
  const document = container.ownerDocument;
  const selection = document.getSelection();
  if (!selection?.isCollapsed) return;
  const anchor = selection.anchorNode;
  const parent = anchor instanceof Element ? anchor : anchor?.parentElement;
  const atom = parent?.closest(atomSelector);
  if (atom && container.contains(atom)) placeCaretAfterAtom(document, selection, atom);
}

export function createNoteMathAtom(document: Document, raw: string, match: NoteMath) {
  const atom = document.createElement('span');
  atom.className = match.display ? 'note-editor-math-atom note-math note-math-block' : 'note-editor-math-atom note-math';
  atom.contentEditable = 'false';
  atom.setAttribute(sourceAttribute, raw);
  atom.title = raw;
  try {
    atom.innerHTML = katex.renderToString(match.math, {
      displayMode: match.display,
      output: 'htmlAndMathml',
      throwOnError: true,
      strict: false,
      trust: false,
      maxSize: 20,
    });
  } catch {
    return null;
  }
  return atom;
}

/** Build an editable fragment before inserting into the editor DOM. */
export function prepareNoteMathFragment(document: Document, source: string) {
  const fragment = document.createDocumentFragment();
  let position = 0;
  let count = 0;
  for (const match of findNoteNotation(source).expressions) {
    const atom = createNoteMathAtom(document, source.slice(match.start, match.end), match);
    if (!atom) continue;
    if (position < match.start) fragment.append(source.slice(position, match.start));
    fragment.append(atom);
    position = match.end;
    count++;
  }
  if (position < source.length) fragment.append(source.slice(position));
  return { fragment, count };
}

/** Hydrate a restored plain-mode note's inline formulas. */
export function renderNoteMathAtoms(container: HTMLElement) {
  const document = container.ownerDocument;
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  const pending: Text[] = [];
  while (walker.nextNode()) {
    const text = walker.currentNode as Text;
    if (text.length && !text.parentElement?.closest(literalSelector)) pending.push(text);
  }
  for (const text of pending) {
    const { fragment, count } = prepareNoteMathFragment(document, text.data);
    if (count) text.replaceWith(fragment);
  }
}

function pendingTexStart(source: string, offset: number, completed: NoteMath[]) {
  let start = 0;
  for (const { end } of completed) {
    if (end > offset) break;
    start = end;
  }
  const currency = /\d+(?:[.,]\d+)*(?=[ \t\u00a0]+\p{L}{2})/uy;
  for (let position = start; position < offset; position++) {
    const char = source[position];
    const next = source[position + 1];
    if (char === '\\') {
      if (next === '(' || next === '[') return position;
      position++;
    } else if (char === '$') {
      if (next === '$') return position;
      if (!next || /\s/u.test(next)) continue;
      currency.lastIndex = position + 1;
      if (!currency.test(source)) return position;
    }
  }
  return offset;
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

function domOffsetToCleanOffset(rawText: Text, domOffset: number): number {
  let clean = 0;
  const limit = Math.min(domOffset, rawText.data.length);
  for (let i = 0; i < limit; i++) {
    if (rawText.data[i] !== '\u200b') clean++;
  }
  return clean;
}

function collectPrecedingSegments(firstSibling: Node | null): { segments: InlineSegment[]; prefix: string } {
  const reversed: { node: Node; raw: string }[] = [];
  let cursor = firstSibling;
  while (cursor) {
    if (cursor instanceof Text) {
      reversed.push({ node: cursor, raw: editorTextWithoutCaret(cursor) });
    } else if (cursor instanceof HTMLElement && !cursor.classList.contains('note-math-block') && noteMathSource(cursor) !== null) {
      reversed.push({ node: cursor, raw: (noteMathSource(cursor) ?? '').replace(/\u00a0/g, ' ') });
    } else if (cursor instanceof HTMLElement && cursor.matches(noteInlineCaretSelector)) {
      const inner = cursor.firstChild;
      reversed.push({ node: cursor, raw: inner instanceof Text ? editorTextWithoutCaret(inner) : '' });
    } else {
      break;
    }
    cursor = cursor.previousSibling;
  }
  reversed.reverse();
  const segments: InlineSegment[] = [];
  let offset = 0;
  for (const item of reversed) {
    segments.push({ node: item.node, raw: item.raw, start: offset, end: offset + item.raw.length });
    offset += item.raw.length;
  }
  return { segments, prefix: segments.map((s) => s.raw).join('') };
}

/** Replace a complete expression inline without `execCommand('insertHTML')` block splitting. */
export function completeNoteMath(editor: HTMLElement, rawInput: string, atLineEnd = false) {
  if (internallyEditing.has(editor)) return false;
  const document = editor.ownerDocument;
  const selection = document.getSelection();
  const anchorNode = selection?.anchorNode;
  if (!selection?.isCollapsed || !anchorNode || !editor.contains(anchorNode)) return false;
  const anchorElement = anchorNode instanceof Element ? anchorNode : anchorNode.parentElement;
  if (!anchorElement || anchorElement.closest(literalSelector)) return false;

  const input = rawInput.replace(/\u00a0/g, ' ');
  let text: Text | null = null;
  let offset = 0;
  let precedingStart: Node | null = null;
  let caretsContainer: Element | null = null;
  if (anchorNode instanceof Text) {
    text = anchorNode;
    offset = selection.anchorOffset;
    if (anchorElement.matches(noteInlineCaretSelector)) {
      caretsContainer = anchorElement;
      precedingStart = anchorElement.previousSibling;
    } else {
      precedingStart = text.previousSibling;
    }
  } else if (anchorNode instanceof HTMLElement) {
    precedingStart = selection.anchorOffset > 0 ? anchorNode.childNodes[selection.anchorOffset - 1] ?? null : null;
  } else {
    return false;
  }

  const cleanText = text ? editorTextWithoutCaret(text) : '';
  const cleanCaretInText = text ? domOffsetToCleanOffset(text, offset) : 0;
  const rawBeforeCaret = cleanText.slice(0, cleanCaretInText);
  const rawAfterCaret = cleanText.slice(cleanCaretInText);
  const { segments, prefix } = collectPrecedingSegments(precedingStart);

  // If the user immediately types a letter/digit/+/* right after an optimistic postfix A+ or A* or (a+b)+ atom
  // (e.g. A+B, C++, or (a+b)+c), unwrap that trailing atom back into plain source so binary addition stays accurate.
  const lastSeg = segments.at(-1);
  if (input && !rawBeforeCaret && lastSeg && lastSeg.node instanceof HTMLElement && noteMathSource(lastSeg.node) !== null
    && /[*+]$/u.test(lastSeg.raw) && /^[\p{L}\p{N}({+*]$/u.test(input)) {
    const candidate = lastSeg.raw + input;
    const check = findNoteNotation(candidate).expressions;
    if (!check.some((expr) => expr.end === lastSeg.raw.length)) {
      const unwrap = document.createRange();
      unwrap.setStartBefore(lastSeg.node);
      if (caretsContainer && !rawAfterCaret) unwrap.setEndAfter(caretsContainer);
      else if (text) unwrap.setEnd(text, offset);
      else unwrap.setEndAfter(lastSeg.node);
      const plainNode = document.createTextNode(candidate);
      internallyEditing.add(editor);
      try {
        return replaceNoteInlineRange(editor, unwrap, [plainNode], { textNode: plainNode, offset: plainNode.data.length });
      } finally {
        internallyEditing.delete(editor);
      }
    }
  }

  if (input && !/[\s,.;:!?)}\]|⌋⌉⟩⟧$*+']$/u.test(input)) return false;

  const prefixLength = prefix.length;
  const source = prefix + rawBeforeCaret + input + rawAfterCaret;
  const caret = prefixLength + rawBeforeCaret.length + input.length;
  const notation = findNoteNotation(source);

  // If a sentence-initial single-letter atom (e.g. "A" after typing "A ") is followed by an English word
  // ("A set "), unwrap the stale single-letter atom back into plain prose.
  const staleSingleLetter = segments.find((seg) =>
    seg.node instanceof HTMLElement
    && noteMathSource(seg.node) !== null
    && /^[A-Z]$/.test(seg.raw)
    && !notation.expressions.some((expr) => expr.start <= seg.start && expr.end >= seg.end)
  );
  if (staleSingleLetter && staleSingleLetter.node instanceof HTMLElement) {
    const plainLetter = document.createTextNode(staleSingleLetter.raw);
    staleSingleLetter.node.replaceWith(plainLetter);
    if (text && plainLetter.parentNode === text.parentNode) {
      let mergedOffset = offset;
      let cursorNode: Node | null = text.previousSibling;
      while (cursorNode instanceof Text) {
        mergedOffset += cursorNode.data.length;
        text.data = cursorNode.data + text.data;
        const prev = cursorNode.previousSibling;
        cursorNode.remove();
        cursorNode = prev;
      }
      selection.collapse(text, mergedOffset);
    }
    if (!notation.expressions.some((expr) => expr.end > prefixLength)) return true;
  }

  // Never chop the left half of a larger equation into an atom while the user's caret is actively inside it.
  if (notation.expressions.some((expr) => expr.start < caret && expr.end > caret)) return false;
  const explicitEnd = new Set(notation.explicit.map(({ end }) => end));
  const pending = pendingTexStart(source, caret, notation.explicit);
  let match: NoteMath | undefined;
  for (const expression of notation.expressions) {
    if (expression.end <= prefixLength) continue;
    const tail = source.slice(expression.end, caret);
    const explicit = explicitEnd.has(expression.end);
    const rawExpr = source.slice(expression.start, expression.end);
    const instantPostfix = /[*+]$/u.test(rawExpr) && !tail.length;
    if (expression.end <= caret && (explicit || expression.end <= pending) && /^[\s,.;:!?)]*$/u.test(tail)
      && (atLineEnd || tail.length || explicit || /[})|⌋⌉⟩⟧]$/u.test(rawExpr) || instantPostfix)) {
      match = expression;
    }
  }
  if (!match) return false;
  // Let inline Markdown handle formulas inside a pending emphasis run.
  if (/(?<![\\\w])(?:\*{1,3}|_{1,3}|~~)(?![*_~\s])[^*_~\r\n]*$/u.test(source.slice(0, match.start))) return false;

  const raw = source.slice(match.start, match.end);
  const atom = createNoteMathAtom(document, raw, match);
  if (!atom) return false;

  const tail = source.slice(match.end, caret).replace(/\u00a0/g, ' ');
  const replacement = document.createRange();

  if (match.start >= prefixLength && text) {
    const startDomOffset = rawOffsetToDomOffset(text, match.start - prefixLength);
    if (caretsContainer && match.start === prefixLength) {
      replacement.setStartBefore(caretsContainer);
    } else {
      replacement.setStart(text, Math.min(startDomOffset, offset));
    }
  } else {
    const startSeg = segments.find((seg) => match.start < seg.end) ?? segments[0];
    if (!startSeg) return false;
    if (startSeg.node instanceof Text) {
      replacement.setStart(startSeg.node, rawOffsetToDomOffset(startSeg.node, match.start - startSeg.start));
    } else if (startSeg.node instanceof HTMLElement && startSeg.node.matches(noteInlineCaretSelector) && startSeg.node.firstChild instanceof Text) {
      if (match.start === startSeg.start) replacement.setStartBefore(startSeg.node);
      else replacement.setStart(startSeg.node.firstChild, rawOffsetToDomOffset(startSeg.node.firstChild, match.start - startSeg.start));
    } else {
      replacement.setStartBefore(startSeg.node);
    }
  }

  if (text) {
    if (caretsContainer && offset === text.data.length && !rawAfterCaret) {
      replacement.setEndAfter(caretsContainer);
    } else {
      replacement.setEnd(text, offset);
    }
  } else if (lastSeg) {
    if (lastSeg.node.nextSibling instanceof HTMLElement && lastSeg.node.nextSibling.matches(noteInlineCaretSelector)) {
      replacement.setEndAfter(lastSeg.node.nextSibling);
    } else {
      replacement.setEndAfter(lastSeg.node);
    }
  } else {
    return false;
  }

  const tailNode = tail ? document.createTextNode(tail) : null;
  const nodes: Node[] = tailNode ? [atom, tailNode] : [atom];

  internallyEditing.add(editor);
  try {
    return replaceNoteInlineRange(
      editor,
      replacement,
      nodes,
      tailNode ? { textNode: tailNode, offset: tailNode.data.length } : 'end',
    );
  } finally {
    internallyEditing.delete(editor);
  }
}

/**
 * Unwrap an adjacent math atom on Backspace so typos at the end of `2/3`, `$H_R$`, `E*`, or `a -> b`
 * edit the last character naturally instead of getting stuck on zero-width spacers or deleting whole formulas.
 */
export function backspaceNoteMathAtom(editor: HTMLElement): boolean {
  const document = editor.ownerDocument;
  const selection = document.getSelection();
  if (!selection?.isCollapsed || !selection.anchorNode || !editor.contains(selection.anchorNode)) return false;

  const anchorNode = selection.anchorNode;
  const offset = selection.anchorOffset;
  let targetAtom: HTMLElement | null = null;
  let caretWrapperToRemove: HTMLElement | null = null;

  if (anchorNode instanceof Text) {
    const parent = anchorNode.parentElement;
    const cleanBefore = domOffsetToCleanOffset(anchorNode, offset);
    if (cleanBefore > 0) return false;
    if (parent?.matches(noteInlineCaretSelector)) {
      const prev = parent.previousSibling;
      if (prev instanceof HTMLElement && noteMathSource(prev) !== null) {
        targetAtom = prev;
        caretWrapperToRemove = parent;
      }
    } else if (offset === 0) {
      const prev = anchorNode.previousSibling;
      if (prev instanceof HTMLElement && noteMathSource(prev) !== null) {
        targetAtom = prev;
      }
    }
  } else if (anchorNode instanceof HTMLElement) {
    if (anchorNode.matches(noteInlineCaretSelector)) {
      const prev = anchorNode.previousSibling;
      if (prev instanceof HTMLElement && noteMathSource(prev) !== null) {
        targetAtom = prev;
        caretWrapperToRemove = anchorNode;
      }
    } else if (offset > 0) {
      const prev = anchorNode.childNodes[offset - 1];
      if (prev instanceof HTMLElement && noteMathSource(prev) !== null) {
        targetAtom = prev;
      }
    }
  }

  if (!targetAtom) return false;
  const raw = noteMathSource(targetAtom);
  if (raw === null) return false;

  // Strip the last Unicode code point from the unwrapped math source.
  const chars = Array.from(raw);
  chars.pop();
  const shortened = chars.join('');

  const range = document.createRange();
  range.setStartBefore(targetAtom);
  if (caretWrapperToRemove) {
    const trailingInCaret = caretWrapperToRemove.firstChild instanceof Text
      ? editorTextWithoutCaret(caretWrapperToRemove.firstChild)
      : '';
    range.setEndAfter(caretWrapperToRemove);
    const combined = shortened + trailingInCaret;
    if (!combined) {
      range.deleteContents();
      return true;
    }
    const textNode = document.createTextNode(combined);
    return replaceNoteInlineRange(editor, range, [textNode], { textNode, offset: shortened.length });
  }

  range.setEndAfter(targetAtom);
  if (!shortened) {
    range.deleteContents();
    return true;
  }
  const textNode = document.createTextNode(shortened);
  return replaceNoteInlineRange(editor, range, [textNode], { textNode, offset: shortened.length });
}

/**
 * Unwrap an adjacent math atom on forward Delete (`deleteContentForward`) right before it,
 * removing its first character instead of deleting the whole formula at once.
 */
export function deleteForwardNoteMathAtom(editor: HTMLElement): boolean {
  const document = editor.ownerDocument;
  const selection = document.getSelection();
  if (!selection?.isCollapsed || !selection.anchorNode || !editor.contains(selection.anchorNode)) return false;

  const anchorNode = selection.anchorNode;
  const offset = selection.anchorOffset;
  let targetAtom: HTMLElement | null = null;

  if (anchorNode instanceof Text) {
    const cleanAfter = domOffsetToCleanOffset(anchorNode, anchorNode.data.length) - domOffsetToCleanOffset(anchorNode, offset);
    if (cleanAfter > 0) return false;
    const container: Node = anchorNode.parentElement?.matches(noteInlineCaretSelector) ? anchorNode.parentElement : anchorNode;
    const next = container.nextSibling;
    if (next instanceof HTMLElement && noteMathSource(next) !== null) {
      targetAtom = next;
    }
  } else if (anchorNode instanceof HTMLElement) {
    const next = anchorNode.childNodes[offset];
    if (next instanceof HTMLElement && noteMathSource(next) !== null) {
      targetAtom = next;
    }
  }

  if (!targetAtom) return false;
  const raw = noteMathSource(targetAtom);
  if (raw === null) return false;

  const chars = Array.from(raw);
  chars.shift();
  const shortened = chars.join('');

  const range = document.createRange();
  range.setStartBefore(targetAtom);
  const afterAtom = targetAtom.nextSibling;
  let trailing = '';
  if (afterAtom instanceof HTMLElement && afterAtom.matches(noteInlineCaretSelector)) {
    if (afterAtom.firstChild instanceof Text) trailing = editorTextWithoutCaret(afterAtom.firstChild);
    range.setEndAfter(afterAtom);
  } else {
    range.setEndAfter(targetAtom);
  }

  const combined = shortened + trailing;
  if (!combined) {
    range.deleteContents();
    return true;
  }
  const textNode = document.createTextNode(combined);
  return replaceNoteInlineRange(editor, range, [textNode], { textNode, offset: 0 });
}

/** Replace an equation with its exact source on double-click so it can be revised in place. */
export function editNoteMathAtom(editor: HTMLElement, target: Element) {
  const atom = target.closest<HTMLElement>(atomSelector);
  if (!atom || !editor.contains(atom)) return false;
  const raw = noteMathSource(atom);
  const document = editor.ownerDocument;
  const selection = document.getSelection();
  if (raw === null || !selection) return false;
  editor.focus({ preventScroll: true });

  const range = document.createRange();
  range.setStartBefore(atom);
  const next = atom.nextSibling;
  let trailing = '';
  if (next instanceof HTMLElement && next.matches(noteInlineCaretSelector)) {
    if (next.firstChild instanceof Text) trailing = editorTextWithoutCaret(next.firstChild);
    range.setEndAfter(next);
  } else {
    range.setEndAfter(atom);
  }

  const textNode = document.createTextNode(raw + trailing);
  internallyEditing.add(editor);
  try {
    return replaceNoteInlineRange(editor, range, [textNode], { textNode, offset: raw.length });
  } finally {
    internallyEditing.delete(editor);
  }
}
