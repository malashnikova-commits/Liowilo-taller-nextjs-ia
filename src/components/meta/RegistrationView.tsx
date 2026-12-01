"use client";

import React, { useState } from "react";
import { type AppRole, useAppStore } from "@/store/appStore";
import { soundEngine } from "@/lib/soundEngine";

const AVATAR_GALLERY = [
  { id: "men_01", name: "Ing. Goya" },
  { id: "men_02", name: "Ing. Goyo" },
  { id: "men_03", name: "Ada Lovelace" },
  { id: "men_04", name: "Carl Gauss" },
  { id: "men_05", name: "Emmy Noether" },
  { id: "men_06", name: "Richard Feynman" },
];

const QUICK_ACCOUNTS = [
  {
    account: "319338755",
    pin: "16032002",
    name: "Estudiante Puma 319",
    handle: "@puma_319",
    role: "student" as AppRole,
    avatarId: "men_01",
    institution: "UNAM — Facultad de Ingeniería",
    career: "Ingeniería en Computación",
  },
  {
    account: "426075086",
    pin: "20112007",
    name: "Docente Puma 426",
    handle: "@docente_426",
    role: "teacher" as AppRole,
    avatarId: "men_02",
    institution: "UNAM — Facultad de Ingeniería",
    career: "Matemáticas Aplicadas y Física",
  },
];

