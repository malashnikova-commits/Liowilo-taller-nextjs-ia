"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { launchConfetti } from "@/components/meta/ConfettiCanvas";
import { PureIcon } from "@/components/meta/PureIcons";
import { SvgAssetArt } from "@/components/meta/SvgAssetBank";
import {
  buildStemNodeSession,
  STEM_MENTORS_20,
  type FillBlanksQuestion,
  type ForcedBinaryQuestion,
  type MultipleChoiceQuestion,
  type OpenInputQuestion,
  type StemQuestion,
  type TinderSwipeQuestion,
} from "@/data/stemCatalog110";
import { soundEngine } from "@/lib/soundEngine";
import { useAppStore } from "@/store/appStore";

export interface StemNodeModalProps {
  subjectId: string;
  nodeIndex: number;
  onClose: () => void;
}

const QUICK_MATH_KEYS = ["√", "π", "∫", "∂", "∑", "θ", "∞", "^", "/"] as const;

type ModalPhase = "fundamentals" | "practice" | "summary";

function normalizeAnswer(val: string): string {
  return val.trim().toLowerCase().replace(/\s+/g, "");
}

export function StemNodeModal({ subjectId, nodeIndex, onClose }: StemNodeModalProps) {
  const { state, setState, addExperience } = useAppStore();
  const session = useMemo(
    () => buildStemNodeSession(subjectId, nodeIndex),
    [subjectId, nodeIndex]
  );

  const [phase, setPhase] = useState<ModalPhase>("fundamentals");
  const [selectedSymbolIdx, setSelectedSymbolIdx] = useState(0);
  const [selectedFormulaIdx, setSelectedFormulaIdx] = useState(0);

  const [qIndex, setQIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [feedback, setFeedback] = useState<{
    answered: boolean;
    isCorrect: boolean;
    explanation: string;
  } | null>(null);

  // Per-dynamic local states
  const [mcSelected, setMcSelected] = useState<number | null>(null);
  const [openValue, setOpenValue] = useState("");
  const [blankSlots, setBlankSlots] = useState<(string | null)[]>([]);
  const [binaryTimeLeft, setBinaryTimeLeft] = useState(12);

  // Tinder-swipe physics state
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  // Summary reward state (recorded once)
  const [earnedReward, setEarnedReward] = useState<{
    stars: number;
    xp: number;
    pp: number;
    leveledUp: boolean;
    newLevel: number;
  } | null>(null);

  const currentQuestion: StemQuestion | undefined = session.questions[qIndex];
  const activeMentor = useMemo(
    () =>
      STEM_MENTORS_20.find((m) => m.id === state.academic.activeMentorId) ??
      STEM_MENTORS_20[0],
    [state.academic.activeMentorId]
  );

  // Reset per-question states when qIndex changes
  useEffect(() => {
    setFeedback(null);
    setMcSelected(null);
    setOpenValue("");
    setDragOffset({ x: 0, y: 0 });
    setIsDragging(false);
    if (currentQuestion?.type === "fill-blanks") {
      setBlankSlots(Array.from({ length: currentQuestion.blanksCount }, () => null));
    } else {
      setBlankSlots([]);
    }
    if (currentQuestion?.type === "forced-binary") {
      setBinaryTimeLeft(currentQuestion.timeLimitSec);
    }
  }, [qIndex, currentQuestion]);

  const submitAnswer = useCallback(
    (isCorrect: boolean, explanation: string) => {
      if (feedback?.answered) return;
      if (isCorrect) {
        const nextCombo = combo + 1;
        setCombo(nextCombo);
        setMaxCombo((prev) => Math.max(prev, nextCombo));
        setCorrectCount((prev) => prev + 1);
        soundEngine.combo(nextCombo);
      } else {
        setCombo(0);
        soundEngine.error();
      }
      setFeedback({ answered: true, isCorrect, explanation });
    },
    [combo, feedback?.answered]
  );

  // Countdown timer for forced-binary dynamic
  useEffect(() => {
    if (
      phase !== "practice" ||
      currentQuestion?.type !== "forced-binary" ||
      feedback?.answered
    ) {
      return;
    }
    if (binaryTimeLeft <= 0) {
      submitAnswer(false, currentQuestion.explanation);
      return;
    }
    const timer = window.setTimeout(() => {
      setBinaryTimeLeft((prev) => Math.max(0, prev - 0.1));
    }, 100);
    return () => window.clearTimeout(timer);
  }, [phase, currentQuestion, feedback?.answered, binaryTimeLeft, submitAnswer]);

  const finishSession = useCallback(
    (finalCorrect: number, bestCombo: number) => {
      const total = Math.max(1, session.questions.length);
      const ratio = finalCorrect / total;
      const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
      const baseXP = 30 + finalCorrect * 12 + bestCombo * 5;
      const bonusMultiplier = 1 + (activeMentor?.xpBonusPct ?? 0) / 100;
      const xp = Math.round(baseXP * bonusMultiplier);
      const pp = 20 + stars * 10 + finalCorrect * 4;

      const nodeKey = `${session.subject.id}-${session.nodeIndex}`;
      setState((prev) => {
        const prevStars = prev.academic.nodeProgress[nodeKey] ?? 0;
        return {
          ...prev,
          academic: {
            ...prev.academic,
            nodeProgress: {
              ...prev.academic.nodeProgress,
              [nodeKey]: Math.max(prevStars, stars),
            },
          },
        };
      });

      const levelRes = addExperience(xp, pp);
      if (!levelRes.leveledUp) {
        soundEngine.coin();
      }
      launchConfetti(stars === 3 ? 90 : 55);
      setEarnedReward({
        stars,
        xp,
        pp,
        leveledUp: levelRes.leveledUp,
        newLevel: levelRes.newLevel,
      });
      setPhase("summary");
    },
    [activeMentor?.xpBonusPct, addExperience, session.nodeIndex, session.questions.length, session.subject.id, setState]
  );

  const handleNextQuestion = () => {
    soundEngine.click();
    if (qIndex + 1 < session.questions.length) {
      setQIndex((prev) => prev + 1);
    } else {
      finishSession(correctCount, maxCombo);
    }
  };

  // Tinder-swipe handlers
  const handleSwipeDecision = useCallback(
    (q: TinderSwipeQuestion, userSaysTrue: boolean) => {
      if (feedback?.answered) return;
      const ok = userSaysTrue === q.isTrue;
      soundEngine.swipe(ok);
      submitAnswer(ok, q.explanation);
    },
    [feedback?.answered, submitAnswer]
  );

  const onPointerDownCard = (e: React.PointerEvent<HTMLDivElement>) => {
    if (feedback?.answered) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
  };

  const onPointerMoveCard = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current || feedback?.answered) return;
    setDragOffset({
      x: e.clientX - dragStartRef.current.x,
      y: (e.clientY - dragStartRef.current.y) * 0.25,
    });
  };

  const onPointerUpCard = (q: TinderSwipeQuestion) => {
    if (!isDragging) return;
    setIsDragging(false);
    dragStartRef.current = null;
    if (dragOffset.x > 85) {
      handleSwipeDecision(q, true);
    } else if (dragOffset.x < -85) {
      handleSwipeDecision(q, false);
    }
    setDragOffset({ x: 0, y: 0 });
  };

  const activeSymbol = session.glossary[selectedSymbolIdx] ?? session.glossary[0];
  const activePart =
    session.formulaAnatomy.parts[selectedFormulaIdx] ??
    session.formulaAnatomy.parts[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#123850]/65 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${session.subject.name} - ${session.nodeTitle}`}
    >
      <div
        className="doodle-card relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden bg-[#FEFEFA] text-[#123850]"
        style={{ backgroundColor: session.subject.pastelBg }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between gap-3 border-b-2 border-[#123850] px-4 py-3 sm:px-6"
          style={{ backgroundColor: session.subject.pastelTint }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <SvgAssetArt
              id={session.subject.id}
              title={session.subject.shortName}
              accent={session.subject.accent}
              className="h-11 w-11 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full border border-[#123850] px-2 py-0.5 text-[11px] font-black text-[#123850]"
                  style={{ backgroundColor: session.subject.badgeBg }}
                >
                  {session.subject.shortName} · Nodo {session.nodeIndex}/5
                </span>
                <span className="rounded-full border border-[#123850] bg-[#FEFEFA] px-2 py-0.5 text-[11px] font-extrabold text-[#123850]">
                  {phase === "fundamentals"
                    ? "Fase 1: Fundamentos"
                    : phase === "practice"
                      ? `Fase 2: Reto ${qIndex + 1}/${session.questions.length}`
                      : "Resumen Final"}
                </span>
              </div>
              <h2 className="font-doodle truncate text-xl font-bold text-[#123850]">
                {session.nodeTitle}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.click();
              onClose();
            }}
            data-tooltip="Cerrar nodo"
            data-tooltip-pos="bottom"
            aria-label="Cerrar nodo"
            className="doodle-btn flex h-9 w-9 shrink-0 items-center justify-center bg-[#FEFEFA] text-[#123850]"
          >
            <PureIcon name="close" size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
          {phase === "fundamentals" && (
            <div className="stagger-in space-y-5">
              {/* Interactive Symbol Glossary */}
              <section className="doodle-card-sm bg-[#FEFEFA] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-doodle text-lg font-bold text-[#123850]">
                    Glosario Interactivo de Símbolos
                  </h3>
                  <span className="text-xs font-bold text-[#123850]/75">
                    Toca un símbolo para escucharlo
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {session.glossary.map((item, idx) => {
                    const isSelected = idx === selectedSymbolIdx;
                    return (
                      <button
                        key={item.symbol}
                        type="button"
                        onClick={() => {
                          soundEngine.click();
                          setSelectedSymbolIdx(idx);
                        }}
                        className={`doodle-btn flex flex-col items-center justify-center gap-1 px-3 py-3 text-center transition-transform ${
                          isSelected
                            ? "bg-[#FFD500] text-[#123850]"
                            : "bg-[#FBF6EA] text-[#123850]"
                        }`}
                      >
                        <span className="font-doodle text-2xl font-bold">
                          {item.symbol}
                        </span>
                        <span className="text-[11px] font-extrabold leading-tight">
                          {item.reading}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {activeSymbol ? (
                  <div className="mt-3 rounded-xl border-2 border-[#123850] bg-[#FBF6EA] p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-doodle text-lg font-bold text-[#123850]">
                        {activeSymbol.symbol} — {activeSymbol.reading}
                      </span>
                      <span className="rounded-full border border-[#123850] bg-[#FEFEFA] px-2.5 py-0.5 text-[11px] font-black text-[#123850]">
                        Unidad: {activeSymbol.unit}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#123850]">
                      {activeSymbol.meaning}
                    </p>
                  </div>
                ) : null}
              </section>

              {/* Interactive Formula Anatomy */}
              <section className="doodle-card-sm bg-[#FEFEFA] p-4">
                <h3 className="font-doodle text-lg font-bold text-[#123850]">
                  Anatomía de la Fórmula: {session.formulaAnatomy.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#123850]/80">
                  {session.formulaAnatomy.summary}
                </p>

                <div className="mt-3 rounded-2xl border-2 border-[#123850] bg-[#FBF6EA] p-4 text-center">
                  <div className="font-doodle text-2xl font-bold tracking-wide text-[#123850] sm:text-3xl">
                    {session.formulaAnatomy.formulaText}
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {session.formulaAnatomy.parts.map((part, idx) => {
                    const active = idx === selectedFormulaIdx;
                    return (
                      <button
                        key={`${part.token}-${idx}`}
                        type="button"
                        onClick={() => {
                          soundEngine.click();
                          setSelectedFormulaIdx(idx);
                        }}
                        onMouseEnter={() => setSelectedFormulaIdx(idx)}
                        className="doodle-btn px-3 py-1.5 text-sm font-extrabold"
                        style={{
                          backgroundColor: active ? part.accent : "#FEFEFA",
                          color: active ? "#FEFEFA" : "#123850",
                        }}
                      >
                        <span className="font-doodle text-base">{part.token}</span>
                        <span className="ml-1.5 text-xs opacity-90">
                          ({part.label})
                        </span>
                      </button>
                    );
                  })}
                </div>

                {activePart ? (
                  <div
                    className="mt-3 rounded-xl border-2 border-[#123850] p-3 text-sm font-bold text-[#123850]"
                    style={{ backgroundColor: session.subject.pastelTint }}
                  >
                    <span className="font-doodle text-base">{activePart.token}</span>{" "}
                    — {activePart.label}: {activePart.explanation}
                  </div>
                ) : null}
              </section>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.click();
                    setPhase("practice");
                  }}
                  className="doodle-btn inline-flex items-center gap-2 bg-[#1E6BFF] px-6 py-3 text-sm font-black text-[#FEFEFA]"
                >
                  <span>Comenzar Práctica Multimodal</span>
                  <PureIcon name="next" size={18} />
                </button>
              </div>
            </div>
          )}

          {phase === "practice" && currentQuestion && (
            <div className="stagger-in space-y-4">
              {/* Progress & Combo bar */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-1 items-center gap-1.5">
                  {session.questions.map((q, idx) => (
                    <div
                      key={q.id}
                      className="h-3 flex-1 rounded-full border-2 border-[#123850]"
                      style={{
                        backgroundColor:
                          idx < qIndex
                            ? "#00C853"
                            : idx === qIndex
                              ? "#FFD500"
                              : "#FEFEFA",
                      }}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#123850] bg-[#FFD500] px-2.5 py-0.5 text-xs font-black text-[#123850]">
                    <PureIcon name="flame" size={14} />
                    Combo x{combo}
                  </span>
                </div>
              </div>

              {/* Dynamic 1: multiple-choice */}
              {currentQuestion.type === "multiple-choice" && (
                <MultipleChoiceView
                  q={currentQuestion}
                  selected={mcSelected}
                  answered={Boolean(feedback?.answered)}
                  onSelect={(idx) => {
                    if (feedback?.answered) return;
                    setMcSelected(idx);
                    submitAnswer(
                      idx === currentQuestion.correctIndex,
                      currentQuestion.explanation
                    );
                  }}
                />
              )}

              {/* Dynamic 2: open-input */}
              {currentQuestion.type === "open-input" && (
                <OpenInputView
                  q={currentQuestion}
                  value={openValue}
                  answered={Boolean(feedback?.answered)}
                  onChange={setOpenValue}
                  onSubmit={() => {
                    const norm = normalizeAnswer(openValue);
                    const ok = currentQuestion.acceptedAnswers.some(
                      (a) => normalizeAnswer(a) === norm
                    );
                    submitAnswer(ok, currentQuestion.explanation);
                  }}
                />
              )}

              {/* Dynamic 3: tinder-swipe */}
              {currentQuestion.type === "tinder-swipe" && (
                <TinderSwipeView
                  q={currentQuestion}
                  dragOffset={dragOffset}
                  isDragging={isDragging}
                  answered={Boolean(feedback?.answered)}
                  onPointerDown={onPointerDownCard}
                  onPointerMove={onPointerMoveCard}
                  onPointerUp={() => onPointerUpCard(currentQuestion)}
                  onDecide={(val) => handleSwipeDecision(currentQuestion, val)}
                />
              )}

              {/* Dynamic 4: forced-binary */}
              {currentQuestion.type === "forced-binary" && (
                <ForcedBinaryView
                  q={currentQuestion}
                  timeLeft={binaryTimeLeft}
                  combo={combo}
                  answered={Boolean(feedback?.answered)}
                  onChoose={(side) => {
                    submitAnswer(
                      side === currentQuestion.correctSide,
                      currentQuestion.explanation
                    );
                  }}
                />
              )}

              {/* Dynamic 5: fill-blanks */}
              {currentQuestion.type === "fill-blanks" && (
                <FillBlanksView
                  q={currentQuestion}
                  slots={blankSlots}
                  answered={Boolean(feedback?.answered)}
                  onPickToken={(token) => {
                    if (feedback?.answered) return;
                    soundEngine.click();
                    const emptyIdx = blankSlots.findIndex((s) => s === null);
                    if (emptyIdx === -1) return;
                    const next = [...blankSlots];
                    next[emptyIdx] = token;
                    setBlankSlots(next);
                  }}
                  onClearSlot={(slotIdx) => {
                    if (feedback?.answered) return;
                    soundEngine.click();
                    const next = [...blankSlots];
                    next[slotIdx] = null;
                    setBlankSlots(next);
                  }}
                  onVerify={() => {
                    const ok = currentQuestion.correctTokens.every(
                      (tok, i) => blankSlots[i] === tok
                    );
                    submitAnswer(ok, currentQuestion.explanation);
                  }}
                />
              )}

              {/* Feedback Banner */}
              {feedback?.answered ? (
                <div
                  className="doodle-card-sm flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                  style={{
                    backgroundColor: feedback.isCorrect ? "#DCF5E5" : "#F9DCE5",
                  }}
                >
                  <div>
                    <div className="flex items-center gap-2 font-doodle text-lg font-bold text-[#123850]">
                      <PureIcon
                        name={feedback.isCorrect ? "check" : "close"}
                        size={18}
                      />
                      <span>
                        {feedback.isCorrect
                          ? "Respuesta Correcta"
                          : "Revisa la explicación"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#123850]">
                      {feedback.explanation}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="doodle-btn inline-flex shrink-0 items-center justify-center gap-2 bg-[#123850] px-5 py-2.5 text-sm font-black text-[#FEFEFA]"
                  >
                    <span>
                      {qIndex + 1 < session.questions.length
                        ? "Siguiente Reto"
                        : "Ver Recompensa"}
                    </span>
                    <PureIcon name="next" size={16} />
                  </button>
                </div>
              ) : null}
            </div>
          )}

          {phase === "summary" && earnedReward && (
            <div className="stagger-in space-y-5 text-center">
              <div className="doodle-card-sm mx-auto max-w-md bg-[#FEFEFA] p-6">
                <div className="mx-auto mb-3 flex items-center justify-center gap-2">
                  {[1, 2, 3].map((starNum) => (
                    <span
                      key={starNum}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#123850]"
                      style={{
                        backgroundColor:
                          starNum <= earnedReward.stars ? "#FFD500" : "#FBF6EA",
                      }}
                    >
                      <PureIcon
                        name="star"
                        size={26}
                        filled={starNum <= earnedReward.stars}
                      />
                    </span>
                  ))}
                </div>

                <h3 className="font-doodle text-2xl font-bold text-[#123850]">
                  Nodo Completado ({earnedReward.stars}/3 Estrellas)
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#123850]/80">
                  Aciertos: {correctCount}/{session.questions.length} · Racha máxima: x
                  {maxCombo}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border-2 border-[#123850] bg-[#DAEEFC] p-3">
                    <div className="text-xs font-extrabold uppercase text-[#123850]">
                      Experiencia
                    </div>
                    <div className="font-doodle text-2xl font-bold text-[#123850]">
                      +{earnedReward.xp} XP
                    </div>
                  </div>
                  <div className="rounded-2xl border-2 border-[#123850] bg-[#FEF3C7] p-3">
                    <div className="text-xs font-extrabold uppercase text-[#123850]">
                      Puma Pesos
                    </div>
                    <div className="font-doodle text-2xl font-bold text-[#123850]">
                      +{earnedReward.pp} PP
                    </div>
                  </div>
                </div>

                {earnedReward.leveledUp ? (
                  <div className="mt-3 rounded-xl border-2 border-[#123850] bg-[#DCF5E5] p-2.5 text-sm font-black text-[#123850]">
                    Subiste al Nivel {earnedReward.newLevel} (+1 Garrita de Cristal)
                  </div>
                ) : null}

                <div className="mt-5 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.click();
                      onClose();
                    }}
                    className="doodle-btn inline-flex items-center gap-2 bg-[#00C853] px-6 py-3 text-sm font-black text-[#FEFEFA]"
                  >
                    <PureIcon name="check" size={18} />
                    <span>Guardar y Volver al Mapa</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MultipleChoiceView({
  q,
  selected,
  answered,
  onSelect,
}: {
  q: MultipleChoiceQuestion;
  selected: number | null;
  answered: boolean;
  onSelect: (idx: number) => void;
}) {
  return (
    <div className="doodle-card-sm bg-[#FEFEFA] p-4">
      <div className="mb-2 text-xs font-black uppercase tracking-wide text-[#1E6BFF]">
        Opción Múltiple
      </div>
      <h4 className="font-doodle text-xl font-bold text-[#123850]">{q.prompt}</h4>
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {q.options.map((opt, idx) => {
          let bg = "#FBF6EA";
          if (answered) {
            if (idx === q.correctIndex) bg = "#00C853";
            else if (idx === selected) bg = "#FF3366";
          } else if (idx === selected) {
            bg = "#FFD500";
          }
          const isDark =
            answered && (idx === q.correctIndex || idx === selected);
          return (
            <button
              key={`${opt}-${idx}`}
              type="button"
              disabled={answered}
              onClick={() => onSelect(idx)}
              className="doodle-btn flex items-center gap-3 px-4 py-3 text-left text-sm font-extrabold"
              style={{
                backgroundColor: bg,
                color: isDark ? "#FEFEFA" : "#123850",
              }}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#123850] bg-[#FEFEFA] text-xs font-black text-[#123850]">
                {String.fromCharCode(65 + idx)}
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function OpenInputView({
  q,
  value,
  answered,
  onChange,
  onSubmit,
}: {
  q: OpenInputQuestion;
  value: string;
  answered: boolean;
  onChange: (val: string) => void;
  onSubmit: () => void;
}) {
  return (
    <div className="doodle-card-sm bg-[#FEFEFA] p-4">
      <div className="mb-2 text-xs font-black uppercase tracking-wide text-[#9C27B0]">
        Respuesta Abierta · Teclado Simbólico
      </div>
      <h4 className="font-doodle text-xl font-bold text-[#123850]">{q.prompt}</h4>
      <p className="mt-1 text-xs font-semibold text-[#123850]/75">
        Pista: {q.hint}
      </p>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={value}
          disabled={answered}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !answered && value.trim()) {
              onSubmit();
            }
          }}
          placeholder={q.placeholder}
          className="flex-1 rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-4 py-2.5 font-doodle text-xl font-bold text-[#123850] outline-none"
        />
        <button
          type="button"
          disabled={answered || !value.trim()}
          onClick={onSubmit}
          className="doodle-btn bg-[#1E6BFF] px-5 py-2.5 text-sm font-black text-[#FEFEFA] disabled:opacity-50"
        >
          Verificar
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {QUICK_MATH_KEYS.map((k) => (
          <button
            key={k}
            type="button"
            disabled={answered}
            onClick={() => {
              soundEngine.click();
              onChange(`${value}${k}`);
            }}
            className="doodle-btn h-9 min-w-[38px] bg-[#FBF6EA] px-2.5 font-doodle text-lg font-bold text-[#123850]"
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}

function TinderSwipeView({
  q,
  dragOffset,
  isDragging,
  answered,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onDecide,
}: {
  q: TinderSwipeQuestion;
  dragOffset: { x: number; y: number };
  isDragging: boolean;
  answered: boolean;
  onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerUp: () => void;
  onDecide: (userSaysTrue: boolean) => void;
}) {
  const rot = Math.max(-15, Math.min(15, dragOffset.x / 10));
  const showTrueStamp = dragOffset.x > 30;
  const showFalseStamp = dragOffset.x < -30;

  return (
    <div className="doodle-card-sm bg-[#FEFEFA] p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-black uppercase tracking-wide text-[#FF3366]">
          Desliza Verdadero o Falso
        </span>
        <span className="text-xs font-bold text-[#123850]/70">
          Arrastra la tarjeta o usa los botones
        </span>
      </div>

      <div className="relative flex min-h-[180px] items-center justify-center py-2">
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="swipe-card relative w-full max-w-md cursor-grab select-none rounded-2xl border-2 border-[#123850] bg-[#FBF6EA] p-6 text-center shadow-[4px_4px_0_#123850] active:cursor-grabbing"
          style={{
            transform: `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${rot}deg)`,
            transition: isDragging ? "none" : "transform 0.25s ease-out",
            touchAction: "none",
          }}
        >
          {showTrueStamp ? (
            <span className="absolute top-3 right-3 rotate-12 rounded-lg border-2 border-[#123850] bg-[#00C853] px-2.5 py-0.5 text-xs font-black text-[#FEFEFA]">
              VERDADERO
            </span>
          ) : null}
          {showFalseStamp ? (
            <span className="absolute top-3 left-3 -rotate-12 rounded-lg border-2 border-[#123850] bg-[#FF3366] px-2.5 py-0.5 text-xs font-black text-[#FEFEFA]">
              FALSO
            </span>
          ) : null}
          <p className="font-doodle text-xl font-bold text-[#123850]">
            {q.statement}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-4">
        <button
          type="button"
          disabled={answered}
          onClick={() => onDecide(false)}
          data-tooltip="Falso"
          aria-label="Falso"
          className="doodle-btn inline-flex items-center gap-2 bg-[#FF3366] px-5 py-2.5 text-sm font-black text-[#FEFEFA] disabled:opacity-50"
        >
          <PureIcon name="close" size={18} />
          <span>FALSO</span>
        </button>
        <button
          type="button"
          disabled={answered}
          onClick={() => onDecide(true)}
          data-tooltip="Verdadero"
          aria-label="Verdadero"
          className="doodle-btn inline-flex items-center gap-2 bg-[#00C853] px-5 py-2.5 text-sm font-black text-[#FEFEFA] disabled:opacity-50"
        >
          <PureIcon name="check" size={18} />
          <span>VERDADERO</span>
        </button>
      </div>
    </div>
  );
}

function ForcedBinaryView({
  q,
  timeLeft,
  combo,
  answered,
  onChoose,
}: {
  q: ForcedBinaryQuestion;
  timeLeft: number;
  combo: number;
  answered: boolean;
  onChoose: (side: "left" | "right") => void;
}) {
  const pct = Math.max(0, Math.min(100, (timeLeft / q.timeLimitSec) * 100));

  return (
    <div className="doodle-card-sm bg-[#FEFEFA] p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-black uppercase tracking-wide text-[#D69A3F]">
          Decisión Binaria Relámpago (Combo x{combo})
        </span>
        <span className="text-xs font-black text-[#123850]">
          {timeLeft.toFixed(1)}s
        </span>
      </div>

      <div className="mb-3 h-3 w-full overflow-hidden rounded-full border-2 border-[#123850] bg-[#FBF6EA]">
        <div
          className="h-full transition-all duration-100"
          style={{
            width: `${pct}%`,
            backgroundColor: pct > 35 ? "#00C853" : "#FF3366",
          }}
        />
      </div>

      <h4 className="font-doodle text-xl font-bold text-[#123850]">{q.prompt}</h4>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          disabled={answered}
          onClick={() => onChoose("left")}
          className="doodle-btn bg-[#DAEEFC] px-4 py-4 font-doodle text-xl font-bold text-[#123850] disabled:opacity-60"
        >
          {q.leftOption}
        </button>
        <button
          type="button"
          disabled={answered}
          onClick={() => onChoose("right")}
          className="doodle-btn bg-[#FDE5D4] px-4 py-4 font-doodle text-xl font-bold text-[#123850] disabled:opacity-60"
        >
          {q.rightOption}
        </button>
      </div>
    </div>
  );
}

function FillBlanksView({
  q,
  slots,
  answered,
  onPickToken,
  onClearSlot,
  onVerify,
}: {
  q: FillBlanksQuestion;
  slots: (string | null)[];
  answered: boolean;
  onPickToken: (token: string) => void;
  onClearSlot: (slotIdx: number) => void;
  onVerify: () => void;
}) {
  const allFilled = slots.length === q.blanksCount && slots.every((s) => s !== null);

  return (
    <div className="doodle-card-sm bg-[#FEFEFA] p-4">
      <div className="mb-2 text-xs font-black uppercase tracking-wide text-[#00C853]">
        Completa los Huecos
      </div>
      <h4 className="font-doodle text-xl font-bold text-[#123850]">{q.prompt}</h4>

      <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl border-2 border-[#123850] bg-[#FBF6EA] p-4 font-doodle text-xl font-bold text-[#123850]">
        {q.segments.map((seg, idx) => (
          <React.Fragment key={`seg-${idx}`}>
            <span>{seg}</span>
            {idx < q.blanksCount ? (
              <button
                type="button"
                disabled={answered || slots[idx] === null}
                onClick={() => onClearSlot(idx)}
                className="min-w-[68px] rounded-xl border-2 border-dashed border-[#123850] bg-[#FEFEFA] px-3 py-1 text-center font-doodle text-lg font-bold text-[#1E6BFF]"
              >
                {slots[idx] ?? "____"}
              </button>
            ) : null}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {q.bank.map((tok, i) => (
            <button
              key={`${tok}-${i}`}
              type="button"
              disabled={answered}
              onClick={() => onPickToken(tok)}
              className="doodle-btn bg-[#FFD500] px-3.5 py-1.5 font-doodle text-lg font-bold text-[#123850] disabled:opacity-50"
            >
              {tok}
            </button>
          ))}
        </div>
        <button
          type="button"
          disabled={answered || !allFilled}
          onClick={onVerify}
          className="doodle-btn bg-[#1E6BFF] px-5 py-2 text-sm font-black text-[#FEFEFA] disabled:opacity-50"
        >
          Comprobar
        </button>
      </div>
    </div>
  );
}
