"use client";

import type { FieldProgressState } from "@/data/fieldsTypes";
import { pbkdf2HmacSha256Fallback, sha256Bytes } from "@/lib/cryptoFallback";
import type { MateriaId, NivelBloque } from "@/lib/curriculum/types";
import type { AchievementProgressState } from "@/lib/economia/logrosMisiones";
import {
  calcularNivelDesdeXPInicial,
  crearEstadisticasDesdeCero,
  xpRequeridoNivel,
  type ActiveBooster,
  type EstadisticasGamificacion,
  type SubjectProgressResumen,
} from "@/lib/economia/motorEconomia";
import {
  crearDinamicasDesdeCero,
  type EstadoDinamicasUsuario,
} from "@/lib/progreso/dinamicas";
import type { MapaProgresoNodos } from "@/lib/progreso/reglasMedallas";
import { getSupabase, supabaseConfigurado } from "@/lib/supabase";

export type RolPlataforma = "alumnado" | "tutor";

export interface UsuarioSesion {
  userId: string;
  identificador: string;
  alias: string;
  avatar: string;
  rol: RolPlataforma;
  modo: "supabase" | "local";
  createdAt: string;
}

export interface EntregaAlumno {
  id: string;
  trabajoId: string;
  userId: string;
  aliasAlumno: string;
  comentario: string;
  adjuntoId?: string;
  nombreAdjunto?: string;
  calificacionPorcentaje: number | null;
  retroalimentacion?: string;
  updatedAt: string;
}

export interface ProgresoUsuario {
  userId: string;
  xp: number;
  level?: number;
  currentXP?: number;
  xpToNextLevel?: number;
  pumaPesos?: number;
  garritasCristal?: number;
  unlockedAvatars?: string[];
  activeAvatarId?: string;
  activeBoosters?: ActiveBooster[];
  subjectsProgress?: Partial<Record<MateriaId, SubjectProgressResumen>>;
  achievements?: AchievementProgressState[];
  estadisticasGamificacion?: EstadisticasGamificacion;
  anguloGrados: number;
  nodosCompletados: string[];
  apuntes: string;
  entregas: EntregaAlumno[];
  updatedAt: string;
  nodosUniversitarios?: MapaProgresoNodos;
  fieldsProgress?: Record<string, FieldProgressState>;
  ultimoCampoId?: string;
  dinamicas?: EstadoDinamicasUsuario;
  ultimaMateriaId?: MateriaId;
  ultimoBloquePorMateria?: Partial<Record<MateriaId, NivelBloque>>;
}

export const SESION_EXPLORADOR_DEFAULT: UsuarioSesion = {
  userId: "usr-explorador-52",
  identificador: "explorador",
  alias: "Explorador Científico",
  avatar: "cohete",
  rol: "alumnado",
  modo: "local",
  createdAt: "2026-01-01T00:00:00.000Z",
};

const CLAVE_MODO_LOGIN = "plataforma-mostrar-login-v1";

export function debeMostrarPantallaLogin(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CLAVE_MODO_LOGIN) === "1";
  } catch {
    return false;
  }
}

export function establecerMostrarPantallaLogin(mostrar: boolean): void {
  if (typeof window === "undefined") return;
  try {
    if (mostrar) {
      window.localStorage.setItem(CLAVE_MODO_LOGIN, "1");
    } else {
      window.localStorage.removeItem(CLAVE_MODO_LOGIN);
    }
  } catch {
    // Ignorar error de cuota
  }
}

interface RegistroLocalUsuario {
  userId: string;
  identificador: string;
  alias: string;
  avatar: string;
  rol: RolPlataforma;
  passwordHash: string;
  createdAt: string;
}

const CLAVE_USUARIOS = "plataforma-usuarios-v1";
const CLAVE_SESION = "plataforma-sesion-v1";

interface CuentaPredefinida {
  userId: string;
  identificador: string;
  alias: string;
  avatar: string;
  rol: RolPlataforma;
  saltHex: string;
  pbkdf2Hex: string;
  createdAt: string;
}

