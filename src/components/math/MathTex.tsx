"use client";

import { useEffect, useMemo, useState } from "react";

declare global {
  interface Window {
    katex?: {
      renderToString: (
        tex: string,
        options?: {
          displayMode?: boolean;
          throwOnError?: boolean;
          strict?: boolean | string;
        }
      ) => string;
    };
  }
}

const KATEX_VERSION = "0.16.11";
const KATEX_CSS_URL = `https://cdn.jsdelivr.net/npm/katex@${KATEX_VERSION}/dist/katex.min.css`;
const KATEX_JS_URL = `https://cdn.jsdelivr.net/npm/katex@${KATEX_VERSION}/dist/katex.min.js`;

let katexLoadPromise: Promise<boolean> | null = null;

function ensureKatexLoaded(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.katex && typeof window.katex.renderToString === "function") {
    return Promise.resolve(true);
  }
  if (katexLoadPromise) return katexLoadPromise;

  katexLoadPromise = new Promise<boolean>((resolve) => {
    try {
      if (!document.querySelector('link[data-katex-css="true"]')) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = KATEX_CSS_URL;
        link.crossOrigin = "anonymous";
        link.setAttribute("data-katex-css", "true");
        document.head.appendChild(link);
      }

      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[data-katex-js="true"]'
      );
      if (existingScript) {
        existingScript.addEventListener("load", () => resolve(Boolean(window.katex)), {
          once: true,
        });
        existingScript.addEventListener("error", () => resolve(false), { once: true });
        return;
      }

      const script = document.createElement("script");
      script.src = KATEX_JS_URL;
      script.async = true;
      script.crossOrigin = "anonymous";
      script.setAttribute("data-katex-js", "true");
      script.onload = () => resolve(Boolean(window.katex));
      script.onerror = () => resolve(false);
      document.head.appendChild(script);
    } catch {
      resolve(false);
    }
  });

  return katexLoadPromise;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const SYMBOLS: Record<string, string> = {
  alpha: "α",
  beta: "β",
  gamma: "γ",
  delta: "δ",
  epsilon: "ϵ",
  varepsilon: "ε",
  zeta: "ζ",
  eta: "η",
  theta: "θ",
  vartheta: "ϑ",
  iota: "ι",
  kappa: "κ",
  varkappa: "ϰ",
  lambda: "λ",
  mu: "μ",
  nu: "ν",
  xi: "ξ",
  pi: "π",
  varpi: "ϖ",
  rho: "ρ",
  varrho: "ϱ",
  sigma: "σ",
  varsigma: "ς",
  tau: "τ",
  upsilon: "υ",
  phi: "ϕ",
  varphi: "φ",
  chi: "χ",
  psi: "ψ",
  omega: "ω",
  Gamma: "Γ",
  Delta: "Δ",
  Theta: "Θ",
  Lambda: "Λ",
  Xi: "Ξ",
  Pi: "Π",
  Sigma: "Σ",
  Upsilon: "Υ",
  Phi: "Φ",
  Psi: "Ψ",
  Omega: "Ω",
  partial: "∂",
  nabla: "∇",
  infty: "∞",
  hbar: "ℏ",
  ell: "ℓ",
  aleph: "ℵ",
  wp: "℘",
  Re: "ℜ",
  Im: "ℑ",
  int: "∫",
  iint: "∬",
  iiint: "∭",
  oint: "∮",
  sum: "∑",
  prod: "∏",
  coprod: "∐",
  bigcup: "⋃",
  bigcap: "⋂",
  bigoplus: "⨁",
  bigotimes: "⨂",
  pm: "±",
  mp: "∓",
  times: "×",
  cdot: "·",
  ast: "∗",
  star: "⋆",
  circ: "∘",
  bullet: "•",
  div: "÷",
  oplus: "⊕",
  otimes: "⊗",
  wedge: "∧",
  vee: "∨",
  cap: "∩",
  cup: "∪",
  setminus: "∖",
  le: "≤",
  leq: "≤",
  ge: "≥",
  geq: "≥",
  neq: "≠",
  ne: "≠",
  approx: "≈",
  equiv: "≡",
  cong: "≅",
  sim: "∼",
  simeq: "≃",
  propto: "∝",
  ll: "≪",
  gg: "≫",
  subset: "⊂",
  subseteq: "⊆",
  supset: "⊃",
  supseteq: "⊇",
  in: "∈",
  notin: "∉",
  ni: "∋",
  forall: "∀",
  exists: "∃",
  nexists: "∄",
  neg: "¬",
  lnot: "¬",
  land: "∧",
  lor: "∨",
  implies: "⇒",
  iff: "⇔",
  to: "→",
  rightarrow: "→",
  leftarrow: "←",
  leftrightarrow: "↔",
  Rightarrow: "⇒",
  Leftarrow: "⇐",
  Leftrightarrow: "⇔",
  mapsto: "↦",
  uparrow: "↑",
  downarrow: "↓",
  models: "⊨",
  vdash: "⊢",
  perp: "⊥",
  parallel: "∥",
  angle: "∠",
  triangle: "△",
  square: "□",
  langle: "⟨",
  rangle: "⟩",
  lceil: "⌈",
  rceil: "⌉",
  lfloor: "⌊",
  rfloor: "⌋",
  ldots: "…",
  cdots: "⋯",
  vdots: "⋮",
  ddots: "⋱",
  prime: "′",
  emptyset: "∅",
  varnothing: "∅",
  dagger: "†",
  ddagger: "‡",
  degree: "°",
  quad: " ",
  qquad: "  ",
};

