import type React from 'react';
import { Chapter4Relations } from '../chapters/Chapter4Relations';
import { Ch01TruthAndEulerLab } from '../components/visuals/Ch01TruthAndEulerLab';
import { Ch09GraphProductsAndIsoLab } from '../components/visuals/Ch09GraphProductsAndIsoLab';
import { Ch12EeaAndModularLab } from '../components/visuals/Ch12EeaAndModularLab';
import { RelationGraphMatrixLab } from '../components/visuals/RelationGraphMatrixLab';
import { RelationalProductBridge } from '../components/visuals/RelationalProductBridge';
import { TokenWalkAndClosureExplorer } from '../components/visuals/TokenWalkAndClosureExplorer';
import { EndorelationPropertyInspector } from '../components/visuals/EndorelationPropertyInspector';

/**
 * Optional custom TSX chapters keyed by chapter ID.
 * Any chapter in `CHAPTERS` omitted from this map renders automatically from `src/chapters/content/<id>.md`.
 */
export const CUSTOM_CHAPTERS: Record<string, React.ComponentType> = {
  ch04: Chapter4Relations,
};

/**
 * Interactive 2D visual labs mounted via `::: lab <name>` directives inside course Markdown files.
 */
export const COURSE_LABS: Record<string, React.ComponentType> = {
  ch01: Ch01TruthAndEulerLab,
  ch09: Ch09GraphProductsAndIsoLab,
  ch12: Ch12EeaAndModularLab,
  relation_matrix: RelationGraphMatrixLab,
  relation_product: RelationalProductBridge,
  relation_closure: TokenWalkAndClosureExplorer,
  relation_properties: EndorelationPropertyInspector,
};
