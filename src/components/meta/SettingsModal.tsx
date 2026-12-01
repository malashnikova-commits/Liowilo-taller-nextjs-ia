"use client";

import React, { useEffect, useState } from "react";
import {
  type AppMotion,
  type AppRole,
  type AppTheme,
  useAppStore,
} from "@/store/appStore";
import { soundEngine } from "@/lib/soundEngine";

export interface SettingsModalProps {
  isOpen: boolean;
  initialTab?: 1 | 2 | 3;
  onClose: () => void;
}

const AVATAR_OPTIONS = [
  { id: "men_01", label: "Ing. Goya" },
  { id: "men_02", label: "Ing. Goyo" },
  { id: "men_03", label: "Ada Lovelace" },
  { id: "men_04", label: "Carl Gauss" },
  { id: "men_05", label: "Emmy Noether" },
  { id: "men_06", label: "Richard Feynman" },
  { id: "men_07", label: "Leonhard Euler" },
  { id: "men_08", label: "Marie Curie" },
  { id: "men_09", label: "Alan Turing" },
  { id: "men_10", label: "Katherine Johnson" },
];

export function SettingsModal({
  isOpen,
  initialTab = 1,
  onClose,
}: SettingsModalProps) {
  const {
    state,
    updateProfile,
    updateSettings,
    setView,
    setSession,
    exportState,
    importState,
    resetProgress,
    logout,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<1 | 2 | 3>(initialTab);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const [name, setName] = useState(state.profile.name);
  const [handle, setHandle] = useState(state.profile.handle);
  const [role, setRole] = useState<AppRole>(state.profile.role);
  const [avatarId, setAvatarId] = useState(state.profile.avatarId);
  const [institution, setInstitution] = useState(state.profile.institution);
  const [career, setCareer] = useState(state.profile.career);
  const [bio, setBio] = useState(state.profile.bio);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setStatusMsg(null);
      setName(state.profile.name);
      setHandle(state.profile.handle);
      setRole(state.profile.role);
      setAvatarId(state.profile.avatarId);
      setInstitution(state.profile.institution);
      setCareer(state.profile.career);
      setBio(state.profile.bio);
    }
  }, [isOpen, initialTab, state.profile]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        soundEngine.click();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { profile, settings } = state;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || profile.name,
      handle: handle.trim() || profile.handle,
      role,
      avatarId: avatarId || "men_01",
      institution: institution.trim(),
      career: career.trim(),
      bio: bio.trim(),
    });
    soundEngine.coin();
    setStatusMsg("Perfil actualizado correctamente.");
  };

  const handleExportJSON = () => {
    const json = exportState();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "edu_meta_respaldo.json";
    a.click();
    URL.revokeObjectURL(url);
    soundEngine.coin();
    setStatusMsg("Respaldo JSON exportado.");
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importState(String(reader.result ?? ""));
      setStatusMsg(
        ok
          ? "Respaldo JSON importado correctamente."
          : "Archivo JSON inválido."
      );
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleReset = () => {
    resetProgress();
    soundEngine.click();
    setStatusMsg("Progreso restablecido a valores iniciales.");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Centro de Ajustes Completos"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#123850]/65 p-4 backdrop-blur-sm"
    >
      <div className="doodle-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-[#FEFEFA] p-6 text-[#123850]">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between border-b-2 border-[#123850]/20 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#123850] bg-[#FFD500]">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#123850"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </span>
            <div>
              <h2 className="font-doodle text-2xl font-bold leading-none">
                Centro de Ajustes
              </h2>
              <p className="text-xs font-bold text-[#123850]/70">
                Perfil, personalización y entorno local
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.click();
              onClose();
            }}
            data-tooltip="Cerrar ajustes"
            className="doodle-btn inline-flex items-center justify-center bg-[#FF3366] p-2 text-[#FEFEFA]"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* 3 Módulos Iconográficos */}
        <div className="mb-5 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.click();
              setActiveTab(1);
            }}
            data-tooltip="Ir al Perfil"
            className={`doodle-btn flex items-center justify-center gap-2 px-3 py-2.5 font-bold ${
              activeTab === 1
                ? "bg-[#1E6BFF] text-[#FEFEFA]"
                : "bg-[#FEFEFA] text-[#123850]"
            }`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span className="hidden text-xs sm:inline">Perfil</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.click();
              setActiveTab(2);
            }}
            data-tooltip="Configurar Perfil Completo"
            className={`doodle-btn flex items-center justify-center gap-2 px-3 py-2.5 font-bold ${
              activeTab === 2
                ? "bg-[#1E6BFF] text-[#FEFEFA]"
                : "bg-[#FEFEFA] text-[#123850]"
            }`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
            <span className="hidden text-xs sm:inline">Editar</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.click();
              setActiveTab(3);
            }}
            data-tooltip="Ajustes del Entorno"
            className={`doodle-btn flex items-center justify-center gap-2 px-3 py-2.5 font-bold ${
              activeTab === 3
                ? "bg-[#1E6BFF] text-[#FEFEFA]"
                : "bg-[#FEFEFA] text-[#123850]"
            }`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="4" y1="21" x2="4" y2="14" />
              <line x1="4" y1="10" x2="4" y2="3" />
              <line x1="12" y1="21" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12" y2="3" />
              <line x1="20" y1="21" x2="20" y2="16" />
              <line x1="20" y1="12" x2="20" y2="3" />
              <line x1="1" y1="14" x2="7" y2="14" />
              <line x1="9" y1="8" x2="15" y2="8" />
              <line x1="17" y1="16" x2="23" y2="16" />
            </svg>
            <span className="hidden text-xs sm:inline">Entorno</span>
          </button>
        </div>

        {statusMsg && (
          <div className="mb-4 rounded-xl border-2 border-[#123850] bg-[#FFD500]/30 px-3 py-2 text-xs font-bold text-[#123850]">
            {statusMsg}
          </div>
        )}

        {/* Módulo 1: Ir al Perfil */}
        {activeTab === 1 && (
          <div className="space-y-4">
            <div className="doodle-card-sm flex flex-col items-center gap-4 bg-[#FBF6EA] p-4 sm:flex-row">
              <img
                src={`/assets/gifs-110/${profile.avatarId || "men_01"}.gif`}
                alt={profile.name}
                className="h-24 w-24 shrink-0 rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] object-cover"
              />
              <div className="flex-1 text-center sm:text-left">
                <div className="text-xl font-extrabold">
                  {profile.name}{" "}
                  <span className="text-sm font-normal text-[#123850]/70">
                    {profile.handle}
                  </span>
                </div>
                <div className="mt-0.5 text-xs font-bold text-[#1E6BFF]">
                  {profile.role === "teacher" ? "Docente" : "Estudiante"} ·{" "}
                  {profile.institution}
                </div>
                <p className="mt-2 text-sm text-[#123850]/85">{profile.bio}</p>
                <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                  <span className="rounded-full border-2 border-[#123850] bg-[#FFD500] px-2.5 py-1 text-xs font-bold text-[#123850]">
                    Nv. {profile.stats.level}
                  </span>
                  <span className="rounded-full border-2 border-[#123850] bg-[#00C853] px-2.5 py-1 text-xs font-bold text-[#FEFEFA]">
                    {profile.stats.pumaPesos} PP
                  </span>
                  <span className="rounded-full border-2 border-[#123850] bg-[#FF3366] px-2.5 py-1 text-xs font-bold text-[#FEFEFA]">
                    {profile.stats.crystalClaws} Garritas
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  logout();
                  onClose();
                }}
                data-tooltip="Volver al Registro Dual (Vista 1)"
                className="doodle-btn flex items-center gap-2 bg-[#FEFEFA] px-4 py-2.5 text-xs font-bold text-[#123850]"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                <span>Volver a Registro Dual</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.click();
                  setSession({ isAuthenticated: true });
                  setView(4);
                  onClose();
                }}
                data-tooltip="Ir a Mi Perfil (Vista 4)"
                className="doodle-btn flex items-center gap-2 bg-[#FFD500] px-4 py-2.5 text-xs font-bold text-[#123850]"
              >
                <span>Abrir Mi Perfil</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Módulo 2: Configurar Perfil Completo */}
        {activeTab === 2 && (
          <form onSubmit={handleSaveProfile} className="space-y-3 text-sm">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block font-bold">
                Nombre completo
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-[#123850]"
                />
              </label>

              <label className="block font-bold">
                Usuario (@handle)
                <input
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-[#123850]"
                />
              </label>

              <label className="block font-bold">
                Rol en Plataforma
                <select
                  value={role}
                  onChange={(e) =>
                    setRole(e.target.value === "teacher" ? "teacher" : "student")
                  }
                  className="mt-1 w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-[#123850]"
                >
                  <option value="student">Estudiante</option>
                  <option value="teacher">Docente</option>
                </select>
              </label>

              <label className="block font-bold">
                Avatar Ilustrado
                <select
                  value={avatarId}
                  onChange={(e) => setAvatarId(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-[#123850]"
                >
                  {AVATAR_OPTIONS.map((av) => (
                    <option key={av.id} value={av.id}>
                      {av.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block font-bold">
                Institución
                <input
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-[#123850]"
                />
              </label>

              <label className="block font-bold">
                Carrera / Área
                <input
                  type="text"
                  value={career}
                  onChange={(e) => setCareer(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-[#123850]"
                />
              </label>
            </div>

            <label className="block font-bold">
              Biografía
              <textarea
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="mt-1 w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-[#123850]"
              />
            </label>

            <div className="flex justify-end">
              <button
                type="submit"
                data-tooltip="Guardar cambios de perfil"
                className="doodle-btn flex items-center gap-2 bg-[#00C853] px-4 py-2 font-bold text-[#FEFEFA]"
              >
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
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Guardar Perfil</span>
              </button>
            </div>
          </form>
        )}

        {/* Módulo 3: Ajustes del Entorno */}
        {activeTab === 3 && (
          <div className="space-y-4 text-sm">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block font-bold">
                Tema Visual
                <select
                  value={settings.theme}
                  onChange={(e) => {
                    updateSettings({ theme: e.target.value as AppTheme });
                    soundEngine.click();
                  }}
                  className="mt-1 w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-[#123850]"
                >
                  <option value="doodle-kidcore">Sketch Doodle Kidcore</option>
                  <option value="ink-night">Nocturno Azul Tinta</option>
                  <option value="high-contrast">
                    Papel Clásico Alto Contraste
                  </option>
                </select>
              </label>

              <label className="block font-bold">
                Nivel de Animaciones
                <select
                  value={settings.motion}
                  onChange={(e) => {
                    updateSettings({ motion: e.target.value as AppMotion });
                    soundEngine.click();
                  }}
                  className="mt-1 w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-[#123850]"
                >
                  <option value="full">Completas</option>
                  <option value="balanced">Equilibradas</option>
                  <option value="reduced">Reducidas</option>
                </select>
              </label>

              <label className="block font-bold">
                Volumen WebAudio ({Math.round(settings.masterVolume * 100)}%)
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={settings.masterVolume}
                  onChange={(e) =>
                    updateSettings({ masterVolume: Number(e.target.value) })
                  }
                  className="mt-2 w-full"
                />
              </label>

              <label className="block font-bold">
                Retardo Tooltips ({settings.tooltipDelayMs}ms)
                <input
                  type="range"
                  min="0"
                  max="400"
                  step="40"
                  value={settings.tooltipDelayMs}
                  onChange={(e) =>
                    updateSettings({ tooltipDelayMs: Number(e.target.value) })
                  }
                  className="mt-2 w-full"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#123850]/15 pt-3">
              <label className="flex cursor-pointer items-center gap-2 font-bold">
                <input
                  type="checkbox"
                  checked={settings.soundEnabled}
                  onChange={(e) => {
                    updateSettings({ soundEnabled: e.target.checked });
                    if (e.target.checked) soundEngine.click();
                  }}
                  className="h-4 w-4"
                />
                <span>Audio Procedural Activo</span>
              </label>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportJSON}
                  data-tooltip="Exportar respaldo JSON"
                  className="doodle-btn flex items-center gap-1.5 bg-[#FFD500] px-3 py-2 text-xs font-bold text-[#123850]"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Exportar</span>
                </button>

                <label
                  data-tooltip="Importar respaldo JSON"
                  className="doodle-btn flex cursor-pointer items-center gap-1.5 bg-[#1E6BFF] px-3 py-2 text-xs font-bold text-[#FEFEFA]"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <span>Importar</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportJSON}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={handleReset}
                  data-tooltip="Reiniciar progreso local"
                  className="doodle-btn flex items-center gap-1.5 bg-[#FF3366] px-3 py-2 text-xs font-bold text-[#FEFEFA]"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                  </svg>
                  <span>Reiniciar</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
