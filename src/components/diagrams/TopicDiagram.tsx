import React from 'react';
import { DiagramType } from '../../types/curriculum';
import { LogicAndSetsDiagrams } from './LogicAndSetsDiagrams';
import { CountingAndGroupDiagrams } from './CountingAndGroupDiagrams';
import { GraphAndBooleanDiagrams } from './GraphAndBooleanDiagrams';
import { OptimizationAndCSDiagrams } from './OptimizationAndCSDiagrams';

interface TopicDiagramProps {
  type: DiagramType;
  caption: string;
}

export const TopicDiagram: React.FC<TopicDiagramProps> = ({ type, caption }) => {
  const renderDiagram = () => {
    switch (type) {
      case 'propositional-truth':
      case 'predicate-quantifiers':
      case 'equivalence-laws':
      case 'normal-forms':
      case 'inference-rules':
      case 'set-venn':
      case 'relation-matrix':
      case 'hasse-poset':
        return <LogicAndSetsDiagrams type={type} />;

      case 'pigeonhole-counting':
      case 'combinatorics-pascal':
      case 'bayes-tree':
      case 'group-cayley':
      case 'subgroup-cosets':
      case 'homomorphism-map':
      case 'rings-fields':
        return <CountingAndGroupDiagrams type={type} />;

      case 'graph-types':
      case 'shortest-path':
      case 'euler-hamilton':
      case 'planar-coloring':
      case 'bipartite-matching':
      case 'tree-huffman':
      case 'tree-traversal':
      case 'mst-cutset':
      case 'kmap-boolean':
        return <GraphAndBooleanDiagrams type={type} />;

      case 'lp-graphical':
      case 'simplex-tableau':
      case 'transportation-grid':
      case 'pert-cpm':
      case 'cs-architecture':
      case 'dbms-er':
      case 'algo-complexity':
        return <OptimizationAndCSDiagrams type={type} />;

      default:
        return null;
    }
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-slate-900">Interactive Diagram & Visual Model</h3>
        <span className="text-xs text-slate-500">{caption}</span>
      </div>
      <div>{renderDiagram()}</div>
    </section>
  );
};
