"use client";

import React, { useMemo, useState } from "react";
import { type LobbyPost, useAppStore } from "@/store/appStore";
import { soundEngine } from "@/lib/soundEngine";
import { IconTooltipButton, PureIcon } from "@/components/meta/PureIcons";
import { SvgAssetArt } from "@/components/meta/SvgAssetBank";
import { launchConfetti } from "@/components/meta/ConfettiCanvas";

const LOBBY_ART_IDS = Array.from({ length: 12 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return `lob_${num}`;
});

const LINK_TARGETS = [
  { value: "global:materias", label: "Mapa 15 Materias" },
  { value: "global:campos52", label: "52 Campos DAG" },
  { value: "global:mentores", label: "Mentores STEM" },
  { value: "global:tienda", label: "Tienda Relámpago" },
  { value: "global:logros", label: "Vitrina de Logros" },
  { value: "global:misiones", label: "Misiones Diarias" },
  { value: "global:galeria", label: "Galería 110" },
  { value: "personal:aulas", label: "Mis Aulas" },
  { value: "personal:proyectos", label: "Mis Proyectos" },
];

const BADGE_STYLES: Record<string, { bg: string; text: string }> = {
  NOTICIA: { bg: "#1E6BFF", text: "#FEFEFA" },
  APARTADO: { bg: "#00C853", text: "#FEFEFA" },
  PROMO: { bg: "#FFD500", text: "#123850" },
  ANUNCIO: { bg: "#FF3366", text: "#FEFEFA" },
};

