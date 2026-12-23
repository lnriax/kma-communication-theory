/**
 * Independent Mathematical & Coding Verification Solver for 'Cơ sở Lý thuyết Truyền tin'
 * Pure ESM, zero DOM dependencies, zero external packages.
 * Used by:
 *   1. Content & Question Bank verification tests
 *   2. Interactive 'Máy tính Kiểm chứng' inside plugins/comm-studio.js
 */

export function logBase(x, unit = 'bit') {
  if (!(x > 0)) return NaN;
  if (unit === 'bit') return Math.log2(x);
  if (unit === 'nat') return Math.log(x);
  if (unit === 'hart') return Math.log10(x);
  throw new Error(`Unsupported information unit: ${unit}`);
}

export function unitFactorFromBit(unit = 'bit') {
  if (unit === 'bit') return 1;
  if (unit === 'nat') return Math.LN2;
  if (unit === 'hart') return Math.log10(2);
  throw new Error(`Unsupported information unit: ${unit}`);
}

export function selfInfo(p, unit = 'bit') {
  if (p <= 0 || p > 1) return NaN;
  return -logBase(p, unit);
}

export function entropy1D(probs, unit = 'bit') {
  const sum = probs.reduce((s, p) => s + p, 0);
  if (Math.abs(sum - 1) > 1e-6) {
    throw new Error(`Probabilities must sum to 1 (got ${sum})`);
  }
  let H = 0;
  for (const p of probs) {
    if (p > 0) H += -p * logBase(p, unit);
  }
  const s = probs.length;
  const hMax = s > 0 ? logBase(s, unit) : 0;
  const mu = hMax > 0 ? H / hMax : 0;
  const redundancy = hMax > 0 ? 1 - mu : 0;
  return { H, hMax, mu, redundancy, unit };
}

/**
 * Solve a general Discrete Memoryless Channel (DMC).
 * @param {number[]} inputProbs - p(a_i), length s
 * @param {number[][]} transitionMatrix - p(b_j | a_i), shape s x t
 * @param {'bit'|'nat'|'hart'} unit
 */
export function solveDMC(inputProbs, transitionMatrix, unit = 'bit') {
  const s = inputProbs.length;
  const t = transitionMatrix[0]?.length || 0;
  const sumIn = inputProbs.reduce((acc, v) => acc + v, 0);
  if (Math.abs(sumIn - 1) > 1e-6) {
    throw new Error(`Input probabilities must sum to 1 (got ${sumIn})`);
  }
  for (let i = 0; i < s; i++) {
    const rowSum = transitionMatrix[i].reduce((acc, v) => acc + v, 0);
    if (Math.abs(rowSum - 1) > 1e-6) {
      throw new Error(`Transition row ${i} must sum to 1 (got ${rowSum})`);
    }
  }

  const joint = Array.from({ length: s }, (_, i) =>
    Array.from({ length: t }, (_, j) => inputProbs[i] * transitionMatrix[i][j])
  );
  const outputProbs = Array.from({ length: t }, (_, j) =>
    joint.reduce((acc, row) => acc + row[j], 0)
  );
  const backward = Array.from({ length: s }, (_, i) =>
    Array.from({ length: t }, (_, j) => (outputProbs[j] > 0 ? joint[i][j] / outputProbs[j] : 0))
  );

  // Pairwise I(a_i / b_j) = -log p(a_i | b_j) and I(a_i, b_j) = log(p(a_i | b_j) / p(a_i))
  const condSelfInfo = Array.from({ length: s }, (_, i) =>
    Array.from({ length: t }, (_, j) => (backward[i][j] > 0 ? -logBase(backward[i][j], unit) : Infinity))
  );
  const mutualPair = Array.from({ length: s }, (_, i) =>
    Array.from({ length: t }, (_, j) =>
      backward[i][j] > 0 && inputProbs[i] > 0 ? logBase(backward[i][j] / inputProbs[i], unit) : -Infinity
    )
  );

  const H_A = entropy1D(inputProbs, unit).H;
  const H_B = entropy1D(outputProbs, unit).H;

  let H_AB = 0;
  let H_A_given_B = 0;
  let H_B_given_A = 0;
  for (let i = 0; i < s; i++) {
    for (let j = 0; j < t; j++) {
      const pij = joint[i][j];
      if (pij > 0) {
        H_AB += -pij * logBase(pij, unit);
        if (backward[i][j] > 0) H_A_given_B += -pij * logBase(backward[i][j], unit);
        if (transitionMatrix[i][j] > 0) H_B_given_A += -pij * logBase(transitionMatrix[i][j], unit);
      }
    }
  }

  const H_A_given_bj = Array.from({ length: t }, (_, j) => {
    let acc = 0;
    for (let i = 0; i < s; i++) {
      const p = backward[i][j];
      if (p > 0) acc += -p * logBase(p, unit);
    }
    return acc;
  });

  const H_B_given_ai = Array.from({ length: s }, (_, i) => {
    let acc = 0;
    for (let j = 0; j < t; j++) {
      const p = transitionMatrix[i][j];
      if (p > 0) acc += -p * logBase(p, unit);
    }
    return acc;
  });

  const I_AB = H_A - H_A_given_B;

  return {
    unit,
    inputProbs,
    outputProbs,
    joint,
    backward,
    condSelfInfo,
    mutualPair,
    H_A,
    H_B,
    H_AB,
    H_A_given_B,
    H_B_given_A,
    H_A_given_bj,
    H_B_given_ai,
    I_AB
  };
}