const CUENTAS_PREDEFINIDAS: CuentaPredefinida[] = [
  {
    userId: "usr-tutor-319338755",
    identificador: "319338755",
    alias: "Alan Isaac Camacho Mondragón",
    avatar: "tutor",
    rol: "tutor",
    saltHex: "24a5e9c9e529d56987c7261f2a7773ec",
    pbkdf2Hex: "7aa56220784a2d7fdb9f9c7ef37542c0ace7d464595b0e231d6b9da664ccc5ac",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    userId: "usr-alumno-426075086",
    identificador: "426075086",
    alias: "Alan Enrique Cruz Hernández",
    avatar: "cohete",
    rol: "alumnado",
    saltHex: "13e80d75b7c33da28635e58cee8984bc",
    pbkdf2Hex: "8751d835504bfec366ea5b34da03143857e1606fc3a24e7fad7551747558ef62",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
];

function hexABytes(hex: string): Uint8Array<ArrayBuffer> {
  const pares = hex.match(/.{1,2}/g) ?? [];
  const buffer = new ArrayBuffer(pares.length);
  const view = new Uint8Array(buffer);
  for (let i = 0; i < pares.length; i++) {
    view[i] = parseInt(pares[i], 16);
  }
  return view;
}

export async function derivarPBKDF2Hex(password: string, saltHex: string): Promise<string> {
  const passBytes = new TextEncoder().encode(password);
  const saltBytes = hexABytes(saltHex);
  const subtle = globalThis.crypto?.subtle;
  if (subtle) {
    try {
      const clave = await subtle.importKey("raw", passBytes, "PBKDF2", false, ["deriveBits"]);
      const bits = await subtle.deriveBits(
        {
          name: "PBKDF2",
          salt: saltBytes,
          iterations: 120000,
          hash: "SHA-256",
        },
        clave,
        256
      );
      return Array.from(new Uint8Array(bits))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    } catch {
      // Continuar con respaldo JS puro
    }
  }
  const derived = pbkdf2HmacSha256Fallback(passBytes, saltBytes, 120000);
  return Array.from(derived)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function compararTiempoConstante(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export const CODIGO_TUTOR_DEMO =
  process.env.NEXT_PUBLIC_TUTOR_CODE?.trim() || "TUTOR2026";

export function crearProgresoDesdeCero(userId: string): ProgresoUsuario {
  return {
    userId,
    xp: 0,
    level: 1,
    currentXP: 0,
    xpToNextLevel: xpRequeridoNivel(1),
    pumaPesos: 0,
    garritasCristal: 0,
    unlockedAvatars: ["puma-ingeniero"],
    activeAvatarId: "puma-ingeniero",
    activeBoosters: [],
    subjectsProgress: {},
    achievements: [],
    estadisticasGamificacion: crearEstadisticasDesdeCero(),
    anguloGrados: 0,
    nodosCompletados: [],
    apuntes: "",
    entregas: [],
    updatedAt: new Date().toISOString(),
    nodosUniversitarios: {},
    fieldsProgress: {},
    ultimoCampoId: "M01",
    dinamicas: crearDinamicasDesdeCero(),
    ultimaMateriaId: "aritmetica",
    ultimoBloquePorMateria: {},
  };
}

export function asegurarProgresoUniversitario(progreso: ProgresoUsuario): ProgresoUsuario {
  const xpSeguro = Number.isFinite(progreso.xp) ? Math.max(0, Math.floor(progreso.xp)) : 0;
  const anguloSeguro = Number.isFinite(progreso.anguloGrados)
    ? Math.max(0, Math.min(360, Math.floor(progreso.anguloGrados)))
    : 0;
  const nivelCalculado =
    typeof progreso.level === "number" && Number.isFinite(progreso.level) && progreso.level >= 1
      ? {
          level: Math.min(9999, Math.max(1, Math.floor(progreso.level))),
          currentXP: Math.max(0, Math.floor(progreso.currentXP ?? 0)),
          xpToNextLevel: xpRequeridoNivel(progreso.level),
        }
      : calcularNivelDesdeXPInicial(xpSeguro);

  const unlockedAvatars =
    Array.isArray(progreso.unlockedAvatars) && progreso.unlockedAvatars.length > 0
      ? progreso.unlockedAvatars
      : ["puma-ingeniero"];

  const activeAvatarId =
    progreso.activeAvatarId && unlockedAvatars.includes(progreso.activeAvatarId)
      ? progreso.activeAvatarId
      : unlockedAvatars[0];

  const dinBase = crearDinamicasDesdeCero();
  const dinActual = progreso.dinamicas ?? dinBase;

  return {
    ...progreso,
    xp: xpSeguro,
    anguloGrados: anguloSeguro,
    nodosCompletados: Array.isArray(progreso.nodosCompletados) ? progreso.nodosCompletados : [],
    entregas: Array.isArray(progreso.entregas) ? progreso.entregas : [],
    apuntes: typeof progreso.apuntes === "string" ? progreso.apuntes : "",
    level: nivelCalculado.level,
    currentXP: nivelCalculado.currentXP,
    xpToNextLevel: nivelCalculado.xpToNextLevel,
    pumaPesos: Math.max(0, Math.floor(progreso.pumaPesos ?? 0)),
    garritasCristal: Math.max(0, Math.floor(progreso.garritasCristal ?? 0)),
    unlockedAvatars,
    activeAvatarId,
    activeBoosters: Array.isArray(progreso.activeBoosters) ? progreso.activeBoosters : [],
    subjectsProgress: progreso.subjectsProgress ?? {},
    achievements: Array.isArray(progreso.achievements) ? progreso.achievements : [],
    estadisticasGamificacion: {
      ...crearEstadisticasDesdeCero(),
      ...(progreso.estadisticasGamificacion ?? {}),
      bloquesPerfectosPremiados: {
        ...(progreso.estadisticasGamificacion?.bloquesPerfectosPremiados ?? {}),
      },
      cosmeticosDesbloqueados: Array.isArray(
        progreso.estadisticasGamificacion?.cosmeticosDesbloqueados
      )
        ? progreso.estadisticasGamificacion.cosmeticosDesbloqueados
        : [],
    },
    nodosUniversitarios: progreso.nodosUniversitarios ?? {},
    fieldsProgress: progreso.fieldsProgress ?? {},
    ultimoCampoId: progreso.ultimoCampoId ?? "M01",
    dinamicas: {
      ...dinBase,
      ...dinActual,
      weakConcepts: Array.isArray(dinActual.weakConcepts) ? dinActual.weakConcepts : [],
      cofresReclamados:
        dinActual.cofresReclamados &&
        typeof dinActual.cofresReclamados === "object" &&
        !Array.isArray(dinActual.cofresReclamados)
          ? dinActual.cofresReclamados
          : {},
    },
    ultimaMateriaId: progreso.ultimaMateriaId ?? "aritmetica",
    ultimoBloquePorMateria: progreso.ultimoBloquePorMateria ?? {},
  };
}

export async function hashPasswordSHA256(
  identificadorNormalizado: string,
  password: string
): Promise<string> {
  const texto = `${identificadorNormalizado}::${password}`;
  const bytes = new TextEncoder().encode(texto);
  const subtle = globalThis.crypto?.subtle;
  if (subtle) {
    try {
      const digest = await subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    } catch {
      // Continuar con respaldo JS puro
    }
  }
  const digest = sha256Bytes(bytes);
  return Array.from(digest)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function leerUsuariosLocales(): RegistroLocalUsuario[] {
  try {
    const raw = window.localStorage.getItem(CLAVE_USUARIOS);
    return raw ? (JSON.parse(raw) as RegistroLocalUsuario[]) : [];
  } catch {
    return [];
  }
}

function guardarUsuariosLocales(lista: RegistroLocalUsuario[]): void {
  try {
    window.localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(lista));
  } catch {
    // Ignorar error de cuota
  }
}

export function leerSesionActivaLocal(): UsuarioSesion | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CLAVE_SESION);
    return raw ? (JSON.parse(raw) as UsuarioSesion) : null;
  } catch {
    return null;
  }
}

