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
    runningHeadRight: 'Complete Interactive Textbook',
    eyebrow: 'Preface & Course Map',
    lead: 'We start with a small question. What would it take to break a rule? One carefully chosen row of a truth table may be enough. By the end, we’ll be able to ask whether a whole set of rules can be satisfied together, and give a proof when the answer is no.',
    paragraphs: [
      'Along the way, we’ll ask what fits into a set, where a chain of arrows can take us, and whether a calculation can be undone. When a definition gets dense, try it on one object first. A single ordered pair is enough to see what a relation records. Once we know how to read that pair, we have something to work with when the relation is too big to list.',
    ],
    studyGuide: {
      label: 'How to Study',
      paragraphs: [
        'Take one entry in a table and work out why it has that value. In a relation matrix, for instance, a 1 in row $a$ and column $b$ means there is an arrow from $a$ to $b$. Trace that arrow in the drawing before moving on to a whole row.',
        'Before opening a worked answer, try the first move on paper. If you get stuck, read until you find a step you can continue from, then cover the rest again. In a proof, stop at the line where an assumption is used and see what would fail without it.',
      ],
    },
    practiceSequenceNote:
      'The weekly practice markers show where to pause in the reading. Try the exercises there, then use the worked reasoning to check the step you were unsure of.',
  },
};