/**
 * Solve a Binary Symmetric Channel (BSC) with p(a1) and pCorrect = p(b1|a1) = p(b2|a2).
 */
export function solveBSC(pA1, pCorrect, unit = 'bit', vk = 1) {
  const pA2 = 1 - pA1;
  const pErr = 1 - pCorrect;
  const dmc = solveDMC(
    [pA1, pA2],
    [
      [pCorrect, pErr],
      [pErr, pCorrect]
    ],
    unit
  );
  const hNoise = entropy1D([pCorrect, pErr], unit).H;
  const capacityPerSymbol = logBase(2, unit) - hNoise;
  const capacityRate = vk * capacityPerSymbol;
  const infoRate = vk * dmc.I_AB;
  return {
    ...dmc,
    pCorrect,
    pErr,
    vk,
    capacityPerSymbol,
    capacityRate,
    infoRate
  };
}

export function dbToLinear(db) {
  return Math.pow(10, db / 10);
}

export function shannonHartley(bandwidthHz, snrLinear) {
  return bandwidthHz * Math.log2(1 + snrLinear);
}

export function checkCodeProperties(codewords, radix = 2) {
  const clean = codewords.map((c) => String(c).trim()).filter(Boolean);
  const unique = new Set(clean);
  const isUniqueCodewords = unique.size === clean.length;
  const validAlphabet = clean.every((c) =>
    [...c].every((ch) => {
      const d = Number(ch);
      return Number.isInteger(d) && d >= 0 && d < radix;
    })
  );
  const lengths = clean.map((c) => c.length);
  const isFixedLength = lengths.length > 0 && lengths.every((l) => l === lengths[0]);
  const kraftSum = clean.reduce((acc, c) => acc + Math.pow(radix, -c.length), 0);

  let isPrefix = true;
  const prefixConflicts = [];
  for (let i = 0; i < clean.length; i++) {
    for (let j = 0; j < clean.length; j++) {
      if (i === j) continue;
      if (clean[j].startsWith(clean[i])) {
        isPrefix = false;
        prefixConflicts.push([clean[i], clean[j]]);
      }
    }
  }

  return {
    count: clean.length,
    radix,
    validAlphabet,
    isUniqueCodewords,
    isFixedLength,
    isPrefix,
    prefixConflicts,
    kraftSum,
    satisfiesKraft: kraftSum <= 1 + 1e-12,
    isUsableNoiseless: validAlphabet && isUniqueCodewords && isPrefix
  };
}

/**
 * Build optimal Huffman tree (binary default; supports arbitrary radix m >= 2).
 * KMA convention: upper branch gets `upperLabel` (e.g. '0' or '1'), lower gets `lowerLabel`.
 */
