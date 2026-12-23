/**
 * Offline Zero-Dependency LaTeX-to-MathML Typesetter
 * for 'Cơ sở Lý thuyết Truyền tin' (co-so-ly-thuyet-truyen-tin).
 *
 * Uses 100% DOM createElementNS (zero innerHTML / zero eval / zero external CDNs).
 * Exports pure AST functions (parseLatexToAst, splitMathSegments) testable in Node
 * without a browser DOM, plus DOM renderers (renderMathText, typesetMathInElement,
 * installGlobalMathObserver).
 */

const MATH_NS = 'http://www.w3.org/1998/Math/MathML';

const GREEK_MAP = {
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  epsilon: 'ϵ',
  varepsilon: 'ε',
  zeta: 'ζ',
  eta: 'η',
  theta: 'θ',
  vartheta: 'ϑ',
  iota: 'ι',
  kappa: 'κ',
  lambda: 'λ',
  mu: 'μ',
  nu: 'ν',
  xi: 'ξ',
  pi: 'π',
  varpi: 'ϖ',
  rho: 'ρ',
  varrho: 'ϱ',
  sigma: 'σ',
  varsigma: 'ς',
  tau: 'τ',
  upsilon: 'υ',
  phi: 'ϕ',
  varphi: 'φ',
  chi: 'χ',
  psi: 'ψ',
  omega: 'ω',
  Gamma: 'Γ',
  Delta: 'Δ',
  Theta: 'Θ',
  Lambda: 'Λ',
  Xi: 'Ξ',
  Pi: 'Π',
  Sigma: 'Σ',
  Upsilon: 'Υ',
  Phi: 'Φ',
  Psi: 'Ψ',
  Omega: 'Ω'
};

const SYMBOL_MAP = {
  infty: { ch: '∞', tag: 'mn' },
  partial: { ch: '∂', tag: 'mo' },
  nabla: { ch: '∇', tag: 'mo' },
  pm: { ch: '±', tag: 'mo' },
  mp: { ch: '∓', tag: 'mo' },
  times: { ch: '×', tag: 'mo' },
  cdot: { ch: '·', tag: 'mo' },
  ast: { ch: '*', tag: 'mo' },
  star: { ch: '⋆', tag: 'mo' },
  div: { ch: '÷', tag: 'mo' },
  oplus: { ch: '⊕', tag: 'mo' },
  ominus: { ch: '⊖', tag: 'mo' },
  otimes: { ch: '⊗', tag: 'mo' },
  circ: { ch: '∘', tag: 'mo' },
  bullet: { ch: '•', tag: 'mo' },
  ne: { ch: '≠', tag: 'mo' },
  neq: { ch: '≠', tag: 'mo' },
  le: { ch: '≤', tag: 'mo' },
  leq: { ch: '≤', tag: 'mo' },
  ge: { ch: '≥', tag: 'mo' },
  geq: { ch: '≥', tag: 'mo' },
  approx: { ch: '≈', tag: 'mo' },
  equiv: { ch: '≡', tag: 'mo' },
  cong: { ch: '≅', tag: 'mo' },
  sim: { ch: '∼', tag: 'mo' },
  simeq: { ch: '≃', tag: 'mo' },
  propto: { ch: '∝', tag: 'mo' },
  ll: { ch: '≪', tag: 'mo' },
  gg: { ch: '≫', tag: 'mo' },
  mid: { ch: '|', tag: 'mo' },
  parallel: { ch: '∥', tag: 'mo' },
  perp: { ch: '⊥', tag: 'mo' },
  in: { ch: '∈', tag: 'mo' },
  notin: { ch: '∉', tag: 'mo' },
  ni: { ch: '∋', tag: 'mo' },
  subset: { ch: '⊂', tag: 'mo' },
  subseteq: { ch: '⊆', tag: 'mo' },
  supset: { ch: '⊃', tag: 'mo' },
  supseteq: { ch: '⊇', tag: 'mo' },
  cup: { ch: '∪', tag: 'mo' },
  cap: { ch: '∩', tag: 'mo' },
  setminus: { ch: '∖', tag: 'mo' },
  emptyset: { ch: '∅', tag: 'mi' },
  varnothing: { ch: '∅', tag: 'mi' },
  forall: { ch: '∀', tag: 'mo' },
  exists: { ch: '∃', tag: 'mo' },
  neg: { ch: '¬', tag: 'mo' },
  land: { ch: '∧', tag: 'mo' },
  lor: { ch: '∨', tag: 'mo' },
  to: { ch: '→', tag: 'mo' },
  rightarrow: { ch: '→', tag: 'mo' },
  leftarrow: { ch: '←', tag: 'mo' },
  leftrightarrow: { ch: '↔', tag: 'mo' },
  Rightarrow: { ch: '⇒', tag: 'mo' },
  Leftarrow: { ch: '⇐', tag: 'mo' },
  Leftrightarrow: { ch: '⇔', tag: 'mo' },
  iff: { ch: '⇔', tag: 'mo' },
  mapsto: { ch: '↦', tag: 'mo' },
  dots: { ch: '…', tag: 'mo' },
  ldots: { ch: '…', tag: 'mo' },
  cdots: { ch: '⋯', tag: 'mo' },
  vdots: { ch: '⋮', tag: 'mo' },
  ddots: { ch: '⋱', tag: 'mo' },
  lfloor: { ch: '⌊', tag: 'mo' },
  rfloor: { ch: '⌋', tag: 'mo' },
  lceil: { ch: '⌈', tag: 'mo' },
  rceil: { ch: '⌉', tag: 'mo' },
  langle: { ch: '⟨', tag: 'mo' },
  rangle: { ch: '⟩', tag: 'mo' },
  prime: { ch: '′', tag: 'mo' },
  degree: { ch: '°', tag: 'mo' }
};

