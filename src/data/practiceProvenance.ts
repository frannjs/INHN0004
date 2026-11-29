/** Internal review of Homework labels and discussion-week headers in the original PDFs.
 * Sheets 1–7: 2026 edition (Sheets 1–6 in data/2026_content_newest/exercise sheets/ds26w-hn-XX.pdf; Sheet 7 verified from 2026-11-27 release).
 * Sheets 8–14: data/2025_content/exercise sheets/ds25w-hn-XX.pdf.
 * Academic editions are deliberately mixed until the later 2026 sheets are available.
 */
export const PRACTICE_WEEK_REVIEW = [
  { sheet: 1, sourceYear: 2026, discussionWeek: '2026-10-19', homework: ['1.1', '1.2'], readiness: 'Chapter 1 propositions and valid inference.', later: 'The extra quantifier practice does not delay this week; 1.6–1.7 are optional.' },
  { sheet: 2, sourceYear: 2026, discussionWeek: '2026-10-26', homework: ['2.1', '2.2', '2.3', '2.4'], readiness: 'Chapter 2 bracket notation, set operations, indexed unions/intersections, Cartesian products, and complements. The homework is labelled known from the preparation course.', later: '2.9 partition-code practice is explicitly optional; do not wait for advanced counting.' },
  { sheet: 3, sourceYear: 2026, discussionWeek: '2026-11-02', homework: ['3.1', '3.2(a-d)', '3.3(a,b)', '3.4: run code/formulate claims'], readiness: 'Chapter 3 induction plus Chapter 4 products, powers, reachability, connected components, and closures through §4.4.', later: '3.5 is unmarked; its degree conditions do not delay this week.' },
  { sheet: 4, sourceYear: 2026, discussionWeek: '2026-11-09', homework: ['4.1', '4.4(a-e)', '4.5(a)'], readiness: 'Relation-property classification and closure/converse proofs through §4.5. 4.5(a) compares congruence relations whose definitions are supplied in the exercise.', later: '4.2 counterexamples and 4.3 Nerode are unmarked; 4.6 MU is explicitly optional. Do not wait for equivalence-class theory or MU.' },
  { sheet: 5, sourceYear: 2026, discussionWeek: '2026-11-16', homework: ['5.1', '5.2(a-c)', '5.3(a)', '5.5(a)'], readiness: 'Chapter 5 partial orders, Hasse diagrams, bounds, and ranking; Chapter 6 functions, images, injectivity, permutations, and cycles.', later: '5.4 lexicographic orders is unmarked; 5.6 weak-order classification is optional.' },
  { sheet: 6, sourceYear: 2026, discussionWeek: '2026-11-23', homework: ['6.1(a,b)', '6.2(a)', '6.3: run code/(a)', '6.4(a)'], readiness: 'Chapter 7 comparing cardinalities and function spaces, followed by a short finite-counting and inclusion–exclusion bridge. 6.1 explicitly asks for small enumerations without advanced formulas; 6.4(a) uses inclusion–exclusion on divisibility by 2, 7, and 11.', later: '6.5 stars-and-bars is unmarked. 6.6 lattices, 6.7 countability, and 6.8 poker are optional. Do not postpone this sheet until the advanced counting chapter.' },
  { sheet: 7, sourceYear: 2026, discussionWeek: '2026-11-30', homework: ['7.1(a-i..iii,b-i..ii,c-ii..iii,d-ii..iii)', '7.2(a)', '7.3(a,b)', '7.4(a): run code'], readiness: 'Chapter 8 allocations, double-counting, and cyclic Stirling numbers s_{n,k}; Chapter 4 & 9 adjacency matrices, repeated squaring, min-plus shortest paths, and graph automorphisms.', later: '7.4(c,d) and 7.6 are optional.' },
  { sheet: 8, sourceYear: 2025, discussionWeek: '2025-12-08', homework: ['8.1', '8.2', '8.3', '8.5(a,b)', '8.6(a)', '8.7(a,b)'], readiness: 'Chapter 10 covers degree sequences, trees, spanning trees, BFS/DFS; earlier counting and isomorphisms are also used.', later: 'Do not wait for planarity or number theory.' },
  { sheet: 9, sourceYear: 2025, discussionWeek: '2025-12-15', homework: ['9.1', '9.2(a,b)', '9.4(a,b)', '9.7'], readiness: 'Chapter 11 graph colouring/Eulerian/Hamiltonian topics plus the opening prime/divisibility portion of Chapter 12 for assigned 9.7.', later: 'Do not delay this week until modular arithmetic, EEA, or group theory. 9.6 is optional.' },
  { sheet: 10, sourceYear: 2025, discussionWeek: '2026-01-06', homework: ['10.1', '10.3(a)', '10.4(a,b)'], readiness: 'Chapter 12 EEA and modular calculations, earlier permutation/graph automorphisms, and the introductory group-operation/composition material of Chapter 13. Modular powers in 10.3(a) can be computed by repeated squaring.', later: 'Do not delay for unassigned 10.3(b-e), the full group-order/exponent theory, or the modular linear system 10.6.' },
  { sheet: 11, sourceYear: 2025, discussionWeek: '2026-01-12', homework: ['11.1: run/check code', '11.2(a,b)', '11.5(a,c,d,g)'], readiness: 'Chapter 13 element orders, group exponent, cyclic groups, subgroups/cosets, and congruences.', later: 'The rest of the sheet remains available as further practice.' },
  { sheet: 12, sourceYear: 2025, discussionWeek: '2026-01-19', homework: ['12.1: prepare tables/definitions/run code', '12.2: revisit 1.4', '12.3(a): revisit 9.3', '12.6: homework/optional'], readiness: 'The syntax, truth-table, short-circuit, semantic, and KV-map portion of Chapter 14.', later: 'Do not wait for all normal forms, Tseytin, or DPLL; the optional/advanced material can wait.' },
  { sheet: 13, sourceYear: 2025, discussionWeek: '2026-01-26', homework: ['13.1(a,b,d,e)', '13.2'], readiness: 'The normal-form rewriting and Tseytin portion of Chapter 14.', later: '13.4 DPLL and 13.6 Horn formulas are unmarked. 13.7–13.9 are explicitly purely optional homework; 13.10–13.11 are homework/optional. None delays the mandatory homework into Chapter 15.' },
  { sheet: 14, sourceYear: 2025, discussionWeek: '2026-02-02', homework: ['14.1'], readiness: 'The resolution portion of Chapter 15.', later: '14.2–14.5 are unmarked further practice, including first-order modelling; they do not have to be completed before starting the assigned resolution homework.' },
];