export function buildHuffman(symbols, probs, { radix = 2, branchLabels = null } = {}) {
  if (symbols.length !== probs.length || symbols.length === 0) {
    throw new Error('symbols and probs must be non-empty arrays of equal length');
  }
  const labels = branchLabels || (radix === 2 ? ['0', '1'] : Array.from({ length: radix }, (_, i) => String(i)));
  if (labels.length !== radix) {
    throw new Error(`branchLabels length (${labels.length}) must equal radix (${radix})`);
  }

  let nodes = symbols.map((sym, idx) => ({
    id: idx,
    sym,
    prob: probs[idx],
    children: null
  }));

  // For radix > 2, pad with 0-probability dummy nodes so (N - 1) % (radix - 1) === 0
  if (radix > 2) {
    let dummyIdx = 0;
    while ((nodes.length - 1) % (radix - 1) !== 0) {
      nodes.push({ id: `dummy-${dummyIdx++}`, sym: null, prob: 0, children: null });
    }
  }

  while (nodes.length > 1) {
    nodes.sort((a, b) => b.prob - a.prob || String(a.id).localeCompare(String(b.id)));
    const group = nodes.splice(nodes.length - radix, radix);
    // group[0] has largest prob among merged (upper branch), group[last] smallest (lower branch)
    const mergedProb = group.reduce((acc, n) => acc + n.prob, 0);
    nodes.push({
      id: `merge-${group.map((g) => g.id).join('+')}`,
      sym: null,
      prob: mergedProb,
      children: group
    });
  }

  const codes = {};
  function walk(node, prefix) {
    if (!node.children) {
      if (node.sym !== null) codes[node.sym] = prefix || labels[0];
      return;
    }
    node.children.forEach((child, idx) => {
      walk(child, prefix + labels[idx]);
    });
  }
  walk(nodes[0], '');

  const avgLength = symbols.reduce((acc, sym, idx) => acc + probs[idx] * codes[sym].length, 0);
  const { H } = entropy1D(probs, 'bit');
  const hRadix = H / Math.log2(radix);
  const efficiency = avgLength > 0 ? hRadix / avgLength : 1;

  return {
    codes,
    avgLength,
    entropyBit: H,
    entropyBaseM: hRadix,
    efficiency,
    redundancy: 1 - efficiency
  };
}

export function hammingWeight(bits) {
  const s = String(bits).trim();
  let w = 0;
  for (const ch of s) {
    if (ch === '1') w += 1;
    else if (ch !== '0') throw new Error(`Invalid binary char "${ch}" in ${s}`);
  }
  return w;
}

export function hammingDistance(a, b) {
  const sa = String(a).trim();
  const sb = String(b).trim();
  if (sa.length !== sb.length) throw new Error('Codewords must have equal length');
  let d = 0;
  for (let i = 0; i < sa.length; i++) {
    if (sa[i] !== sb[i]) d += 1;
  }
  return d;
}

export function errorCapability(d0) {
  return {
    d0,
    maxDetectOnly: Math.max(0, d0 - 1),
    maxCorrect: Math.max(0, Math.floor((d0 - 1) / 2))
  };
}

export function encodeLinearBlock(msgBits, genMatrixRows) {
  const u = [...String(msgBits).trim()].map(Number);
  const k = genMatrixRows.length;
  const n = genMatrixRows[0].length;
  if (u.length !== k) throw new Error(`Message length ${u.length} != k=${k}`);
  const out = new Array(n).fill(0);
  for (let r = 0; r < k; r++) {
    if (u[r]) {
      for (let c = 0; c < n; c++) {
        out[c] ^= genMatrixRows[r][c];
      }
    }
  }
  return out.join('');
}

// --- GF(2) Polynomial Arithmetic & Cyclic (n, k) Codec ---
// Polynomials are arrays of 0/1 coefficients [c_0, c_1, ..., c_d] representing c_0 + c_1*x + ... + c_d*x^d

export function trimPoly(p) {
  const arr = p.map((v) => v & 1);
  while (arr.length > 1 && arr[arr.length - 1] === 0) arr.pop();
  return arr;
}

export function polyDegree(p) {
  const t = trimPoly(p);
  if (t.length === 1 && t[0] === 0) return -1;
  return t.length - 1;
}