const BIG_OPS = {
  sum: { ch: '∑', underOver: true },
  prod: { ch: '∏', underOver: true },
  coprod: { ch: '∐', underOver: true },
  bigcup: { ch: '⋃', underOver: true },
  bigcap: { ch: '⋂', underOver: true },
  int: { ch: '∫', underOver: false },
  iint: { ch: '∬', underOver: false },
  oint: { ch: '∮', underOver: false },
  lim: { ch: 'lim', underOver: true, isTextOp: true },
  limsup: { ch: 'lim sup', underOver: true, isTextOp: true },
  liminf: { ch: 'lim inf', underOver: true, isTextOp: true },
  max: { ch: 'max', underOver: true, isTextOp: true },
  min: { ch: 'min', underOver: true, isTextOp: true },
  sup: { ch: 'sup', underOver: true, isTextOp: true },
  inf: { ch: 'inf', underOver: true, isTextOp: true },
  arg: { ch: 'arg', underOver: true, isTextOp: true }
};

const FUNC_OPS = new Set([
  'log', 'ln', 'lg', 'exp',
  'sin', 'cos', 'tan', 'cot', 'sec', 'csc',
  'arcsin', 'arccos', 'arctan', 'sinh', 'cosh', 'tanh',
  'sgn', 'sinc', 'rect', 'tri', 'det', 'dim', 'ker', 'deg',
  'gcd', 'mod', 'bmod', 'Pr'
]);

const ACCENT_MAP = {
  hat: '^',
  widehat: '^',
  tilde: '~',
  widetilde: '~',
  bar: '¯',
  overline: '¯',
  underline: '_',
  vec: '→',
  dot: '˙',
  ddot: '¨'
};

const SPACE_WIDTHS = {
  ',': '0.167em',
  ':': '0.222em',
  ';': '0.278em',
  '!': '-0.167em',
  ' ': '0.25em',
  quad: '1em',
  qquad: '2em'
};

const ESCAPED_LITERALS = {
  '{': '{',
  '}': '}',
  '%': '%',
  '$': '$',
  '&': '&',
  '#': '#',
  _: '_',
  '|': '∥'
};

/**
 * Split mixed prose + LaTeX string into ordered segments:
 *   { type: 'text', value }
 *   { type: 'math', value, display: boolean, raw }
 */