const BLACKBOARD_MAP: Record<string, string> = {
  R: "ℝ",
  N: "ℕ",
  Z: "ℤ",
  Q: "ℚ",
  C: "ℂ",
  H: "ℍ",
  P: "ℙ",
  E: "𝔼",
  F: "𝔽",
  K: "𝕂",
  T: "𝕋",
};

const TEXT_OPERATORS = new Set([
  "lim",
  "limsup",
  "liminf",
  "sup",
  "inf",
  "max",
  "min",
  "arg",
  "det",
  "dim",
  "ker",
  "im",
  "hom",
  "Hom",
  "End",
  "Aut",
  "log",
  "ln",
  "exp",
  "sin",
  "cos",
  "tan",
  "cot",
  "sec",
  "csc",
  "arcsin",
  "arccos",
  "arctan",
  "sinh",
  "cosh",
  "tanh",
  "gcd",
  "lcm",
  "deg",
  "Pr",
  "tr",
  "Tr",
  "rank",
  "span",
  "sgn",
  "mod",
  "bmod",
  "pmod",
]);

interface ParserState {
  src: string;
  pos: number;
}

function skipWhitespace(st: ParserState) {
  while (st.pos < st.src.length && /\s/.test(st.src[st.pos])) {
    st.pos += 1;
  }
}

function readBraced(st: ParserState): string {
  skipWhitespace(st);
  if (st.pos >= st.src.length) return "";
  if (st.src[st.pos] !== "{") {
    if (st.src[st.pos] === "\\") {
      const start = st.pos;
      st.pos += 1;
      while (st.pos < st.src.length && /[a-zA-Z]/.test(st.src[st.pos])) {
        st.pos += 1;
      }
      if (st.pos === start + 1 && st.pos < st.src.length) st.pos += 1;
      return st.src.slice(start, st.pos);
    }
    const ch = st.src[st.pos];
    st.pos += 1;
    return ch;
  }
  st.pos += 1;
  let depth = 1;
  const start = st.pos;
  while (st.pos < st.src.length && depth > 0) {
    const ch = st.src[st.pos];
    if (ch === "\\" && st.pos + 1 < st.src.length) {
      st.pos += 2;
      continue;
    }
    if (ch === "{") depth += 1;
    else if (ch === "}") depth -= 1;
    st.pos += 1;
  }
  return st.src.slice(start, Math.max(start, st.pos - 1));
}

