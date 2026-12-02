#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const latexDir = path.join(rootDir, "docs", "reportes-latex");

const EXPECTED_EXACT = [
  "00_indice_maestro_y_guia_compilacion.tex",
  "temario_ingenieria_software_ia_ensamble.tex",
];

const EXPECTED_REPORT_PREFIXES = Array.from({ length: 12 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return `reporte_${num}_`;
});

const VERBATIM_ENVS = new Set(["lstlisting", "verbatim", "verbatim*"]);
const MATH_ENVS = new Set([
  "equation",
  "equation*",
  "align",
  "align*",
  "gather",
  "gather*",
  "multline",
  "multline*",
  "flalign",
  "flalign*",
  "alignat",
  "alignat*",
  "math",
  "displaymath",
]);
const TABULAR_ENVS = new Set([
  "tabular",
  "tabular*",
  "tabularx",
  "longtable",
  "array",
]);
const EXEMPT_ARG_CMDS = new Set([
  "url",
  "label",
  "ref",
  "eqref",
  "pageref",
  "autoref",
  "nameref",
  "cite",
  "citep",
  "citet",
  "includegraphics",
  "input",
  "include",
]);

function countPrecedingBackslashes(str, idx) {
  let count = 0;
  let i = idx - 1;
  while (i >= 0 && str[i] === "\\") {
    count++;
    i--;
  }
  return count;
}

function isEscaped(str, idx) {
  return countPrecedingBackslashes(str, idx) % 2 === 1;
}

function readBalancedGroup(str, startIdx) {
  if (str[startIdx] !== "{") return null;
  let depth = 0;
  for (let i = startIdx; i < str.length; i++) {
    const ch = str[i];
    if ((ch === "{" || ch === "}") && !isEscaped(str, i)) {
      if (ch === "{") depth++;
      else {
        depth--;
        if (depth === 0) {
          return {
            content: str.slice(startIdx + 1, i),
            endIdx: i,
          };
        }
      }
    }
  }
  return null;
}

function skipOptionalBrackets(str, idx) {
  let i = idx;
  while (i < str.length && /\s/.test(str[i])) i++;
  if (str[i] !== "[") return idx;
  let depth = 0;
  for (; i < str.length; i++) {
    if (str[i] === "[" && !isEscaped(str, i)) depth++;
    else if (str[i] === "]" && !isEscaped(str, i)) {
      depth--;
      if (depth === 0) return i + 1;
    }
  }
  return idx;
}

function looksLikeFilePath(text) {
  if (!text) return false;
  return (
    /[\\/]/.test(text) ||
    /\.(tex|ts|tsx|js|jsx|mjs|cjs|json|md|css|scss|html|py|sh|ps1|yml|yaml|env|sql)$/i.test(
      text.trim(),
    )
  );
}

function stripLineComment(line) {
  for (let i = 0; i < line.length; i++) {
    if (line[i] === "%" && !isEscaped(line, i)) {
      return line.slice(0, i);
    }
  }
  return line;
}