export function splitMathSegments(input) {
  const str = String(input ?? '');
  if (!str) return [];

  const segments = [];
  let i = 0;
  let textBuf = '';

  const flushText = () => {
    if (textBuf) {
      segments.push({ type: 'text', value: textBuf });
      textBuf = '';
    }
  };

  while (i < str.length) {
    // Handle escaped dollar sign `\$` outside math
    if (str[i] === '\\' && str[i + 1] === '$') {
      textBuf += '$';
      i += 2;
      continue;
    }

    // Display \[ ... \]
    if (str[i] === '\\' && str[i + 1] === '[') {
      const end = findClosingDelimiter(str, i + 2, '\\]');
      if (end !== -1) {
        flushText();
        const inner = str.slice(i + 2, end).trim();
        segments.push({ type: 'math', display: true, value: inner, raw: str.slice(i, end + 2) });
        i = end + 2;
        continue;
      }
    }

    // Inline \( ... \)
    if (str[i] === '\\' && str[i + 1] === '(') {
      const end = findClosingDelimiter(str, i + 2, '\\)');
      if (end !== -1) {
        flushText();
        const inner = str.slice(i + 2, end).trim();
        segments.push({ type: 'math', display: false, value: inner, raw: str.slice(i, end + 2) });
        i = end + 2;
        continue;
      }
    }

    // Display $$ ... $$
    if (str[i] === '$' && str[i + 1] === '$') {
      const end = findClosingDelimiter(str, i + 2, '$$');
      if (end !== -1) {
        flushText();
        const inner = str.slice(i + 2, end).trim();
        segments.push({ type: 'math', display: true, value: inner, raw: str.slice(i, end + 2) });
        i = end + 2;
        continue;
      }
    }

    // Inline $ ... $ (strict guard to avoid accidental currency `$100 ... $200`)
    if (str[i] === '$') {
      const end = findSingleDollarEnd(str, i + 1);
      if (end !== -1) {
        const inner = str.slice(i + 1, end);
        if (inner && !/^\s/.test(inner) && !/\s$/.test(inner) && !/^\d[\d.,]*$/.test(inner)) {
          flushText();
          segments.push({ type: 'math', display: false, value: inner.trim(), raw: str.slice(i, end + 1) });
          i = end + 1;
          continue;
        }
      }
    }

    textBuf += str[i];
    i += 1;
  }

  flushText();
  return segments;
}

function findClosingDelimiter(str, start, delim) {
  let idx = start;
  while (idx < str.length) {
    if (str[idx] === '\\' && str.slice(idx, idx + 2) === '\\' + delim[0] && delim.startsWith('$$')) {
      idx += 2;
      continue;
    }
    if (str.startsWith(delim, idx)) {
      return idx;
    }
    idx += 1;
  }
  return -1;
}

function findSingleDollarEnd(str, start) {
  let idx = start;
  while (idx < str.length) {
    if (str[idx] === '\n') return -1;
    if (str[idx] === '\\' && idx + 1 < str.length) {
      idx += 2;
      continue;
    }
    if (str[idx] === '$') {
      if (str[idx + 1] === '$') return -1;
      return idx;
    }
    idx += 1;
  }
  return -1;
}

/**
 * Tokenize a TeX math expression string.
 */
