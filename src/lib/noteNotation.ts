import { findNoteMath, type NoteMath } from './noteMath';
import { findNoteShorthand } from './noteShorthand';

const topLevelRelationPattern = /(?:=|<|>|\\(?:in|notin|ni|subseteq|nsubseteq|subsetneq|subset|supseteq|nsupseteq|supsetneq|supset|to|mapsto|implies|impliedby|iff|leftrightarrow|equiv|ne|neq|le|leq|ge|geq|approx|cong|sim|simeq|preceq|prec|succeq|succ|models|vdash|mid|nmid)\b)/u;

function hasDashBetweenRelationalTokens(source: string, overlapped: readonly { token: NoteMath }[]): boolean {
  if (overlapped.length < 2) return false;
  for (let i = 0; i + 1 < overlapped.length; i++) {
    const left = overlapped[i].token;
    const right = overlapped[i + 1].token;
    const between = source.slice(left.end, right.start);
    if (/^[ \t\u00a0]*[-−][ \t\u00a0]*$/u.test(between)
      && topLevelRelationPattern.test(left.math)
      && topLevelRelationPattern.test(right.math)) {
      return true;
    }
  }
  return false;
}

/**
 * Locate both explicit TeX (`$...$`, `\(...\)`, `$$...$$`, `\[...\]`) and shorthand math,
 * seamlessly unifying hybrid inline equations such as `$[5]_f$ = {1,5}`,
 * `\(f\bigl(f^{-1}(\{r,y\})\bigr)\) = {r}`, or `$f^{-1}$ ({r,y}) = {1,5}` into single cohesive
 * equations while keeping standalone explicit tokens in prose untouched.
 */
export function findNoteNotation(source: string) {
  const explicit = findNoteMath(source);
  if (!explicit.length) {
    const shorthand = findNoteShorthand(source);
    return { explicit, shorthand, expressions: shorthand };
  }

  const inlineCandidates: { token: NoteMath; marker: string }[] = [];
  const blockExcluded: NoteMath[] = [];
  const usedChars = new Set(source);
  const padChar = '\ue8ff';
  let nextPua = 0xe000;

  let bridged = '';
  let cursor = 0;
  for (const token of explicit) {
    const len = token.end - token.start;
    const raw = source.slice(token.start, token.end);
    const canBridge = !token.display && len >= 1 && !/[\r\n]/u.test(raw) && !usedChars.has(padChar) && nextPua <= 0xe8fe;
    bridged += source.slice(cursor, token.start);
    if (canBridge) {
      let marker = String.fromCodePoint(nextPua++);
      while (usedChars.has(marker) && nextPua <= 0xe8fe) marker = String.fromCodePoint(nextPua++);
      if (usedChars.has(marker)) {
        blockExcluded.push(token);
        bridged += raw;
      } else {
        inlineCandidates.push({ token, marker });
        bridged += marker + padChar.repeat(len - 1);
      }
    } else {
      blockExcluded.push(token);
      bridged += raw;
    }
    cursor = token.end;
  }
  bridged += source.slice(cursor);

  if (!inlineCandidates.length) {
    const shorthand = findNoteShorthand(source, explicit);
    const expressions = shorthand.length
      ? [...explicit, ...shorthand].sort((left, right) => left.start - right.start)
      : explicit;
    return { explicit, shorthand, expressions };
  }

  const rawShorthand = findNoteShorthand(bridged, blockExcluded);
  const absorbedExplicit = new Set<NoteMath>();
  const mergedFromBridge: NoteMath[] = [];

  for (const match of rawShorthand) {
    const overlapped = inlineCandidates.filter(
      ({ token }) => token.start < match.end && token.end > match.start,
    );
    if (!overlapped.length) {
      mergedFromBridge.push(match);
      continue;
    }
    // Only merge if the shorthand parser genuinely extended beyond a single explicit token.
    if (overlapped.length === 1 && match.start === overlapped[0].token.start && match.end === overlapped[0].token.end) {
      continue;
    }
    if (hasDashBetweenRelationalTokens(source, overlapped)) {
      continue;
    }
    let math = match.math;
    for (const { token, marker } of overlapped) {
      absorbedExplicit.add(token);
      math = math.replaceAll(marker, `{${token.math}}`);
    }
    mergedFromBridge.push({
      start: match.start,
      end: match.end,
      math,
      display: false,
    });
  }

  const pureShorthand = findNoteShorthand(source, explicit);
  const retainedExplicit = explicit.filter((token) => !absorbedExplicit.has(token));
  // Recover any pure shorthand segments around unmerged explicit tokens (e.g. prose dashes).
  for (const sh of pureShorthand) {
    const overlapsMerged = mergedFromBridge.some((m) => sh.start < m.end && sh.end > m.start)
      || retainedExplicit.some((e) => sh.start < e.end && sh.end > e.start);
    if (!overlapsMerged) mergedFromBridge.push(sh);
  }
  const expressions = [...retainedExplicit, ...mergedFromBridge].sort((left, right) => left.start - right.start);
  return { explicit, shorthand: pureShorthand, expressions };
}