export function polyAdd(a, b) {
  const len = Math.max(a.length, b.length);
  const out = [];
  for (let i = 0; i < len; i++) {
    out.push(((a[i] || 0) ^ (b[i] || 0)) & 1);
  }
  return trimPoly(out);
}

export function polyMul(a, b) {
  const out = new Array(a.length + b.length).fill(0);
  for (let i = 0; i < a.length; i++) {
    if (!a[i]) continue;
    for (let j = 0; j < b.length; j++) {
      out[i + j] ^= b[j] & 1;
    }
  }
  return trimPoly(out);
}

export function polyDivMod(dividend, divisor) {
  const rem = [...trimPoly(dividend)];
  const div = trimPoly(divisor);
  const degDiv = polyDegree(div);
  if (degDiv < 0) throw new Error('Division by zero polynomial');
  const degRemInit = polyDegree(rem);
  if (degRemInit < degDiv) {
    return { quotient: [0], remainder: rem };
  }
  const qLen = degRemInit - degDiv + 1;
  const quotient = new Array(qLen).fill(0);
  for (let shift = degRemInit - degDiv; shift >= 0; shift--) {
    if ((rem[shift + degDiv] || 0) === 1) {
      quotient[shift] = 1;
      for (let j = 0; j <= degDiv; j++) {
        rem[shift + j] = (rem[shift + j] || 0) ^ div[j];
      }
    }
  }
  return { quotient: trimPoly(quotient), remainder: trimPoly(rem) };
}

export function bitsToPoly(bitsStr, convention = 'kma_lsb_left') {
  const arr = [...String(bitsStr).trim()].map((ch) => {
    if (ch !== '0' && ch !== '1') throw new Error(`Invalid bit "${ch}"`);
    return Number(ch);
  });
  return convention === 'kma_lsb_left' ? arr : [...arr].reverse();
}

export function polyToBits(poly, len, convention = 'kma_lsb_left') {
  const padded = Array.from({ length: len }, (_, i) => (poly[i] || 0) & 1);
  return (convention === 'kma_lsb_left' ? padded : [...padded].reverse()).join('');
}

export function polyToString(poly) {
  const terms = [];
  for (let i = 0; i < poly.length; i++) {
    if (poly[i]) {
      if (i === 0) terms.push('1');
      else if (i === 1) terms.push('x');
      else terms.push(`x^${i}`);
    }
  }
  return terms.length ? terms.join(' + ') : '0';
}

export function parseGeneratorPoly(exprOrBits) {
  const s = String(exprOrBits).trim();
  if (/^[01]+$/.test(s)) {
    // e.g. "1011" in KMA LSB-left means 1 + x^2 + x^3
    return trimPoly([...s].map(Number));
  }
  const coeffs = [];
  const cleaned = s.replace(/\s+/g, '').replace(/^g\(x\)=/i, '');
  for (const part of cleaned.split('+')) {
    if (!part) continue;
    if (part === '1') {
      coeffs[0] = (coeffs[0] || 0) ^ 1;
    } else if (part === 'x') {
      coeffs[1] = (coeffs[1] || 0) ^ 1;
    } else {
      const m = /^x\^?(\d+)$/i.exec(part);
      if (!m) throw new Error(`Cannot parse polynomial term "${part}"`);
      const deg = Number(m[1]);
      coeffs[deg] = (coeffs[deg] || 0) ^ 1;
    }
  }
  for (let i = 0; i < coeffs.length; i++) {
    if (coeffs[i] === undefined) coeffs[i] = 0;
  }
  return trimPoly(coeffs);
}

export function cyclicGeneratorMatrix(gInput, n, k, { convention = 'kma_lsb_left' } = {}) {
  const g = Array.isArray(gInput) ? trimPoly(gInput) : parseGeneratorPoly(gInput);
  const rows = [];
  for (let r = 0; r < k; r++) {
    const shifted = new Array(r).fill(0).concat(g);
    const bits = polyToBits(shifted, n, convention);
    rows.push([...bits].map(Number));
  }
  return rows;
}

/**
 * Systematic Cyclic (n, k) encoding:
 *   M(x) -> x^{n-k} M(x) = q(x)g(x) + R(x) -> C(x) = R(x) + x^{n-k} M(x)
 * In KMA convention (lsb_left): bits = [r_0..r_{n-k-1} | m_0..m_{k-1}].
 * In MSB-left convention: bits = [m_{k-1}..m_0 | r_{n-k-1}..r_0].
 */