export function tokenizeLatex(tex) {
  const src = String(tex ?? '');
  const tokens = [];
  let i = 0;

  while (i < src.length) {
    const ch = src[i];

    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }

    // Backslash commands or linebreaks `\\`
    if (ch === '\\') {
      if (src[i + 1] === '\\') {
        tokens.push({ type: 'rowsep', value: '\\\\' });
        i += 2;
        continue;
      }
      const next = src[i + 1];
      if (next && !/[a-zA-Z]/.test(next)) {
        tokens.push({ type: 'cmd', value: next });
        i += 2;
        continue;
      }
      let j = i + 1;
      while (j < src.length && /[a-zA-Z]/.test(src[j])) j += 1;
      const cmd = src.slice(i + 1, j);
      if (cmd === 'text' || cmd === 'mathrm' || cmd === 'mathbf' || cmd === 'operatorname' || cmd === 'mathsf' || cmd === 'mathbb' || cmd === 'mathcal') {
        // Capture braced text raw so Vietnamese diacritics and spaces inside \text{...} stay intact
        let k = j;
        while (k < src.length && /\s/.test(src[k])) k += 1;
        if (src[k] === '{') {
          let depth = 1;
          let p = k + 1;
          while (p < src.length && depth > 0) {
            if (src[p] === '\\') {
              p += 2;
              continue;
            }
            if (src[p] === '{') depth += 1;
            else if (src[p] === '}') depth -= 1;
            p += 1;
          }
          const rawArg = src.slice(k + 1, p - 1);
          tokens.push({ type: 'textcmd', cmd, value: rawArg });
          i = p;
          continue;
        }
      }
      tokens.push({ type: 'cmd', value: cmd });
      i = j;
      continue;
    }

    if (ch === '{') {
      tokens.push({ type: 'lbrace', value: '{' });
      i += 1;
      continue;
    }
    if (ch === '}') {
      tokens.push({ type: 'rbrace', value: '}' });
      i += 1;
      continue;
    }
    if (ch === '^') {
      tokens.push({ type: 'sup', value: '^' });
      i += 1;
      continue;
    }
    if (ch === '_') {
      tokens.push({ type: 'sub', value: '_' });
      i += 1;
      continue;
    }
    if (ch === '&') {
      tokens.push({ type: 'colsep', value: '&' });
      i += 1;
      continue;
    }
    if (ch === '\'') {
      let primes = '\'';
      let j = i + 1;
      while (j < src.length && src[j] === '\'') {
        primes += '\'';
        j += 1;
      }
      tokens.push({ type: 'prime', value: primes.replace(/'/g, '′') });
      i = j;
      continue;
    }

    // Numeric literals (including 0.5)
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < src.length && /[0-9.]/.test(src[j])) {
        if (src[j] === '.' && !/[0-9]/.test(src[j + 1] || '')) break;
        j += 1;
      }
      tokens.push({ type: 'num', value: src.slice(i, j) });
      i = j;
      continue;
    }

    // Letters (single math identifier token per Latin char so `dx` or `p_i` parses cleanly, except inside \text)
    if (/[a-zA-Z]/.test(ch)) {
      tokens.push({ type: 'ident', value: ch });
      i += 1;
      continue;
    }

    // Operators / punctuation
    tokens.push({ type: 'op', value: ch });
    i += 1;
  }

  return tokens;
}

/**
 * Parse LaTeX math expression into an AST `{ type: 'row', items: [...] }`.
 */
