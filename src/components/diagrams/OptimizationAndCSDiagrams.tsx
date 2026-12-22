import React, { useState } from 'react';
import { DiagramType } from '../../types/curriculum';

export const OptimizationAndCSDiagrams: React.FC<{ type: DiagramType }> = ({ type }) => {
  // LP objective coefficients
  const [c1, setC1] = useState(3);
  const [c2, setC2] = useState(2);

  // Simplex iteration step
  const [simStep, setSimStep] = useState(0);

  // PERT-CPM highlighted activity
  const [selectedAct, setSelectedAct] = useState<'A' | 'B' | 'C' | 'D'>('A');

  if (type === 'lp-graphical') {
    // Constraints: x1 + x2 <= 6, 2x1 + x2 <= 8, x1>=0, x2>=0
    // Vertices: (0,0), (4,0), (2,4), (0,6)
    const vertices = [
      { x: 0, y: 0 },
      { x: 4, y: 0 },
      { x: 2, y: 4 },
      { x: 0, y: 6 },
    ];
    const evals = vertices.map((v) => ({ ...v, z: c1 * v.x + c2 * v.y }));
    const best = evals.reduce((a, b) => (b.z > a.z ? b : a), evals[0]);

    const toSvgX = (x: number) => 45 + x * 42;
    const toSvgY = (y: number) => 170 - y * 24;

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="text-xs font-medium text-slate-700 flex flex-col gap-1">
            <span>Objective coeff c₁ (for x₁): <strong className="font-mono tabular-nums">{c1}</strong></span>
            <input type="range" min={1} max={8} value={c1} onChange={(e) => setC1(Number(e.target.value))} className="accent-blue-600" />
          </label>
          <label className="text-xs font-medium text-slate-700 flex flex-col gap-1">
            <span>Objective coeff c₂ (for x₂): <strong className="font-mono tabular-nums">{c2}</strong></span>
            <input type="range" min={1} max={8} value={c2} onChange={(e) => setC2(Number(e.target.value))} className="accent-blue-600" />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <svg viewBox="0 0 320 200" className="w-full h-52 bg-slate-50 border border-slate-200 rounded-lg">
            {/* Axes */}
            <line x1="45" y1="170" x2="290" y2="170" stroke="#475569" strokeWidth="1.5" />
            <line x1="45" y1="170" x2="45" y2="18" stroke="#475569" strokeWidth="1.5" />
            <text x="295" y="174" className="fill-slate-600 text-[10px] font-mono">x₁</text>
            <text x="38" y="16" className="fill-slate-600 text-[10px] font-mono">x₂</text>

            {/* Feasible Polygon */}
            <polygon
              points={vertices.map((v) => `${toSvgX(v.x)},${toSvgY(v.y)}`).join(' ')}
              fill="#DBEAFE"
              fillOpacity="0.7"
              stroke="#2563EB"
              strokeWidth="2"
            />

            {/* Constraint lines */}
            <line x1={toSvgX(0)} y1={toSvgY(6)} x2={toSvgX(6)} y2={toSvgY(0)} stroke="#64748B" strokeDasharray="3 3" />
            <line x1={toSvgX(0)} y1={toSvgY(8)} x2={toSvgX(4)} y2={toSvgY(0)} stroke="#64748B" strokeDasharray="3 3" />

            {/* Vertices */}
            {evals.map((v, i) => {
              const isBest = v.x === best.x && v.y === best.y;
              return (
                <g key={i}>
                  <circle
                    cx={toSvgX(v.x)}
                    cy={toSvgY(v.y)}
                    r={isBest ? 6 : 4}
                    fill={isBest ? '#059669' : '#1E40AF'}
                  />
                  <text
                    x={toSvgX(v.x) + 6}
                    y={toSvgY(v.y) - 6}
                    className={`text-[10px] font-mono ${isBest ? 'fill-emerald-800 font-bold' : 'fill-slate-700'}`}
                  >
                    ({v.x},{v.y})
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="space-y-2 text-xs font-mono tabular-nums">
            <div className="font-sans font-medium text-slate-700">
              Maximize Z = {c1}x₁ + {c2}x₂ subject to x₁ + x₂ ≤ 6, 2x₁ + x₂ ≤ 8
            </div>
            <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
              {evals.map((v, i) => {
                const isBest = v.x === best.x && v.y === best.y;
                return (
                  <div
                    key={i}
                    className={`flex justify-between px-3 py-2 border-b last:border-b-0 border-slate-100 ${
                      isBest ? 'bg-emerald-50 text-emerald-900 font-bold' : 'text-slate-700'
                    }`}
                  >
                    <span>Vertex ({v.x}, {v.y})</span>
                    <span>Z = {v.z} {isBest ? '(OPTIMAL)' : ''}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'simplex-tableau' || type === 'transportation-grid') {
    const tableaux = [
      {
        title: 'Initial Tableau (x₁ = 0, x₂ = 0, Z = 0)',
        rows: [
          ['s₁', '1', '1', '1', '0', '6'],
          ['s₂', '2', '1', '0', '1', '8'],
          ['Z_j−C_j', '−5', '−3', '0', '0', '0'],
        ],
        note: 'Most negative Z_j−C_j = −5 ⇒ x₁ enters. Min Ratio = min(6/1, 8/2) = 4 ⇒ s₂ leaves.',
      },
      {
        title: 'Optimal Tableau (x₁ = 4, x₂ = 0, Z = 20)',
        rows: [
          ['s₁', '0', '0.5', '1', '−0.5', '2'],
          ['x₁', '1', '0.5', '0', '0.5', '4'],
          ['Z_j−C_j', '0', '−0.5', '0', '2.5', '20'],
        ],
        note: 'Pivot step 2: x₂ has −0.5 < 0; pivoting x₂ into s₁ reaches (2, 4) with Z* = 22.',
      },
      {
        title: 'Final Optimal Tableau (x₁ = 2, x₂ = 4, Z* = 22)',
        rows: [
          ['x₂', '0', '1', '2', '−1', '4'],
          ['x₁', '1', '0', '−1', '1', '2'],
          ['Z_j−C_j', '0', '0', '1', '2', '22'],
        ],
        note: 'All Z_j−C_j ≥ 0 ⇒ Optimal! Shadow prices under (s₁, s₂) are (1, 2).',
      },
    ];
    const active = tableaux[simStep];

    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold text-slate-800">{active.title}</div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {tableaux.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSimStep(idx)}
                className={`px-2.5 py-1 text-xs font-mono rounded-md transition-colors ${
                  simStep === idx ? 'bg-white text-blue-700 shadow-sm font-semibold' : 'text-slate-600'
                }`}
              >
                Iter {idx}
              </button>
            ))}
          </div>
        </div>

        <table className="w-full text-xs font-mono tabular-nums border border-slate-200 rounded-lg overflow-hidden bg-white">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="py-2 px-3 text-left">Basis</th>
              <th className="py-2 px-3">x₁</th>
              <th className="py-2 px-3">x₂</th>
              <th className="py-2 px-3">s₁</th>
              <th className="py-2 px-3">s₂</th>
              <th className="py-2 px-3">RHS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {active.rows.map((r, ri) => (
              <tr key={ri} className={ri === 2 ? 'bg-blue-50/50 font-semibold' : ''}>
                {r.map((cell, ci) => (
                  <td key={ci} className={`py-2 px-3 ${ci === 0 ? 'text-left font-semibold' : 'text-center'}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="text-xs text-slate-600 font-mono">{active.note}</div>
      </div>
    );
  }

  if (type === 'pert-cpm') {
    const acts = {
      A: { name: 'A (1→2)', d: 4, es: 0, ef: 4, ls: 0, lf: 4, tf: 0, crit: true },
      B: { name: 'B (1→3)', d: 3, es: 0, ef: 3, ls: 3, lf: 6, tf: 3, crit: false },
      C: { name: 'C (2→4)', d: 5, es: 4, ef: 9, ls: 4, lf: 9, tf: 0, crit: true },
      D: { name: 'D (3→4)', d: 3, es: 3, ef: 6, ls: 6, lf: 9, tf: 3, crit: false },
    };
    const info = acts[selectedAct];

    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-600">Click an activity arrow (A, B, C, D) to inspect ES, EF, LS, LF, and Total Float.</span>
          <span className="font-mono font-semibold text-rose-700">Critical Path: A → C (Duration = 9)</span>
        </div>

        <svg viewBox="0 0 400 155" className="w-full h-40 bg-slate-50 border border-slate-200 rounded-lg">
          <defs>
            <marker id="cpmCrit" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#DC2626" />
            </marker>
            <marker id="cpmNorm" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#64748B" />
            </marker>
          </defs>

          {/* Edges */}
          <g onClick={() => setSelectedAct('A')} className="cursor-pointer">
            <line x1="66" y1="68" x2="174" y2="38" stroke="#DC2626" strokeWidth={selectedAct === 'A' ? '3.5' : '2.5'} markerEnd="url(#cpmCrit)" />
            <text x="115" y="42" className="fill-rose-700 text-xs font-mono font-bold">A (4)</text>
          </g>
          <g onClick={() => setSelectedAct('B')} className="cursor-pointer">
            <line x1="66" y1="84" x2="174" y2="114" stroke="#64748B" strokeWidth={selectedAct === 'B' ? '3.5' : '2'} markerEnd="url(#cpmNorm)" />
            <text x="115" y="114" className="fill-slate-700 text-xs font-mono font-bold">B (3)</text>
          </g>
          <g onClick={() => setSelectedAct('C')} className="cursor-pointer">
            <line x1="216" y1="38" x2="324" y2="68" stroke="#DC2626" strokeWidth={selectedAct === 'C' ? '3.5' : '2.5'} markerEnd="url(#cpmCrit)" />
            <text x="275" y="42" className="fill-rose-700 text-xs font-mono font-bold">C (5)</text>
          </g>
          <g onClick={() => setSelectedAct('D')} className="cursor-pointer">
            <line x1="216" y1="114" x2="324" y2="84" stroke="#64748B" strokeWidth={selectedAct === 'D' ? '3.5' : '2'} markerEnd="url(#cpmNorm)" />
            <text x="275" y="114" className="fill-slate-700 text-xs font-mono font-bold">D (3)</text>
          </g>

          {/* Events */}
          {[
            { id: 1, x: 50, y: 76, e: 0, l: 0 },
            { id: 2, x: 195, y: 34, e: 4, l: 4 },
            { id: 3, x: 195, y: 118, e: 3, l: 6 },
            { id: 4, x: 340, y: 76, e: 9, l: 9 },
          ].map((ev) => (
            <g key={ev.id}>
              <circle cx={ev.x} cy={ev.y} r="17" fill="#FFFFFF" stroke={ev.e === ev.l ? '#DC2626' : '#475569'} strokeWidth="2" />
              <text x={ev.x} y={ev.y + 4} textAnchor="middle" className="fill-slate-900 text-xs font-mono font-bold">{ev.id}</text>
              <text x={ev.x} y={ev.y + 29} textAnchor="middle" className="fill-slate-500 text-[9px] font-mono">
                E={ev.e} L={ev.l}
              </text>
            </g>
          ))}
        </svg>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-xs font-mono tabular-nums bg-white border border-slate-200 rounded-lg p-3">
          <div><span className="text-slate-400 block">Activity</span><strong>{info.name}</strong></div>
          <div><span className="text-slate-400 block">Duration</span><strong>{info.d}d</strong></div>
          <div><span className="text-slate-400 block">ES / EF</span><strong>{info.es} / {info.ef}</strong></div>
          <div><span className="text-slate-400 block">LS / LF</span><strong>{info.ls} / {info.lf}</strong></div>
          <div><span className="text-slate-400 block">Total Float</span><strong>{info.tf}d</strong></div>
          <div><span className="text-slate-400 block">Status</span><strong className={info.crit ? 'text-rose-700' : 'text-emerald-700'}>{info.crit ? 'CRITICAL' : 'SLACK'}</strong></div>
        </div>
      </div>
    );
  }

  // CS Architecture / DBMS / Algorithms visualizers
  if (type === 'cs-architecture') {
    const stages = ['IF (Fetch)', 'ID (Decode)', 'EX (Execute)', 'MEM (Access)', 'WB (Writeback)'];
    return (
      <div className="space-y-3">
        <div className="text-xs text-slate-600">5-Stage Classic RISC Pipeline Overlap (ideal CPI = 1, 1 instruction completes per cycle after fill)</div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono tabular-nums border border-slate-200 bg-white rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="py-2 px-3 text-left">Instr</th>
                {[1, 2, 3, 4, 5, 6, 7].map((c) => (
                  <th key={c} className="py-2 px-2 text-center">C{c}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {[0, 1, 2].map((inst) => (
                <tr key={inst}>
                  <td className="py-2 px-3 font-semibold text-slate-900">I{inst + 1}</td>
                  {[0, 1, 2, 3, 4, 5, 6].map((col) => {
                    const sIdx = col - inst;
                    const active = sIdx >= 0 && sIdx < 5;
                    return (
                      <td key={col} className="py-2 px-2 text-center">
                        {active ? (
                          <span className="inline-block px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-semibold">
                            {stages[sIdx].split(' ')[0]}
                          </span>
                        ) : (
                          <span className="text-slate-300">·</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (type === 'dbms-er') {
    const nfs = [
      { nf: '1NF', rule: 'Atomic attributes (no repeating groups)' },
      { nf: '2NF', rule: '1NF + No Partial Dependencies on candidate key' },
      { nf: '3NF', rule: '2NF + No Transitive Dependencies (X superkey OR Y prime)' },
      { nf: 'BCNF', rule: 'Every non-trivial FD X → Y has Superkey X' },
    ];
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {nfs.map((n) => (
          <div key={n.nf} className="p-3 bg-white border border-slate-200 rounded-lg">
            <div className="font-mono text-xs font-bold text-blue-700">{n.nf}</div>
            <div className="text-xs text-slate-700 mt-1">{n.rule}</div>
          </div>
        ))}
      </div>
    );
  }

  // algo-complexity
  return (
    <svg viewBox="0 0 400 165" className="w-full h-44 bg-slate-50 border border-slate-200 rounded-lg">
      <line x1="40" y1="140" x2="370" y2="140" stroke="#475569" strokeWidth="1.5" />
      <line x1="40" y1="140" x2="40" y2="18" stroke="#475569" strokeWidth="1.5" />
      <path d="M40 135 Q180 128 360 122" fill="none" stroke="#059669" strokeWidth="2.2" />
      <path d="M40 138 Q180 100 360 72" fill="none" stroke="#2563EB" strokeWidth="2.2" />
      <path d="M40 139 Q200 115 360 22" fill="none" stroke="#DC2626" strokeWidth="2.2" />
      <text x="305" y="116" className="fill-emerald-700 text-[10px] font-mono font-semibold">O(log n)</text>
      <text x="305" y="68" className="fill-blue-700 text-[10px] font-mono font-semibold">O(n log n)</text>
      <text x="305" y="28" className="fill-rose-700 text-[10px] font-mono font-semibold">O(n²)</text>
    </svg>
  );
};