function readOptionalBracket(st: ParserState): string | null {
  skipWhitespace(st);
  if (st.src[st.pos] !== "[") return null;
  st.pos += 1;
  const start = st.pos;
  let depth = 1;
  while (st.pos < st.src.length && depth > 0) {
    if (st.src[st.pos] === "[") depth += 1;
    else if (st.src[st.pos] === "]") depth -= 1;
    st.pos += 1;
  }
  return st.src.slice(start, Math.max(start, st.pos - 1));
}

function renderMatrixEnv(env: string, body: string): string {
  const rows = body
    .split(/\\\\/)
    .map((r) => r.trim())
    .filter((r) => r.length > 0);
  const rowsHtml = rows
    .map((row) => {
      const cells = row
        .split("&")
        .map((c) => `<td class="px-1.5 py-0.5 text-center">${parseLatexToHtml(c.trim())}</td>`)
        .join("");
      return `<tr>${cells}</tr>`;
    })
    .join("");

  let left = "";
  let right = "";
  if (env === "pmatrix") {
    left = "(";
    right = ")";
  } else if (env === "bmatrix") {
    left = "[";
    right = "]";
  } else if (env === "vmatrix") {
    left = "|";
    right = "|";
  } else if (env === "cases") {
    left = "{";
    right = "";
  }

  return `<span class="inline-flex items-center align-middle mx-1">${
    left ? `<span class="text-[1.4em] font-light leading-none select-none">${left}</span>` : ""
  }<table class="inline-table border-collapse align-middle"><tbody>${rowsHtml}</tbody></table>${
    right ? `<span class="text-[1.4em] font-light leading-none select-none">${right}</span>` : ""
  }</span>`;
}