export function parseLatexToAst(tex) {
  const tokens = tokenizeLatex(tex);
  let pos = 0;

  function peek() {
    return tokens[pos] || null;
  }

  function next() {
    const t = tokens[pos] || null;
    pos += 1;
    return t;
  }

  function readBracedRawGroupText() {
    const tok = peek();
    if (!tok || tok.type !== 'lbrace') return '';
    next();
    let out = '';
    let depth = 1;
    while (pos < tokens.length && depth > 0) {
      const t = next();
      if (t.type === 'lbrace') depth += 1;
      else if (t.type === 'rbrace') {
        depth -= 1;
        if (depth === 0) break;
      }
      out += t.value;
    }
    return out;
  }

  function readBracketOptional() {
    if (!peek() || peek().type !== 'op' || peek().value !== '[') return null;
    next();
    const items = [];
    while (pos < tokens.length) {
      const t = peek();
      if (t.type === 'op' && t.value === ']') {
        next();
        break;
      }
      items.push(parseScriptedAtom());
    }
    return { type: 'row', items };
  }

  function parseGroup(stopPredicate = null) {
    const items = [];
    while (pos < tokens.length) {
      const t = peek();
      if (stopPredicate && stopPredicate(t)) break;
      if (t.type === 'rbrace') break;
      items.push(parseScriptedAtom());
    }
    return { type: 'row', items };
  }

  function parseRequiredArg() {
    const t = peek();
    if (!t) return { type: 'row', items: [] };
    if (t.type === 'lbrace') {
      next();
      const row = parseGroup();
      if (peek()?.type === 'rbrace') next();
      return row;
    }
    const atom = parseBaseAtom();
    return atom ? { type: 'row', items: [atom] } : { type: 'row', items: [] };
  }

  function parseMatrixBody(envName) {
    const rows = [[]];
    while (pos < tokens.length) {
      const t = peek();
      if (t.type === 'cmd' && t.value === 'end') {
        next();
        readBracedRawGroupText();
        break;
      }
      if (t.type === 'rowsep') {
        next();
        rows.push([]);
        continue;
      }
      if (t.type === 'colsep') {
        next();
        continue;
      }
      const cell = parseGroup((tok) =>
        tok.type === 'colsep' ||
        tok.type === 'rowsep' ||
        (tok.type === 'cmd' && tok.value === 'end')
      );
      rows[rows.length - 1].push(cell);
      if (peek()?.type === 'colsep') {
        next();
        // Handle trailing empty cell if immediately followed by rowsep or \end
        if (!peek() || peek().type === 'rowsep' || (peek().type === 'cmd' && peek().value === 'end')) {
          rows[rows.length - 1].push({ type: 'row', items: [] });
        }
      }
    }
    return { type: 'matrix', env: envName, rows };
  }

  function parseBaseAtom() {
    const t = next();
    if (!t) return null;

    if (t.type === 'lbrace') {
      const inner = parseGroup();
      if (peek()?.type === 'rbrace') next();
      return inner;
    }

    if (t.type === 'num') return { type: 'mn', value: t.value };
    if (t.type === 'ident') return { type: 'mi', value: t.value };
    if (t.type === 'prime') return { type: 'mo', value: t.value };

    if (t.type === 'textcmd') {
      if (t.cmd === 'operatorname') return { type: 'mi', variant: 'normal', value: t.value, isOpName: true };
      if (t.cmd === 'mathbf') return { type: 'mi', variant: 'bold', value: t.value };
      if (t.cmd === 'mathrm') return { type: 'mi', variant: 'normal', value: t.value };
      if (t.cmd === 'mathbb') {
        const map = { R: 'ℝ', Z: 'ℤ', N: 'ℕ', C: 'ℂ', Q: 'ℚ' };
        return { type: 'mi', variant: 'double-struck', value: map[t.value] || t.value };
      }
      if (t.cmd === 'mathcal') {
        const map = { H: 'ℋ', N: '𝒩', F: 'ℱ', L: 'ℒ' };
        return { type: 'mi', variant: 'script', value: map[t.value] || t.value };
      }
      return { type: 'mtext', value: t.value };
    }

    if (t.type === 'op') {
      return { type: 'mo', value: t.value };
    }

    if (t.type === 'cmd') {
      const cmd = t.value;

      if (cmd in SPACE_WIDTHS) {
        return { type: 'mspace', width: SPACE_WIDTHS[cmd] };
      }
      if (cmd in ESCAPED_LITERALS) {
        return { type: 'mo', value: ESCAPED_LITERALS[cmd] };
      }
      if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') {
        const num = parseRequiredArg();
        const den = parseRequiredArg();
        return { type: 'frac', num, den };
      }
      if (cmd === 'binom') {
        const top = parseRequiredArg();
        const bottom = parseRequiredArg();
        return { type: 'binom', top, bottom };
      }
      if (cmd === 'sqrt') {
        const degree = readBracketOptional();
        const body = parseRequiredArg();
        return { type: 'sqrt', degree, body };
      }
      if (cmd in ACCENT_MAP) {
        const body = parseRequiredArg();
        return {
          type: cmd === 'underline' ? 'under' : 'over',
          accent: ACCENT_MAP[cmd],
          body
        };
      }
      if (cmd === 'left') {
        const openTok = next();
        const openDelim = delimiterText(openTok);
        const inner = parseGroup((tok) => tok.type === 'cmd' && tok.value === 'right');
        let closeDelim = '';
        if (peek()?.type === 'cmd' && peek().value === 'right') {
          next();
          closeDelim = delimiterText(next());
        }
        return { type: 'fenced', open: openDelim, close: closeDelim, body: inner };
      }
      if (cmd === 'begin') {
        const env = readBracedRawGroupText() || 'matrix';
        return parseMatrixBody(env);
      }
      if (cmd === 'pmod') {
        const inner = parseRequiredArg();
        return { type: 'pmod', body: inner };
      }
      if (cmd in BIG_OPS) {
        return { type: 'bigop', op: BIG_OPS[cmd] };
      }
      if (FUNC_OPS.has(cmd)) {
        return { type: 'funcop', value: cmd === 'bmod' ? 'mod' : cmd };
      }
      if (cmd in GREEK_MAP) {
        return { type: 'mi', value: GREEK_MAP[cmd] };
      }
      if (cmd in SYMBOL_MAP) {
        const sym = SYMBOL_MAP[cmd];
        return { type: sym.tag, value: sym.ch };
      }
      // Safe fallback for unknown command
      return { type: 'mi', variant: 'normal', value: cmd };
    }

    return null;
  }

  function delimiterText(tok) {
    if (!tok) return '';
    if (tok.type === 'op') return tok.value === '.' ? '' : tok.value;
    if (tok.type === 'cmd') {
      if (tok.value in ESCAPED_LITERALS) return ESCAPED_LITERALS[tok.value];
      if (tok.value in SYMBOL_MAP) return SYMBOL_MAP[tok.value].ch;
      if (tok.value === '.') return '';
      return tok.value;
    }
    return tok.value || '';
  }

  function parseScriptedAtom() {
    let base = parseBaseAtom();
    if (!base) return { type: 'mtext', value: '' };

    let sub = null;
    let sup = null;

    while (pos < tokens.length) {
      const t = peek();
      if (t.type === 'sub' && !sub) {
        next();
        sub = parseRequiredArg();
      } else if (t.type === 'sup' && !sup) {
        next();
        sup = parseRequiredArg();
      } else if (t.type === 'prime' && !sup) {
        next();
        sup = { type: 'row', items: [{ type: 'mo', value: t.value }] };
      } else {
        break;
      }
    }

    if (sub || sup) {
      return { type: 'scripted', base, sub, sup };
    }
    return base;
  }

  return parseGroup();
}

