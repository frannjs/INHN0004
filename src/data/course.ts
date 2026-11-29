export interface CourseStudyGuide {
  label: string;
  paragraphs: string[];
}

export interface CoursePreface {
  runningHeadLeft: string;
  runningHeadRight: string;
  eyebrow: string;
  lead: string;
  paragraphs: string[];
  studyGuide?: CourseStudyGuide;
  syllabusHeading?: string;
  practiceSequenceNote?: string;
}

export interface CourseConfig {
  id: string;
  code?: string;
  title: string;
  description: string;
  institution?: string;
  tocSubtitle: string;
  runningHead: string;
  storagePrefix: string;
  githubRepo: string | null;
  preface: CoursePreface;
  symbolDictionary?: {
    enabled?: boolean;
    runningHeadRight?: string;
    eyebrow?: string;
    title?: string;
    lead?: string;
    tocTag?: string;
  };
  pastExams?: {
    enabled?: boolean;
    runningHeadRight?: string;
    eyebrow?: string;
    title?: string;
    lead?: string;
  };
  checkpoints?: {
    formatLabel?: (checkpoint: { week: number; sheet: number; label?: string }) => string;
  };
}

export const COURSE_CONFIG: CourseConfig = {
  id: 'inhn0004',
  code: 'INHN0004',
  title: 'Discrete Structures',
  description: 'Discrete structures, explained with examples, visuals, and practice.',
  institution: 'TUM Campus Heilbronn',
  tocSubtitle: 'TUM INHN0004 · Discrete structures',
  runningHead: 'Discrete Structures (INHN0004)',
  storagePrefix: 'ds',
  githubRepo: 'frannjs/INHN0004',
  preface: {
    runningHeadLeft: 'TUM Campus Heilbronn · Discrete Structures (INHN0004)',
    runningHeadRight: 'Interactive Textbook',
    eyebrow: 'Preface & Course Map',
    lead: 'We start with a small question. What would it take to break a rule? One row of a truth table may be enough. By the end, we will be able to ask whether a whole set of rules can be satisfied together, and give a proof when the answer is no.',
    paragraphs: [
      'Along the way, we ask what fits into a set, where a chain of arrows can take us, and whether a calculation can be undone. When a definition gets dense, test it on one object first. A single ordered pair shows what a relation records; once you can read that pair, you have something concrete to work with when the relation is too big to list.',
    ],
    practiceSequenceNote:
      'Full chapters for complete proofs, optional extensions, and reference lookup. Weekly markers show where each exercise sheet sits in the syllabus.',
  },
};