function validateLatexFile(filePath, displayName) {
  const errors = [];
  const raw = fs.readFileSync(filePath, "utf8");
  const lines = raw.split(/\r?\n/);

  if (raw.trim().length === 0 || lines.length === 0) {
    errors.push(`${displayName}: archivo vacío (0 líneas)`);
    return { lines: 0, errors };
  }

  // First pass: strip comments outside verbatim/lstlisting environments
  const cleanLines = [];
  let inVerbatim = null;
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx];
    if (inVerbatim) {
      const endRe = new RegExp(`\\\\end\\{\\s*${inVerbatim.replace("*", "\\*")}\\s*\\}`);
      const m = endRe.exec(line);
      if (m) {
        cleanLines.push(line.slice(0, m.index + m[0].length));
        inVerbatim = null;
      } else {
        cleanLines.push("");
      }
      continue;
    }

    const stripped = stripLineComment(line);
    cleanLines.push(stripped);

    const beginMatch = /\\begin\{\s*(lstlisting|verbatim\*?)\s*\}/.exec(stripped);
    if (beginMatch) {
      const envName = beginMatch[1];
      const endRe = new RegExp(`\\\\end\\{\\s*${envName.replace("*", "\\*")}\\s*\\}`);
      if (!endRe.test(stripped.slice(beginMatch.index + beginMatch[0].length))) {
        inVerbatim = envName;
      }
    }
  }

  const cleanDoc = cleanLines.join("\n");

  // Required structure checks
  if (!/\\documentclass(?:\[[^\]]*\])?\{[^}]+\}/.test(cleanDoc)) {
    errors.push(`${displayName}: falta \\documentclass{...}`);
  }
  if (!/\\begin\{\s*document\s*\}/.test(cleanDoc)) {
    errors.push(`${displayName}: falta \\begin{document}`);
  }
  if (!/\\end\{\s*document\s*\}/.test(cleanDoc)) {
    errors.push(`${displayName}: falta \\end{document}`);
  }
  const hasBabelEsNoshorthands =
    /\\usepackage\s*\[[^\]]*es-noshorthands[^\]]*\]\s*\{babel\}/.test(cleanDoc) ||
    /\\PassOptionsToPackage\s*\{[^}]*es-noshorthands[^}]*\}\s*\{babel\}/.test(cleanDoc);
  if (!hasBabelEsNoshorthands) {
    errors.push(`${displayName}: falta babel con es-noshorthands`);
  }

  // Second pass: LIFO environment stack, brace balance, and unescaped _ / &
  const envStack = [];
  let braceDepth = 0;
  let braceErrorReported = false;
  let inDollar = null; // null | "$" | "$$"
  let inBracketMath = false;
  let inParenMath = false;
  let verbatimState = null;

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
    const lineNum = lineIdx + 1;
    const origLine = lines[lineIdx];

    if (verbatimState) {
      const endRe = new RegExp(`\\\\end\\{\\s*${verbatimState.replace("*", "\\*")}\\s*\\}`);
      const m = endRe.exec(origLine);
      if (m) {
        const top = envStack.pop();
        if (!top || top.name !== verbatimState) {
          errors.push(
            `${displayName}:${lineNum}: \\end{${verbatimState}} sin \\begin correspondiente`,
          );
        }
        verbatimState = null;
      }
      continue;
    }

    const line = stripLineComment(origLine);
    let i = 0;

    while (i < line.length) {
      const ch = line[i];

      // Handle \verb<delim>...<delim>
      if (line.startsWith("\\verb", i) && !isEscaped(line, i)) {
        let j = i + 5;
        if (line[j] === "*") j++;
        if (j < line.length) {
          const delim = line[j];
          const closeIdx = line.indexOf(delim, j + 1);
          if (closeIdx !== -1) {
            i = closeIdx + 1;
            continue;
          }
        }
      }

      // Handle \[ and \] and \( and \)
      if (ch === "\\" && !isEscaped(line, i)) {
        const next = line[i + 1];
        if (next === "[") {
          inBracketMath = true;
          i += 2;
          continue;
        }
        if (next === "]") {
          inBracketMath = false;
          i += 2;
          continue;
        }
        if (next === "(") {
          inParenMath = true;
          i += 2;
          continue;
        }
        if (next === ")") {
          inParenMath = false;
          i += 2;
          continue;
        }

        // Handle \begin{env} and \end{env}
        const rest = line.slice(i);
        const beginMatch = /^\\begin\{\s*([^}]+?)\s*\}/.exec(rest);
        if (beginMatch) {
          const envName = beginMatch[1];
          envStack.push({ name: envName, line: lineNum });
          i += beginMatch[0].length;
          if (VERBATIM_ENVS.has(envName)) {
            const endRe = new RegExp(`\\\\end\\{\\s*${envName.replace("*", "\\*")}\\s*\\}`);
            const endM = endRe.exec(line.slice(i));
            if (endM) {
              envStack.pop();
              i += endM.index + endM[0].length;
            } else {
              verbatimState = envName;
              break;
            }
          }
          continue;
        }

        const endMatch = /^\\end\{\s*([^}]+?)\s*\}/.exec(rest);
        if (endMatch) {
          const envName = endMatch[1];
          if (envStack.length === 0) {
            errors.push(
              `${displayName}:${lineNum}: \\end{${envName}} inesperado (pila vacía)`,
            );
          } else {
            const top = envStack[envStack.length - 1];
            if (top.name !== envName) {
              errors.push(
                `${displayName}:${lineNum}: \\end{${envName}} no coincide con \\begin{${top.name}} (línea ${top.line})`,
              );
            } else {
              envStack.pop();
            }
          }
          i += endMatch[0].length;
          continue;
        }

        // Handle commands whose arguments can contain unescaped _ or &
        const cmdMatch = /^\\([a-zA-Z@]+)\*?/.exec(rest);
        if (cmdMatch) {
          const cmdName = cmdMatch[1];
          if (cmdName === "href") {
            let argPos = skipOptionalBrackets(line, i + cmdMatch[0].length);
            while (argPos < line.length && /\s/.test(line[argPos])) argPos++;
            const urlGroup = readBalancedGroup(line, argPos);
            if (urlGroup) {
              i = urlGroup.endIdx + 1;
              continue;
            }
          } else if (EXEMPT_ARG_CMDS.has(cmdName)) {
            let argPos = skipOptionalBrackets(line, i + cmdMatch[0].length);
            while (argPos < line.length && /\s/.test(line[argPos])) argPos++;
            const grp = readBalancedGroup(line, argPos);
            if (grp) {
              i = grp.endIdx + 1;
              continue;
            }
          } else if (cmdName === "texttt") {
            let argPos = i + cmdMatch[0].length;
            while (argPos < line.length && /\s/.test(line[argPos])) argPos++;
            const grp = readBalancedGroup(line, argPos);
            if (grp && looksLikeFilePath(grp.content)) {
              i = grp.endIdx + 1;
              continue;
            }
          }
        }
      }

      // Handle $ and $$
      if (ch === "$" && !isEscaped(line, i)) {
        if (line[i + 1] === "$") {
          inDollar = inDollar === "$$" ? null : "$$";
          i += 2;
          continue;
        } else {
          if (inDollar === null) inDollar = "$";
          else if (inDollar === "$") inDollar = null;
          i++;
          continue;
        }
      }

      // Brace balance
      if ((ch === "{" || ch === "}") && !isEscaped(line, i)) {
        if (ch === "{") braceDepth++;
        else braceDepth--;
        if (braceDepth < 0 && !braceErrorReported) {
          errors.push(
            `${displayName}:${lineNum}: llave de cierre '}' sin apertura correspondiente`,
          );
          braceErrorReported = true;
        }
      }

      // Unescaped _ or & in prose
      if ((ch === "_" || ch === "&") && !isEscaped(line, i)) {
        const inMathEnv = envStack.some((e) => MATH_ENVS.has(e.name));
        const inTabularEnv = envStack.some((e) => TABULAR_ENVS.has(e.name));
        const inMath = Boolean(inDollar || inBracketMath || inParenMath || inMathEnv);

        if (!inMath && !inTabularEnv) {
          const snippet = line.slice(Math.max(0, i - 20), Math.min(line.length, i + 25)).trim();
          errors.push(
            `${displayName}:${lineNum}: '${ch}' sin escapar en prosa cerca de: ${snippet}`,
          );
        }
      }

      i++;
    }
  }

  if (envStack.length > 0) {
    for (const unclosed of envStack) {
      errors.push(
        `${displayName}:${unclosed.line}: \\begin{${unclosed.name}} sin \\end correspondiente`,
      );
    }
  }

  if (braceDepth > 0 && !braceErrorReported) {
    errors.push(
      `${displayName}: quedan ${braceDepth} llave(s) '{' sin cerrar al final del archivo`,
    );
  }

  return { lines: lines.length, errors };
}