function parseAtom(st: ParserState): string {
  skipWhitespace(st);
  if (st.pos >= st.src.length) return "";
  const ch = st.src[st.pos];

  if (ch === "{") {
    const inner = readBraced(st);
    return parseLatexToHtml(inner);
  }

  if (ch === "\\") {
    st.pos += 1;
    if (st.pos >= st.src.length) return "";
    const next = st.src[st.pos];

    if (",;:! ".includes(next)) {
      st.pos += 1;
      return next === "!" ? "" : " ";
    }
    if ("{}%$&#_".includes(next)) {
      st.pos += 1;
      return escapeHtml(next);
    }
    if (next === "\\") {
      st.pos += 1;
      return "<br />";
    }

    const cmdStart = st.pos;
    while (st.pos < st.src.length && /[a-zA-Z]/.test(st.src[st.pos])) {
      st.pos += 1;
    }
    const cmd = st.src.slice(cmdStart, st.pos);

    if (cmd === "left" || cmd === "right") {
      skipWhitespace(st);
      if (st.pos < st.src.length) {
        const delim = st.src[st.pos];
        if (delim === ".") {
          st.pos += 1;
          return "";
        }
        if (delim === "\\") {
          return parseAtom(st);
        }
        st.pos += 1;
        return escapeHtml(delim);
      }
      return "";
    }

    if (cmd === "begin") {
      const env = readBraced(st).trim();
      const endTag = `\\end{${env}}`;
      const endIdx = st.src.indexOf(endTag, st.pos);
      if (endIdx !== -1) {
        const body = st.src.slice(st.pos, endIdx);
        st.pos = endIdx + endTag.length;
        return renderMatrixEnv(env, body);
      }
    }

    if (cmd === "frac" || cmd === "dfrac" || cmd === "tfrac") {
      const num = parseLatexToHtml(readBraced(st));
      const den = parseLatexToHtml(readBraced(st));
      return `<span class="inline-flex flex-col items-center align-middle mx-0.5 text-[0.88em] leading-tight"><span class="border-b border-current px-1 pb-0.5">${num}</span><span class="px-1 pt-0.5">${den}</span></span>`;
    }

    if (cmd === "sqrt") {
      const idx = readOptionalBracket(st);
      const inner = parseLatexToHtml(readBraced(st));
      const idxHtml = idx ? `<sup class="text-[0.65em] mr-0.5">${parseLatexToHtml(idx)}</sup>` : "";
      return `<span class="inline-flex items-baseline">${idxHtml}√<span class="border-t border-current px-0.5">${inner}</span></span>`;
    }

    if (cmd === "mathbb") {
      const arg = readBraced(st).trim();
      const mapped = arg
        .split("")
        .map((c) => BLACKBOARD_MAP[c] ?? escapeHtml(c))
        .join("");
      return `<span class="font-bold not-italic">${mapped}</span>`;
    }

    if (cmd === "mathcal") {
      const arg = readBraced(st);
      return `<span class="italic font-serif">${parseLatexToHtml(arg)}</span>`;
    }

    if (cmd === "mathrm" || cmd === "text" || cmd === "operatorname") {
      const arg = readBraced(st);
      return `<span class="not-italic font-sans">${escapeHtml(arg)}</span>`;
    }

    if (cmd === "mathbf" || cmd === "textbf" || cmd === "boldsymbol") {
      const arg = readBraced(st);
      return `<strong class="font-bold not-italic">${parseLatexToHtml(arg)}</strong>`;
    }

    if (cmd === "vec") {
      const arg = readBraced(st);
      return `<span class="relative inline-block"><span class="absolute -top-2 left-0 right-0 text-center text-[0.65em] leading-none">→</span>${parseLatexToHtml(arg)}</span>`;
    }

    if (cmd === "hat") {
      const arg = readBraced(st);
      return `<span class="relative inline-block"><span class="absolute -top-2 left-0 right-0 text-center text-[0.7em] leading-none">^</span>${parseLatexToHtml(arg)}</span>`;
    }

    if (cmd === "dot") {
      const arg = readBraced(st);
      return `<span class="relative inline-block"><span class="absolute -top-2 left-0 right-0 text-center text-[0.7em] leading-none">˙</span>${parseLatexToHtml(arg)}</span>`;
    }

    if (cmd === "ddot") {
      const arg = readBraced(st);
      return `<span class="relative inline-block"><span class="absolute -top-2 left-0 right-0 text-center text-[0.7em] leading-none">¨</span>${parseLatexToHtml(arg)}</span>`;
    }

    if (cmd === "bar" || cmd === "overline") {
      const arg = readBraced(st);
      return `<span class="border-t border-current px-0.5">${parseLatexToHtml(arg)}</span>`;
    }

    if (cmd === "tilde") {
      const arg = readBraced(st);
      return `<span class="relative inline-block"><span class="absolute -top-2 left-0 right-0 text-center text-[0.7em] leading-none">~</span>${parseLatexToHtml(arg)}</span>`;
    }

    if (cmd === "bra") {
      const arg = readBraced(st);
      return `⟨${parseLatexToHtml(arg)}|`;
    }

    if (cmd === "ket") {
      const arg = readBraced(st);
      return `|${parseLatexToHtml(arg)}⟩`;
    }

    if (cmd === "braket") {
      const arg = readBraced(st);
      return `⟨${parseLatexToHtml(arg)}⟩`;
    }

    if (SYMBOLS[cmd]) {
      return SYMBOLS[cmd];
    }

    if (TEXT_OPERATORS.has(cmd)) {
      return `<span class="not-italic mr-0.5">${escapeHtml(cmd)}</span>`;
    }

    return escapeHtml(cmd);
  }

  st.pos += 1;
  if (ch === "-") return "−";
  if (ch === "'") return "′";
  return escapeHtml(ch);
}

