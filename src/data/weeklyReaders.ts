import { getWeeklyReaderOutline } from './courseContent';
import { CHAPTERS, type ChapterMeta } from './syllabus';

export interface WeeklyReaderRefLink {
  label: string;
  page: string;
  section?: string;
}

export interface WeeklyReaderMeta {
  id: string;
  week: number;
  sheet: number;
  number: string;
  title: string;
  summary: string;
  provisional?: boolean;
  sourceChapters: string[];
  referenceLinks: WeeklyReaderRefLink[];
  sections: { id: string; num: string; title: string }[];
}

const weeklyReaderPlan: Omit<WeeklyReaderMeta, 'sections'>[] = [
  {
    id: 'week01',
    week: 1,
    sheet: 1,
    number: 'Week 1 · Sheet 1',
    title: 'Connectives, Inference, Syntax Trees, Syllogisms, and Quantifiers',
    summary: 'Conditionals, truth tables, valid inferences, syntax trees, Venn diagrams, syllogisms, and nested quantifiers.',
    sourceChapters: ['ch01'],
    referenceLinks: [
      { label: '§1.2 Truth tables & conditionals', page: 'ch01', section: 'sec-1-2' },
      { label: '§1.3 Quantifiers & witnesses', page: 'ch01', section: 'sec-1-3' },
      { label: '§1.4 Validity & inference', page: 'ch01', section: 'sec-1-4' },
      { label: '§1.5 Choosing a proof', page: 'ch01', section: 'sec-1-5' },
    ],
  },
  {
    id: 'week02',
    week: 2,
    sheet: 2,
    number: 'Week 2 · Sheet 2',
    title: 'Sets, Identities, Product Complements, Streams, and Table Relations',
    summary: 'Precedence, 3- and 4-variable KV maps, set identities, power sets, partitions, tuples, words, infinite streams, and k-ary joins.',
    sourceChapters: ['ch02', 'ch04'],
    referenceLinks: [
      { label: '§2.3 Set operations', page: 'ch02', section: 'sec-2-3' },
      { label: '§2.4 Power sets & families', page: 'ch02', section: 'sec-2-4' },
      { label: '§2.5 Tuples & product grids', page: 'ch02', section: 'sec-2-5' },
      { label: '§2.6 Words & streams', page: 'ch02', section: 'sec-2-6' },
      { label: '§4.1 k-ary relations & joins', page: 'ch04', section: 'sec-4-1' },
    ],
  },
  {
    id: 'week03',
    week: 3,
    sheet: 3,
    number: 'Week 3 · Sheet 3',
    title: 'Relation Products, Closures, Induction, Hanoi, and Counting Recurrences',
    summary: 'Relational products, closures, ordinary and strong induction, finite-set induction, Tower of Hanoi bounds, and counting recurrences.',
    sourceChapters: ['ch03', 'ch04'],
    referenceLinks: [
      { label: '§3.2–3.3 Ordinary & strong induction', page: 'ch03', section: 'sec-3-2' },
      { label: '§3.4 Tower of Hanoi', page: 'ch03', section: 'sec-3-4' },
      { label: '§4.3 Relational product', page: 'ch04', section: 'sec-4-3' },
      { label: '§4.4 Closures', page: 'ch04', section: 'sec-4-4' },
    ],
  },
  {
    id: 'week04',
    week: 4,
    sheet: 4,
    number: 'Week 4 · Sheet 4',
    title: 'Endorelation Properties, Closure Growth, Myhill–Nerode, and Congruences',
    summary: 'Endorelation axioms, closure criteria, SCC condensation, infinite closures, Myhill–Nerode classes, algebraic relation proofs, and congruences.',
    sourceChapters: ['ch04', 'ch05'],
    referenceLinks: [
      { label: '§4.5 Properties of endorelations', page: 'ch04', section: 'sec-4-5' },
      { label: '§4.6 MU invariants (optional)', page: 'ch04', section: 'sec-4-6' },
      { label: '§5.1 Equivalence classes', page: 'ch05', section: 'sec-5-1' },
      { label: '§5.2 Myhill–Nerode & quotients', page: 'ch05', section: 'sec-5-2' },
    ],
  },
  {
    id: 'week05',
    week: 5,
    sheet: 5,
    number: 'Week 5 · Sheet 5',
    title: 'Functions, Finite & Infinite Orders, Ranking, Lexicographic Order, and Cycles',
    summary: 'Functions, divisor and word Hasse diagrams, bounds and lattices, ranking, strict weak orders, lexicographic order, and permutation cycles.',
    sourceChapters: ['ch05', 'ch06'],
    referenceLinks: [
      { label: '§5.3 Partial orders & Hasse', page: 'ch05', section: 'sec-5-3' },
      { label: '§5.4 Ranking & lex covers', page: 'ch05', section: 'sec-5-4' },
      { label: '§5.5 Bounds & lattices', page: 'ch05', section: 'sec-5-5' },
      { label: '§6.1–6.3 Functions & inverses', page: 'ch06', section: 'sec-6-1' },
      { label: '§6.5 Permutations & cycles', page: 'ch06', section: 'sec-6-5' },
    ],
  },
  {
    id: 'week06',
    week: 6,
    sheet: 6,
    number: 'Week 6 · Sheet 6',
    title: 'Partitions, Countability, Cardinal Arithmetic, Inclusion–Exclusion, and Stars & Bars',
    summary: 'Counting relations and partitions, injections and binary expansions, function spaces, inclusion–exclusion, and bounded integer compositions.',
    sourceChapters: ['ch05', 'ch06', 'ch07', 'ch08'],
    referenceLinks: [
      { label: '§6.4 Output equivalence', page: 'ch06', section: 'sec-6-4' },
      { label: '§7.1–7.2 Cardinality & countability', page: 'ch07', section: 'sec-7-1' },
      { label: '§7.3 Inclusion–exclusion', page: 'ch07', section: 'sec-7-3' },
      { label: '§8.2 Multisets & separators', page: 'ch08', section: 'sec-8-2' },
    ],
  },
  {
    id: 'week07',
    week: 7,
    sheet: 7,
    number: 'Week 7 · Sheet 7',
    title: 'Allocations, Partition Recurrences, Double Counting, Adjacency Matrices, and Automorphisms',
    summary: 'Modelling allocations by forgetting labels, building partition recurrences, double-counting proofs, Boolean adjacency powers and distance, and graph automorphisms.',
    sourceChapters: ['ch04', 'ch08', 'ch09'],
    referenceLinks: [
      { label: '§8.4 Allocations & partitions', page: 'ch08', section: 'sec-8-4' },
      { label: '§4.4 Boolean powers & closures', page: 'ch04', section: 'sec-4-4' },
      { label: '§9.1 Paths, distance & adjacency', page: 'ch09', section: 'sec-9-1' },
      { label: '§9.4 Automorphisms', page: 'ch09', section: 'sec-9-4' },
    ],
  },
  {
    id: 'week08',
    week: 8,
    sheet: 8,
    number: 'Week 8 · Sheet 8',
    title: 'Bounded Compositions, Isomorphisms, Automorphisms, Degree Sequences, Trees, and BFS/DFS',
    summary: 'Upper-capped compositions, multinomial coefficients, graph isomorphisms and automorphisms, Havel–Hakimi degree sequences, trees, and BFS/DFS.',
    provisional: true,
    sourceChapters: ['ch08', 'ch09', 'ch10'],
    referenceLinks: [
      { label: '§8.4 Allocations', page: 'ch08', section: 'sec-8-4' },
      { label: '§9.4 Isomorphisms & automorphisms', page: 'ch09', section: 'sec-9-4' },
      { label: '§10.2–10.3 Trees, BFS & DFS', page: 'ch10', section: 'sec-10-2' },
      { label: '§10.4 Degree sequences', page: 'ch10', section: 'sec-10-4' },
    ],
  },
  {
    id: 'week09',
    week: 9,
    sheet: 9,
    number: 'Week 9 · Sheet 9',
    title: 'Complements, Colourings, Eulerian/Hamiltonian Tours, Planarity, and Primes',
    summary: 'Graph complements, vertex colourings, Eulerian and Hamiltonian cycles, Euler’s planar formula, Kuratowski’s criterion, and primes.',
    provisional: true,
    sourceChapters: ['ch10', 'ch11', 'ch12'],
    referenceLinks: [
      { label: '§10.4 Complements', page: 'ch10', section: 'sec-10-4' },
      { label: '§11.1 Planarity & Euler’s formula', page: 'ch11', section: 'sec-11-1' },
      { label: '§11.2 Vertex colourings', page: 'ch11', section: 'sec-11-2' },
      { label: '§11.3 Eulerian & Hamiltonian', page: 'ch11', section: 'sec-11-3' },
      { label: '§12.1 Primes & divisibility', page: 'ch12', section: 'sec-12-1' },
    ],
  },
  {
    id: 'week10',
    week: 10,
    sheet: 10,
    number: 'Week 10 · Sheet 10',
    title: 'Extended Euclidean Algorithm, Modular & Permutation Powers, Groups, and Linear Systems',
    summary: 'Two-pass EEA tables, linear congruences in $\\mathbb Z_n^*$, modular and permutation powers, groups, and linear systems modulo $p$.',
    provisional: true,
    sourceChapters: ['ch12', 'ch13'],
    referenceLinks: [
      { label: '§12.2–12.3 Congruences & EEA', page: 'ch12', section: 'sec-12-2' },
      { label: '§13.1 Group tables & permutations', page: 'ch13', section: 'sec-13-1' },
      { label: '§13.2 Linear systems & orders', page: 'ch13', section: 'sec-13-2' },
    ],
  },
  {
    id: 'week11',
    week: 11,
    sheet: 11,
    number: 'Week 11 · Sheet 11',
    title: 'Unit Groups, Orders, Exponents, Cayley Graphs, Isomorphisms, and CRT',
    summary: 'Unit groups $\\mathbb Z_n^*$, element orders, group exponents, Cayley graphs, group isomorphisms, Euler’s theorem, and CRT.',
    provisional: true,
    sourceChapters: ['ch12', 'ch13'],
    referenceLinks: [
      { label: '§13.2 Orders & cyclic groups', page: 'ch13', section: 'sec-13-2' },
      { label: '§13.3 Subgroups, Cayley & Euler–Fermat', page: 'ch13', section: 'sec-13-3' },
      { label: '§13.4 Homomorphisms & CRT', page: 'ch13', section: 'sec-13-4' },
    ],
  },
  {
    id: 'week12',
    week: 12,
    sheet: 12,
    number: 'Week 12 · Sheet 12',
    title: 'Syntax Trees, Short-Circuit Tables, Semantic Meta-Laws, and SAT Encodings',
    summary: 'Syntax trees, short-circuit truth tables, KV maps, validity vs. satisfiability, semantic meta-laws, and SAT encodings.',
    provisional: true,
    sourceChapters: ['ch01', 'ch11', 'ch14'],
    referenceLinks: [
      { label: '§14.1 Syntax & short-circuit tables', page: 'ch14', section: 'sec-14-1' },
      { label: '§14.2 Semantics & KV maps', page: 'ch14', section: 'sec-14-2' },
      { label: '§1.4 Valid inference', page: 'ch01', section: 'sec-1-4' },
      { label: '§11.2 Conflict colourings', page: 'ch11', section: 'sec-11-2' },
    ],
  },
  {
    id: 'week13',
    week: 13,
    sheet: 13,
    number: 'Week 13 · Sheet 13',
    title: 'KV Maps, Normal Forms, Tseytin CNF, DPLL Search, and Horn Formulas',
    summary: 'KV simplification, canonical and minimal normal forms, Tseytin CNF, DPLL with OLR and PLR, and Horn formulas.',
    provisional: true,
    sourceChapters: ['ch14', 'ch15'],
    referenceLinks: [
      { label: '§14.2 Equivalence & KV maps', page: 'ch14', section: 'sec-14-2' },
      { label: '§14.3 Normal forms & Tseytin', page: 'ch14', section: 'sec-14-3' },
      { label: '§15.1 SAT, DPLL & Horn formulas', page: 'ch15', section: 'sec-15-1' },
    ],
  },
  {
    id: 'week14',
    week: 14,
    sheet: 14,
    number: 'Week 14 · Sheet 14',
    title: 'Propositional Resolution, Refutation DAGs, Completeness, and Reachability',
    summary: 'Resolution rule, positive and linear refinements, soundness and completeness, directed reachability, Horn chaining, and logic modelling.',
    provisional: true,
    sourceChapters: ['ch15'],
    referenceLinks: [
      { label: '§15.1 SAT & DPLL', page: 'ch15', section: 'sec-15-1' },
      { label: '§15.2 Propositional resolution', page: 'ch15', section: 'sec-15-2' },
      { label: '§15.3 First-order logic & Herbrand', page: 'ch15', section: 'sec-15-3' },
    ],
  },
];

export const WEEKLY_READERS: WeeklyReaderMeta[] = weeklyReaderPlan.map((entry) => ({
  ...entry,
  sections: getWeeklyReaderOutline(entry.id, entry.week),
}));

export function getActiveWeeklyReaders(chapters: readonly ChapterMeta[] = CHAPTERS): WeeklyReaderMeta[] {
  const chapterIds = new Set(chapters.map((chapter) => chapter.id));
  return WEEKLY_READERS.filter((reader) => reader.sourceChapters.every((id) => chapterIds.has(id)));
}

export function getWeeklyReadersForChapter(
  chapterId: string,
  chapters: readonly ChapterMeta[] = CHAPTERS,
): WeeklyReaderMeta[] {
  return getActiveWeeklyReaders(chapters).filter((reader) => reader.sourceChapters.includes(chapterId));
}