function mEl(doc, tag, attrs = {}, children = []) {
  const node = doc.createElementNS(MATH_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== undefined && v !== null) node.setAttribute(k, String(v));
  }
  for (const child of children) {
    if (child) node.appendChild(child);
  }
  return node;
}

function astNodeToMathML(node, doc, displayMode) {
  if (!node) return mEl(doc, 'mrow');

  switch (node.type) {
    case 'row': {
      const children = (node.items || []).map((it) => astNodeToMathML(it, doc, displayMode));
      if (children.length === 1) return children[0];
      return mEl(doc, 'mrow', {}, children);
    }
    case 'mn': {
      const el = mEl(doc, 'mn');
      el.textContent = node.value;
      return el;
    }
    case 'mi': {
      const attrs = node.variant ? { mathvariant: node.variant } : {};
      const el = mEl(doc, 'mi', attrs);
      el.textContent = node.value;
      return el;
    }
    case 'mo': {
      const attrs = {};
      if (node.value === ',' || node.value === ';') attrs.separator = 'true';
      const el = mEl(doc, 'mo', attrs);
      el.textContent = node.value;
      return el;
    }
    case 'mtext': {
      const el = mEl(doc, 'mtext');
      el.textContent = node.value;
      return el;
    }
    case 'mspace': {
      return mEl(doc, 'mspace', { width: node.width });
    }
    case 'funcop': {
      const mi = mEl(doc, 'mi', { mathvariant: 'normal' });
      mi.textContent = node.value;
      return mi;
    }
    case 'bigop': {
      const attrs = node.op.isTextOp ? { mathvariant: 'normal' } : { largeop: 'true', movablelimits: 'true' };
      const tag = node.op.isTextOp ? 'mo' : 'mo';
      const opEl = mEl(doc, tag, attrs);
      opEl.textContent = node.op.ch;
      return opEl;
    }
    case 'frac': {
      return mEl(doc, 'mfrac', {}, [
        astNodeToMathML(node.num, doc, displayMode),
        astNodeToMathML(node.den, doc, displayMode)
      ]);
    }
    case 'binom': {
      const frac = mEl(doc, 'mfrac', { linethickness: '0' }, [
        astNodeToMathML(node.top, doc, displayMode),
        astNodeToMathML(node.bottom, doc, displayMode)
      ]);
      const l = mEl(doc, 'mo');
      l.textContent = '(';
      const r = mEl(doc, 'mo');
      r.textContent = ')';
      return mEl(doc, 'mrow', {}, [l, frac, r]);
    }
    case 'sqrt': {
      const bodyEl = astNodeToMathML(node.body, doc, displayMode);
      if (node.degree) {
        return mEl(doc, 'mroot', {}, [bodyEl, astNodeToMathML(node.degree, doc, displayMode)]);
      }
      return mEl(doc, 'msqrt', {}, [bodyEl]);
    }
    case 'over': {
      const op = mEl(doc, 'mo', { stretchy: node.accent === '¯' ? 'true' : 'false' });
      op.textContent = node.accent;
      return mEl(doc, 'mover', { accent: 'true' }, [astNodeToMathML(node.body, doc, displayMode), op]);
    }
    case 'under': {
      const op = mEl(doc, 'mo', { stretchy: 'true' });
      op.textContent = '_';
      return mEl(doc, 'munder', { accentunder: 'true' }, [astNodeToMathML(node.body, doc, displayMode), op]);
    }
    case 'fenced': {
      const kids = [];
      if (node.open) {
        const l = mEl(doc, 'mo', { stretchy: 'true' });
        l.textContent = node.open;
        kids.push(l);
      }
      kids.push(astNodeToMathML(node.body, doc, displayMode));
      if (node.close) {
        const r = mEl(doc, 'mo', { stretchy: 'true' });
        r.textContent = node.close;
        kids.push(r);
      }
      return mEl(doc, 'mrow', {}, kids);
    }
    case 'pmod': {
      const l = mEl(doc, 'mo');
      l.textContent = '(';
      const modText = mEl(doc, 'mi', { mathvariant: 'normal' });
      modText.textContent = 'mod';
      const space = mEl(doc, 'mspace', { width: '0.28em' });
      const r = mEl(doc, 'mo');
      r.textContent = ')';
      return mEl(doc, 'mrow', {}, [
        mEl(doc, 'mspace', { width: '0.5em' }),
        l, modText, space, astNodeToMathML(node.body, doc, displayMode), r
      ]);
    }
    case 'matrix': {
      const trs = node.rows.map((rowCells) =>
        mEl(doc, 'mtr', {}, rowCells.map((cell) => mEl(doc, 'mtd', {}, [astNodeToMathML(cell, doc, displayMode)])))
      );
      const table = mEl(doc, 'mtable', node.env === 'cases' ? { columnalign: 'left left' } : {}, trs);
      const fenceMap = {
        bmatrix: ['[', ']'],
        pmatrix: ['(', ')'],
        vmatrix: ['|', '|'],
        cases: ['{', ''],
        matrix: ['', '']
      };
      const [openF, closeF] = fenceMap[node.env] || ['', ''];
      const kids = [];
      if (openF) {
        const l = mEl(doc, 'mo', { stretchy: 'true' });
        l.textContent = openF;
        kids.push(l);
      }
      kids.push(table);
      if (closeF) {
        const r = mEl(doc, 'mo', { stretchy: 'true' });
        r.textContent = closeF;
        kids.push(r);
      }
      return mEl(doc, 'mrow', {}, kids);
    }
    case 'scripted': {
      const baseEl = astNodeToMathML(node.base, doc, displayMode);
      const subEl = node.sub ? astNodeToMathML(node.sub, doc, displayMode) : null;
      const supEl = node.sup ? astNodeToMathML(node.sup, doc, displayMode) : null;

      const useUnderOver = displayMode && node.base.type === 'bigop' && node.base.op.underOver;
      if (subEl && supEl) {
        return mEl(doc, useUnderOver ? 'munderover' : 'msubsup', {}, [baseEl, subEl, supEl]);
      }
      if (subEl) {
        return mEl(doc, useUnderOver ? 'munder' : 'msub', {}, [baseEl, subEl]);
      }
      return mEl(doc, useUnderOver ? 'mover' : 'msup', {}, [baseEl, supEl]);
    }
    default:
      return mEl(doc, 'mrow');
  }
}