function parseLatexToHtml(input: string): string {
  const st: ParserState = { src: input.trim(), pos: 0 };
  let out = "";

  while (st.pos < st.src.length) {
    skipWhitespace(st);
    if (st.pos >= st.src.length) break;

    if (st.src[st.pos] === "^" || st.src[st.pos] === "_") {
      const op = st.src[st.pos];
      st.pos += 1;
      const arg = parseLatexToHtml(readBraced(st));
      out +=
        op === "^"
          ? `<sup class="text-[0.72em] align-super ml-0.5">${arg}</sup>`
          : `<sub class="text-[0.72em] align-sub ml-0.5">${arg}</sub>`;
      continue;
    }

    let atom = parseAtom(st);
    let subHtml = "";
    let supHtml = "";

    while (st.pos < st.src.length) {
      skipWhitespace(st);
      const next = st.src[st.pos];
      if (next === "_" && !subHtml) {
        st.pos += 1;
        subHtml = parseLatexToHtml(readBraced(st));
      } else if (next === "^" && !supHtml) {
        st.pos += 1;
        supHtml = parseLatexToHtml(readBraced(st));
      } else {
        break;
      }
    }

    if (subHtml && supHtml) {
      atom += `<span class="inline-flex flex-col text-[0.7em] leading-none align-middle ml-0.5"><span>${supHtml}</span><span>${subHtml}</span></span>`;
    } else if (supHtml) {
      atom += `<sup class="text-[0.72em] align-super ml-0.5">${supHtml}</sup>`;
    } else if (subHtml) {
      atom += `<sub class="text-[0.72em] align-sub ml-0.5">${subHtml}</sub>`;
    }

    out += atom;
  }

  return out;
}

export function MathFormula({
  tex,
  display = false,
  className = "",
}: {
  tex: string;
  display?: boolean;
  className?: string;
}) {
  const [katexReady, setKatexReady] = useState(false);

  useEffect(() => {
    let active = true;
    ensureKatexLoaded().then((ok) => {
      if (active && ok) {
        setKatexReady(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const offlineHtml = useMemo(() => parseLatexToHtml(tex), [tex]);

  const renderedHtml = useMemo(() => {
    if (katexReady && typeof window !== "undefined" && window.katex) {
      try {
        return window.katex.renderToString(tex, {
          displayMode: display,
          throwOnError: false,
          strict: false,
        });
      } catch {
        return offlineHtml;
      }
    }
    return offlineHtml;
  }, [katexReady, tex, display, offlineHtml]);

  if (display) {
    return (
      <span
        role="math"
        aria-label={tex}
        className={`block my-2 overflow-x-auto py-1 text-center font-serif text-[#123850] ${className}`}
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
    );
  }

  return (
    <span
      role="math"
      aria-label={tex}
      className={`inline-block align-baseline font-serif text-[#123850] ${className}`}
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
}

interface TextToken {
  type: "text" | "inline" | "display";
  value: string;
}

function tokenizeMathText(input: string): TextToken[] {
  const tokens: TextToken[] = [];
  let i = 0;
  let buffer = "";

  const flushText = () => {
    if (buffer.length > 0) {
      tokens.push({ type: "text", value: buffer });
      buffer = "";
    }
  };

  while (i < input.length) {
    if (input[i] === "\\" && input[i + 1] === "$") {
      buffer += "$";
      i += 2;
      continue;
    }

    if (input[i] === "$" && input[i + 1] === "$") {
      const end = input.indexOf("$$", i + 2);
      if (end !== -1) {
        flushText();
        tokens.push({ type: "display", value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    if (input[i] === "$") {
      const end = input.indexOf("$", i + 1);
      if (end !== -1) {
        flushText();
        tokens.push({ type: "inline", value: input.slice(i + 1, end).trim() });
        i = end + 1;
        continue;
      }
    }

    buffer += input[i];
    i += 1;
  }

  flushText();
  return tokens;
}

export function MathText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const tokens = useMemo(() => tokenizeMathText(text), [text]);

  return (
    <span className={className}>
      {tokens.map((tok, idx) => {
        if (tok.type === "text") {
          return <span key={idx}>{tok.value}</span>;
        }
        return (
          <MathFormula
            key={idx}
            tex={tok.value}
            display={tok.type === "display"}
            className={tok.type === "inline" ? "mx-0.5" : ""}
          />
        );
      })}
    </span>
  );
}
