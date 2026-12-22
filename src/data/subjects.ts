import { Subject } from '../types/curriculum';
import { logicSection } from './unit1/logic';
import { setsRelationsSection } from './unit1/setsRelations';
import { countingProbabilitySection } from './unit1/countingProbability';
import { groupTheorySection } from './unit1/groupTheory';
import { graphTheorySection } from './unit1/graphTheory';
import { booleanAlgebraSection } from './unit1/booleanAlgebra';
import { optimizationSection } from './unit1/optimization';
import { otherSubjects } from './otherSubjects';

export const discreteStructuresSubject: Subject = {
  id: 'unit-1-discrete',
  code: 'Unit 1',
  title: 'Discrete Structures and Optimization',
  shortTitle: 'Discrete Structures',
  unitLabel: 'Unit - 1: Discrete Structures and Optimization',
  description: 'Complete UGC NET Paper-II Unit 1 curriculum covering 7 core sub-sections and 55 granular syllabus topics with interactive diagrams, worked examples, and practice quizzes.',
  sections: [
    logicSection,
    setsRelationsSection,
    countingProbabilitySection,
    groupTheorySection,
    graphTheorySection,
    booleanAlgebraSection,
    optimizationSection
  ]
};

export const ALL_SUBJECTS: Subject[] = [
  discreteStructuresSubject,
  ...otherSubjects
];