export const PRACTICE_AUDIT_CHECKS = {
  expectedChapterCount: 15,
  expectedWeekCount: 14,
  sourceSheetPath: (sheet: number, sourceYear: number) => {
    if (sheet === 7 && sourceYear === 2026) return undefined;
    const dir = sourceYear === 2026 ? '2026_content_newest' : '2025_content';
    return `data/${dir}/exercise sheets/ds${String(sourceYear).slice(-2)}w-hn-${String(sheet).padStart(2, '0')}.pdf`;
  },
  expectedEditionForSheet: (sheet: number) => (sheet <= 7 ? 2026 : 2025),
  pinnedPlacements: [
    { sheet: 3, chapterId: 'ch04', afterSection: 'sec-4-4', beforeSection: 'sec-4-5' },
    { sheet: 4, chapterId: 'ch04', afterSection: 'sec-4-5', beforeSection: 'sec-4-6' },
    { sheet: 6, chapterId: 'ch07', afterSection: 'sec-7-3' },
    { sheet: 13, chapterId: 'ch14', afterSection: 'sec-14-3' },
  ],
  midChapterSheets: [6, 9, 10, 12, 14],
  customChapterAnimations: ['relational_product', 'closure_wave'],
  chapterTextAssertions: [
    { chapterId: 'ch12', mustContain: ['Interactive Tabular EEA &amp; Linear Congruence Explorer', 'CRT'] },
  ],
};