function main() {
  if (!fs.existsSync(latexDir)) {
    console.error(`ERROR: No existe el directorio ${latexDir}`);
    process.exit(1);
  }

  const entries = fs.readdirSync(latexDir).filter((f) => f.endsWith(".tex")).sort();
  const selectedFiles = [];
  const missingErrors = [];

  for (const exactName of EXPECTED_EXACT) {
    if (!entries.includes(exactName)) {
      missingErrors.push(`Falta archivo esperado: ${exactName}`);
    } else {
      selectedFiles.push(exactName);
    }
  }

  for (const prefix of EXPECTED_REPORT_PREFIXES) {
    const matches = entries.filter((f) => f.startsWith(prefix));
    if (matches.length === 0) {
      missingErrors.push(`Falta reporte esperado con prefijo: ${prefix}*.tex`);
    } else if (matches.length > 1) {
      missingErrors.push(
        `Múltiples archivos coinciden con ${prefix}*.tex: ${matches.join(", ")}`,
      );
    } else {
      selectedFiles.push(matches[0]);
    }
  }

  const allErrors = [...missingErrors];
  const summary = [];

  for (const fileName of selectedFiles.sort()) {
    const fullPath = path.join(latexDir, fileName);
    const result = validateLatexFile(fullPath, fileName);
    summary.push({ fileName, lines: result.lines, errors: result.errors.length });
    allErrors.push(...result.errors);
  }

  console.log("=== Verificación LaTeX (docs/reportes-latex) ===");
  for (const row of summary) {
    const status = row.errors === 0 ? "OK" : `FAIL (${row.errors})`;
    console.log(`- ${row.fileName}: ${row.lines} líneas [${status}]`);
  }
  console.log(`Total archivos verificados: ${summary.length}/14`);

  if (allErrors.length > 0) {
    console.error("\nErrores detectados:");
    for (const err of allErrors) {
      console.error(`  * ${err}`);
    }
    process.exit(1);
  }

  console.log("\nPASS: Todos los 14 archivos LaTeX cumplen las validaciones.");
}

main();
