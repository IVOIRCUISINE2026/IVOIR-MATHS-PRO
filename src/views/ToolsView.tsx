import React, { useMemo, useState } from 'react';
import {
  AngleMode,
  arrangement,
  combination,
  evaluateExpression,
  factorial,
  formatFrNumber,
} from '../lib/mathEval';
import { FormulaBox, MathFormula } from '../components/MathFormula';

type ToolId =
  | 'scientific'
  | 'discriminant'
  | 'probabilities'
  | 'logarithms'
  | 'derivatives'
  | 'converter'
  | 'trigtable';

const TOOL_TABS: Array<{ id: ToolId; label: string }> = [
  { id: 'scientific', label: 'Calculatrice' },
  { id: 'discriminant', label: 'Discriminant Δ' },
  { id: 'probabilities', label: 'Probabilités' },
  { id: 'logarithms', label: 'Logarithmes' },
  { id: 'derivatives', label: 'Dérivées' },
  { id: 'converter', label: 'Convertisseur' },
  { id: 'trigtable', label: 'Valeurs trigo' },
];

export const ToolsView: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolId>('scientific');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#172B20]">
          Outils mathématiques
        </h1>
        <p className="mt-1 text-sm text-[#172B20]/75">
          Sept calculatrices et tables de référence fonctionnant 100 % hors connexion.
        </p>
      </div>

      {/* Tool Tabs */}
      <div className="flex flex-wrap gap-1.5 rounded-2xl bg-[#F1F8F3] p-1.5">
        {TOOL_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTool(t.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTool === t.id
                ? 'bg-[#138A45] text-white'
                : 'text-[#172B20]/80 hover:bg-white/70 hover:text-[#172B20]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTool === 'scientific' && <ScientificCalculator />}
      {activeTool === 'discriminant' && <DiscriminantCalculator />}
      {activeTool === 'probabilities' && <ProbabilityCalculator />}
      {activeTool === 'logarithms' && <LogarithmCalculator />}
      {activeTool === 'derivatives' && <DerivativeCalculator />}
      {activeTool === 'converter' && <UnitConverter />}
      {activeTool === 'trigtable' && <TrigValuesTable />}
    </div>
  );
};

