import { findNoteNotation } from './noteNotation';

const blocks = /^(?: {0,3}(?:#{1,6}(?:[ \t]|\r?$)|>|(?:[-+*]|\d{1,9}[.)])[ \t]+\S|`{3,}|~{3,}|(?:[-*_][ \t]*){3,}\r?$)|(?: {4}|\t)\S)/m;
const emphasis = /(?<![\\\w])(?:\*{1,3}(?=\S)[^*\r\n]+?\*{1,3}|_{1,3}(?=\S)[^_\r\n]+?_{1,3}(?!\w)|~~(?=\S)[^~\r\n]+~~)/u;
const links = /(?<!\\)(?:\[[^\[\]\r\n]+\]\([^)]+\)|<(?:https?:\/\/|mailto:)[^>]+>)|(?:^|[\s(])(?:https?:\/\/|www\.)(?=\S)/u;
const references = /^ {0,3}\[[^\]\r\n]+\]:[ \t]*\S/m;
const code = /(?<![\\`])(`+)(?!`)[^\r\n]+?\1(?!`)/u;
const table = /^[ \t]*(?:\|[ \t]*)?:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)+(?:\|[ \t]*)?\r?$/m;
const setext = /^[ \t]*\S[^\r\n]*\r?\n {0,3}(?:=+|-+)[ \t]*\r?$/m;

function maskMathExpressions(source: string): string {
  const { expressions } = findNoteNotation(source);
  if (!expressions.length) return source;
  let masked = '';
  let cursor = 0;
  for (const expr of expressions) {
    masked += source.slice(cursor, expr.start);
    // Replace math spans with neutral alphanumeric placeholders of matching line structure so
    // subscripts (`$[5]_{f}$ ... $[1]_{f}$`), closures (`$R^*$, $S^*$`), and display equations
    // never falsely trigger Markdown emphasis/link/block heuristics, while `*Take E*` still matches.
    const raw = source.slice(expr.start, expr.end);
    masked += raw.replace(/[^\r\n]/g, 'x');
    cursor = expr.end;
  }
  masked += source.slice(cursor);
  return masked;
}

export function hasNoteMarkdown(source: string) {
  if (code.test(source)) return true;
  const masked = maskMathExpressions(source);
  return blocks.test(masked) || emphasis.test(masked) || links.test(masked) || references.test(masked)
    || table.test(masked) || setext.test(masked);
}