export function RegistrationView() {
  const { state, setSession, updateProfile, setView } = useAppStore();

  const [role, setRole] = useState<AppRole>(state.session.role);
  const [name, setName] = useState(state.profile.name);
  const [handle, setHandle] = useState(state.profile.handle);
  const [avatarId, setAvatarId] = useState(state.profile.avatarId || "men_01");
  const [accountNumber, setAccountNumber] = useState("");
  const [accessPin, setAccessPin] = useState("");
  const [showAdminBox, setShowAdminBox] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSelectRole = (nextRole: AppRole) => {
    soundEngine.click();
    setRole(nextRole);
    setSession({ role: nextRole });
  };

  const handleQuickLogin = (acc: (typeof QUICK_ACCOUNTS)[number]) => {
    setErrorMsg(null);
    setAccountNumber(acc.account);
    setAccessPin(acc.pin);
    setRole(acc.role);
    setName(acc.name);
    setHandle(acc.handle);
    setAvatarId(acc.avatarId);

    updateProfile({
      name: acc.name,
      handle: acc.handle,
      role: acc.role,
      avatarId: acc.avatarId,
      institution: acc.institution,
      career: acc.career,
    });
    setSession({
      isAuthenticated: true,
      role: acc.role,
      accountId: acc.account,
    });
    soundEngine.coin();
    setView(2);
  };

  const handleAdminUnlock = () => {
    if (adminPinInput.trim() === state.session.adminPin) {
      setSession({ isAdmin: true });
      setShowAdminBox(false);
      setAdminPinInput("");
      setErrorMsg(null);
      soundEngine.levelUp();
    } else {
      soundEngine.error();
      setErrorMsg("PIN de Administrador incorrecto.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (accountNumber.trim()) {
      const matched = QUICK_ACCOUNTS.find(
        (q) => q.account === accountNumber.trim()
      );
      if (matched && accessPin.trim() !== matched.pin) {
        soundEngine.error();
        setErrorMsg("NIP incorrecto para la cuenta rápida seleccionada.");
        return;
      }
    }

    const cleanName = name.trim() || "Estudiante Puma";
    const cleanHandle = handle.trim().startsWith("@")
      ? handle.trim()
      : `@${handle.trim() || "puma_stem"}`;

    updateProfile({
      name: cleanName,
      handle: cleanHandle,
      role,
      avatarId,
    });
    setSession({
      isAuthenticated: true,
      role,
      accountId: accountNumber.trim() || undefined,
    });
    soundEngine.coin();
    setView(2);
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="doodle-card stagger-in w-full max-w-3xl bg-[#FEFEFA] p-6 text-[#123850] sm:p-8">
        {/* Top bar */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#123850] bg-[#FFD500]">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#123850"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <div>
              <h1 className="font-doodle text-3xl font-bold leading-none">
                PUMA-META STEM
              </h1>
              <p className="text-xs font-bold text-[#123850]/75">
                Kidcore · Sketch Doodle · 52 Campos Universitarios
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.click();
              setShowAdminBox((v) => !v);
            }}
            data-tooltip="Acceso Administrador (PIN 2026)"
            className={`doodle-btn p-2.5 ${
              state.session.isAdmin
                ? "bg-[#00C853] text-[#FEFEFA]"
                : "bg-[#FEFEFA] text-[#123850]"
            }`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </button>
        </div>

        {/* Discreet Admin PIN Box */}
        {showAdminBox && (
          <div className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-[#123850] bg-[#FBF6EA] p-3">
            <span className="text-xs font-extrabold">PIN Admin:</span>
            <input
              type="password"
              value={adminPinInput}
              onChange={(e) => setAdminPinInput(e.target.value)}
              placeholder="2026"
              aria-label="PIN de Administrador"
              className="w-28 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 text-xs font-bold text-[#123850]"
            />
            <button
              type="button"
              onClick={handleAdminUnlock}
              data-tooltip="Activar modo administrador"
              className="doodle-btn bg-[#1E6BFF] px-3 py-1.5 text-xs font-bold text-[#FEFEFA]"
            >
              Validar PIN
            </button>
          </div>
        )}

        {errorMsg && (
          <div className="mb-4 rounded-xl border-2 border-[#123850] bg-[#FF3366]/15 px-3 py-2 text-xs font-bold text-[#123850]">
            {errorMsg}
          </div>
        )}

        {/* Dual Sticker Role Cards */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => handleSelectRole("student")}
            data-tooltip="Entrar como Estudiante"
            className={`doodle-card flex items-center gap-4 p-4 text-left transition-transform ${
              role === "student"
                ? "bg-[#FFD500]/45 ring-4 ring-[#1E6BFF]/30"
                : "bg-[#FEFEFA]"
            }`}
          >
            <img
              src="/assets/gifs-110/men_01.gif"
              alt="Estudiante"
              className="h-20 w-20 shrink-0 rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] object-cover"
            />
            <div>
              <div className="font-doodle text-2xl font-bold">Estudiante</div>
              <div className="text-xs font-bold text-[#123850]/80">
                Mapa de 52 campos, rachas, Puma Pesos, aulas y proyectos.
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleSelectRole("teacher")}
            data-tooltip="Entrar como Docente"
            className={`doodle-card flex items-center gap-4 p-4 text-left transition-transform ${
              role === "teacher"
                ? "bg-[#00C853]/25 ring-4 ring-[#00C853]/30"
                : "bg-[#FEFEFA]"
            }`}
          >
            <img
              src="/assets/gifs-110/men_02.gif"
              alt="Docente"
              className="h-20 w-20 shrink-0 rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] object-cover"
            />
            <div>
              <div className="font-doodle text-2xl font-bold">Docente</div>
              <div className="text-xs font-bold text-[#123850]/80">
                Creación de aulas con código, retos y seguimiento grupal.
              </div>
            </div>
          </button>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-extrabold uppercase">
              Nombre completo
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nombre completo"
                className="mt-1 w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-4 py-2.5 text-sm font-bold text-[#123850]"
              />
            </label>

            <label className="block text-xs font-extrabold uppercase">
              Usuario (@handle)
              <input
                type="text"
                required
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@usuario"
                className="mt-1 w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-4 py-2.5 text-sm font-bold text-[#123850]"
              />
            </label>

            <label className="block text-xs font-extrabold uppercase">
              Cuenta (Opcional)
              <input
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="Ej. 319338755"
                className="mt-1 w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-4 py-2.5 text-sm font-bold text-[#123850]"
              />
            </label>

            <label className="block text-xs font-extrabold uppercase">
              NIP (Opcional)
              <input
                type="password"
                value={accessPin}
                onChange={(e) => setAccessPin(e.target.value)}
                placeholder="NIP de acceso"
                className="mt-1 w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-4 py-2.5 text-sm font-bold text-[#123850]"
              />
            </label>
          </div>

          {/* Avatar Selector men_01..men_06.gif */}
          <div>
            <div className="mb-2 text-xs font-extrabold uppercase">
              Avatar Ilustrado Inicial
            </div>
            <div className="flex flex-wrap gap-2.5">
              {AVATAR_GALLERY.map((av) => {
                const selected = avatarId === av.id;
                return (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => {
                      soundEngine.click();
                      setAvatarId(av.id);
                    }}
                    data-tooltip={av.name}
                    className={`h-14 w-14 overflow-hidden rounded-2xl border-2 bg-[#FEFEFA] transition-transform ${
                      selected
                        ? "scale-105 border-[#FF3366] shadow-[3px_3px_0px_#123850]"
                        : "border-[#123850]/40"
                    }`}
                  >
                    <img
                      src={`/assets/gifs-110/${av.id}.gif`}
                      alt={av.name}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Access & Submit */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#123850]/15 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold text-[#123850]/75">
                Acceso rápido:
              </span>
              {QUICK_ACCOUNTS.map((acc) => (
                <button
                  key={acc.account}
                  type="button"
                  onClick={() => handleQuickLogin(acc)}
                  data-tooltip={`Entrar con ${acc.account} (NIP ${acc.pin})`}
                  className="doodle-btn bg-[#FBF6EA] px-3 py-1.5 font-mono text-xs font-bold text-[#123850]"
                >
                  {acc.account}
                </button>
              ))}
            </div>

            <button
              type="submit"
              data-tooltip="Entrar al Lobby"
              className="doodle-btn flex items-center gap-2 bg-[#1E6BFF] px-6 py-3 font-bold text-[#FEFEFA]"
            >
              <span>Entrar al Lobby</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