/**
 * Convert a single TeX expression into an HTML5 `<math>` element.
 */
export function renderLatexToMathElement(tex, { display = false, doc = document } = {}) {
  const ast = parseLatexToAst(tex);
  const math = mEl(doc, 'math', {
    xmlns: MATH_NS,
    display: display ? 'block' : 'inline'
  });
  if (ast.type === 'row') {
    for (const item of ast.items) {
      math.appendChild(astNodeToMathML(item, doc, display));
    }
  } else {
    math.appendChild(astNodeToMathML(ast, doc, display));
  }
  return math;
}

/**
 * Render mixed Vietnamese prose + LaTeX string into a safe DocumentFragment.
 */
export function renderMathText(text, doc = document) {
  const frag = doc.createDocumentFragment();
  const segments = splitMathSegments(text);
  for (const seg of segments) {
    if (seg.type === 'text') {
      frag.appendChild(doc.createTextNode(seg.value));
    } else if (seg.display) {
      const wrap = doc.createElement('div');
      wrap.className = 'cslttt-math-display';
      wrap.setAttribute('role', 'math');
      wrap.setAttribute('aria-label', seg.value);
      wrap.setAttribute('data-math-typeset', '1');
      wrap.appendChild(renderLatexToMathElement(seg.value, { display: true, doc }));
      frag.appendChild(wrap);
    } else {
      const mathEl = renderLatexToMathElement(seg.value, { display: false, doc });
      mathEl.setAttribute('data-math-typeset', '1');
      frag.appendChild(mathEl);
    }
  }
  return frag;
}

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA', 'INPUT', 'SELECT', 'MATH', 'SVG']);

