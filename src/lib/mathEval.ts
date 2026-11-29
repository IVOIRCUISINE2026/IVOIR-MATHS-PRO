// Safe recursive-descent mathematical expression evaluator (no eval / Function)

export type AngleMode = 'DEG' | 'RAD';

interface Token {
  type: 'num' | 'id' | 'op' | 'lparen' | 'rparen' | 'comma';
  value: string;
}

function tokenize(expr: string): Token[] {
  const cleaned = expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/,/g, '.')
    .replace(/π/g, 'pi')
    .replace(/√/g, 'sqrt');

  const tokens: Token[] = [];
  let i = 0;

  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      let numStr = '';
      let dotCount = 0;
      while (i < cleaned.length && /[0-9.]/.test(cleaned[i])) {
        if (cleaned[i] === '.') {
          dotCount++;
          if (dotCount > 1) throw new Error('Nombre décimal invalide');
        }
        numStr += cleaned[i];
        i++;
      }
      tokens.push({ type: 'num', value: numStr });
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      let idStr = '';
      while (i < cleaned.length && /[a-zA-Z0-9]/.test(cleaned[i])) {
        idStr += cleaned[i];
        i++;
      }
      tokens.push({ type: 'id', value: idStr.toLowerCase() });
      continue;
    }
    if ('+-*/^!'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }
    if (ch === '(') {
      tokens.push({ type: 'lparen', value: '(' });
      i++;
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'rparen', value: ')' });
      i++;
      continue;
    }
    if (ch === ';') {
      tokens.push({ type: 'comma', value: ';' });
      i++;
      continue;
    }
    throw new Error(`Caractère non reconnu : "${ch}"`);
  }

  return tokens;
}

export function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('La factorielle exige un entier positif ou nul.');
  }
  if (n > 170) throw new Error('Valeur trop grande pour la factorielle.');
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

export function combination(n: number, k: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(k) || n < 0 || k < 0 || k > n) {
    throw new Error('Exige des entiers avec 0 ≤ k ≤ n.');
  }
  const kk = Math.min(k, n - k);
  let res = 1;
  for (let i = 1; i <= kk; i++) {
    res = (res * (n - kk + i)) / i;
  }
  return Math.round(res);
}

export function arrangement(n: number, k: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(k) || n < 0 || k < 0 || k > n) {
    throw new Error('Exige des entiers avec 0 ≤ k ≤ n.');
  }
  let res = 1;
  for (let i = 0; i < k; i++) {
    res *= n - i;
  }
  return res;
}

export function evaluateExpression(expr: string, angleMode: AngleMode = 'RAD'): number {
  if (!expr.trim()) throw new Error('Expression vide');
  const tokens = tokenize(expr);
  let pos = 0;

  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  const toRad = (val: number) => (angleMode === 'DEG' ? (val * Math.PI) / 180 : val);

  function parseExpression(): number {
    let left = parseTerm();
    while (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number {
    let left = parsePower();
    while (
      peek() &&
      ((peek().type === 'op' && (peek().value === '*' || peek().value === '/')) ||
        peek().type === 'lparen' ||
        peek().type === 'id')
    ) {
      if (peek().type === 'op') {
        const op = consume().value;
        const right = parsePower();
        if (op === '/') {
          if (right === 0) throw new Error('Division par zéro impossible');
          left = left / right;
        } else {
          left = left * right;
        }
      } else {
        // Implicit multiplication (e.g. 2pi, 3(4+1))
        const right = parsePower();
        left = left * right;
      }
    }
    return left;
  }

  function parsePower(): number {
    const base = parseUnary();
    if (peek()?.type === 'op' && peek().value === '^') {
      consume();
      const exponent = parsePower();
      return Math.pow(base, exponent);
    }
    return base;
  }

  function parseUnary(): number {
    if (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const val = parseUnary();
      return op === '-' ? -val : val;
    }
    return parsePostfix();
  }

  function parsePostfix(): number {
    let val = parsePrimary();
    while (peek()?.type === 'op' && peek().value === '!') {
      consume();
      val = factorial(val);
    }
    return val;
  }

  function parsePrimary(): number {
    const tok = peek();
    if (!tok) throw new Error('Expression incomplète');

    if (tok.type === 'num') {
      consume();
      const n = Number(tok.value);
      if (Number.isNaN(n)) throw new Error('Nombre invalide');
      return n;
    }

    if (tok.type === 'lparen') {
      consume();
      const val = parseExpression();
      if (peek()?.type !== 'rparen') throw new Error('Parenthèse fermante manquante');
      consume();
      return val;
    }

    if (tok.type === 'id') {
      consume();
      const name = tok.value;
      if (name === 'pi') return Math.PI;
      if (name === 'e') return Math.E;

      if (peek()?.type !== 'lparen') {
        throw new Error(`Parenthèse attendue après "${name}"`);
      }
      consume();
      const arg = parseExpression();
      if (peek()?.type !== 'rparen') throw new Error('Parenthèse fermante manquante');
      consume();

      switch (name) {
        case 'sin':
          return Math.sin(toRad(arg));
        case 'cos':
          return Math.cos(toRad(arg));
        case 'tan':
          return Math.tan(toRad(arg));
        case 'asin':
          return angleMode === 'DEG' ? (Math.asin(arg) * 180) / Math.PI : Math.asin(arg);
        case 'acos':
          return angleMode === 'DEG' ? (Math.acos(arg) * 180) / Math.PI : Math.acos(arg);
        case 'atan':
          return angleMode === 'DEG' ? (Math.atan(arg) * 180) / Math.PI : Math.atan(arg);
        case 'sqrt':
          if (arg < 0) throw new Error('Racine carrée d’un nombre négatif');
          return Math.sqrt(arg);
        case 'ln':
          if (arg <= 0) throw new Error('ln(x) exige x > 0');
          return Math.log(arg);
        case 'log':
          if (arg <= 0) throw new Error('log(x) exige x > 0');
          return Math.log10(arg);
        case 'exp':
          return Math.exp(arg);
        case 'abs':
          return Math.abs(arg);
        default:
          throw new Error(`Fonction inconnue : ${name}`);
      }
    }

    throw new Error('Syntaxe invalide');
  }

  const result = parseExpression();
  if (pos < tokens.length) throw new Error('Fin d’expression invalide');
  if (!Number.isFinite(result)) throw new Error('Résultat non défini ou infini');
  return Math.abs(result) < 1e-12 ? 0 : Number(result.toPrecision(12));
}

export function formatFrNumber(val: number, decimals = 6): string {
  if (!Number.isFinite(val)) return 'Non défini';
  const rounded = Number(val.toFixed(decimals));
  return rounded.toString().replace('.', ',');
}
