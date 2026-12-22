import React, { useState } from 'react';
import { DiagramType } from '../../types/curriculum';

export const CountingAndGroupDiagrams: React.FC<{ type: DiagramType }> = ({ type }) => {
  // Pigeonhole state
  const [pigeons, setPigeons] = useState(10);
  const [boxes, setBoxes] = useState(4);

  // Bayes state
  const [prior, setPrior] = useState(0.05);
  const [sens, setSens] = useState(0.90);
  const [falsePos, setFalsePos] = useState(0.10);

  // Group Cayley table state
  const [groupKey, setGroupKey] = useState<'Z4' | 'V4'>('Z4');

  // Homomorphism slider mod
  const [homTarget, setHomTarget] = useState<6 | 8 | 12>(6);

  if (type === 'pigeonhole-counting') {
    const minGuaranteed = Math.ceil(pigeons / boxes);
    const counts = Array.from({ length: boxes }, (_, i) =>
      Math.floor(pigeons / boxes) + (i < pigeons % boxes ? 1 : 0)
    );

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="text-xs font-medium text-slate-700 flex flex-col gap-1">
            <span>Pigeons (N): <strong className="font-mono tabular-nums">{pigeons}</strong></span>
            <input
              type="range"
              min={1}
              max={20}
              value={pigeons}
              onChange={(e) => setPigeons(Number(e.target.value))}
              className="accent-blue-600"
            />
          </label>
          <label className="text-xs font-medium text-slate-700 flex flex-col gap-1">
            <span>Boxes (k): <strong className="font-mono tabular-nums">{boxes}</strong></span>
            <input
              type="range"
              min={2}
              max={6}
              value={boxes}
              onChange={(e) => setBoxes(Number(e.target.value))}
              className="accent-blue-600"
            />
          </label>
        </div>

        <svg viewBox="0 0 420 135" className="w-full h-36 bg-slate-50 border border-slate-200 rounded-lg">
          {counts.map((c, idx) => {
            const bw = 380 / boxes;
            const x = 20 + idx * bw + 6;
            const w = bw - 12;
            const isMax = c === minGuaranteed;
            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={20}
                  width={w}
                  height={76}
                  rx="6"
                  fill="#FFFFFF"
                  stroke={isMax ? '#2563EB' : '#CBD5E1'}
                  strokeWidth={isMax ? '2' : '1.5'}
                />
                <text x={x + w / 2} y={36} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
                  Box {idx + 1}
                </text>
                {Array.from({ length: c }).map((_, pi) => {
                  const col = pi % 3;
                  const row = Math.floor(pi / 3);
                  return (
                    <circle
                      key={pi}
                      cx={x + w / 2 + (col - 1) * 12}
                      cy={52 + row * 12}
                      r="4"
                      fill={isMax ? '#2563EB' : '#64748B'}
                    />
                  );
                })}
              </g>
            );
          })}
          <text x="210" y="118" textAnchor="middle" className="fill-slate-800 text-xs font-mono font-semibold">
            Guaranteed Max Box ≥ ⌈{pigeons} / {boxes}⌉ = {minGuaranteed} pigeons
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'combinatorics-pascal') {
    const rows = [
      [1],
      [1, 1],
      [1, 2, 1],
      [1, 3, 3, 1],
      [1, 4, 6, 4, 1],
      [1, 5, 10, 10, 5, 1],
    ];
    return (
      <div className="space-y-3">
        <div className="text-xs text-slate-600">
          Pascal’s Identity C(n, r) = C(n−1, r−1) + C(n−1, r) — row sums equal 2ⁿ subsets.
        </div>
        <svg viewBox="0 0 420 195" className="w-full h-48 bg-slate-50 border border-slate-200 rounded-lg">
          {rows.map((row, n) => (
            <g key={n}>
              <text x="22" y={30 + n * 28} className="fill-slate-400 text-[10px] font-mono">
                n={n}
              </text>
              {row.map((val, r) => {
                const startX = 210 - (row.length - 1) * 22;
                const cx = startX + r * 44;
                const cy = 26 + n * 28;
                return (
                  <g key={r}>
                    <rect
                      x={cx - 16}
                      y={cy - 11}
                      width="32"
                      height="22"
                      rx="5"
                      fill="#FFFFFF"
                      stroke="#CBD5E1"
                    />
                    <text x={cx} y={cy + 4} textAnchor="middle" className="fill-slate-900 text-xs font-mono font-semibold">
                      {val}
                    </text>
                  </g>
                );
              })}
              <text x="385" y={30 + n * 28} textAnchor="end" className="fill-blue-700 text-[10px] font-mono">
                Σ = {Math.pow(2, n)}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (type === 'bayes-tree') {
    const pH = prior;
    const pNotH = 1 - prior;
    const truePos = pH * sens;
    const falsePosProb = pNotH * falsePos;
    const pE = truePos + falsePosProb;
    const posterior = pE > 0 ? truePos / pE : 0;

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="text-xs font-medium text-slate-700 flex flex-col gap-1">
            <span>Prior P(H): <strong className="font-mono tabular-nums">{(prior * 100).toFixed(0)}%</strong></span>
            <input type="range" min={0.01} max={0.5} step={0.01} value={prior} onChange={(e) => setPrior(Number(e.target.value))} className="accent-blue-600" />
          </label>
          <label className="text-xs font-medium text-slate-700 flex flex-col gap-1">
            <span>Likelihood P(E|H): <strong className="font-mono tabular-nums">{(sens * 100).toFixed(0)}%</strong></span>
            <input type="range" min={0.5} max={0.99} step={0.01} value={sens} onChange={(e) => setSens(Number(e.target.value))} className="accent-blue-600" />
          </label>
          <label className="text-xs font-medium text-slate-700 flex flex-col gap-1">
            <span>False Pos P(E|¬H): <strong className="font-mono tabular-nums">{(falsePos * 100).toFixed(0)}%</strong></span>
            <input type="range" min={0.01} max={0.4} step={0.01} value={falsePos} onChange={(e) => setFalsePos(Number(e.target.value))} className="accent-blue-600" />
          </label>
        </div>

        <svg viewBox="0 0 440 165" className="w-full h-44 bg-slate-50 border border-slate-200 rounded-lg">
          {/* Root */}
          <circle cx="40" cy="82" r="14" fill="#0F172A" />
          <text x="40" y="86" textAnchor="middle" className="fill-white text-[10px] font-mono">S</text>

          {/* Branches to H and ~H */}
          <line x1="54" y1="76" x2="150" y2="42" stroke="#2563EB" strokeWidth="2" />
          <line x1="54" y1="88" x2="150" y2="122" stroke="#64748B" strokeWidth="2" />
          <text x="95" y="52" className="fill-blue-700 text-[10px] font-mono">{pH.toFixed(2)}</text>
          <text x="95" y="120" className="fill-slate-600 text-[10px] font-mono">{pNotH.toFixed(2)}</text>

          <rect x="150" y="28" width="44" height="28" rx="6" fill="#DBEAFE" stroke="#2563EB" />
          <text x="172" y="46" textAnchor="middle" className="fill-blue-900 text-xs font-mono font-bold">H</text>

          <rect x="150" y="108" width="44" height="28" rx="6" fill="#F1F5F9" stroke="#64748B" />
          <text x="172" y="126" textAnchor="middle" className="fill-slate-800 text-xs font-mono font-bold">¬H</text>

          {/* Second level */}
          <line x1="194" y1="42" x2="290" y2="42" stroke="#059669" strokeWidth="2" />
          <line x1="194" y1="122" x2="290" y2="122" stroke="#D97706" strokeWidth="2" />
          <text x="242" y="34" textAnchor="middle" className="fill-emerald-700 text-[10px] font-mono">P(E|H)={sens.toFixed(2)}</text>
          <text x="242" y="114" textAnchor="middle" className="fill-amber-700 text-[10px] font-mono">P(E|¬H)={falsePos.toFixed(2)}</text>

          <rect x="290" y="28" width="130" height="28" rx="6" fill="#ECFDF5" stroke="#059669" />
          <text x="355" y="46" textAnchor="middle" className="fill-emerald-900 text-[11px] font-mono font-semibold">
            P(H∩E) = {truePos.toFixed(4)}
          </text>

          <rect x="290" y="108" width="130" height="28" rx="6" fill="#FFFBEB" stroke="#D97706" />
          <text x="355" y="126" textAnchor="middle" className="fill-amber-900 text-[11px] font-mono font-semibold">
            P(¬H∩E) = {falsePosProb.toFixed(4)}
          </text>

          <text x="220" y="155" textAnchor="middle" className="fill-slate-900 text-xs font-mono font-bold">
            Posterior P(H | E) = {(posterior * 100).toFixed(1)}% (P(E) = {pE.toFixed(4)})
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'group-cayley' || type === 'subgroup-cosets') {
    const elems = groupKey === 'Z4' ? ['0', '1', '2', '3'] : ['e', 'a', 'b', 'c'];
    const table =
      groupKey === 'Z4'
        ? [
            ['0', '1', '2', '3'],
            ['1', '2', '3', '0'],
            ['2', '3', '0', '1'],
            ['3', '0', '1', '2'],
          ]
        : [
            ['e', 'a', 'b', 'c'],
            ['a', 'e', 'c', 'b'],
            ['b', 'c', 'e', 'a'],
            ['c', 'b', 'a', 'e'],
          ];

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setGroupKey('Z4')}
              className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors ${
                groupKey === 'Z4' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
              }`}
            >
              Cyclic ℤ₄
            </button>
            <button
              type="button"
              onClick={() => setGroupKey('V4')}
              className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors ${
                groupKey === 'V4' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
              }`}
            >
              Klein-4 (V₄)
            </button>
          </div>
          <div className="text-xs font-mono text-slate-600">
            {groupKey === 'Z4'
              ? 'Order 4 · Cyclic (generators: 1, 3) · Subgroups: {0}, {0,2}, ℤ₄'
              : 'Order 4 · Abelian, NON-Cyclic · Every non-identity element has order 2'}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <table className="w-full max-w-xs border-collapse font-mono text-xs tabular-nums bg-white border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100">
              <tr>
                <th className="py-2 px-3 border-b border-slate-200 text-slate-500">∗</th>
                {elems.map((e) => (
                  <th key={e} className="py-2 px-3 border-b border-slate-200 text-slate-900">{e}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.map((row, ri) => (
                <tr key={ri} className="border-b border-slate-100">
                  <td className="py-2 px-3 font-bold bg-slate-50 text-slate-900 text-center">{elems[ri]}</td>
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`py-2 px-3 text-center ${
                        cell === elems[0] ? 'bg-emerald-50 font-bold text-emerald-800' : 'text-slate-700'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <svg viewBox="0 0 260 150" className="w-full h-36 bg-slate-50 border border-slate-200 rounded-lg">
            <text x="130" y="20" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
              SUBGROUP LATTICE ({groupKey === 'Z4' ? 'ℤ₄' : 'V₄'})
            </text>
            {groupKey === 'Z4' ? (
              <g>
                <line x1="130" y1="45" x2="130" y2="120" stroke="#94A3B8" strokeWidth="2" />
                <rect x="95" y="32" width="70" height="22" rx="5" fill="#DBEAFE" stroke="#2563EB" />
                <text x="130" y="47" textAnchor="middle" className="fill-blue-900 text-xs font-mono font-bold">ℤ₄ (4)</text>
                <rect x="85" y="72" width="90" height="22" rx="5" fill="#FFFFFF" stroke="#475569" />
                <text x="130" y="87" textAnchor="middle" className="fill-slate-900 text-xs font-mono">{'{0, 2} (2)'}</text>
                <rect x="95" y="112" width="70" height="22" rx="5" fill="#FFFFFF" stroke="#475569" />
                <text x="130" y="127" textAnchor="middle" className="fill-slate-900 text-xs font-mono">{'{0} (1)'}</text>
              </g>
            ) : (
              <g>
                <line x1="130" y1="44" x2="55" y2="82" stroke="#94A3B8" strokeWidth="1.5" />
                <line x1="130" y1="44" x2="130" y2="82" stroke="#94A3B8" strokeWidth="1.5" />
                <line x1="130" y1="44" x2="205" y2="82" stroke="#94A3B8" strokeWidth="1.5" />
                <line x1="55" y1="82" x2="130" y2="122" stroke="#94A3B8" strokeWidth="1.5" />
                <line x1="130" y1="82" x2="130" y2="122" stroke="#94A3B8" strokeWidth="1.5" />
                <line x1="205" y1="82" x2="130" y2="122" stroke="#94A3B8" strokeWidth="1.5" />
                <rect x="95" y="30" width="70" height="22" rx="5" fill="#DBEAFE" stroke="#2563EB" />
                <text x="130" y="45" textAnchor="middle" className="fill-blue-900 text-xs font-mono font-bold">V₄ (4)</text>
                {[
                  { label: '{e,a}', x: 55 },
                  { label: '{e,b}', x: 130 },
                  { label: '{e,c}', x: 205 },
                ].map((s) => (
                  <g key={s.label}>
                    <rect x={s.x - 28} y="72" width="56" height="22" rx="5" fill="#FFFFFF" stroke="#475569" />
                    <text x={s.x} y="87" textAnchor="middle" className="fill-slate-900 text-[11px] font-mono">{s.label}</text>
                  </g>
                ))}
                <rect x="100" y="114" width="60" height="22" rx="5" fill="#FFFFFF" stroke="#475569" />
                <text x="130" y="129" textAnchor="middle" className="fill-slate-900 text-xs font-mono">{'{e} (1)'}</text>
              </g>
            )}
          </svg>
        </div>
      </div>
    );
  }

  if (type === 'homomorphism-map') {
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    const count = gcd(12, homTarget);

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-600">Homomorphisms f: ℤ₁₂ → ℤ_n (Count = gcd(12, n))</div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {([6, 8, 12] as const).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setHomTarget(n)}
                className={`px-3 py-1 text-xs font-mono font-medium rounded-md transition-colors ${
                  homTarget === n ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                ℤ_{n}
              </button>
            ))}
          </div>
        </div>
        <svg viewBox="0 0 420 130" className="w-full h-36 bg-slate-50 border border-slate-200 rounded-lg">
          <rect x="24" y="22" width="120" height="82" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="84" y="52" textAnchor="middle" className="fill-slate-900 text-sm font-mono font-bold">G = ℤ₁₂</text>
          <text x="84" y="72" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">|G| = 12</text>
          <text x="84" y="90" textAnchor="middle" className="fill-blue-700 text-[10px] font-mono">ker(f) ◁ ℤ₁₂</text>

          <line x1="144" y1="63" x2="270" y2="63" stroke="#0F172A" strokeWidth="2" />
          <text x="207" y="52" textAnchor="middle" className="fill-slate-700 text-xs font-mono">f(a + b) = f(a) + f(b)</text>
          <text x="207" y="82" textAnchor="middle" className="fill-emerald-700 text-[11px] font-mono font-semibold">
            {count} homomorphisms
          </text>

          <rect x="276" y="22" width="120" height="82" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          <text x="336" y="52" textAnchor="middle" className="fill-slate-900 text-sm font-mono font-bold">H = ℤ_{homTarget}</text>
          <text x="336" y="72" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">|H| = {homTarget}</text>
          <text x="336" y="90" textAnchor="middle" className="fill-emerald-700 text-[10px] font-mono">G/ker(f) ≅ im(f)</text>
        </svg>
      </div>
    );
  }

  // rings-fields
  const tiers = [
    { name: 'Ring (R, +, ·)', desc: '(R,+) Abelian, (R,·) Semigroup, Distributive', ex: '2ℤ, M₂(ℝ)' },
    { name: 'Commutative Ring with Unity', desc: '+ Commutative · and identity 1 ≠ 0', ex: 'ℤ₆, ℤ₁₂' },
    { name: 'Integral Domain', desc: '+ No zero divisors (a·b = 0 ⇒ a=0 or b=0)', ex: 'ℤ, ℤ[x]' },
    { name: 'Field (F, +, ·)', desc: '+ Every non-zero element is a unit (a⁻¹ ∈ F)', ex: 'ℚ, ℝ, GF(pⁿ)' },
  ];

  return (
    <div className="space-y-2">
      {tiers.map((t, i) => (
        <div
          key={t.name}
          className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white"
        >
          <div>
            <div className="text-xs font-semibold text-slate-900">
              {i + 1}. {t.name}
            </div>
            <div className="text-xs text-slate-500">{t.desc}</div>
          </div>
          <div className="font-mono text-xs text-blue-700 bg-blue-50 px-2.5 py-1 rounded">
            {t.ex}
          </div>
        </div>
      ))}
    </div>
  );
};