export function LobbyView() {
  const { state, setState, setSession, addExperience } = useAppStore();

  const [snapMode, setSnapMode] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState<string | null>(null);

  const [showEditorModal, setShowEditorModal] = useState(false);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formSummary, setFormSummary] = useState("");
  const [formBadge, setFormBadge] = useState("NOTICIA");
  const [formType, setFormType] = useState<LobbyPost["type"]>("noticia");
  const [formLinkTarget, setFormLinkTarget] = useState("global:materias");
  const [formIllustration, setFormIllustration] = useState("lob_01");

  const isAdmin = state.session.isAdmin;
  const search = state.session.searchQuery.trim().toLowerCase();

  const sortedPosts = useMemo(() => {
    const filtered = state.lobbyPosts.filter((p) => {
      if (!search) return true;
      return (
        p.title.toLowerCase().includes(search) ||
        p.summary.toLowerCase().includes(search) ||
        p.badge.toLowerCase().includes(search)
      );
    });
    return [...filtered].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return a.order - b.order;
    });
  }, [state.lobbyPosts, search]);

  const handleToggleLike = (postId: string) => {
    soundEngine.click();
    setState((prev) => ({
      ...prev,
      lobbyPosts: prev.lobbyPosts.map((post) => {
        if (post.id !== postId) return post;
        const nextLiked = !post.liked;
        return {
          ...post,
          liked: nextLiked,
          likes: Math.max(0, post.likes + (nextLiked ? 1 : -1)),
        };
      }),
    }));
  };

  const handleToggleSave = (postId: string) => {
    soundEngine.coin();
    setState((prev) => ({
      ...prev,
      lobbyPosts: prev.lobbyPosts.map((post) =>
        post.id === postId ? { ...post, saved: !post.saved } : post
      ),
    }));
  };

  const handleOpenTarget = (target: string) => {
    soundEngine.click();
    const [scope, tab] = target.split(":");
    if (scope === "global") {
      setSession({ currentView: 3, globalTab: tab || "materias" });
    } else if (scope === "personal") {
      setSession({ currentView: 4, personalTab: tab || "aulas" });
    } else {
      setSession({ currentView: 3, globalTab: "materias" });
    }
  };

  const handleToggleAdmin = () => {
    soundEngine.click();
    if (isAdmin) {
      setSession({ isAdmin: false });
      return;
    }
    setPinInput("");
    setPinError(null);
    setShowPinModal(true);
  };

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === (state.session.adminPin || "2026")) {
      setSession({ isAdmin: true });
      setShowPinModal(false);
      setPinInput("");
      setPinError(null);
      soundEngine.levelUp();
      launchConfetti(35);
    } else {
      soundEngine.error();
      setPinError("PIN incorrecto. Usa 2026.");
    }
  };

  const openCreateModal = () => {
    soundEngine.click();
    setEditingPostId(null);
    setFormTitle("");
    setFormSummary("");
    setFormBadge("NOTICIA");
    setFormType("noticia");
    setFormLinkTarget("global:materias");
    setFormIllustration("lob_01");
    setShowEditorModal(true);
  };

  const openEditModal = (post: LobbyPost) => {
    soundEngine.click();
    setEditingPostId(post.id);
    setFormTitle(post.title);
    setFormSummary(post.summary);
    setFormBadge(post.badge);
    setFormType(post.type);
    setFormLinkTarget(post.linkTarget || "global:materias");
    setFormIllustration(post.svgIllustrationId || "lob_01");
    setShowEditorModal(true);
  };

  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFormIllustration(reader.result);
        soundEngine.coin();
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();
    const title = formTitle.trim();
    const summary = formSummary.trim();
    if (!title || !summary) {
      soundEngine.error();
      return;
    }

    if (editingPostId) {
      setState((prev) => ({
        ...prev,
        lobbyPosts: prev.lobbyPosts.map((p) =>
          p.id === editingPostId
            ? {
                ...p,
                title,
                summary,
                badge: formBadge,
                type: formType,
                linkTarget: formLinkTarget,
                svgIllustrationId: formIllustration,
              }
            : p
        ),
      }));
      soundEngine.coin();
    } else {
      const nextOrder =
        state.lobbyPosts.reduce((acc, p) => Math.max(acc, p.order), 0) + 1;
      const newPost: LobbyPost = {
        id: `post_${Date.now()}`,
        type: formType,
        title,
        summary,
        svgIllustrationId: formIllustration,
        badge: formBadge,
        linkTarget: formLinkTarget,
        pinned: false,
        order: nextOrder,
        likes: 1,
        liked: false,
        saved: false,
      };
      setState((prev) => ({
        ...prev,
        lobbyPosts: [newPost, ...prev.lobbyPosts],
      }));
      addExperience(15, 5);
      launchConfetti(30);
    }

    setShowEditorModal(false);
  };

  const handleTogglePin = (postId: string) => {
    soundEngine.click();
    setState((prev) => ({
      ...prev,
      lobbyPosts: prev.lobbyPosts.map((p) =>
        p.id === postId ? { ...p, pinned: !p.pinned } : p
      ),
    }));
  };

  const handleMovePost = (postId: string, dir: -1 | 1) => {
    soundEngine.click();
    setState((prev) => {
      const ordered = [...prev.lobbyPosts].sort((a, b) => a.order - b.order);
      const idx = ordered.findIndex((p) => p.id === postId);
      const targetIdx = idx + dir;
      if (idx < 0 || targetIdx < 0 || targetIdx >= ordered.length) {
        return prev;
      }
      const currentOrder = ordered[idx].order;
      const swapOrder = ordered[targetIdx].order;
      const currentId = ordered[idx].id;
      const swapId = ordered[targetIdx].id;

      return {
        ...prev,
        lobbyPosts: prev.lobbyPosts.map((p) => {
          if (p.id === currentId) return { ...p, order: swapOrder };
          if (p.id === swapId) return { ...p, order: currentOrder };
          return p;
        }),
      };
    });
  };

  const handleDeletePost = (postId: string) => {
    soundEngine.click();
    setState((prev) => ({
      ...prev,
      lobbyPosts: prev.lobbyPosts.filter((p) => p.id !== postId),
    }));
  };

  return (
    <section className="space-y-4">
      {/* Header del Lobby */}
      <div className="doodle-card flex flex-wrap items-center justify-between gap-3 bg-[#FEFEFA] p-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#123850] bg-[#FFD500] text-[#123850]">
            <PureIcon name="home" size={22} />
          </span>
          <div>
            <h2 className="font-doodle text-2xl font-bold leading-none text-[#123850]">
              Inicio / Lobby STEM
            </h2>
            <p className="text-xs font-bold text-[#123850]/75">
              Feed híbrido Meta · Anuncios, torneos y accesos rápidos
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <IconTooltipButton
            icon="down"
            tooltip={snapMode ? "Vista Feed Meta" : "Desplazamiento Fluido TikTok"}
            active={snapMode}
            onClick={() => {
              soundEngine.click();
              setSnapMode((v) => !v);
            }}
            label={snapMode ? "TikTok" : "Meta"}
          />
          <IconTooltipButton
            icon="shield"
            tooltip={isAdmin ? "Desactivar Modo Administrador" : "Modo Administrador (PIN 2026)"}
            active={isAdmin}
            filled={isAdmin}
            onClick={handleToggleAdmin}
            className={isAdmin ? "bg-[#00C853] text-[#FEFEFA]" : ""}
          />
        </div>
      </div>

      {/* Barra Flotante Iconográfica Admin */}
      {isAdmin && (
        <div className="doodle-card-sm stagger-in sticky top-[72px] z-30 flex flex-wrap items-center justify-between gap-2 bg-[#FBF6EA] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#123850] bg-[#00C853] text-[#FEFEFA]">
              <PureIcon name="shield" size={15} filled />
            </span>
            <span className="text-xs font-black text-[#123850]">
              Modo Administrador Activo
            </span>
          </div>
          <div className="flex items-center gap-2">
            <IconTooltipButton
              icon="plus"
              tooltip="Crear publicación en el Lobby"
              onClick={openCreateModal}
              label="Nueva Tarjeta"
              className="bg-[#1E6BFF] text-[#FEFEFA]"
            />
          </div>
        </div>
      )}

      {/* Feed de Tarjetas */}
      <div
        className={
          snapMode
            ? "max-h-[72vh] snap-y snap-mandatory space-y-5 overflow-y-auto pr-1"
            : "space-y-4"
        }
      >
        {sortedPosts.length === 0 ? (
          <div className="doodle-card bg-[#FEFEFA] p-8 text-center">
            <p className="font-doodle text-xl font-bold text-[#123850]">
              No hay publicaciones que coincidan con tu búsqueda.
            </p>
          </div>
        ) : (
          sortedPosts.map((post) => {
            const badgeStyle = BADGE_STYLES[post.badge] ?? {
              bg: "#D69A3F",
              text: "#FEFEFA",
            };
            return (
              <article
                key={post.id}
                className={`doodle-card stagger-in bg-[#FEFEFA] p-4 sm:p-5 ${
                  snapMode ? "min-h-[420px] snap-start flex flex-col justify-between" : ""
                }`}
              >
                <div>
                  {/* Cabecera de tarjeta */}
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="rounded-lg border-2 border-[#123850] px-2.5 py-0.5 text-[11px] font-black tracking-wide"
                        style={{ backgroundColor: badgeStyle.bg, color: badgeStyle.text }}
                      >
                        {post.badge}
                      </span>
                      {post.pinned && (
                        <span className="inline-flex items-center gap-1 rounded-lg border-2 border-[#123850] bg-[#FFD500] px-2 py-0.5 text-[10px] font-black text-[#123850]">
                          <PureIcon name="pin" size={12} filled />
                          FIJADO
                        </span>
                      )}
                    </div>

                    {isAdmin && (
                      <div className="flex items-center gap-1.5">
                        <IconTooltipButton
                          icon="pin"
                          tooltip={post.pinned ? "Desfijar tarjeta" : "Fijar arriba"}
                          filled={post.pinned}
                          active={post.pinned}
                          size={15}
                          onClick={() => handleTogglePin(post.id)}
                        />
                        <IconTooltipButton
                          icon="up"
                          tooltip="Subir orden"
                          size={15}
                          onClick={() => handleMovePost(post.id, -1)}
                        />
                        <IconTooltipButton
                          icon="down"
                          tooltip="Bajar orden"
                          size={15}
                          onClick={() => handleMovePost(post.id, 1)}
                        />
                        <IconTooltipButton
                          icon="edit"
                          tooltip="Editar publicación"
                          size={15}
                          onClick={() => openEditModal(post)}
                        />
                        <IconTooltipButton
                          icon="trash"
                          tooltip="Eliminar publicación"
                          size={15}
                          onClick={() => handleDeletePost(post.id)}
                          className="bg-[#FF3366] text-[#FEFEFA]"
                        />
                      </div>
                    )}
                  </div>

                  {/* Cuerpo Meta + Media */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <SvgAssetArt
                      id={post.svgIllustrationId}
                      title={post.title}
                      className="h-32 w-full shrink-0 sm:h-28 sm:w-28"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-doodle text-2xl font-bold leading-tight text-[#123850]">
                        {post.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#123850]/85">
                        {post.summary}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pie de reacciones e iconografía */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-dashed border-[#123850]/15 pt-3">
                  <div className="flex items-center gap-2">
                    <IconTooltipButton
                      icon="heart"
                      tooltip="Me gusta"
                      filled={Boolean(post.liked)}
                      active={Boolean(post.liked)}
                      badge={post.likes}
                      onClick={() => handleToggleLike(post.id)}
                      className={post.liked ? "bg-[#FF3366] text-[#FEFEFA]" : ""}
                    />
                    <IconTooltipButton
                      icon="bookmark"
                      tooltip={post.saved ? "Quitar de guardados" : "Guardar marcador"}
                      filled={post.saved}
                      active={post.saved}
                      onClick={() => handleToggleSave(post.id)}
                      className={post.saved ? "bg-[#FFD500] text-[#123850]" : ""}
                    />
                  </div>

                  <IconTooltipButton
                    icon="next"
                    tooltip="Abrir sección destino"
                    label="Explorar"
                    onClick={() => handleOpenTarget(post.linkTarget)}
                    className="bg-[#1E6BFF] text-[#FEFEFA]"
                  />
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Modal PIN Administrador */}
      {showPinModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Acceso Administrador"
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#123850]/65 p-4 backdrop-blur-sm"
        >
          <form
            onSubmit={handleVerifyPin}
            className="doodle-card w-full max-w-sm bg-[#FEFEFA] p-5 text-[#123850]"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#123850] bg-[#FFD500]">
                  <PureIcon name="shield" size={18} />
                </span>
                <h3 className="font-doodle text-xl font-bold">
                  Modo Administrador
                </h3>
              </div>
              <IconTooltipButton
                icon="close"
                tooltip="Cerrar"
                onClick={() => setShowPinModal(false)}
              />
            </div>

            <p className="mb-3 text-xs font-bold text-[#123850]/75">
              Ingresa el PIN de administrador (`2026`) para crear, fijar, reordenar o eliminar tarjetas del Lobby.
            </p>

            {pinError && (
              <div className="mb-3 rounded-xl border-2 border-[#123850] bg-[#FF3366]/15 px-3 py-2 text-xs font-bold text-[#123850]">
                {pinError}
              </div>
            )}

            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="PIN (2026)"
              autoFocus
              aria-label="PIN de Administrador"
              className="mb-4 w-full rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-3 py-2 text-sm font-bold text-[#123850]"
            />

            <div className="flex justify-end gap-2">
              <IconTooltipButton
                icon="close"
                tooltip="Cancelar"
                label="Cancelar"
                onClick={() => setShowPinModal(false)}
              />
              <IconTooltipButton
                type="submit"
                icon="check"
                tooltip="Validar PIN"
                label="Activar"
                className="bg-[#00C853] text-[#FEFEFA]"
              />
            </div>
          </form>
        </div>
      )}

      {/* Modal Crear / Editar Tarjeta */}
      {showEditorModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingPostId ? "Editar publicación" : "Nueva publicación"}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#123850]/65 p-4 backdrop-blur-sm"
        >
          <form
            onSubmit={handleSavePost}
            className="doodle-card max-h-[90vh] w-full max-w-lg overflow-y-auto bg-[#FEFEFA] p-5 text-[#123850]"
          >
            <div className="mb-4 flex items-center justify-between border-b-2 border-[#123850]/15 pb-3">
              <h3 className="font-doodle text-2xl font-bold">
                {editingPostId ? "Editar Tarjeta del Lobby" : "Nueva Tarjeta del Lobby"}
              </h3>
              <IconTooltipButton
                icon="close"
                tooltip="Cerrar editor"
                onClick={() => setShowEditorModal(false)}
              />
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-extrabold">Titular</label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Ej. Torneo Relámpago de Integrales"
                  className="w-full rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-3 py-2 text-sm font-bold text-[#123850]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold">Resumen</label>
                <textarea
                  required
                  rows={3}
                  value={formSummary}
                  onChange={(e) => setFormSummary(e.target.value)}
                  placeholder="Describe el anuncio, reto o apartado..."
                  className="w-full rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-3 py-2 text-sm font-medium text-[#123850]"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-extrabold">Etiqueta</label>
                  <select
                    value={formBadge}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFormBadge(val);
                      setFormType(val.toLowerCase());
                    }}
                    className="w-full rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-3 py-2 text-xs font-bold text-[#123850]"
                  >
                    <option value="NOTICIA">NOTICIA</option>
                    <option value="APARTADO">APARTADO</option>
                    <option value="PROMO">PROMO</option>
                    <option value="ANUNCIO">ANUNCIO</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-extrabold">Sección Destino</label>
                  <select
                    value={formLinkTarget}
                    onChange={(e) => setFormLinkTarget(e.target.value)}
                    className="w-full rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-3 py-2 text-xs font-bold text-[#123850]"
                  >
                    {LINK_TARGETS.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Ilustración GIF o Imagen Local */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-extrabold">
                    Ilustración (`lob_01..12` o imagen local)
                  </label>
                  <label className="doodle-btn inline-flex cursor-pointer items-center gap-1.5 bg-[#FFD500] px-2.5 py-1 text-[11px] font-black text-[#123850]">
                    <PureIcon name="upload" size={14} />
                    Subir imagen
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadImage}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-6 gap-2 rounded-xl border-2 border-dashed border-[#123850]/30 bg-[#FBF6EA] p-2">
                  {LOBBY_ART_IDS.map((lobId) => {
                    const selected = formIllustration === lobId;
                    return (
                      <button
                        key={lobId}
                        type="button"
                        onClick={() => {
                          soundEngine.click();
                          setFormIllustration(lobId);
                        }}
                        data-tooltip={lobId}
                        className={`rounded-xl border-2 p-1 transition-transform ${
                          selected
                            ? "scale-105 border-[#1E6BFF] bg-[#FFD500]/40"
                            : "border-transparent bg-[#FEFEFA]"
                        }`}
                      >
                        <SvgAssetArt id={lobId} title={lobId} className="h-10 w-full" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <IconTooltipButton
                icon="close"
                tooltip="Cancelar"
                label="Cancelar"
                onClick={() => setShowEditorModal(false)}
              />
              <IconTooltipButton
                type="submit"
                icon="check"
                tooltip="Guardar publicación"
                label="Guardar"
                className="bg-[#1E6BFF] text-[#FEFEFA]"
              />
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