export function guardarSesionActivaLocal(sesion: UsuarioSesion | null): void {
  if (typeof window === "undefined") return;
  try {
    if (!sesion) window.localStorage.removeItem(CLAVE_SESION);
    else window.localStorage.setItem(CLAVE_SESION, JSON.stringify(sesion));
  } catch {
    // Ignorar
  }
}

export async function registrarUsuario(params: {
  identificador: string;
  password: string;
  alias: string;
  avatar: string;
  rol: RolPlataforma;
  codigoTutor?: string;
}): Promise<{ ok: true; usuario: UsuarioSesion } | { ok: false; error: string }> {
  const idNorm = params.identificador.trim().toLowerCase();
  const alias = params.alias.trim();

  if (idNorm.length < 3) {
    return { ok: false, error: "Usa un correo o usuario de al menos 3 caracteres." };
  }
  if (params.password.length < 4) {
    return { ok: false, error: "La contraseña debe tener al menos 4 caracteres." };
  }
  if (alias.length < 2) {
    return { ok: false, error: "Escribe un alias de al menos 2 caracteres." };
  }
  if (params.rol === "tutor" && (params.codigoTutor ?? "").trim() !== CODIGO_TUTOR_DEMO) {
    return { ok: false, error: "Código de invitación docente inválido." };
  }
  if (CUENTAS_PREDEFINIDAS.some((c) => c.identificador === idNorm)) {
    return { ok: false, error: "Esta cuenta ya está habilitada. Entra desde Iniciar sesión." };
  }

  if (supabaseConfigurado() && idNorm.includes("@")) {
    const supabase = getSupabase();
    if (supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: idNorm,
        password: params.password,
        options: {
          data: { alias, avatar: params.avatar, rol: params.rol },
        },
      });
      if (error) return { ok: false, error: error.message };
      if (data.user) {
        const sesion: UsuarioSesion = {
          userId: data.user.id,
          identificador: idNorm,
          alias,
          avatar: params.avatar,
          rol: params.rol,
          modo: "supabase",
          createdAt: new Date().toISOString(),
        };
        guardarSesionActivaLocal(sesion);
        return { ok: true, usuario: sesion };
      }
    }
  }

  const predefinida = CUENTAS_PREDEFINIDAS.find((c) => c.identificador === idNorm);
  if (predefinida) {
    const hashCalculado = await derivarPBKDF2Hex(params.password, predefinida.saltHex);
    if (!compararTiempoConstante(hashCalculado, predefinida.pbkdf2Hex)) {
      return { ok: false, error: "Contraseña incorrecta." };
    }
    const sesion: UsuarioSesion = {
      userId: predefinida.userId,
      identificador: predefinida.identificador,
      alias: predefinida.alias,
      avatar: predefinida.avatar,
      rol: predefinida.rol,
      modo: "local",
      createdAt: predefinida.createdAt,
    };
    guardarSesionActivaLocal(sesion);
    return { ok: true, usuario: sesion };
  }

  const existentes = leerUsuariosLocales();
  if (existentes.some((u) => u.identificador === idNorm)) {
    return { ok: false, error: "Ese usuario ya existe en este dispositivo." };
  }

  const passwordHash = await hashPasswordSHA256(idNorm, params.password);
  const userId =
    typeof window.crypto.randomUUID === "function"
      ? window.crypto.randomUUID()
      : `usr-${Date.now()}`;

  const nuevo: RegistroLocalUsuario = {
    userId,
    identificador: idNorm,
    alias,
    avatar: params.avatar || "cohete",
    rol: params.rol,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  guardarUsuariosLocales([...existentes, nuevo]);
  const sesion: UsuarioSesion = {
    userId: nuevo.userId,
    identificador: nuevo.identificador,
    alias: nuevo.alias,
    avatar: nuevo.avatar,
    rol: nuevo.rol,
    modo: "local",
    createdAt: nuevo.createdAt,
  };
  guardarSesionActivaLocal(sesion);
  return { ok: true, usuario: sesion };
}

