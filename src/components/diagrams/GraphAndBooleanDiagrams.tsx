import React, { useState } from 'react';
import { DiagramType } from '../../types/curriculum';

export const GraphAndBooleanDiagrams: React.FC<{ type: DiagramType }> = ({ type }) => {
  // Graph family selector
  const [graphPreset, setGraphPreset] = useState<'K4' | 'K5' | 'K33'>('K4');

  // Dijkstra step
  const [dijkStep, setDijkStep] = useState(0);

  // Graph coloring state (4-node diamond/cycle)
  const [nodeColors, setNodeColors] = useState<number[]>([0, 1, 0, 2]);

  // Tree traversal mode
  const [travMode, setTravMode] = useState<'pre' | 'in' | 'post' | 'level'>('in');

  // Kruskal MST step
  const [mstStep, setMstStep] = useState(4);

  // 3-variable K-Map (8 cells in Gray order: A in {0,1}, BC in {00,01,11,10})
  // indices: row 0 -> 0, 1, 3, 2; row 1 -> 4, 5, 7, 6
  const [kmap, setKmap] = useState<boolean[]>([true, false, true, true, false, false, true, true]);

  if (type === 'graph-types' || type === 'euler-hamilton' || type === 'planar-coloring' || type === 'bipartite-matching') {
    if (type === 'planar-coloring') {
      const palette = ['#2563EB', '#059669', '#D97706', '#DC2626'];
      const colorNames = ['Blue', 'Green', 'Amber', 'Red'];
      const nodes = [
        { id: 0, x: 180, y: 28, label: 'A' },
        { id: 1, x: 95, y: 92, label: 'B' },
        { id: 2, x: 265, y: 92, label: 'C' },
        { id: 3, x: 180, y: 152, label: 'D' },
      ];
      const edges = [
        [0, 1],
        [0, 2],
        [1, 2],
        [1, 3],
        [2, 3],
      ];
      const conflicts = edges.filter(([u, v]) => nodeColors[u] === nodeColors[v]);
      const usedColors = new Set(nodeColors).size;

      return (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-600">Click any vertex to cycle its color (proper coloring requires 0 conflicts).</span>
            <span className={`font-mono font-semibold ${conflicts.length === 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
              {conflicts.length === 0 ? `Valid Coloring · ${usedColors} colors used (χ = 3)` : `Conflict on ${conflicts.length} edge(s)`}
            </span>
          </div>
          <svg viewBox="0 0 360 180" className="w-full h-48 bg-slate-50 border border-slate-200 rounded-lg">
            {edges.map(([u, v]) => {
              const conflict = nodeColors[u] === nodeColors[v];
              return (
                <line
                  key={`${u}-${v}`}
                  x1={nodes[u].x}
                  y1={nodes[u].y}
                  x2={nodes[v].x}
                  y2={nodes[v].y}
                  stroke={conflict ? '#DC2626' : '#94A3B8'}
                  strokeWidth={conflict ? '3.5' : '2'}
                  strokeDasharray={conflict ? '4 3' : undefined}
                />
              );
            })}
            {nodes.map((n) => (
              <g
                key={n.id}
                onClick={() =>
                  setNodeColors((prev) => prev.map((c, idx) => (idx === n.id ? (c + 1) % 4 : c)))
                }
                className="cursor-pointer"
              >
                <circle cx={n.x} cy={n.y} r="18" fill={palette[nodeColors[n.id]]} stroke="#0F172A" strokeWidth="1.5" />
                <text x={n.x} y={n.y + 4} textAnchor="middle" className="fill-white text-xs font-mono font-bold">
                  {n.label}
                </text>
                <text x={n.x + 24} y={n.y + 4} className="fill-slate-600 text-[10px] font-mono">
                  {colorNames[nodeColors[n.id]]}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(
              [
                { id: 'K4', label: 'K₄ (Planar)' },
                { id: 'K5', label: 'K₅ (Non-Planar)' },
                { id: 'K33', label: 'K₃,₃ (Bipartite)' },
              ] as const
            ).map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGraphPreset(g.id)}
                className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors ${
                  graphPreset === g.id ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
          <div className="text-xs font-mono text-slate-600">
            {graphPreset === 'K4' && 'v=4, e=6, f=4 · Eulerian: NO (deg 3) · Hamiltonian: YES'}
            {graphPreset === 'K5' && 'v=5, e=10 > 3v−6=9 · Eulerian: YES (deg 4) · χ=5'}
            {graphPreset === 'K33' && 'v=6, e=9 > 2v−4=8 · Bipartite χ=2 · Hamiltonian: YES'}
          </div>
        </div>

        <svg viewBox="0 0 360 180" className="w-full h-48 bg-slate-50 border border-slate-200 rounded-lg">
          {graphPreset === 'K4' && (
            <g>
              {[
                [180, 28, 95, 145],
                [180, 28, 265, 145],
                [95, 145, 265, 145],
                [180, 28, 180, 102],
                [95, 145, 180, 102],
                [265, 145, 180, 102],
              ].map(([x1, y1, x2, y2], i) => (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#475569" strokeWidth="2" />
              ))}
              {[
                [180, 28, '1'],
                [95, 145, '2'],
                [265, 145, '3'],
                [180, 102, '4'],
              ].map(([cx, cy, l]) => (
                <g key={String(l)}>
                  <circle cx={Number(cx)} cy={Number(cy)} r="14" fill="#2563EB" />
                  <text x={Number(cx)} y={Number(cy) + 4} textAnchor="middle" className="fill-white text-xs font-mono font-bold">
                    {l}
                  </text>
                </g>
              ))}
            </g>
          )}

          {graphPreset === 'K5' && (() => {
            const pts = Array.from({ length: 5 }, (_, i) => {
              const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
              return { x: 180 + 66 * Math.cos(ang), y: 94 + 66 * Math.sin(ang), l: i + 1 };
            });
            return (
              <g>
                {pts.map((u, i) =>
                  pts.slice(i + 1).map((v, j) => (
                    <line key={`${i}-${j}`} x1={u.x} y1={u.y} x2={v.x} y2={v.y} stroke="#475569" strokeWidth="1.6" />
                  ))
                )}
                {pts.map((p) => (
                  <g key={p.l}>
                    <circle cx={p.x} cy={p.y} r="13" fill="#2563EB" />
                    <text x={p.x} y={p.y + 4} textAnchor="middle" className="fill-white text-xs font-mono font-bold">{p.l}</text>
                  </g>
                ))}
              </g>
            );
          })()}

          {graphPreset === 'K33' && (() => {
            const top = [100, 180, 260].map((x, i) => ({ x, y: 40, l: `U${i + 1}` }));
            const bot = [100, 180, 260].map((x, i) => ({ x, y: 140, l: `V${i + 1}` }));
            return (
              <g>
                {top.map((u) =>
                  bot.map((v) => (
                    <line key={`${u.l}-${v.l}`} x1={u.x} y1={u.y} x2={v.x} y2={v.y} stroke="#475569" strokeWidth="1.6" />
                  ))
                )}
                {top.map((p) => (
                  <g key={p.l}>
                    <circle cx={p.x} cy={p.y} r="14" fill="#2563EB" />
                    <text x={p.x} y={p.y + 4} textAnchor="middle" className="fill-white text-[11px] font-mono font-bold">{p.l}</text>
                  </g>
                ))}
                {bot.map((p) => (
                  <g key={p.l}>
                    <circle cx={p.x} cy={p.y} r="14" fill="#059669" />
                    <text x={p.x} y={p.y + 4} textAnchor="middle" className="fill-white text-[11px] font-mono font-bold">{p.l}</text>
                  </g>
                ))}
              </g>
            );
          })()}
        </svg>
      </div>
    );
  }

  if (type === 'shortest-path' || type === 'mst-cutset') {
    const steps = [
      { finalized: ['A'], dist: { A: 0, B: 4, C: 2, D: '∞' }, desc: 'Start at A (dist 0); neighbors B=4, C=2' },
      { finalized: ['A', 'C'], dist: { A: 0, B: 3, C: 2, D: 7 }, desc: 'Pick min C (2); relax C→B (2+1=3 < 4), C→D (2+5=7)' },
      { finalized: ['A', 'C', 'B'], dist: { A: 0, B: 3, C: 2, D: 5 }, desc: 'Pick min B (3); relax B→D (3+2=5 < 7)' },
      { finalized: ['A', 'C', 'B', 'D'], dist: { A: 0, B: 3, C: 2, D: 5 }, desc: 'Finalize D (5). Shortest path A→C→B→D = 5' },
    ];
    const active = steps[Math.min(dijkStep, steps.length - 1)];
    const mstEdges = [
      { u: 'C', v: 'B', w: 1 },
      { u: 'A', v: 'C', w: 2 },
      { u: 'B', v: 'D', w: 2 },
      { u: 'A', v: 'B', w: 4 },
      { u: 'C', v: 'D', w: 5 },
    ];

    const pos: Record<string, { x: number; y: number }> = {
      A: { x: 55, y: 90 },
      B: { x: 180, y: 38 },
      C: { x: 180, y: 142 },
      D: { x: 305, y: 90 },
    };

    const isMST = type === 'mst-cutset';

    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-mono text-slate-700">
            {isMST
              ? `Kruskal MST Steps (${Math.min(mstStep, 3)} / 3 tree edges selected · Total Weight = 5)`
              : active.desc}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => (isMST ? setMstStep((s) => Math.max(0, s - 1)) : setDijkStep((s) => Math.max(0, s - 1)))}
              className="px-2.5 py-1 text-xs font-medium rounded border border-slate-300 bg-white hover:bg-slate-50"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => (isMST ? setMstStep((s) => Math.min(3, s + 1)) : setDijkStep((s) => Math.min(3, s + 1)))}
              className="px-2.5 py-1 text-xs font-medium rounded bg-blue-600 text-white hover:bg-blue-700"
            >
              Next Step
            </button>
          </div>
        </div>

        <svg viewBox="0 0 360 180" className="w-full h-48 bg-slate-50 border border-slate-200 rounded-lg">
          {mstEdges.map((e, idx) => {
            const p1 = pos[e.u];
            const p2 = pos[e.v];
            const selected = isMST && idx < mstStep && idx < 3;
            return (
              <g key={`${e.u}-${e.v}`}>
                <line
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={selected ? '#059669' : '#94A3B8'}
                  strokeWidth={selected ? '3.5' : '2'}
                />
                <rect x={(p1.x + p2.x) / 2 - 9} y={(p1.y + p2.y) / 2 - 9} width="18" height="18" rx="4" fill="#FFFFFF" stroke="#CBD5E1" />
                <text x={(p1.x + p2.x) / 2} y={(p1.y + p2.y) / 2 + 4} textAnchor="middle" className="fill-slate-800 text-[11px] font-mono font-bold">
                  {e.w}
                </text>
              </g>
            );
          })}
          {Object.entries(pos).map(([k, p]) => {
            const fin = !isMST && active.finalized.includes(k);
            return (
              <g key={k}>
                <circle cx={p.x} cy={p.y} r="16" fill={fin ? '#2563EB' : '#FFFFFF'} stroke="#0F172A" strokeWidth="2" />
                <text x={p.x} y={p.y + 4} textAnchor="middle" className={`text-xs font-mono font-bold ${fin ? 'fill-white' : 'fill-slate-900'}`}>
                  {k}
                </text>
                {!isMST && (
                  <text x={p.x} y={p.y + 28} textAnchor="middle" className="fill-blue-700 text-[10px] font-mono font-semibold">
                    d={active.dist[k as keyof typeof active.dist]}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (type === 'tree-huffman' || type === 'tree-traversal') {
    const seq: Record<typeof travMode, string> = {
      pre: '1 → 2 → 4 → 5 → 3 → 6',
      in: '4 → 2 → 5 → 1 → 6 → 3',
      post: '4 → 5 → 2 → 6 → 3 → 1',
      level: '1 → 2 → 3 → 4 → 5 → 6',
    };
    const nodes = [
      { id: 1, x: 180, y: 30 },
      { id: 2, x: 105, y: 85 },
      { id: 3, x: 255, y: 85 },
      { id: 4, x: 65, y: 142 },
      { id: 5, x: 145, y: 142 },
      { id: 6, x: 220, y: 142 },
    ];
    const edges = [
      [1, 2],
      [1, 3],
      [2, 4],
      [2, 5],
      [3, 6],
    ];

    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(
              [
                { id: 'pre', label: 'Preorder (NLR)' },
                { id: 'in', label: 'Inorder (LNR)' },
                { id: 'post', label: 'Postorder (LRN)' },
                { id: 'level', label: 'Level (BFS)' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setTravMode(m.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                  travMode === m.id ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <div className="font-mono text-xs font-semibold text-blue-700">{seq[travMode]}</div>
        </div>

        <svg viewBox="0 0 360 175" className="w-full h-44 bg-slate-50 border border-slate-200 rounded-lg">
          {edges.map(([u, v]) => {
            const nu = nodes.find((n) => n.id === u)!;
            const nv = nodes.find((n) => n.id === v)!;
            return <line key={`${u}-${v}`} x1={nu.x} y1={nu.y} x2={nv.x} y2={nv.y} stroke="#94A3B8" strokeWidth="2" />;
          })}
          {nodes.map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r="15" fill={n.id === 1 ? '#2563EB' : '#FFFFFF'} stroke="#0F172A" strokeWidth="1.8" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" className={`text-xs font-mono font-bold ${n.id === 1 ? 'fill-white' : 'fill-slate-900'}`}>
                {n.id}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // K-Map Boolean (3-variable)
  const grayCols = ['00', '01', '11', '10'];
  const idxMap = [
    [0, 1, 3, 2],
    [4, 5, 7, 6],
  ];
  const mintermNames = ['A′B′C′', 'A′B′C', 'A′BC′', 'A′BC', 'AB′C′', 'AB′C', 'ABC′', 'ABC'];
  const activeIndices = kmap.map((v, i) => (v ? i : -1)).filter((i) => i !== -1);

  return (
    <div className="space-y-4">
      <div className="text-xs text-slate-600">
        Click any cell in the 3-Variable K-Map (Gray Code columns 00, 01, 11, 10) to toggle minterm values.
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <table className="border-collapse font-mono text-xs tabular-nums bg-white border border-slate-200 rounded-lg overflow-hidden">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="py-2 px-3 border-b border-slate-200">A \ BC</th>
              {grayCols.map((c) => (
                <th key={c} className="py-2 px-3 border-b border-slate-200">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[0, 1].map((rowA) => (
              <tr key={rowA} className="border-b border-slate-100">
                <td className="py-2 px-3 font-bold bg-slate-50 text-center">{rowA}</td>
                {idxMap[rowA].map((mIdx) => (
                  <td key={mIdx} className="p-1.5 text-center">
                    <button
                      type="button"
                      onClick={() => setKmap((prev) => prev.map((v, i) => (i === mIdx ? !v : v)))}
                      className={`w-12 h-11 rounded border flex flex-col items-center justify-center transition-colors ${
                        kmap[mIdx]
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-bold text-sm leading-none">{kmap[mIdx] ? '1' : '0'}</span>
                      <span className={`text-[9px] mt-0.5 ${kmap[mIdx] ? 'text-blue-100' : 'text-slate-400'}`}>m{mIdx}</span>
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
          <div className="text-xs font-medium text-slate-500">Active Minterms</div>
          <div className="font-mono text-xs text-slate-900">
            F(A, B, C) = ∑ m({activeIndices.join(', ') || '∅'})
          </div>
          <div className="text-xs font-medium text-slate-500 pt-2">Canonical Sum of Products</div>
          <div className="font-mono text-xs text-blue-800 bg-white border border-slate-200 rounded p-2.5 leading-relaxed">
            {activeIndices.length > 0 ? activeIndices.map((i) => mintermNames[i]).join(' + ') : '0'}
          </div>
        </div>
      </div>
    </div>
  );
};
