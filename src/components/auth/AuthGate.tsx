"use client";

import { useState, type ReactNode } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { FondoTematico } from "@/components/sketch/FondoTematico";
import {
  AvatarIlustrado,
  IconoDoodle,
  OPCIONES_AVATAR_ILUSTRADO,
} from "@/components/sketch/IlustracionesDoodle";
import { SketchCard } from "@/components/sketch/SketchCard";
import { type RolPlataforma } from "@/lib/auth";
import { playChime, playPop, playToggle } from "@/lib/sonidosGlobal";

export function AuthGate({ children }: { children: ReactNode }) {
  const { usuario, hidratado, iniciarSesion, registrar, entrarModoExplorador } = useAuth();

  const [modo, setModo] = useState<"login" | "registro">("login");
  const [identificador, setIdentificador] = useState("");
  const [password, setPassword] = useState("");
  const [alias, setAlias] = useState("");
  const [avatar, setAvatar] = useState<string>("cohete");
  const [rol, setRol] = useState<RolPlataforma>("alumnado");
  const [codigoTutor, setCodigoTutor] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  if (!hidratado) {
    return (
      <div className="mx-auto max-w-md px-4 py-12">
        <SketchCard variant="principal" className="space-y-3 p-6 text-center">
          <div className="mx-auto h-4 w-40 rounded-full bg-[#123850]/15" />
          <p className="font-mono text-xs font-black text-[#123850]">
            Cargando plataforma de 52 campos…
          </p>
        </SketchCard>
      </div>
    );
  }

  if (usuario) {
    return <>{children}</>;
  }

  const manejarSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setEnviando(true);

    try {
      const res =
        modo === "login"
          ? await iniciarSesion(identificador, password)
          : await registrar({
              identificador,
              password,
              alias: alias || identificador,
              avatar,
              rol,
              codigoTutor,
            });

      if (res.ok) {
        playChime();
      } else {
        playToggle(false);
        setError(res.error ?? "No se pudo completar el acceso.");
      }
    } catch {
      playToggle(false);
      setError("No se pudo validar en este navegador. Usa el acceso inmediato arriba.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="relative mx-auto max-w-md px-4 py-12">
      <FondoTematico apartado="auth" />
      <SketchCard variant="principal" className="nota-cinta relative z-10 p-6 sm:p-8">
        <button
          type="button"
          onClick={() => {
            playChime();
            entrarModoExplorador();
          }}
          className="mb-5 w-full cursor-pointer rounded-xl border-2 border-[#123850] bg-[#1B9E5A] px-4 py-2.5 font-mono text-xs font-black text-[#FEFEFA] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          Explorar directo los 52 Campos (Acceso Inmediato) →
        </button>
        <div className="mb-5 flex gap-2">
          <button
            type="button"
            onClick={() => {
              playPop();
              setModo("login");
              setError(null);
            }}
            aria-pressed={modo === "login"}
            className={`flex-1 cursor-pointer rounded-xl border-2 border-[#123850] py-2 font-mono text-xs font-black shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
              modo === "login" ? "bg-[#D69A3F] text-[#123850]" : "bg-[#FEFEFA] text-[#123850]"
            }`}
          >
            Iniciar sesión
          </button>

          <button
            type="button"
            onClick={() => {
              playPop();
              setModo("registro");
              setError(null);
            }}
            aria-pressed={modo === "registro"}
            className={`flex-1 cursor-pointer rounded-xl border-2 border-[#123850] py-2 font-mono text-xs font-black shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
              modo === "registro" ? "bg-[#D69A3F] text-[#123850]" : "bg-[#FEFEFA] text-[#123850]"
            }`}
          >
            Registrarse
          </button>
        </div>

        <form onSubmit={manejarSubmit} className="space-y-4">
          {error && (
            <p
              role="alert"
              className="rounded-xl border-2 border-[#123850] bg-[#D69A3F]/20 px-3 py-2 font-mono text-xs font-black text-[#123850]"
            >
              {error}
            </p>
          )}

          <div>
            <label
              htmlFor="auth-id"
              className="mb-1 block font-mono text-xs font-black text-[#123850]"
            >
              Usuario, cuenta o correo
            </label>
            <input
              id="auth-id"
              type="text"
              required
              value={identificador}
              onChange={(e) => setIdentificador(e.target.value)}
              placeholder="Número de cuenta o usuario"
              className="w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-sm font-bold text-[#123850]"
            />
          </div>

          <div>
            <label
              htmlFor="auth-pass"
              className="mb-1 block font-mono text-xs font-black text-[#123850]"
            >
              Contraseña
            </label>
            <input
              id="auth-pass"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              className="w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-sm font-bold text-[#123850]"
            />
          </div>

          {modo === "registro" && (
            <>
              <div>
                <label
                  htmlFor="auth-alias"
                  className="mb-1 block font-mono text-xs font-black text-[#123850]"
                >
                  Nombre / Alias
                </label>
                <input
                  id="auth-alias"
                  type="text"
                  required
                  value={alias}
                  onChange={(e) => setAlias(e.target.value)}
                  placeholder="Tu nombre visible"
                  className="w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-sm font-bold text-[#123850]"
                />
              </div>

              <div className="space-y-1.5">
                <span className="block font-mono text-xs font-black text-[#123850]">
                  Avatar ilustrado
                </span>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Avatar ilustrado">
                  {OPCIONES_AVATAR_ILUSTRADO.map((op) => (
                    <button
                      key={op.id}
                      type="button"
                      onClick={() => {
                        playPop();
                        setAvatar(op.id);
                      }}
                      aria-pressed={avatar === op.id}
                      aria-label={op.etiqueta}
                      className={`cursor-pointer rounded-full border-2 p-0.5 transition-transform hover:-translate-y-0.5 ${
                        avatar === op.id
                          ? "border-[#123850] bg-[#D69A3F] ring-2 ring-[#D69A3F]"
                          : "border-[#123850]/30 bg-[#FEFEFA]"
                      }`}
                    >
                      <AvatarIlustrado avatar={op.id} size={36} alt={op.etiqueta} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="block font-mono text-xs font-black text-[#123850]">Rol</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playToggle(true);
                      setRol("alumnado");
                    }}
                    aria-pressed={rol === "alumnado"}
                    className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-[#123850] py-1.5 font-mono text-xs font-black ${
                      rol === "alumnado" ? "bg-[#D69A3F]" : "bg-[#FEFEFA]"
                    }`}
                  >
                    <IconoDoodle nombre="mochila" size={14} />
                    <span>Alumnado</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playToggle(true);
                      setRol("tutor");
                    }}
                    aria-pressed={rol === "tutor"}
                    className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-[#123850] py-1.5 font-mono text-xs font-black ${
                      rol === "tutor"
                        ? "bg-[#123850] text-[#FEFEFA]"
                        : "bg-[#FEFEFA] text-[#123850]"
                    }`}
                  >
                    <IconoDoodle nombre="llave" size={14} />
                    <span>Tutor</span>
                  </button>
                </div>
              </div>

              {rol === "tutor" && (
                <div>
                  <label
                    htmlFor="auth-tutor-code"
                    className="mb-1 block font-mono text-xs font-black text-[#123850]"
                  >
                    Código de invitación docente
                  </label>
                  <input
                    id="auth-tutor-code"
                    type="password"
                    required
                    value={codigoTutor}
                    onChange={(e) => setCodigoTutor(e.target.value)}
                    placeholder="Código de invitación"
                    className="w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 font-mono text-sm font-bold text-[#123850]"
                  />
                </div>
              )}
            </>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="w-full cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] py-2.5 font-mono text-xs font-black uppercase text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50"
          >
            {enviando
              ? "Procesando…"
              : modo === "login"
                ? "Entrar al aula"
                : "Crear cuenta desde 0"}
          </button>
        </form>
      </SketchCard>
    </div>
  );
}
