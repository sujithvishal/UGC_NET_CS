import React, { useState } from 'react';
import { DiagramType } from '../../types/curriculum';

export const LogicAndSetsDiagrams: React.FC<{ type: DiagramType }> = ({ type }) => {
  // 1. Propositional Truth Table & Connective Explorer
  const [pVal, setPVal] = useState(true);
  const [qVal, setQVal] = useState(false);

  // 2. Normal Forms minterm toggles
  const [minterms, setMinterms] = useState<boolean[]>([false, true, false, true]);

  // 3. Set Venn diagram operation
  const [vennOp, setVennOp] = useState<'union' | 'intersection' | 'diff' | 'symdiff' | 'comp'>('union');

  // 4. Relation Matrix 3x3
  const [relMatrix, setRelMatrix] = useState<number[][]>([
    [1, 1, 0],
    [1, 1, 0],
    [0, 0, 1],
  ]);

  // 5. Hasse Poset D12 selected node
  const [selectedPosetNode, setSelectedPosetNode] = useState<number>(4);

  // 6. Predicate Quantifier domain preset
  const [quantDomain, setQuantDomain] = useState<'Zpos' | 'Zneg'>('Zpos');

  if (type === 'propositional-truth' || type === 'equivalence-laws' || type === 'inference-rules') {
    const impl = !pVal || qVal;
    const contra = qVal || !pVal; // ~Q -> ~P
    const conv = !qVal || pVal;
    const bicond = pVal === qVal;
    const xor = pVal !== qVal;

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-500">Toggle Atomic Inputs</span>
            <button
              type="button"
              onClick={() => setPVal(!pVal)}
              className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md border transition-colors ${
                pVal ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              P = {pVal ? 'T' : 'F'}
            </button>
            <button
              type="button"
              onClick={() => setQVal(!qVal)}
              className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md border transition-colors ${
                qVal ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              Q = {qVal ? 'T' : 'F'}
            </button>
          </div>
          <div className="text-xs text-slate-500 font-mono">
            (P → Q) ≡ (¬Q → ¬P) = <span className="font-semibold text-slate-900">{impl === contra ? 'VALID' : 'FALSE'}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
          <svg viewBox="0 0 360 190" className="w-full h-48 bg-slate-50 rounded-lg border border-slate-200">
            <text x="16" y="22" className="fill-slate-500 text-[11px] font-mono">TRUTH GATE PROPAGATION</text>
            {/* Input P */}
            <rect x="20" y="45" width="44" height="32" rx="6" className={pVal ? 'fill-blue-600' : 'fill-slate-300'} />
            <text x="42" y="65" textAnchor="middle" className="fill-white text-xs font-mono font-semibold">P:{pVal ? 'T' : 'F'}</text>
            {/* Input Q */}
            <rect x="20" y="115" width="44" height="32" rx="6" className={qVal ? 'fill-blue-600' : 'fill-slate-300'} />
            <text x="42" y="135" textAnchor="middle" className="fill-white text-xs font-mono font-semibold">Q:{qVal ? 'T' : 'F'}</text>

            {/* Wires */}
            <path d="M64 61 L130 61 L130 85 L155 85" fill="none" stroke={pVal ? '#2563EB' : '#94A3B8'} strokeWidth="2.5" />
            <path d="M64 131 L130 131 L130 105 L155 105" fill="none" stroke={qVal ? '#2563EB' : '#94A3B8'} strokeWidth="2.5" />

            {/* Implication Gate */}
            <rect x="155" y="70" width="90" height="50" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
            <text x="200" y="92" textAnchor="middle" className="fill-slate-900 text-xs font-mono font-semibold">P → Q</text>
            <text x="200" y="108" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">¬P ∨ Q</text>

            {/* Output Wire */}
            <path d="M245 95 L285 95" fill="none" stroke={impl ? '#059669' : '#DC2626'} strokeWidth="3" />
            <rect x="285" y="77" width="56" height="36" rx="6" className={impl ? 'fill-emerald-600' : 'fill-rose-600'} />
            <text x="313" y="99" textAnchor="middle" className="fill-white text-xs font-mono font-bold">
              {impl ? 'TRUE' : 'FALSE'}
            </text>
            <text x="180" y="172" textAnchor="middle" className="fill-slate-500 text-[11px]">
              {type === 'inference-rules'
                ? `Modus Ponens Check: P=${pVal ? 'T' : 'F'} & (P→Q)=${impl ? 'T' : 'F'} ⇒ Q=${qVal ? 'T' : 'F'}`
                : `Contrapositive (¬Q → ¬P) = ${contra ? 'T' : 'F'} · Converse (Q → P) = ${conv ? 'T' : 'F'}`}
            </text>
          </svg>

          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono tabular-nums border border-slate-200 rounded-lg overflow-hidden">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="py-2 px-2.5 text-left">Expression</th>
                  <th className="py-2 px-2.5 text-center">Value</th>
                  <th className="py-2 px-2.5 text-left">Classification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="py-2 px-2.5 font-medium">P ∧ Q</td>
                  <td className={`py-2 px-2.5 text-center font-semibold ${pVal && qVal ? 'text-emerald-700' : 'text-rose-700'}`}>{pVal && qVal ? 'T' : 'F'}</td>
                  <td className="py-2 px-2.5 text-slate-500">Conjunction</td>
                </tr>
                <tr>
                  <td className="py-2 px-2.5 font-medium">P ∨ Q</td>
                  <td className={`py-2 px-2.5 text-center font-semibold ${pVal || qVal ? 'text-emerald-700' : 'text-rose-700'}`}>{pVal || qVal ? 'T' : 'F'}</td>
                  <td className="py-2 px-2.5 text-slate-500">Disjunction</td>
                </tr>
                <tr>
                  <td className="py-2 px-2.5 font-medium">P → Q</td>
                  <td className={`py-2 px-2.5 text-center font-semibold ${impl ? 'text-emerald-700' : 'text-rose-700'}`}>{impl ? 'T' : 'F'}</td>
                  <td className="py-2 px-2.5 text-slate-500">Implication</td>
                </tr>
                <tr>
                  <td className="py-2 px-2.5 font-medium">P ↔ Q</td>
                  <td className={`py-2 px-2.5 text-center font-semibold ${bicond ? 'text-emerald-700' : 'text-rose-700'}`}>{bicond ? 'T' : 'F'}</td>
                  <td className="py-2 px-2.5 text-slate-500">Biconditional</td>
                </tr>
                <tr>
                  <td className="py-2 px-2.5 font-medium">P ⊕ Q</td>
                  <td className={`py-2 px-2.5 text-center font-semibold ${xor ? 'text-emerald-700' : 'text-rose-700'}`}>{xor ? 'T' : 'F'}</td>
                  <td className="py-2 px-2.5 text-slate-500">Exclusive OR</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'normal-forms') {
    const rows = [
      { p: 0, q: 0, min: '¬P ∧ ¬Q', max: 'P ∨ Q' },
      { p: 0, q: 1, min: '¬P ∧ Q', max: 'P ∨ ¬Q' },
      { p: 1, q: 0, min: 'P ∧ ¬Q', max: '¬P ∨ Q' },
      { p: 1, q: 1, min: 'P ∧ Q', max: '¬P ∨ ¬Q' },
    ];
    const pdnfTerms = rows.filter((_, i) => minterms[i]).map((r) => `(${r.min})`);
    const pcnfTerms = rows.filter((_, i) => !minterms[i]).map((r) => `(${r.max})`);

    return (
      <div className="space-y-4">
        <div className="text-xs text-slate-600">
          Click any row output (0 / 1) to derive the unique Canonical PDNF and PCNF dynamically.
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <table className="w-full text-xs font-mono tabular-nums border border-slate-200 rounded-lg overflow-hidden bg-white">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="py-2 px-3">Idx</th>
                <th className="py-2 px-3">P</th>
                <th className="py-2 px-3">Q</th>
                <th className="py-2 px-3">f(P,Q)</th>
                <th className="py-2 px-3 text-left">Term</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((r, i) => (
                <tr key={i} className={minterms[i] ? 'bg-blue-50/40' : ''}>
                  <td className="py-2 px-3 text-center text-slate-500">m{i}</td>
                  <td className="py-2 px-3 text-center">{r.p}</td>
                  <td className="py-2 px-3 text-center">{r.q}</td>
                  <td className="py-2 px-3 text-center">
                    <button
                      type="button"
                      onClick={() => setMinterms((prev) => prev.map((v, idx) => (idx === i ? !v : v)))}
                      className={`w-7 h-7 rounded font-semibold transition-colors ${
                        minterms[i] ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {minterms[i] ? '1' : '0'}
                    </button>
                  </td>
                  <td className="py-2 px-3 text-slate-700">{minterms[i] ? r.min : r.max}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
            <div>
              <div className="text-xs font-medium text-slate-500 mb-1">Principal DNF (Sum of Minterms = 1)</div>
              <div className="font-mono text-xs text-slate-900 bg-white border border-slate-200 rounded p-2.5">
                {pdnfTerms.length > 0 ? pdnfTerms.join(' ∨ ') : 'Contradiction (⊥)'}
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500 mb-1">Principal CNF (Product of Maxterms = 0)</div>
              <div className="font-mono text-xs text-slate-900 bg-white border border-slate-200 rounded p-2.5">
                {pcnfTerms.length > 0 ? pcnfTerms.join(' ∧ ') : 'Tautology (⊤)'}
              </div>
            </div>
            <div className="text-xs text-slate-500 tabular-nums">
              |PDNF| + |PCNF| = {pdnfTerms.length} + {pcnfTerms.length} = 4 (2²)
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'predicate-quantifiers') {
    const elements = quantDomain === 'Zpos' ? [1, 2, 3, 4] : [-4, -3, -2, -1];
    const results = elements.map((x) => ({ x, sq: x * x, holds: x * x > x }));
    const allTrue = results.every((r) => r.holds);
    const existsTrue = results.some((r) => r.holds);

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-mono text-slate-700">Predicate P(x): x² &gt; x</div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setQuantDomain('Zpos')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                quantDomain === 'Zpos' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              D = {'{1, 2, 3, 4}'}
            </button>
            <button
              type="button"
              onClick={() => setQuantDomain('Zneg')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                quantDomain === 'Zneg' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              D = {'{−4, −3, −2, −1}'}
            </button>
          </div>
        </div>

        <svg viewBox="0 0 420 120" className="w-full h-32 bg-slate-50 border border-slate-200 rounded-lg">
          {results.map((r, idx) => {
            const cx = 65 + idx * 95;
            return (
              <g key={r.x}>
                <rect
                  x={cx - 36}
                  y={20}
                  width="72"
                  height="64"
                  rx="8"
                  fill="#FFFFFF"
                  stroke={r.holds ? '#059669' : '#DC2626'}
                  strokeWidth="2"
                />
                <text x={cx} y={40} textAnchor="middle" className="fill-slate-900 text-xs font-mono font-semibold">
                  x = {r.x}
                </text>
                <text x={cx} y={56} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
                  {r.sq} &gt; {r.x}
                </text>
                <text
                  x={cx}
                  y={74}
                  textAnchor="middle"
                  className={`text-[11px] font-mono font-bold ${r.holds ? 'fill-emerald-700' : 'fill-rose-700'}`}
                >
                  {r.holds ? 'TRUE' : 'FALSE'}
                </text>
              </g>
            );
          })}
          <text x="210" y="106" textAnchor="middle" className="fill-slate-600 text-[11px] font-mono">
            ∀x P(x) = {allTrue ? 'TRUE' : 'FALSE (counterexample x=1)'} · ∃x P(x) = {existsTrue ? 'TRUE' : 'FALSE'}
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'set-venn') {
    const ops: { id: typeof vennOp; label: string; desc: string }[] = [
      { id: 'union', label: 'A ∪ B', desc: 'Elements in A or B or both' },
      { id: 'intersection', label: 'A ∩ B', desc: 'Elements in both A and B' },
      { id: 'diff', label: 'A − B', desc: 'Elements in A but not in B' },
      { id: 'symdiff', label: 'A ⊕ B', desc: '(A − B) ∪ (B − A)' },
      { id: 'comp', label: '(A ∪ B)ᶜ', desc: 'Elements outside both A and B' },
    ];
    const activeDesc = ops.find((o) => o.id === vennOp)?.desc;

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
          {ops.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setVennOp(o.id)}
              className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap ${
                vennOp === o.id ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 380 180" className="w-full h-48 bg-slate-50 border border-slate-200 rounded-lg">
          <defs>
            <clipPath id="clipA">
              <circle cx="145" cy="92" r="56" />
            </clipPath>
            <clipPath id="clipB">
              <circle cx="235" cy="92" r="56" />
            </clipPath>
          </defs>
          {/* Universe */}
          <rect
            x="20"
            y="14"
            width="340"
            height="152"
            rx="10"
            fill={vennOp === 'comp' ? '#BFDBFE' : '#FFFFFF'}
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          <text x="32" y="32" className="fill-slate-500 text-xs font-mono">U</text>

          {/* Base circles */}
          <circle
            cx="145"
            cy="92"
            r="56"
            fill={vennOp === 'union' || vennOp === 'diff' || vennOp === 'symdiff' ? '#3B82F6' : '#FFFFFF'}
            fillOpacity={vennOp === 'union' || vennOp === 'diff' || vennOp === 'symdiff' ? 0.35 : 1}
            stroke="#1E40AF"
            strokeWidth="2"
          />
          <circle
            cx="235"
            cy="92"
            r="56"
            fill={vennOp === 'union' || vennOp === 'symdiff' ? '#3B82F6' : '#FFFFFF'}
            fillOpacity={vennOp === 'union' || vennOp === 'symdiff' ? 0.35 : vennOp === 'diff' || vennOp === 'comp' ? 1 : 0}
            stroke="#1E40AF"
            strokeWidth="2"
          />

          {/* Intersection override */}
          {vennOp === 'intersection' && (
            <circle cx="235" cy="92" r="56" clipPath="url(#clipA)" fill="#2563EB" fillOpacity="0.45" />
          )}
          {vennOp === 'symdiff' && (
            <circle cx="235" cy="92" r="56" clipPath="url(#clipA)" fill="#FFFFFF" />
          )}
          {vennOp === 'diff' && (
            <circle cx="235" cy="92" r="56" clipPath="url(#clipA)" fill="#FFFFFF" />
          )}

          {/* Re-stroke clean outlines */}
          <circle cx="145" cy="92" r="56" fill="none" stroke="#1E40AF" strokeWidth="2" />
          <circle cx="235" cy="92" r="56" fill="none" stroke="#1E40AF" strokeWidth="2" />

          <text x="115" y="96" className="fill-slate-900 text-sm font-mono font-bold">A</text>
          <text x="260" y="96" className="fill-slate-900 text-sm font-mono font-bold">B</text>
          <text x="190" y="158" textAnchor="middle" className="fill-slate-600 text-[11px] font-mono">
            {activeDesc}
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'relation-matrix') {
    const n = 3;
    const isReflexive = [0, 1, 2].every((i) => relMatrix[i][i] === 1);
    const isSymmetric = [0, 1, 2].every((i) => [0, 1, 2].every((j) => relMatrix[i][j] === relMatrix[j][i]));
    const isAntisymmetric = [0, 1, 2].every((i) =>
      [0, 1, 2].every((j) => (i === j ? true : !(relMatrix[i][j] === 1 && relMatrix[j][i] === 1)))
    );
    let isTransitive = true;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        for (let k = 0; k < n; k++) {
          if (relMatrix[i][j] === 1 && relMatrix[j][k] === 1 && relMatrix[i][k] === 0) {
            isTransitive = false;
          }
        }
      }
    }

    const toggleCell = (r: number, c: number) => {
      setRelMatrix((prev) =>
        prev.map((row, ri) => row.map((val, ci) => (ri === r && ci === c ? (val ? 0 : 1) : val)))
      );
    };

    const coords = [
      { x: 110, y: 42 },
      { x: 55, y: 135 },
      { x: 165, y: 135 },
    ];

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div>
            <div className="text-xs text-slate-500 mb-2">Click cells in M_R (on {'{1, 2, 3}'}) to toggle pairs:</div>
            <table className="border-collapse font-mono text-xs tabular-nums">
              <thead>
                <tr>
                  <th className="p-2 text-slate-400">R</th>
                  {[1, 2, 3].map((h) => (
                    <th key={h} className="p-2 text-slate-600">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {relMatrix.map((row, ri) => (
                  <tr key={ri}>
                    <td className="p-2 font-semibold text-slate-600">{ri + 1}</td>
                    {row.map((val, ci) => (
                      <td key={ci} className="p-1">
                        <button
                          type="button"
                          onClick={() => toggleCell(ri, ci)}
                          className={`w-9 h-9 rounded border font-semibold transition-colors ${
                            val === 1
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-slate-500 border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {val}
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <svg viewBox="0 0 220 175" className="w-full h-44 bg-slate-50 border border-slate-200 rounded-lg">
            <defs>
              <marker id="relArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#2563EB" />
              </marker>
            </defs>
            {relMatrix.map((row, i) =>
              row.map((val, j) => {
                if (!val) return null;
                if (i === j) {
                  const cx = coords[i].x;
                  const cy = coords[i].y;
                  return (
                    <circle
                      key={`${i}-${j}`}
                      cx={cx}
                      cy={cy - 18}
                      r="11"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="1.8"
                    />
                  );
                }
                const x1 = coords[i].x;
                const y1 = coords[i].y;
                const x2 = coords[j].x;
                const y2 = coords[j].y;
                const dx = x2 - x1;
                const dy = y2 - y1;
                const len = Math.hypot(dx, dy);
                const sx = x1 + (dx / len) * 16;
                const sy = y1 + (dy / len) * 16;
                const ex = x2 - (dx / len) * 18;
                const ey = y2 - (dy / len) * 18;
                return (
                  <line
                    key={`${i}-${j}`}
                    x1={sx}
                    y1={sy}
                    x2={ex}
                    y2={ey}
                    stroke="#2563EB"
                    strokeWidth="1.8"
                    markerEnd="url(#relArrow)"
                  />
                );
              })
            )}
            {coords.map((c, idx) => (
              <g key={idx}>
                <circle cx={c.x} cy={c.y} r="15" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
                <text x={c.x} y={c.y + 4} textAnchor="middle" className="fill-slate-900 text-xs font-mono font-bold">
                  {idx + 1}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
          {[
            { name: 'Reflexive', ok: isReflexive },
            { name: 'Symmetric', ok: isSymmetric },
            { name: 'Antisymmetric', ok: isAntisymmetric },
            { name: 'Transitive', ok: isTransitive },
          ].map((prop) => (
            <div
              key={prop.name}
              className={`px-3 py-2 rounded-md border flex items-center justify-between ${
                prop.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              <span>{prop.name}</span>
              <span className="font-bold">{prop.ok ? 'YES' : 'NO'}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Hasse Poset D12
  const posetNodes = [
    { val: 12, x: 180, y: 28 },
    { val: 4, x: 110, y: 78 },
    { val: 6, x: 250, y: 78 },
    { val: 2, x: 180, y: 128 },
    { val: 3, x: 290, y: 128 },
    { val: 1, x: 180, y: 175 },
  ];
  const edges = [
    [1, 2],
    [1, 3],
    [2, 4],
    [2, 6],
    [3, 6],
    [4, 12],
    [6, 12],
  ];

  const divides = (a: number, b: number) => b % a === 0;
  const upperBounds = posetNodes.filter((n) => divides(selectedPosetNode, n.val)).map((n) => n.val);
  const lowerBounds = posetNodes.filter((n) => divides(n.val, selectedPosetNode)).map((n) => n.val);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span>Hasse Diagram of Divisibility Poset (D₁₂, |) — click any vertex to inspect bounds.</span>
        <span className="font-mono text-slate-900 font-medium">
          Selected: {selectedPosetNode} · Divides: {'{' + upperBounds.join(', ') + '}'} · Divisors: {'{' + lowerBounds.join(', ') + '}'}
        </span>
      </div>
      <svg viewBox="0 0 360 200" className="w-full h-52 bg-slate-50 border border-slate-200 rounded-lg">
        {edges.map(([u, v]) => {
          const nu = posetNodes.find((n) => n.val === u)!;
          const nv = posetNodes.find((n) => n.val === v)!;
          return (
            <line
              key={`${u}-${v}`}
              x1={nu.x}
              y1={nu.y}
              x2={nv.x}
              y2={nv.y}
              stroke="#94A3B8"
              strokeWidth="2"
            />
          );
        })}
        {posetNodes.map((n) => {
          const isSel = n.val === selectedPosetNode;
          const isRel = divides(selectedPosetNode, n.val) || divides(n.val, selectedPosetNode);
          return (
            <g
              key={n.val}
              onClick={() => setSelectedPosetNode(n.val)}
              className="cursor-pointer"
            >
              <circle
                cx={n.x}
                cy={n.y}
                r="16"
                fill={isSel ? '#2563EB' : isRel ? '#DBEAFE' : '#FFFFFF'}
                stroke={isSel ? '#1E40AF' : isRel ? '#2563EB' : '#475569'}
                strokeWidth="2"
              />
              <text
                x={n.x}
                y={n.y + 4}
                textAnchor="middle"
                className={`text-xs font-mono font-bold ${isSel ? 'fill-white' : 'fill-slate-900'}`}
              >
                {n.val}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