export function cyclicEncodeSystematic(msgBits, gInput, n, { convention = 'kma_lsb_left' } = {}) {
  const g = Array.isArray(gInput) ? trimPoly(gInput) : parseGeneratorPoly(gInput);
  const r = polyDegree(g);
  const k = n - r;
  if (String(msgBits).trim().length !== k) {
    throw new Error(`Expected ${k} info bits for (${n},${k}), got ${String(msgBits).trim().length}`);
  }
  const mPoly = bitsToPoly(msgBits, convention);
  const shifted = new Array(r).fill(0).concat(mPoly);
  const { quotient, remainder } = polyDivMod(shifted, g);
  const cPoly = polyAdd(remainder, shifted);
  return {
    n,
    k,
    r,
    convention,
    msgBits: String(msgBits).trim(),
    gPoly: polyToString(g),
    mPoly: polyToString(mPoly),
    shiftedPoly: polyToString(shifted),
    quotientPoly: polyToString(quotient),
    remainderPoly: polyToString(remainder),
    remainderBits: polyToBits(remainder, r, convention),
    codewordBits: polyToBits(cPoly, n, convention),
    codewordPoly: polyToString(cPoly)
  };
}

/**
 * Cyclic single-error syndrome / cyclic-shift decoder ("Thuật toán chia dịch vòng").
 * Shifts vector circularly in polynomial ring mod (x^n + 1):
 *   Multiplying f(x) by x mod (x^n + 1) shifts coefficients right by 1 in [a_0..a_{n-1}] (KMA LSB-left).
 *   When W(rem) <= t (default t=1), error in shifted frame is rem(x); shift back to recover e(x) and c(x).
 */
export function cyclicDecodeSingleError(receivedBits, gInput, n, { convention = 'kma_lsb_left', t = 1 } = {}) {
  const g = Array.isArray(gInput) ? trimPoly(gInput) : parseGeneratorPoly(gInput);
  const vBits = String(receivedBits).trim();
  if (vBits.length !== n) {
    throw new Error(`Received length ${vBits.length} != n=${n}`);
  }
  const vPoly = bitsToPoly(vBits, convention);
  let cur = Array.from({ length: n }, (_, i) => (vPoly[i] || 0) & 1);

  const steps = [];
  for (let shift = 0; shift < n; shift++) {
    const { remainder } = polyDivMod(cur, g);
    const weight = remainder.reduce((acc, b) => acc + b, 0);
    steps.push({
      shift,
      shiftedBits: polyToBits(cur, n, convention),
      remainderPoly: polyToString(remainder),
      remainderWeight: weight
    });

    if (weight === 0 && shift === 0) {
      return {
        valid: true,
        hasError: false,
        shifts: 0,
        errorPoly: '0',
        errorBits: '0'.repeat(n),
        correctedBits: vBits,
        correctedPoly: polyToString(vPoly),
        steps
      };
    }

    if (weight <= t) {
      // Corrected in shifted frame: cur + remainder
      const correctedShifted = polyAdd(cur, remainder);
      // Shift back by `shift` steps: divide by x^shift mod (x^n + 1) == multiply by x^{n - shift} mod (x^n + 1)
      const back = Array.from({ length: n }, (_, i) => correctedShifted[(i + shift) % n] || 0);
      const errPoly = Array.from({ length: n }, (_, i) => (remainder[(i + shift) % n] || 0) & 1);
      return {
        valid: true,
        hasError: true,
        shifts: shift,
        errorPoly: polyToString(errPoly),
        errorBits: polyToBits(errPoly, n, convention),
        correctedBits: polyToBits(back, n, convention),
        correctedPoly: polyToString(back),
        steps
      };
    }

    // Multiply by x mod (x^n + 1): new[0] = old[n-1], new[i] = old[i-1]
    cur = [cur[n - 1], ...cur.slice(0, n - 1)];
  }

  return {
    valid: false,
    hasError: true,
    shifts: n,
    errorPoly: null,
    errorBits: null,
    correctedBits: null,
    correctedPoly: null,
    steps
  };
}