function hasMathDelimiter(str) {
  if (!str) return false;
  if (str.includes('\\(') || str.includes('\\[') || str.includes('$$')) return true;
  const idx = str.indexOf('$');
  return idx !== -1 && str.indexOf('$', idx + 1) !== -1;
}

/**
 * Walk a DOM subtree and convert all LaTeX expressions in text nodes to MathML.
 */
export function typesetMathInElement(root) {
  if (!root || typeof document === 'undefined') return 0;
  const doc = root.ownerDocument || document;
  const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!hasMathDelimiter(node.nodeValue)) return NodeFilter.FILTER_REJECT;
      let cur = node.parentNode;
      while (cur && cur !== root) {
        if (cur.nodeType === 1) {
          if (SKIP_TAGS.has(cur.tagName)) return NodeFilter.FILTER_REJECT;
          if (cur.getAttribute?.('data-math-skip') === '1' || cur.getAttribute?.('data-math-typeset') === '1') {
            return NodeFilter.FILTER_REJECT;
          }
        }
        cur = cur.parentNode;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const targets = [];
  let n;
  while ((n = walker.nextNode()) !== null) {
    targets.push(n);
  }

  let count = 0;
  for (const textNode of targets) {
    const parent = textNode.parentNode;
    if (!parent) continue;
    const segments = splitMathSegments(textNode.nodeValue);
    if (!segments.some((s) => s.type === 'math')) continue;
    if (parent.nodeType === 1 && !parent.hasAttribute('data-cslttt-raw')) {
      parent.setAttribute('data-cslttt-raw', parent.textContent || '');
    }
    const frag = renderMathText(textNode.nodeValue, doc);
    parent.replaceChild(frag, textNode);
    count += 1;
  }
  return count;
}

/**
 * Install a non-reentrant MutationObserver so dynamic Platform views
 * (Giáo trình, 80/20, Luyện tập, Thi thử, Tìm kiếm, Drawer) render MathML automatically.
 */
export function installGlobalMathObserver(targets = [], onAfterMutate = null) {
  if (typeof MutationObserver === 'undefined') return () => {};
  const nodes = targets.filter(Boolean);
  let busy = false;
  let scheduled = false;

  const runPass = () => {
    scheduled = false;
    if (busy) return;
    busy = true;
    try {
      if (typeof onAfterMutate === 'function') {
        onAfterMutate();
      }
      for (const elNode of nodes) {
        typesetMathInElement(elNode);
      }
    } finally {
      busy = false;
    }
  };

  const schedulePass = () => {
    if (busy || scheduled) return;
    scheduled = true;
    queueMicrotask(runPass);
  };

  const observer = new MutationObserver(() => {
    if (!busy) schedulePass();
  });

  for (const elNode of nodes) {
    observer.observe(elNode, { childList: true, subtree: true });
  }

  // Initial synchronous pass
  runPass();

  return () => observer.disconnect();
}