/* ---------------- 1. CALCULATRICE SCIENTIFIQUE ---------------- */
const ScientificCalculator: React.FC = () => {
  const [expr, setExpr] = useState('2 * sin(30) + sqrt(16)');
  const [angleMode, setAngleMode] = useState<AngleMode>('DEG');
  const [history, setHistory] = useState<Array<{ expr: string; res: string }>>([]);

  const evaluated = useMemo(() => {
    if (!expr.trim()) return { ok: true as const, value: '0' };
    try {
      const val = evaluateExpression(expr, angleMode);
      return { ok: true as const, value: formatFrNumber(val, 8) };
    } catch (err) {
      return { ok: false as const, error: (err as Error).message };
    }
  }, [expr, angleMode]);

  const append = (token: string) => setExpr((prev) => prev + token);

  const commitEval = () => {
    if (evaluated.ok && expr.trim()) {
      setHistory((prev) => [{ expr, res: evaluated.value }, ...prev].slice(0, 6));
      setExpr(evaluated.value.replace(',', '.'));
    }
  };

  const keys = [
    ['sin(', 'cos(', 'tan(', 'ln(', 'log('],
    ['sqrt(', '(', ')', '^', '!'],
    ['7', '8', '9', '/', 'pi'],
    ['4', '5', '6', '*', 'e'],
    ['1', '2', '3', '-', 'exp('],
    ['0', '.', '+', 'C', '='],
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7 min-w-0 rounded-3xl border border-[#138A45]/20 bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-[#172B20]">
            Calculatrice scientifique
          </h2>
          <div className="flex items-center gap-1 rounded-xl bg-[#F1F8F3] p-1">
            {(['DEG', 'RAD'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setAngleMode(m)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold cursor-pointer ${
                  angleMode === m ? 'bg-[#138A45] text-white' : 'text-[#087A3A]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-[#138A45]/20 bg-[#F1F8F3] p-4">
          <input
            type="text"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitEval();
            }}
            aria-label="Expression mathématique"
            className="w-full bg-transparent font-mono text-base text-[#172B20] focus:outline-none"
            placeholder="Tape une expression : (3+5)^2 / 4"
          />
          <div className="mt-2 flex items-center justify-between border-t border-[#138A45]/10 pt-2">
            <span className="text-xs text-[#087A3A]">Résultat ({angleMode})</span>
            {evaluated.ok ? (
              <span className="font-mono text-2xl font-bold text-[#138A45] tabular-nums">
                {evaluated.value}
              </span>
            ) : (
              <span className="text-xs font-medium text-red-700">{evaluated.error}</span>
            )}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-5 gap-2">
          {keys.flat().map((k) => {
            const isEquals = k === '=';
            const isClear = k === 'C';
            return (
              <button
                key={k}
                type="button"
                onClick={() => {
                  if (isEquals) commitEval();
                  else if (isClear) setExpr('');
                  else append(k);
                }}
                className={`min-h-[44px] rounded-xl font-mono text-sm font-semibold transition-colors cursor-pointer ${
                  isEquals
                    ? 'bg-[#138A45] text-white hover:bg-[#087A3A]'
                    : isClear
                    ? 'bg-red-50 text-red-700 hover:bg-red-100'
                    : 'border border-[#138A45]/15 bg-[#F1F8F3] text-[#172B20] hover:bg-[#A5D6A7]/30'
                }`}
              >
                {k === '*' ? '×' : k === '/' ? '÷' : k === 'pi' ? 'π' : k === 'sqrt(' ? '√(' : k}
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-5 min-w-0 rounded-3xl border border-[#138A45]/18 bg-[#F1F8F3] p-6">
        <h3 className="font-display text-base font-bold text-[#172B20]">
          Historique des calculs
        </h3>
        {history.length === 0 ? (
          <p className="mt-3 text-sm text-[#172B20]/70">
            Appuie sur <strong>=</strong> ou <strong>Entrée</strong> pour enregistrer tes calculs ici.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {history.map((h, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setExpr(h.expr)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl bg-white px-3.5 py-2.5 text-left font-mono text-xs hover:border-[#138A45] cursor-pointer"
                >
                  <span className="truncate text-[#172B20]/80">{h.expr}</span>
                  <span className="font-bold text-[#138A45] tabular-nums shrink-0">= {h.res}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

/* ---------------- 2. CALCULATRICE DE DISCRIMINANT ---------------- */
const DiscriminantCalculator: React.FC = () => {
  const [aStr, setAStr] = useState('1');
  const [bStr, setBStr] = useState('-5');
  const [cStr, setCStr] = useState('6');

  const analysis = useMemo(() => {
    const a = Number(aStr.replace(',', '.'));
    const b = Number(bStr.replace(',', '.'));
    const c = Number(cStr.replace(',', '.'));
    if ([a, b, c].some((n) => Number.isNaN(n))) {
      return { valid: false as const, error: 'Saisis des nombres réels valides.' };
    }
    if (a === 0) {
      if (b === 0) {
        return {
          valid: false as const,
          error: 'Pour le second degré, a doit être non nul (a ≠ 0).',
        };
      }
      const x = -c / b;
      return {
        valid: true as const,
        isLinear: true as const,
        x,
      };
    }
    const delta = b * b - 4 * a * c;
    const sum = -b / a;
    const prod = c / a;
    if (delta > 0) {
      const sq = Math.sqrt(delta);
      const x1 = (-b - sq) / (2 * a);
      const x2 = (-b + sq) / (2 * a);
      return { valid: true as const, isLinear: false as const, a, b, c, delta, x1, x2, sum, prod };
    }
    if (delta === 0) {
      const x0 = -b / (2 * a);
      return { valid: true as const, isLinear: false as const, a, b, c, delta, x0, sum, prod };
    }
    return { valid: true as const, isLinear: false as const, a, b, c, delta, sum, prod };
  }, [aStr, bStr, cStr]);

  return (
    <div className="rounded-3xl border border-[#138A45]/20 bg-white p-6 space-y-5">
      <div>
        <h2 className="font-display text-lg font-bold text-[#172B20]">
          Résolveur d’équation du second degré : <MathFormula latex="ax^2 + bx + c = 0" />
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Coefficient a', val: aStr, set: setAStr },
          { label: 'Coefficient b', val: bStr, set: setBStr },
          { label: 'Coefficient c', val: cStr, set: setCStr },
        ].map((field) => (
          <div key={field.label}>
            <label className="block text-xs font-semibold text-[#087A3A]">{field.label}</label>
            <input
              type="text"
              value={field.val}
              onChange={(e) => field.set(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2.5 font-mono text-base text-[#172B20] focus:border-[#138A45] focus:bg-white focus:outline-none"
            />
          </div>
        ))}
      </div>

      {!analysis.valid ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {analysis.error}
        </p>
      ) : analysis.isLinear ? (
        <div className="rounded-2xl bg-[#F1F8F3] p-5 text-sm">
          <p className="font-semibold text-[#087A3A]">Équation du premier degré (a = 0) :</p>
          <p className="mt-2 font-mono text-base font-bold text-[#172B20]">
            x = {formatFrNumber(analysis.x)}
          </p>
        </div>
      ) : (
        <div className="space-y-4 rounded-2xl border border-[#138A45]/15 bg-[#F1F8F3] p-4 sm:p-5 min-w-0">
          <FormulaBox
            latex={`\\Delta = (${analysis.b})^2 - 4(${analysis.a})(${analysis.c}) = ${formatFrNumber(
              analysis.delta
            )}`}
            variant="compact"
            className="bg-white"
          />

          {analysis.delta > 0 && analysis.x1 !== undefined && analysis.x2 !== undefined && (
            <div className="space-y-2 min-w-0">
              <p className="text-sm font-semibold text-[#087A3A]">
                Comme Δ &gt; 0, il existe deux racines réelles distinctes :
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="min-w-0 rounded-xl bg-white p-3.5 text-center">
                  <MathFormula latex={`x_1 = ${formatFrNumber(analysis.x1)}`} fit />
                </div>
                <div className="min-w-0 rounded-xl bg-white p-3.5 text-center">
                  <MathFormula latex={`x_2 = ${formatFrNumber(analysis.x2)}`} fit />
                </div>
              </div>
              <p className="text-xs text-[#172B20]/75 tabular-nums">
                Somme x₁ + x₂ = {formatFrNumber(analysis.sum)} · Produit x₁x₂ ={' '}
                {formatFrNumber(analysis.prod)}
              </p>
            </div>
          )}

          {analysis.delta === 0 && analysis.x0 !== undefined && (
            <div className="space-y-2 min-w-0">
              <p className="text-sm font-semibold text-[#087A3A]">
                Comme Δ = 0, l’équation admet une racine double :
              </p>
              <div className="min-w-0 rounded-xl bg-white p-3.5 text-center">
                <MathFormula latex={`x_0 = ${formatFrNumber(analysis.x0)}`} fit />
              </div>
            </div>
          )}

          {analysis.delta < 0 && (
            <p className="text-sm font-semibold text-[#087A3A]">
              Comme Δ &lt; 0, l’équation n’admet aucune solution réelle (<MathFormula latex="S_{\mathbb{R}} = \emptyset" />).
            </p>
          )}
        </div>
      )}
    </div>
  );
};

/* ---------------- 3. CALCULATRICE DE PROBABILITÉS ---------------- */
const ProbabilityCalculator: React.FC = () => {
  const [n, setN] = useState(5);
  const [k, setK] = useState(2);
  const [pA, setPA] = useState('0.4');
  const [pB, setPB] = useState('0.5');
  const [pInter, setPInter] = useState('0.15');

  const combResult = useMemo(() => {
    try {
      return {
        ok: true as const,
        factN: factorial(n),
        c: combination(n, k),
        a: arrangement(n, k),
      };
    } catch (e) {
      return { ok: false as const, error: (e as Error).message };
    }
  }, [n, k]);

  const probResult = useMemo(() => {
    const a = Number(pA.replace(',', '.'));
    const b = Number(pB.replace(',', '.'));
    const inter = Number(pInter.replace(',', '.'));
    if ([a, b, inter].some((x) => Number.isNaN(x) || x < 0 || x > 1)) {
      return { ok: false as const, error: 'Chaque probabilité doit être comprise entre 0 et 1.' };
    }
    const union = a + b - inter;
    if (union > 1 + 1e-9 || inter > Math.min(a, b) + 1e-9) {
      return { ok: false as const, error: 'Valeurs incompatibles : P(A∩B) ≤ min(P(A), P(B)) et P(A∪B) ≤ 1.' };
    }
    return {
      ok: true as const,
      union: Math.min(1, Math.max(0, union)),
      condBA: a > 0 ? inter / a : null,
      condAB: b > 0 ? inter / b : null,
    };
  }, [pA, pB, pInter]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="min-w-0 rounded-3xl border border-[#138A45]/20 bg-white p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#172B20]">
          Dénombrement : <MathFormula latex="n!,\; C(n,k),\; A(n,k)" />
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#087A3A]">Entier n</label>
            <input
              type="number"
              min={0}
              max={170}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="mt-1.5 w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2.5 font-mono text-base"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#087A3A]">Entier k</label>
            <input
              type="number"
              min={0}
              max={170}
              value={k}
              onChange={(e) => setK(Number(e.target.value))}
              className="mt-1.5 w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2.5 font-mono text-base"
            />
          </div>
        </div>
        {!combResult.ok ? (
          <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-700">{combResult.error}</p>
        ) : (
          <dl className="space-y-2 rounded-2xl bg-[#F1F8F3] p-4 text-sm tabular-nums">
            <div className="flex justify-between">
              <dt>Combinaisons C({n}, {k})</dt>
              <dd className="font-mono font-bold text-[#138A45]">{combResult.c}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Arrangements A({n}, {k})</dt>
              <dd className="font-mono font-bold text-[#138A45]">{combResult.a}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Factorielle {n}!</dt>
              <dd className="font-mono font-bold text-[#138A45]">{combResult.factN}</dd>
            </div>
          </dl>
        )}
      </div>

      <div className="min-w-0 rounded-3xl border border-[#138A45]/20 bg-white p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#172B20]">
          Réunion & probabilité conditionnelle
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'P(A)', val: pA, set: setPA },
            { label: 'P(B)', val: pB, set: setPB },
            { label: 'P(A ∩ B)', val: pInter, set: setPInter },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-xs font-semibold text-[#087A3A]">{f.label}</label>
              <input
                type="text"
                value={f.val}
                onChange={(e) => f.set(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3 py-2 font-mono text-sm"
              />
            </div>
          ))}
        </div>

        {!probResult.ok ? (
          <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-700">{probResult.error}</p>
        ) : (
          <dl className="space-y-2 rounded-2xl bg-[#F1F8F3] p-4 text-sm tabular-nums">
            <div className="flex justify-between">
              <dt><MathFormula latex="P(A \cup B)" /></dt>
              <dd className="font-mono font-bold text-[#138A45]">{formatFrNumber(probResult.union, 4)}</dd>
            </div>
            <div className="flex justify-between">
              <dt><MathFormula latex="P(B \mid A)" /></dt>
              <dd className="font-mono font-bold text-[#138A45]">
                {probResult.condBA !== null ? formatFrNumber(probResult.condBA, 4) : 'P(A) = 0'}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt><MathFormula latex="P(A \mid B)" /></dt>
              <dd className="font-mono font-bold text-[#138A45]">
                {probResult.condAB !== null ? formatFrNumber(probResult.condAB, 4) : 'P(B) = 0'}
              </dd>
            </div>
          </dl>
        )}
      </div>
    </div>
  );
};

/* ---------------- 4. CALCULATRICE DE LOGARITHMES ---------------- */
const LogarithmCalculator: React.FC = () => {
  const [xStr, setXStr] = useState('10');
  const [baseStr, setBaseStr] = useState('2');

  const logRes = useMemo(() => {
    const x = Number(xStr.replace(',', '.'));
    const a = Number(baseStr.replace(',', '.'));
    if (Number.isNaN(x) || x <= 0) {
      return { ok: false as const, error: 'L’argument x doit être strictement positif (x > 0).' };
    }
    const lnX = Math.log(x);
    const log10X = Math.log10(x);
    const expX = x <= 700 ? Math.exp(x) : Infinity;
    const baseValid = !Number.isNaN(a) && a > 0 && a !== 1;
    const logBase = baseValid ? Math.log(x) / Math.log(a) : null;
    return { ok: true as const, x, a, lnX, log10X, expX, logBase, baseValid };
  }, [xStr, baseStr]);

  return (
    <div className="rounded-3xl border border-[#138A45]/20 bg-white p-6 space-y-5">
      <h2 className="font-display text-lg font-bold text-[#172B20]">
        Logarithmes & exponentielle
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-[#087A3A]">Nombre x (&gt; 0)</label>
          <input
            type="text"
            value={xStr}
            onChange={(e) => setXStr(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2.5 font-mono text-base"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#087A3A]">Base a (a &gt; 0, a ≠ 1)</label>
          <input
            type="text"
            value={baseStr}
            onChange={(e) => setBaseStr(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2.5 font-mono text-base"
          />
        </div>
      </div>

      {!logRes.ok ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{logRes.error}</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-[#F1F8F3] p-4">
            <p className="text-xs text-[#087A3A]"><MathFormula latex={`\\ln(${logRes.x})`} /></p>
            <p className="mt-1 font-mono text-lg font-bold text-[#172B20] tabular-nums">
              {formatFrNumber(logRes.lnX, 6)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F1F8F3] p-4">
            <p className="text-xs text-[#087A3A]"><MathFormula latex={`\\log_{10}(${logRes.x})`} /></p>
            <p className="mt-1 font-mono text-lg font-bold text-[#172B20] tabular-nums">
              {formatFrNumber(logRes.log10X, 6)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F1F8F3] p-4">
            <p className="text-xs text-[#087A3A]">
              <MathFormula latex={`\\log_{${logRes.baseValid ? logRes.a : 'a'}}(${logRes.x})`} />
            </p>
            <p className="mt-1 font-mono text-lg font-bold text-[#172B20] tabular-nums">
              {logRes.logBase !== null ? formatFrNumber(logRes.logBase, 6) : 'Base invalide'}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F1F8F3] p-4">
            <p className="text-xs text-[#087A3A]"><MathFormula latex={`e^{${logRes.x}}`} /></p>
            <p className="mt-1 font-mono text-lg font-bold text-[#172B20] tabular-nums">
              {Number.isFinite(logRes.expX) ? formatFrNumber(logRes.expX, 4) : 'Très grand'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------------- 5. CALCULATRICE DE DÉRIVÉES SIMPLES ---------------- */
type DerivKind = 'poly' | 'inv' | 'sqrt' | 'exp' | 'ln' | 'sin' | 'cos';

const DerivativeCalculator: React.FC = () => {
  const [kind, setKind] = useState<DerivKind>('poly');
  const [a, setA] = useState(3);
  const [n, setN] = useState(2);
  const [x0, setX0] = useState(2);

  const deriv = useMemo(() => {
    switch (kind) {
      case 'poly': {
        const fx = `${a}x^{${n}}`;
        const fpx = n === 0 ? '0' : `${a * n}x^{${n - 1}}`;
        const val = n === 0 ? 0 : a * n * Math.pow(x0, n - 1);
        return { fx, fpx, val, domain: 'ℝ' };
      }
      case 'inv': {
        const fx = `\\frac{${a}}{x}`;
        const fpx = `-\\frac{${a}}{x^2}`;
        const val = x0 === 0 ? NaN : -a / (x0 * x0);
        return { fx, fpx, val, domain: 'x ≠ 0' };
      }
      case 'sqrt': {
        const fx = `${a}\\sqrt{x}`;
        const fpx = `\\frac{${a}}{2\\sqrt{x}}`;
        const val = x0 <= 0 ? NaN : a / (2 * Math.sqrt(x0));
        return { fx, fpx, val, domain: 'x > 0' };
      }
      case 'exp': {
        const fx = `${a}e^{${n}x}`;
        const fpx = `${a * n}e^{${n}x}`;
        const val = a * n * Math.exp(n * x0);
        return { fx, fpx, val, domain: 'ℝ' };
      }
      case 'ln': {
        const fx = `${a}\\ln(x)`;
        const fpx = `\\frac{${a}}{x}`;
        const val = x0 <= 0 ? NaN : a / x0;
        return { fx, fpx, val, domain: 'x > 0' };
      }
      case 'sin': {
        const fx = `${a}\\sin(${n}x)`;
        const fpx = `${a * n}\\cos(${n}x)`;
        const val = a * n * Math.cos(n * x0);
        return { fx, fpx, val, domain: 'ℝ (radians)' };
      }
      case 'cos': {
        const fx = `${a}\\cos(${n}x)`;
        const fpx = `${-a * n}\\sin(${n}x)`;
        const val = -a * n * Math.sin(n * x0);
        return { fx, fpx, val, domain: 'ℝ (radians)' };
      }
    }
  }, [kind, a, n, x0]);

  return (
    <div className="rounded-3xl border border-[#138A45]/20 bg-white p-6 space-y-5">
      <h2 className="font-display text-lg font-bold text-[#172B20]">
        Calculatrice de dérivées usuelles
      </h2>

      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'poly', label: 'axⁿ' },
            { id: 'inv', label: 'a/x' },
            { id: 'sqrt', label: 'a√x' },
            { id: 'exp', label: 'aeⁿˣ' },
            { id: 'ln', label: 'a ln(x)' },
            { id: 'sin', label: 'a sin(nx)' },
            { id: 'cos', label: 'a cos(nx)' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setKind(item.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${
              kind === item.id
                ? 'bg-[#138A45] text-white'
                : 'bg-[#F1F8F3] text-[#087A3A] hover:bg-[#A5D6A7]/30'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-semibold text-[#087A3A]">Coefficient a</label>
          <input
            type="number"
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="mt-1.5 w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3 py-2 font-mono text-sm"
          />
        </div>
        {(kind === 'poly' || kind === 'exp' || kind === 'sin' || kind === 'cos') && (
          <div>
            <label className="block text-xs font-semibold text-[#087A3A]">Paramètre n</label>
            <input
              type="number"
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="mt-1.5 w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3 py-2 font-mono text-sm"
            />
          </div>
        )}
        <div>
          <label className="block text-xs font-semibold text-[#087A3A]">Évaluer en x₀</label>
          <input
            type="number"
            step="0.5"
            value={x0}
            onChange={(e) => setX0(Number(e.target.value))}
            className="mt-1.5 w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3 py-2 font-mono text-sm"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 rounded-2xl bg-[#F1F8F3] p-5">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#087A3A]">Fonction f(x)</p>
          <div className="mt-2 min-w-0">
            <MathFormula latex={`f(x) = ${deriv.fx}`} fit align="left" />
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#087A3A]">Fonction dérivée f&apos;(x)</p>
          <div className="mt-2 min-w-0 font-semibold text-[#138A45]">
            <MathFormula latex={`f'(x) = ${deriv.fpx}`} fit align="left" />
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#087A3A]">
            Nombre dérivé f&apos;({x0}) · Domaine : {deriv.domain}
          </p>
          <p className="mt-2 font-mono text-lg font-bold text-[#172B20] tabular-nums">
            {Number.isFinite(deriv.val) ? formatFrNumber(deriv.val, 5) : 'Hors domaine'}
          </p>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 6. CONVERTISSEUR D'UNITÉS ---------------- */
const UNIT_GROUPS = {
  Longueur: {
    base: 'm',
    units: { mm: 0.001, cm: 0.01, dm: 0.1, m: 1, km: 1000 },
  },
  Aire: {
    base: 'm²',
    units: { 'cm²': 0.0001, 'm²': 1, are: 100, hectare: 10000, 'km²': 1000000 },
  },
  Volume: {
    base: 'L',
    units: { mL: 0.001, cL: 0.01, L: 1, 'dm³': 1, 'm³': 1000 },
  },
  Angle: {
    base: 'rad',
    units: { degrés: Math.PI / 180, radians: 1, grades: Math.PI / 200 },
  },
  Masse: {
    base: 'kg',
    units: { mg: 0.000001, g: 0.001, kg: 1, tonne: 1000 },
  },
} as const;

type UnitGroupKey = keyof typeof UNIT_GROUPS;

const UnitConverter: React.FC = () => {
  const [group, setGroup] = useState<UnitGroupKey>('Longueur');
  const unitKeys = Object.keys(UNIT_GROUPS[group].units);
  const [fromUnit, setFromUnit] = useState<string>('km');
  const [toUnit, setToUnit] = useState<string>('m');
  const [valueStr, setValueStr] = useState('1');

  const handleGroupChange = (g: UnitGroupKey) => {
    setGroup(g);
    const keys = Object.keys(UNIT_GROUPS[g].units);
    setFromUnit(keys[0]);
    setToUnit(keys[keys.length - 1]);
  };

  const result = useMemo(() => {
    const val = Number(valueStr.replace(',', '.'));
    if (Number.isNaN(val)) return 'Saisie invalide';
    const map = UNIT_GROUPS[group].units as Record<string, number>;
    const fFactor = map[fromUnit] ?? 1;
    const tFactor = map[toUnit] ?? 1;
    return formatFrNumber((val * fFactor) / tFactor, 8);
  }, [group, fromUnit, toUnit, valueStr]);

  return (
    <div className="rounded-3xl border border-[#138A45]/20 bg-white p-6 space-y-5">
      <h2 className="font-display text-lg font-bold text-[#172B20]">
        Convertisseur d’unités scientifiques
      </h2>

      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(UNIT_GROUPS) as UnitGroupKey[]).map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => handleGroupChange(g)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${
              group === g
                ? 'bg-[#138A45] text-white'
                : 'bg-[#F1F8F3] text-[#087A3A] hover:bg-[#A5D6A7]/30'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-3 items-end">
        <div>
          <label className="block text-xs font-semibold text-[#087A3A]">Valeur</label>
          <input
            type="text"
            value={valueStr}
            onChange={(e) => setValueStr(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-4 py-2.5 font-mono text-base"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#087A3A]">De l’unité</label>
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3 py-2.5 text-sm font-medium"
          >
            {unitKeys.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#087A3A]">Vers l’unité</label>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#138A45]/25 bg-[#F1F8F3] px-3 py-2.5 text-sm font-medium"
          >
            {unitKeys.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-2xl bg-[#F1F8F3] p-5 text-center">
        <p className="text-xs text-[#087A3A]">Équivalence exacte</p>
        <p className="mt-1 font-mono text-2xl font-bold text-[#138A45] tabular-nums">
          {valueStr || '0'} {fromUnit} = {result} {toUnit}
        </p>
      </div>
    </div>
  );
};

/* ---------------- 7. TABLEAU DES VALEURS TRIGONOMÉTRIQUES ---------------- */
const TRIG_ROWS = [
  { deg: '0°', rad: '0', radVal: 0, sin: '0', cos: '1', tan: '0' },
  { deg: '30°', rad: '\\frac{\\pi}{6}', radVal: Math.PI / 6, sin: '\\frac{1}{2}', cos: '\\frac{\\sqrt{3}}{2}', tan: '\\frac{\\sqrt{3}}{3}' },
  { deg: '45°', rad: '\\frac{\\pi}{4}', radVal: Math.PI / 4, sin: '\\frac{\\sqrt{2}}{2}', cos: '\\frac{\\sqrt{2}}{2}', tan: '1' },
  { deg: '60°', rad: '\\frac{\\pi}{3}', radVal: Math.PI / 3, sin: '\\frac{\\sqrt{3}}{2}', cos: '\\frac{1}{2}', tan: '\\sqrt{3}' },
  { deg: '90°', rad: '\\frac{\\pi}{2}', radVal: Math.PI / 2, sin: '1', cos: '0', tan: '\\text{Non définie}' },
  { deg: '180°', rad: '\\pi', radVal: Math.PI, sin: '0', cos: '-1', tan: '0' },
  { deg: '270°', rad: '\\frac{3\\pi}{2}', radVal: (3 * Math.PI) / 2, sin: '-1', cos: '0', tan: '\\text{Non définie}' },
  { deg: '360°', rad: '2\\pi', radVal: 2 * Math.PI, sin: '0', cos: '1', tan: '0' },
];

const TrigValuesTable: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(1);
  const current = TRIG_ROWS[selectedIdx];
  const cx = 100 + 72 * Math.cos(current.radVal);
  const cy = 100 - 72 * Math.sin(current.radVal);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-8 min-w-0 rounded-3xl border border-[#138A45]/20 bg-white p-5 sm:p-6">
        <h2 className="font-display text-lg font-bold text-[#172B20]">
          Tableau des valeurs trigonométriques remarquables
        </h2>
        <p className="mt-1 text-xs text-[#172B20]/70">
          Clique sur une ligne pour visualiser le point associé sur le cercle trigonométrique.
        </p>

        <div className="mt-4 w-full max-w-full overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#138A45]/20 text-xs font-semibold text-[#087A3A]">
                <th className="py-2.5 pr-2 sm:pr-3">Degrés</th>
                <th className="py-2.5 px-2 sm:px-3">Radians</th>
                <th className="py-2.5 px-2 sm:px-3">sin(x)</th>
                <th className="py-2.5 px-2 sm:px-3">cos(x)</th>
                <th className="py-2.5 pl-2 sm:pl-3">tan(x)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#138A45]/10">
              {TRIG_ROWS.map((row, idx) => (
                <tr
                  key={row.deg}
                  onClick={() => setSelectedIdx(idx)}
                  className={`cursor-pointer transition-colors ${
                    selectedIdx === idx ? 'bg-[#F1F8F3] font-semibold' : 'hover:bg-[#F1F8F3]/50'
                  }`}
                >
                  <td className="py-3 pr-2 sm:pr-3 font-mono tabular-nums">{row.deg}</td>
                  <td className="py-3 px-2 sm:px-3"><MathFormula latex={row.rad} /></td>
                  <td className="py-3 px-2 sm:px-3"><MathFormula latex={row.sin} /></td>
                  <td className="py-3 px-2 sm:px-3"><MathFormula latex={row.cos} /></td>
                  <td className="py-3 pl-2 sm:pl-3"><MathFormula latex={row.tan} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Unit Circle SVG */}
      <div className="lg:col-span-4 min-w-0 rounded-3xl border border-[#138A45]/20 bg-[#F1F8F3] p-6 flex flex-col items-center justify-center text-center">
        <h3 className="font-display text-base font-bold text-[#172B20]">
          Cercle trigonométrique ({current.deg})
        </h3>
        <svg viewBox="0 0 200 200" className="mt-4 h-48 w-48">
          <line x1="16" y1="100" x2="184" y2="100" stroke="#138A45" strokeOpacity="0.3" strokeWidth="1.5" />
          <line x1="100" y1="16" x2="100" y2="184" stroke="#138A45" strokeOpacity="0.3" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="72" fill="none" stroke="#138A45" strokeWidth="2" />
          {/* Projection lines */}
          <line x1={cx} y1={cy} x2={cx} y2="100" stroke="#087A3A" strokeDasharray="3 3" strokeWidth="1.5" />
          <line x1={cx} y1={cy} x2="100" y2={cy} stroke="#087A3A" strokeDasharray="3 3" strokeWidth="1.5" />
          {/* Radius vector */}
          <line x1="100" y1="100" x2={cx} y2={cy} stroke="#138A45" strokeWidth="2.5" />
          <circle cx={cx} cy={cy} r="5.5" fill="#138A45" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
        <div className="mt-3 flex flex-wrap justify-center gap-4 text-xs text-[#172B20]">
          <span>cos = <MathFormula latex={current.cos} /></span>
          <span>sin = <MathFormula latex={current.sin} /></span>
        </div>
      </div>
    </div>
  );
};
