#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const errors = [];
function fail(category, message) {
  errors.push(`[${category}] ${message}`);
}

function countPrecedingBackslashes(str, idx) {
  let count = 0;
  let i = idx - 1;
  while (i >= 0 && str[i] === "\\") {
    count++;
    i--;
  }
  return count;
}

function hasBalancedBraces(str) {
  if (typeof str !== "string") return true;
  let depth = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === "{" || ch === "}") {
      if (countPrecedingBackslashes(str, i) % 2 === 1) continue;
      if (ch === "{") depth++;
      else depth--;
      if (depth < 0) return false;
    }
  }
  return depth === 0;
}

function hasBalancedDollars(str) {
  if (typeof str !== "string") return true;
  let inBlock = false;
  let inInline = false;
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== "$") continue;
    if (countPrecedingBackslashes(str, i) % 2 === 1) continue;
    if (str[i + 1] === "$") {
      if (inInline) return false;
      inBlock = !inBlock;
      i++;
    } else {
      if (inBlock) return false;
      inInline = !inInline;
    }
  }
  return !inBlock && !inInline;
}

function checkText(context, str) {
  if (typeof str !== "string") return;
  if (!hasBalancedBraces(str)) {
    fail("LaTeX/Braces", `${context}: llaves {} desbalanceadas en "${str.slice(0, 80)}..."`);
  }
  if (!hasBalancedDollars(str)) {
    fail("LaTeX/Dollars", `${context}: delimitadores $/$ desbalanceados en "${str.slice(0, 80)}..."`);
  }
}

function walkFiles(dir, exts = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs"])) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath, exts));
    } else if (exts.has(path.extname(entry.name))) {
      results.push(fullPath);
    }
  }
  return results;
}