export async function iniciarSesionUsuario(params: {
  identificador: string;
  password: string;
}): Promise<{ ok: true; usuario: UsuarioSesion } | { ok: false; error: string }> {
  const idNorm = params.identificador.trim().toLowerCase();
  if (!idNorm || !params.password) {
    return { ok: false, error: "Completa usuario y contraseña." };
  }

  if (supabaseConfigurado() && idNorm.includes("@")) {
    const supabase = getSupabase();
    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: idNorm,
        password: params.password,
      });
      if (!error && data.user) {
        const meta = data.user.user_metadata ?? {};
        const sesion: UsuarioSesion = {
          userId: data.user.id,
          identificador: idNorm,
          alias: String(meta.alias || idNorm.split("@")[0]),
          avatar: String(meta.avatar || "cohete"),
          rol: meta.rol === "tutor" ? "tutor" : "alumnado",
          modo: "supabase",
          createdAt: data.user.created_at || new Date().toISOString(),
        };
        guardarSesionActivaLocal(sesion);
        return { ok: true, usuario: sesion };
      }
    }
  }

  const predefinida = CUENTAS_PREDEFINIDAS.find((c) => c.identificador === idNorm);
  if (predefinida) {
    const hashCalculado = await derivarPBKDF2Hex(params.password, predefinida.saltHex);
    if (!compararTiempoConstante(hashCalculado, predefinida.pbkdf2Hex)) {
      return { ok: false, error: "Contraseña incorrecta." };
    }
    const sesion: UsuarioSesion = {
      userId: predefinida.userId,
      identificador: predefinida.identificador,
      alias: predefinida.alias,
      avatar: predefinida.avatar,
      rol: predefinida.rol,
      modo: "local",
      createdAt: predefinida.createdAt,
    };
    guardarSesionActivaLocal(sesion);
    return { ok: true, usuario: sesion };
  }

  const existentes = leerUsuariosLocales();
  const encontrado = existentes.find((u) => u.identificador === idNorm);
  if (!encontrado) {
    return { ok: false, error: "Usuario no encontrado. Regístrate primero." };
  }

  const hashIntento = await hashPasswordSHA256(idNorm, params.password);
  if (hashIntento !== encontrado.passwordHash) {
    return { ok: false, error: "Contraseña incorrecta." };
  }

  const sesion: UsuarioSesion = {
    userId: encontrado.userId,
    identificador: encontrado.identificador,
    alias: encontrado.alias,
    avatar: encontrado.avatar,
    rol: encontrado.rol,
    modo: "local",
    createdAt: encontrado.createdAt,
  };
  guardarSesionActivaLocal(sesion);
  return { ok: true, usuario: sesion };
}

export async function cerrarSesionUsuario(): Promise<void> {
  if (supabaseConfigurado()) {
    const supabase = getSupabase();
    if (supabase) {
      await supabase.auth.signOut().catch(() => {});
    }
  }
  guardarSesionActivaLocal(null);
}