async function main() {
  const fieldsModUrl = pathToFileURL(path.join(rootDir, "src/data/fields.ts")).href;
  const apbModUrl = pathToFileURL(path.join(rootDir, "src/data/fieldsAPBExercises.ts")).href;

  const { CURRICULUM_FIELDS, verifyCurriculumDAG } = await import(fieldsModUrl);
  const { getAPBExercisesForField } = await import(apbModUrl);

  // 1. Exactamente 52 campos, 32 Matemática + 20 Física, slugs e IDs únicos
  if (!Array.isArray(CURRICULUM_FIELDS) || CURRICULUM_FIELDS.length !== 52) {
    fail(
      "Conteo",
      `Se esperaban 52 campos en CURRICULUM_FIELDS, encontrados: ${Array.isArray(CURRICULUM_FIELDS) ? CURRICULUM_FIELDS.length : typeof CURRICULUM_FIELDS}`
    );
  }

  const mathFields = CURRICULUM_FIELDS.filter((f) => f.disciplina === "matematica");
  const physFields = CURRICULUM_FIELDS.filter((f) => f.disciplina === "fisica");

  if (mathFields.length !== 32) {
    fail("Conteo", `Se esperaban 32 campos de matemática, encontrados: ${mathFields.length}`);
  }
  if (physFields.length !== 20) {
    fail("Conteo", `Se esperaban 20 campos de física, encontrados: ${physFields.length}`);
  }

  const mathRutas = new Set(mathFields.map((f) => f.idRuta));
  const mathVideos = new Set(mathFields.map((f) => f.idVideo));
  for (let i = 1; i <= 32; i++) {
    if (!mathRutas.has(i)) fail("Matematica", `Falta idRuta=${i} en matemática`);
    if (!mathVideos.has(i)) fail("Matematica", `Falta idVideo=${i} en matemática`);
  }

  const physRutas = new Set(physFields.map((f) => f.idRuta));
  for (let i = 1; i <= 20; i++) {
    if (!physRutas.has(i)) fail("Fisica", `Falta idRuta=${i} en física`);
  }

  const slugSet = new Set();
  const idSet = new Set();
  for (const f of CURRICULUM_FIELDS) {
    if (!f.id || idSet.has(f.id)) fail("IDs", `ID duplicado o vacío: ${f.id}`);
    idSet.add(f.id);
    if (!f.slug || slugSet.has(f.slug)) fail("Slugs", `Slug duplicado o vacío: ${f.slug} (${f.id})`);
    slugSet.add(f.slug);
  }

  // 2. DAG sin ciclos y todos los IDs referenciados existen
  const dagResult = verifyCurriculumDAG();
  if (!dagResult || dagResult.isDAG !== true) {
    fail("DAG", `verifyCurriculumDAG().isDAG !== true: ${JSON.stringify(dagResult)}`);
  }

  for (const f of CURRICULUM_FIELDS) {
    const refs = [
      ...(f.prerrequisitosMath || []),
      ...(f.prerrequisitosFis || []),
      ...(f.desbloquea || []),
    ];
    for (const refId of refs) {
      if (!idSet.has(refId)) {
        fail("DAG/Refs", `Campo ${f.id} referencia ID inexistente: "${refId}"`);
      }
    }
  }

  // 3 & 4. Contenido, URLs, LaTeX balanceado y 4 ejercicios APB por campo
  const requiredLevels = ["basico", "intermedio", "avanzado", "frontera"];

  for (const f of CURRICULUM_FIELDS) {
    // 4 niveles no vacíos
    for (const lvl of requiredLevels) {
      const items = f.temario?.[lvl];
      if (!Array.isArray(items) || items.length === 0) {
        fail("Temario", `${f.id} (${f.slug}) tiene temario.${lvl} vacío`);
      } else {
        items.forEach((item, idx) => {
          if (typeof item !== "string" || !item.trim()) {
            fail("Temario", `${f.id} temario.${lvl}[${idx}] está vacío`);
          } else {
            checkText(`${f.id}.temario.${lvl}[${idx}]`, item);
          }
        });
      }
    }

    // metodosClave
    if (!Array.isArray(f.metodosClave) || f.metodosClave.length === 0) {
      fail("Metodos", `${f.id} no tiene metodosClave`);
    } else {
      f.metodosClave.forEach((m, idx) => {
        checkText(`${f.id}.metodosClave[${idx}].nombre`, m.nombre);
        checkText(`${f.id}.metodosClave[${idx}].ecuacionLatex`, m.ecuacionLatex);
        checkText(`${f.id}.metodosClave[${idx}].descripcion`, m.descripcion);
      });
    }

    // enlacesUniversitarios
    if (!Array.isArray(f.enlacesUniversitarios) || f.enlacesUniversitarios.length === 0) {
      fail("Enlaces", `${f.id} no tiene enlacesUniversitarios`);
    } else {
      f.enlacesUniversitarios.forEach((e, idx) => {
        if (!e.institucion?.trim() || !e.curso?.trim()) {
          fail("Enlaces", `${f.id}.enlacesUniversitarios[${idx}] falta institucion o curso`);
        }
        try {
          const parsed = new URL(e.url);
          if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
            fail("Enlaces", `${f.id}.enlacesUniversitarios[${idx}] protocolo inválido: ${e.url}`);
          }
        } catch {
          fail("Enlaces", `${f.id}.enlacesUniversitarios[${idx}] URL inválida: "${e.url}"`);
        }
      });
    }

    // bibliografia & widgetInteractivo
    if (!Array.isArray(f.bibliografia) || f.bibliografia.length === 0) {
      fail("Bibliografia", `${f.id} no tiene bibliografia`);
    }
    if (typeof f.widgetInteractivo !== "string" || !f.widgetInteractivo.trim()) {
      fail("Widget", `${f.id} no tiene widgetInteractivo`);
    }

    // 4 ejercicios APB
    const exercises = getAPBExercisesForField(f);
    if (!Array.isArray(exercises) || exercises.length !== 4) {
      fail("APB", `${f.id} devolvió ${Array.isArray(exercises) ? exercises.length : 0} ejercicios APB (se esperan 4)`);
    } else {
      const levelsSeen = new Set(exercises.map((ex) => ex.nivel));
      for (const lvl of requiredLevels) {
        if (!levelsSeen.has(lvl)) {
          fail("APB", `${f.id} falta ejercicio APB de nivel "${lvl}"`);
        }
      }
      exercises.forEach((ex, idx) => {
        const prefix = `${f.id}.APB[${idx}:${ex.nivel}]`;
        checkText(`${prefix}.titulo`, ex.titulo);
        checkText(`${prefix}.planteamiento`, ex.faseAnalitica?.planteamiento);
        ex.faseAnalitica?.datos?.forEach((d, i) => checkText(`${prefix}.datos[${i}]`, d));
        ex.faseAnalitica?.leyesYAxiomas?.forEach((l, i) => checkText(`${prefix}.leyes[${i}]`, l));
        ex.faseComprension?.pasos?.forEach((p, i) => {
          checkText(`${prefix}.paso[${i}].operacion`, p.operacion);
          checkText(`${prefix}.paso[${i}].justificacion`, p.justificacion);
          checkText(`${prefix}.paso[${i}].ecuacionLatex`, p.ecuacionLatex);
        });
        checkText(`${prefix}.conclusionLatex`, ex.faseComprension?.conclusionLatex);
        checkText(`${prefix}.interpretacion`, ex.faseConsolidacion?.interpretacion);
        checkText(`${prefix}.pregunta`, ex.faseConsolidacion?.retoTransferencia?.pregunta);
        ex.faseConsolidacion?.retoTransferencia?.opciones?.forEach((o, i) => {
          checkText(`${prefix}.opcion[${i}].texto`, o.texto);
          checkText(`${prefix}.opcion[${i}].retroalimentacion`, o.retroalimentacion);
        });
      });
    }
  }

  // 5. Escaneo estático en src/components/ y src/data/
  const emojiRegex = /[\u{1F300}-\u{1FAFF}]/u;
  const namedColorRegex =
    /\b(?:bg|text|border|ring|from|to|via|fill|stroke|divide|outline|accent|decoration|shadow)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:\d{2,3})\b/;
  const badGoldLineRegex = /bg-\[#D69A3F\].*text-\[#FEFEFA\]|text-\[#FEFEFA\].*bg-\[#D69A3F\]/;

  const scanDirs = [path.join(rootDir, "src/components"), path.join(rootDir, "src/data")];
  let scannedCount = 0;

  for (const dir of scanDirs) {
    for (const filePath of walkFiles(dir)) {
      scannedCount++;
      const rel = path.relative(rootDir, filePath).replace(/\\/g, "/");
      const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
      lines.forEach((line, idx) => {
        const lineNum = idx + 1;
        if (emojiRegex.test(line)) {
          fail("NoEmoji", `${rel}:${lineNum} contiene emoji pictográfico`);
        }
        const colorMatch = line.match(namedColorRegex);
        if (colorMatch) {
          fail("TailwindColor", `${rel}:${lineNum} usa color Tailwind con nombre (${colorMatch[0]})`);
        }
        if (badGoldLineRegex.test(line)) {
          fail("Contraste", `${rel}:${lineNum} combina bg-[#D69A3F] con text-[#FEFEFA]`);
        }
      });
    }
  }

  if (errors.length > 0) {
    console.error(`FALLO verificar-52-campos (${errors.length} errores):\n`);
    for (const err of errors) {
      console.error(`- ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `OK verificar-52-campos: 52 campos (32 Matemática + 20 Física), 52 slugs únicos, DAG acíclico, LaTeX balanceado, 208 módulos APB y ${scannedCount} archivos escaneados sin incidencias.`
  );
}

main().catch((err) => {
  console.error("Error fatal en verificar-52-campos:", err);
  process.exit(1);
});
