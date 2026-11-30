"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { IconoDoodle } from "@/components/sketch/IlustracionesDoodle";
import type { CurriculumField } from "@/data/fieldsTypes";
import { playToggle } from "@/lib/sonidosGlobal";

interface SliderConfig {
  label: string;
  min: number;
  max: number;
  step: number;
  initial: number;
  unit: string;
}

interface LabSpec {
  titulo: string;
  subtitulo: string;
  p1: SliderConfig;
  p2: SliderConfig;
  p3: SliderConfig;
}

const DEFAULT_SPEC: LabSpec = {
  titulo: "Simulador Interactivo",
  subtitulo: "Explora los parámetros del modelo en tiempo real",
  p1: { label: "Parámetro A", min: 1, max: 10, step: 0.5, initial: 4, unit: "" },
  p2: { label: "Parámetro B", min: 0.2, max: 5, step: 0.2, initial: 1.6, unit: "" },
  p3: { label: "Fase / Escala", min: 0, max: 6.28, step: 0.1, initial: 0.8, unit: "rad" },
};

const LAB_SPECS: Record<string, LabSpec> = {
  M01: {
    titulo: "Polígonos Inscritos y Teorema de Pitágoras",
    subtitulo: "n lados inscritos en circunferencia de radio R",
    p1: { label: "Lados (n)", min: 3, max: 16, step: 1, initial: 6, unit: "" },
    p2: { label: "Radio (R)", min: 40, max: 115, step: 5, initial: 90, unit: "u" },
    p3: { label: "Rotación", min: 0, max: 360, step: 5, initial: 15, unit: "°" },
  },
  M02: {
    titulo: "Círculo Unitario y Sintetizador Armónico (WebAudio)",
    subtitulo: "e^{iθ} = cos(θ) + i sin(θ) + armónicos acústicos",
    p1: { label: "Ángulo θ", min: 0, max: 360, step: 3, initial: 45, unit: "°" },
    p2: { label: "Frecuencia base f₀", min: 110, max: 440, step: 10, initial: 220, unit: "Hz" },
    p3: { label: "Armónico n", min: 1, max: 6, step: 1, initial: 2, unit: "x" },
  },
  M03: {
    titulo: "Explorador de Polinomios y Raíces",
    subtitulo: "f(x) = a·x³ + b·x² + c·x",
    p1: { label: "Coeficiente a", min: -2, max: 2, step: 0.1, initial: 0.4, unit: "" },
    p2: { label: "Coeficiente b", min: -3, max: 3, step: 0.2, initial: -0.6, unit: "" },
    p3: { label: "Coeficiente c", min: -4, max: 4, step: 0.2, initial: -1.4, unit: "" },
  },
  M04: {
    titulo: "Diagrama de Venn y Cardinalidad",
    subtitulo: "Conjuntos A, B, C e intersecciones",
    p1: { label: "Radio conjunto", min: 45, max: 90, step: 5, initial: 70, unit: "px" },
    p2: { label: "Separación", min: 15, max: 75, step: 5, initial: 40, unit: "px" },
    p3: { label: "Rotación", min: 0, max: 120, step: 5, initial: 0, unit: "°" },
  },
  M05: {
    titulo: "Reloj Modular y Cardioides en Zₙ",
    subtitulo: "Cuerdas k · i (mod n)",
    p1: { label: "Módulo n", min: 12, max: 96, step: 2, initial: 48, unit: "" },
    p2: { label: "Factor k", min: 2, max: 15, step: 1, initial: 2, unit: "" },
    p3: { label: "Desfase", min: 0, max: 20, step: 1, initial: 0, unit: "" },
  },
  M06: {
    titulo: "Derivada Tangente e Integral de Riemann",
    subtitulo: "Pendiente f'(x₀) y suma de rectángulos",
    p1: { label: "Punto x₀", min: -2.2, max: 2.2, step: 0.1, initial: 0.8, unit: "" },
    p2: { label: "Subintervalos n", min: 4, max: 32, step: 2, initial: 12, unit: "" },
    p3: { label: "Amplitud", min: 0.5, max: 2, step: 0.1, initial: 1.2, unit: "" },
  },
  M07: {
    titulo: "Transformación Lineal 2×2 y Determinante",
    subtitulo: "M = [[a, b], [c, 1]] aplicada a la malla unitaria",
    p1: { label: "Entrada a", min: -2, max: 2, step: 0.1, initial: 1.3, unit: "" },
    p2: { label: "Cizalla b", min: -1.5, max: 1.5, step: 0.1, initial: 0.6, unit: "" },
    p3: { label: "Cizalla c", min: -1.5, max: 1.5, step: 0.1, initial: -0.3, unit: "" },
  },
  M08: {
    titulo: "Campo Vectorial 2D y Flujo",
    subtitulo: "F(x, y) = (-y·rot + x·div, x·rot + y·div)",
    p1: { label: "Rotacional", min: -2, max: 2, step: 0.2, initial: 1.2, unit: "" },
    p2: { label: "Divergencia", min: -1.5, max: 1.5, step: 0.1, initial: 0.3, unit: "" },
    p3: { label: "Densidad malla", min: 6, max: 14, step: 2, initial: 10, unit: "" },
  },
  M09: {
    titulo: "Distribución Binomial y Combinatoria",
    subtitulo: "P(X = k) = C(n, k) pᵏ (1 - p)ⁿ⁻ᵏ",
    p1: { label: "Ensayos n", min: 4, max: 20, step: 1, initial: 12, unit: "" },
    p2: { label: "Probabilidad p", min: 0.1, max: 0.9, step: 0.05, initial: 0.5, unit: "" },
    p3: { label: "Escala barra", min: 0.6, max: 1.4, step: 0.1, initial: 1, unit: "" },
  },
  M10: {
    titulo: "Grafo Aleatorio y Conectividad",
    subtitulo: "V vértices con umbral de aristas",
    p1: { label: "Vértices V", min: 4, max: 14, step: 1, initial: 8, unit: "" },
    p2: { label: "Umbral aristas", min: 0.1, max: 1, step: 0.05, initial: 0.45, unit: "" },
    p3: { label: "Semilla", min: 1, max: 20, step: 1, initial: 7, unit: "" },
  },
  M11: {
    titulo: "Criba de Primos y Espiral Numérica",
    subtitulo: "Distribución de números primos hasta N",
    p1: { label: "Límite N", min: 49, max: 400, step: 25, initial: 225, unit: "" },
    p2: { label: "Resaltar paso", min: 2, max: 11, step: 1, initial: 2, unit: "" },
    p3: { label: "Tamaño celda", min: 6, max: 14, step: 1, initial: 9, unit: "px" },
  },
  M12: {
    titulo: "Estimación Monte Carlo de π",
    subtitulo: "Puntos aleatorios en cuadrado unitario vs cuarto de círculo",
    p1: { label: "Muestras N", min: 50, max: 1200, step: 50, initial: 400, unit: "" },
    p2: { label: "Semilla", min: 1, max: 30, step: 1, initial: 5, unit: "" },
    p3: { label: "Radio relativo", min: 0.6, max: 1, step: 0.05, initial: 1, unit: "" },
  },
  M13: {
    titulo: "Regresión Lineal por Mínimos Cuadrados",
    subtitulo: "Ajuste y = m·x + b minimizando Σ(yᵢ - ŷᵢ)²",
    p1: { label: "Pendiente real", min: -1.5, max: 1.5, step: 0.1, initial: 0.7, unit: "" },
    p2: { label: "Ruido σ", min: 0.05, max: 0.8, step: 0.05, initial: 0.25, unit: "" },
    p3: { label: "Puntos N", min: 8, max: 40, step: 2, initial: 20, unit: "" },
  },
  M14: {
    titulo: "Retrato de Fase de Oscilador Amortiguado",
    subtitulo: "x'' + γ·x' + ω₀²·x = 0",
    p1: { label: "Amortiguamiento γ", min: 0, max: 1.5, step: 0.05, initial: 0.25, unit: "" },
    p2: { label: "Frecuencia ω₀", min: 0.5, max: 3, step: 0.1, initial: 1.4, unit: "rad/s" },
    p3: { label: "Energía inicial", min: 0.4, max: 1.2, step: 0.1, initial: 0.9, unit: "" },
  },
  M15: {
    titulo: "Convergencia de Newton-Raphson",
    subtitulo: "xₙ₊₁ = xₙ - f(xₙ)/f'(xₙ)",
    p1: { label: "Semilla x₀", min: 0.4, max: 2.8, step: 0.1, initial: 2.2, unit: "" },
    p2: { label: "Iteraciones", min: 1, max: 6, step: 1, initial: 4, unit: "" },
    p3: { label: "Objetivo c (x²-c)", min: 1, max: 6, step: 0.2, initial: 2, unit: "" },
  },
  M16: {
    titulo: "Descenso de Gradiente sobre Curvas de Nivel",
    subtitulo: "xₙ₊₁ = xₙ - η·∇f(xₙ)",
    p1: { label: "Tasa η", min: 0.03, max: 0.45, step: 0.02, initial: 0.15, unit: "" },
    p2: { label: "Pasos", min: 3, max: 25, step: 1, initial: 12, unit: "" },
    p3: { label: "Anisotropía", min: 1, max: 4, step: 0.2, initial: 2.2, unit: "" },
  },
  M17: {
    titulo: "Entropía de Shannon Binaria",
    subtitulo: "H(p) = -p log₂(p) - (1-p) log₂(1-p)",
    p1: { label: "Probabilidad p", min: 0.02, max: 0.98, step: 0.02, initial: 0.5, unit: "" },
    p2: { label: "Ruido canal ε", min: 0, max: 0.45, step: 0.05, initial: 0.1, unit: "" },
    p3: { label: "Escala", min: 0.8, max: 1.2, step: 0.1, initial: 1, unit: "" },
  },
  M18: {
    titulo: "Límite ε-δ de Sucesiones Reales",
    subtitulo: "aₙ = L + A·sin(n)/n dentro de banda (L-ε, L+ε)",
    p1: { label: "Tolerancia ε", min: 0.05, max: 0.6, step: 0.05, initial: 0.2, unit: "" },
    p2: { label: "Términos N", min: 10, max: 50, step: 5, initial: 30, unit: "" },
    p3: { label: "Amplitud A", min: 0.5, max: 2.5, step: 0.2, initial: 1.4, unit: "" },
  },
  M19: {
    titulo: "Mapeo Conforme en el Plano Complejo",
    subtitulo: "w = zⁿ + c sobre cuadrícula polar",
    p1: { label: "Exponente n", min: 1, max: 4, step: 0.2, initial: 2, unit: "" },
    p2: { label: "Re(c)", min: -1, max: 1, step: 0.1, initial: 0.2, unit: "" },
    p3: { label: "Im(c)", min: -1, max: 1, step: 0.1, initial: 0.1, unit: "" },
  },
  M20: {
    titulo: "Síntesis de Fourier (Onda Cuadrada)",
    subtitulo: "Σ (4/π)·sin((2k-1)x)/(2k-1)",
    p1: { label: "Armónicos N", min: 1, max: 25, step: 1, initial: 5, unit: "" },
    p2: { label: "Frecuencia", min: 1, max: 4, step: 0.5, initial: 2, unit: "" },
    p3: { label: "Amplitud", min: 0.5, max: 1.3, step: 0.1, initial: 1, unit: "" },
  },
  M21: {
    titulo: "Simetrías del Grupo Diedral Dₙ",
    subtitulo: "Rotaciones Rₖ y reflexiones sobre polígono regular",
    p1: { label: "Orden n", min: 3, max: 10, step: 1, initial: 5, unit: "" },
    p2: { label: "Rotación k", min: 0, max: 9, step: 1, initial: 1, unit: "" },
    p3: { label: "Reflexión (0/1)", min: 0, max: 1, step: 1, initial: 0, unit: "" },
  },
  M22: {
    titulo: "Topología: Toro y Banda Paramétrica",
    subtitulo: "Proyección 3D de variedad bidimensional",
    p1: { label: "Radio mayor R", min: 50, max: 90, step: 5, initial: 70, unit: "" },
    p2: { label: "Radio menor r", min: 15, max: 40, step: 5, initial: 25, unit: "" },
    p3: { label: "Inclinación", min: 0.2, max: 1.3, step: 0.1, initial: 0.6, unit: "rad" },
  },
  M23: {
    titulo: "Triángulo Esférico y Exceso Angular",
    subtitulo: "α + β + γ - π = Área / R² > 0",
    p1: { label: "Latitud vértice", min: 15, max: 80, step: 5, initial: 55, unit: "°" },
    p2: { label: "Apertura Δλ", min: 20, max: 120, step: 5, initial: 70, unit: "°" },
    p3: { label: "Giro esfera", min: -60, max: 60, step: 5, initial: 15, unit: "°" },
  },
  M24: {
    titulo: "Geometría Proyectiva y Punto de Fuga",
    subtitulo: "Proyección perspectiva y razón cruzada invariante",
    p1: { label: "Horizonte y", min: 30, max: 110, step: 5, initial: 65, unit: "px" },
    p2: { label: "Punto fuga x", min: 80, max: 360, step: 10, initial: 220, unit: "px" },
    p3: { label: "Divisiones", min: 3, max: 10, step: 1, initial: 6, unit: "" },
  },
  M25: {
    titulo: "Disco de Poincaré (Geometría Hiperbólica)",
    subtitulo: "Geodésicas ortogonales al borde del disco unitario",
    p1: { label: "Geodésicas", min: 3, max: 14, step: 1, initial: 7, unit: "" },
    p2: { label: "Curvatura arco", min: 0.2, max: 0.9, step: 0.05, initial: 0.55, unit: "" },
    p3: { label: "Rotación", min: 0, max: 360, step: 10, initial: 20, unit: "°" },
  },
  M26: {
    titulo: "Círculo Osculador y Curvatura κ(s)",
    subtitulo: "Radio de curvatura R = 1/κ sobre trayectoria",
    p1: { label: "Parámetro t", min: 0, max: 6.28, step: 0.1, initial: 1.1, unit: "rad" },
    p2: { label: "Excentricidad", min: 0.4, max: 1.8, step: 0.1, initial: 1.3, unit: "" },
    p3: { label: "Escala", min: 50, max: 95, step: 5, initial: 75, unit: "" },
  },
  M27: {
    titulo: "Diagrama Cobweb del Mapa Logístico",
    subtitulo: "xₙ₊₁ = r · xₙ · (1 - xₙ)",
    p1: { label: "Tasa r", min: 1.5, max: 3.98, step: 0.04, initial: 3.2, unit: "" },
    p2: { label: "Inicial x₀", min: 0.05, max: 0.95, step: 0.05, initial: 0.25, unit: "" },
    p3: { label: "Iteraciones", min: 8, max: 40, step: 2, initial: 22, unit: "" },
  },
  M28: {
    titulo: "Atractor Extraño de Lorenz",
    subtitulo: "Proyección (x, z) con sensibilidad a condiciones iniciales",
    p1: { label: "Rayleigh ρ", min: 14, max: 34, step: 1, initial: 28, unit: "" },
    p2: { label: "Prandtl σ", min: 6, max: 14, step: 0.5, initial: 10, unit: "" },
    p3: { label: "Pasos", min: 400, max: 2000, step: 100, initial: 1200, unit: "" },
  },
  M29: {
    titulo: "Árbol Fractal Autosimilar",
    subtitulo: "Dimensión fractal D = log(2)/log(1/r)",
    p1: { label: "Profundidad", min: 3, max: 10, step: 1, initial: 7, unit: "" },
    p2: { label: "Ángulo rama", min: 10, max: 55, step: 2, initial: 26, unit: "°" },
    p3: { label: "Razón escala", min: 0.5, max: 0.78, step: 0.02, initial: 0.68, unit: "" },
  },
  M30: {
    titulo: "Nudo Toroidal T(p, q)",
    subtitulo: "Inmersión planar de nudo cerrado en ℝ³",
    p1: { label: "Vueltas p", min: 2, max: 7, step: 1, initial: 2, unit: "" },
    p2: { label: "Vueltas q", min: 3, max: 9, step: 1, initial: 3, unit: "" },
    p3: { label: "Rotación", min: 0, max: 360, step: 10, initial: 0, unit: "°" },
  },
  M31: {
    titulo: "Curva Elíptica Real y² = x³ + ax + b",
    subtitulo: "Discriminante Δ = -16(4a³ + 27b²)",
    p1: { label: "Parámetro a", min: -4, max: 3, step: 0.2, initial: -2, unit: "" },
    p2: { label: "Parámetro b", min: -3, max: 3, step: 0.2, initial: 1, unit: "" },
    p3: { label: "Zoom", min: 25, max: 55, step: 5, initial: 38, unit: "" },
  },
  M32: {
    titulo: "Diagrama Conmutativo y Funtor F",
    subtitulo: "g ∘ f = h en categoría C",
    p1: { label: "Separación", min: 80, max: 160, step: 10, initial: 120, unit: "px" },
    p2: { label: "Curvatura flecha", min: 0, max: 50, step: 5, initial: 20, unit: "px" },
    p3: { label: "Aplicar Funtor", min: 0, max: 1, step: 1, initial: 1, unit: "" },
  },
  F01: {
    titulo: "Tiro Parabólico y Conservación de Energía",
    subtitulo: "y(x) = x tan(θ) - g x² / (2 v₀² cos²(θ))",
    p1: { label: "Velocidad v₀", min: 15, max: 50, step: 1, initial: 32, unit: "m/s" },
    p2: { label: "Ángulo θ", min: 15, max: 80, step: 2, initial: 45, unit: "°" },
    p3: { label: "Gravedad g", min: 3.7, max: 15, step: 0.5, initial: 9.8, unit: "m/s²" },
  },
  F02: {
    titulo: "Interferencia de Dos Ondas (Doble Rendija)",
    subtitulo: "I(θ) ∝ cos²(π d sin(θ) / λ)",
    p1: { label: "Separación d", min: 1, max: 6, step: 0.2, initial: 3, unit: "μm" },
    p2: { label: "Longitud λ", min: 0.3, max: 1.5, step: 0.05, initial: 0.6, unit: "μm" },
    p3: { label: "Fase Δφ", min: 0, max: 6.28, step: 0.2, initial: 0, unit: "rad" },
  },
  F03: {
    titulo: "Gas Ideal e Isotermas P-V",
    subtitulo: "P · V = n · R · T",
    p1: { label: "Temperatura T", min: 200, max: 600, step: 20, initial: 360, unit: "K" },
    p2: { label: "Moles n", min: 1, max: 4, step: 0.5, initial: 2, unit: "mol" },
    p3: { label: "Volumen V₀", min: 1, max: 5, step: 0.2, initial: 2.4, unit: "L" },
  },
  F04: {
    titulo: "Campo Eléctrico de Dipolo / Cargas q₁, q₂",
    subtitulo: "E(r) = k·q₁/r₁² + k·q₂/r₂²",
    p1: { label: "Carga q₁", min: -3, max: 3, step: 0.5, initial: 2, unit: "μC" },
    p2: { label: "Carga q₂", min: -3, max: 3, step: 0.5, initial: -2, unit: "μC" },
    p3: { label: "Separación", min: 50, max: 150, step: 10, initial: 100, unit: "px" },
  },
  F05: {
    titulo: "Flujo Laminar y Perfil de Poiseuille",
    subtitulo: "v(r) = v_max (1 - r²/R²)",
    p1: { label: "Presión ΔP", min: 0.5, max: 3, step: 0.2, initial: 1.8, unit: "kPa" },
    p2: { label: "Viscosidad η", min: 0.4, max: 2.5, step: 0.1, initial: 1, unit: "mPa·s" },
    p3: { label: "Radio tubo R", min: 30, max: 75, step: 5, initial: 55, unit: "mm" },
  },
  F06: {
    titulo: "Distribución de Maxwell-Boltzmann",
    subtitulo: "f(v) ∝ v² exp(-m v² / 2 k_B T)",
    p1: { label: "Temperatura T", min: 150, max: 900, step: 25, initial: 350, unit: "K" },
    p2: { label: "Masa molar", min: 1, max: 5, step: 0.5, initial: 2, unit: "u" },
    p3: { label: "Escala", min: 0.7, max: 1.4, step: 0.1, initial: 1, unit: "" },
  },
  F07: {
    titulo: "Diagrama de Minkowski y Transformación de Lorentz",
    subtitulo: "γ = 1 / √(1 - β²), conos de luz x = ±ct",
    p1: { label: "Velocidad β=v/c", min: -0.85, max: 0.85, step: 0.05, initial: 0.5, unit: "c" },
    p2: { label: "Evento ct", min: 0.5, max: 3, step: 0.2, initial: 1.8, unit: "" },
    p3: { label: "Evento x", min: -2, max: 2, step: 0.2, initial: 0.8, unit: "" },
  },
  F08: {
    titulo: "Curvatura Espacio-Temporal y Deflexión Gravitacional",
    subtitulo: "Δθ = 4GM / (c² b)",
    p1: { label: "Masa M", min: 0.5, max: 3, step: 0.2, initial: 1.6, unit: "M☉" },
    p2: { label: "Parámetro b", min: 25, max: 90, step: 5, initial: 50, unit: "px" },
    p3: { label: "Densidad malla", min: 8, max: 16, step: 2, initial: 12, unit: "" },
  },
  F09: {
    titulo: "Pozo Cuántico Infinito |ψₙ(x)|²",
    subtitulo: "ψₙ(x) = √(2/L) sin(n π x / L)",
    p1: { label: "Nivel cuántico n", min: 1, max: 6, step: 1, initial: 2, unit: "" },
    p2: { label: "Ancho pozo L", min: 1, max: 3, step: 0.2, initial: 1.6, unit: "nm" },
    p3: { label: "Fase temporal", min: 0, max: 6.28, step: 0.2, initial: 0, unit: "rad" },
  },
  F10: {
    titulo: "Niveles Atómicos de Bohr y Espectro",
    subtitulo: "ΔE = 13.6 (1/n_f² - 1/n_i²) eV",
    p1: { label: "Nivel inicial n_i", min: 2, max: 6, step: 1, initial: 4, unit: "" },
    p2: { label: "Nivel final n_f", min: 1, max: 5, step: 1, initial: 2, unit: "" },
    p3: { label: "Carga Z", min: 1, max: 3, step: 1, initial: 1, unit: "" },
  },
  F11: {
    titulo: "Red Cristalina 2D y Zona de Brillouin",
    subtitulo: "Espaciado de red a y vector de onda k",
    p1: { label: "Constante red a", min: 22, max: 46, step: 2, initial: 32, unit: "Å" },
    p2: { label: "Cizalla", min: -0.3, max: 0.3, step: 0.05, initial: 0, unit: "" },
    p3: { label: "Radio atómico", min: 4, max: 10, step: 1, initial: 6, unit: "px" },
  },
  F12: {
    titulo: "Decaimiento Radiactivo N(t) = N₀ e^{-λt}",
    subtitulo: "Vida media t₁/₂ = ln(2) / λ",
    p1: { label: "Constante λ", min: 0.1, max: 1.2, step: 0.05, initial: 0.35, unit: "s⁻¹" },
    p2: { label: "Población N₀", min: 100, max: 1000, step: 50, initial: 600, unit: "" },
    p3: { label: "Ventana t", min: 4, max: 14, step: 1, initial: 10, unit: "s" },
  },
  F13: {
    titulo: "Movimiento Ciclotrón en Campo Magnético B",
    subtitulo: "Radio de Larmor r_L = m v / (|q| B)",
    p1: { label: "Campo B", min: 0.5, max: 3, step: 0.1, initial: 1.2, unit: "T" },
    p2: { label: "Velocidad v", min: 0.5, max: 2.5, step: 0.1, initial: 1.4, unit: "u" },
    p3: { label: "Deriva E×B", min: 0, max: 0.8, step: 0.05, initial: 0.2, unit: "" },
  },
  F14: {
    titulo: "Diagrama de Feynman (Dispersión e⁻e⁻)",
    subtitulo: "Propagador 1/(q² - m²) y conservación de 4-momento",
    p1: { label: "Momento q", min: 0.5, max: 4, step: 0.2, initial: 2, unit: "GeV" },
    p2: { label: "Acoplamiento α", min: 0.1, max: 1, step: 0.05, initial: 0.5, unit: "" },
    p3: { label: "Ángulo vértice", min: 20, max: 70, step: 5, initial: 40, unit: "°" },
  },
  F15: {
    titulo: "Detector de Partículas en Solenoide",
    subtitulo: "Curvatura κ = q B / p en cámara de trazas",
    p1: { label: "Campo B", min: 0.4, max: 2.5, step: 0.1, initial: 1.2, unit: "T" },
    p2: { label: "Momento p", min: 0.5, max: 3, step: 0.1, initial: 1.5, unit: "GeV/c" },
    p3: { label: "Pistas", min: 3, max: 8, step: 1, initial: 5, unit: "" },
  },
  F16: {
    titulo: "Órbita Kepleriana y Ley de Áreas",
    subtitulo: "r(θ) = a(1 - e²) / (1 + e cos θ)",
    p1: { label: "Excentricidad e", min: 0, max: 0.8, step: 0.05, initial: 0.5, unit: "" },
    p2: { label: "Semieje a", min: 60, max: 110, step: 5, initial: 85, unit: "UA" },
    p3: { label: "Anomalía θ", min: 0, max: 360, step: 5, initial: 45, unit: "°" },
  },
  F17: {
    titulo: "Integrador Simpléctico Verlet vs Euler",
    subtitulo: "Estabilidad de órbita y deriva numérica ΔE",
    p1: { label: "Paso Δt", min: 0.04, max: 0.3, step: 0.02, initial: 0.12, unit: "" },
    p2: { label: "Pasos", min: 30, max: 140, step: 10, initial: 80, unit: "" },
    p3: { label: "Velocidad inicial", min: 0.7, max: 1.3, step: 0.05, initial: 1, unit: "" },
  },
  F18: {
    titulo: "Esfera de Bloch de un Qubit",
    subtitulo: "|ψ⟩ = cos(θ/2)|0⟩ + e^{iφ} sin(θ/2)|1⟩",
    p1: { label: "Ángulo polar θ", min: 0, max: 180, step: 5, initial: 60, unit: "°" },
    p2: { label: "Fase φ", min: 0, max: 360, step: 10, initial: 45, unit: "°" },
    p3: { label: "Radio", min: 65, max: 100, step: 5, initial: 85, unit: "px" },
  },
  F19: {
    titulo: "Dinámica Lotka-Volterra (Biofísica)",
    subtitulo: "dx/dt = αx - βxy,  dy/dt = δxy - γy",
    p1: { label: "Crecimiento α", min: 0.4, max: 1.6, step: 0.1, initial: 1, unit: "" },
    p2: { label: "Depredación β", min: 0.3, max: 1.5, step: 0.1, initial: 0.8, unit: "" },
    p3: { label: "Población inicial", min: 0.4, max: 1.8, step: 0.1, initial: 1.1, unit: "" },
  },
  F20: {
    titulo: "Horizonte de Eventos y Radiación de Hawking",
    subtitulo: "r_s = 2GM/c²,  T_H ∝ 1/M",
    p1: { label: "Masa M", min: 0.5, max: 4, step: 0.2, initial: 1.5, unit: "M☉" },
    p2: { label: "Modos cuánticos", min: 4, max: 16, step: 2, initial: 8, unit: "" },
    p3: { label: "Fase", min: 0, max: 6.28, step: 0.2, initial: 0.5, unit: "rad" },
  },
};

function drawGrid(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = "#FEFEFA";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(18, 56, 80, 0.08)";
  ctx.lineWidth = 1;
  for (let x = 20; x < w; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 20; y < h; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
}

function drawAxes(ctx: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number) {
  ctx.strokeStyle = "rgba(18, 56, 80, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, cy);
  ctx.lineTo(w, cy);
  ctx.moveTo(cx, 0);
  ctx.lineTo(cx, h);
  ctx.stroke();
}

function renderLabCanvas(
  ctx: CanvasRenderingContext2D,
  fieldId: string,
  p1: number,
  p2: number,
  p3: number,
  w: number,
  h: number
): string {
  drawGrid(ctx, w, h);
  const cx = w / 2;
  const cy = h / 2;

  switch (fieldId) {
    case "M01": {
      const n = Math.round(p1);
      const R = p2;
      const rot = (p3 * Math.PI) / 180;
      ctx.strokeStyle = "rgba(18,56,80,0.25)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "#123850";
      ctx.fillStyle = "rgba(45, 197, 244, 0.16)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const a = rot + (i * Math.PI * 2) / n;
        const x = cx + R * Math.cos(a);
        const y = cy + R * Math.sin(a);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const side = 2 * R * Math.sin(Math.PI / n);
      const area = 0.5 * n * R * R * Math.sin((2 * Math.PI) / n);
      return `n=${n} · Lado=${side.toFixed(1)} u · Área=${area.toFixed(0)} u²`;
    }

    case "M02": {
      const theta = (p1 * Math.PI) / 180;
      const r = 72;
      const circleCx = 110;
      drawAxes(ctx, circleCx, cy, 220, h);
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(circleCx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      const px = circleCx + r * Math.cos(theta);
      const py = cy - r * Math.sin(theta);
      ctx.strokeStyle = "#D69A3F";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(circleCx, cy);
      ctx.lineTo(px, py);
      ctx.stroke();

      ctx.strokeStyle = "#1B9E5A";
      ctx.beginPath();
      ctx.moveTo(px, cy);
      ctx.lineTo(px, py);
      ctx.stroke();

      ctx.fillStyle = "#E05347";
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();

      // Wave preview on the right
      const startX = 220;
      const waveW = w - startX - 16;
      ctx.strokeStyle = "#2DC5F4";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= waveW; i++) {
        const t = (i / waveW) * Math.PI * 4;
        const y =
          cy -
          38 * Math.sin(t + theta) -
          18 * Math.sin(p3 * (t + theta));
        if (i === 0) ctx.moveTo(startX + i, y);
        else ctx.lineTo(startX + i, y);
      }
      ctx.stroke();
      return `cos(θ)=${Math.cos(theta).toFixed(3)} · sin(θ)=${Math.sin(theta).toFixed(3)} · f₀=${p2} Hz (×${p3})`;
    }

    case "M03": {
      drawAxes(ctx, cx, cy, w, h);
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const scaleX = 48;
      const scaleY = 26;
      for (let px = 0; px < w; px += 2) {
        const x = (px - cx) / scaleX;
        const y = p1 * x * x * x + p2 * x * x + p3 * x;
        const py = cy - y * scaleY;
        if (px === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      return `f(x) = ${p1.toFixed(1)}x³ + (${p2.toFixed(1)})x² + (${p3.toFixed(1)})x`;
    }

    case "M04": {
      const r = p1;
      const sep = p2;
      const rot = (p3 * Math.PI) / 180;
      const colors = ["rgba(45,197,244,0.28)", "rgba(214,154,63,0.28)", "rgba(27,158,90,0.28)"];
      const labels = ["A", "B", "C"];
      for (let i = 0; i < 3; i++) {
        const a = rot + (i * Math.PI * 2) / 3 - Math.PI / 2;
        const x = cx + sep * Math.cos(a);
        const y = cy + sep * Math.sin(a);
        ctx.fillStyle = colors[i];
        ctx.strokeStyle = "#123850";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#123850";
        ctx.font = "bold 14px sans-serif";
        ctx.fillText(labels[i], x - 5, y - r + 18);
      }
      return `3 conjuntos · R=${r}px · Separación=${sep}px`;
    }

    case "M05": {
      const n = Math.round(p1);
      const k = Math.round(p2);
      const shift = Math.round(p3);
      const R = 98;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(214, 154, 63, 0.75)";
      ctx.lineWidth = 1.4;
      for (let i = 0; i < n; i++) {
        const j = (k * i + shift) % n;
        const a1 = (i * Math.PI * 2) / n - Math.PI / 2;
        const a2 = (j * Math.PI * 2) / n - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(cx + R * Math.cos(a1), cy + R * Math.sin(a1));
        ctx.lineTo(cx + R * Math.cos(a2), cy + R * Math.sin(a2));
        ctx.stroke();
      }
      return `Z/${n}Z · Multiplicador k=${k} · Desfase=${shift}`;
    }

    case "M06": {
      drawAxes(ctx, cx, cy + 25, w, h);
      const f = (x: number) => p3 * (0.25 * x * x + 0.6 * Math.sin(x) + 0.8);
      const df = (x: number) => p3 * (0.5 * x + 0.6 * Math.cos(x));
      const sx = 65;
      const sy = 42;
      const baseY = cy + 25;

      // Riemann rectangles on [-2, 2]
      const n = Math.round(p2);
      const dx = 4 / n;
      let riemannSum = 0;
      ctx.fillStyle = "rgba(45, 197, 244, 0.25)";
      ctx.strokeStyle = "#2DC5F4";
      ctx.lineWidth = 1;
      for (let i = 0; i < n; i++) {
        const xm = -2 + (i + 0.5) * dx;
        const ym = f(xm);
        riemannSum += ym * dx;
        const rx = cx + (-2 + i * dx) * sx;
        const rw = dx * sx;
        const rh = ym * sy;
        ctx.fillRect(rx, baseY - rh, rw, rh);
        ctx.strokeRect(rx, baseY - rh, rw, rh);
      }

      // Curve
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let px = 0; px < w; px += 2) {
        const x = (px - cx) / sx;
        const py = baseY - f(x) * sy;
        if (px === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Tangent line at x0=p1
      const y0 = f(p1);
      const m = df(p1);
      ctx.strokeStyle = "#E05347";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx + (p1 - 1.2) * sx, baseY - (y0 - 1.2 * m) * sy);
      ctx.lineTo(cx + (p1 + 1.2) * sx, baseY - (y0 + 1.2 * m) * sy);
      ctx.stroke();
      ctx.fillStyle = "#E05347";
      ctx.beginPath();
      ctx.arc(cx + p1 * sx, baseY - y0 * sy, 5, 0, Math.PI * 2);
      ctx.fill();

      return `f'(${p1.toFixed(1)})=${m.toFixed(2)} · Suma Riemann (n=${n})=${riemannSum.toFixed(2)}`;
    }

    case "M07": {
      drawAxes(ctx, cx, cy, w, h);
      const s = 42;
      const a = p1;
      const b = p2;
      const c = p3;
      const d = 1;
      const tr = (x: number, y: number): [number, number] => [
        cx + (a * x + b * y) * s,
        cy - (c * x + d * y) * s,
      ];

      ctx.strokeStyle = "rgba(45,197,244,0.45)";
      ctx.lineWidth = 1.2;
      for (let i = -3; i <= 3; i++) {
        const [x1, y1] = tr(i, -3);
        const [x2, y2] = tr(i, 3);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        const [x3, y3] = tr(-3, i);
        const [x4, y4] = tr(3, i);
        ctx.beginPath();
        ctx.moveTo(x3, y3);
        ctx.lineTo(x4, y4);
        ctx.stroke();
      }

      const [ix, iy] = tr(1, 0);
      const [jx, jy] = tr(0, 1);
      ctx.strokeStyle = "#E05347";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(ix, iy);
      ctx.stroke();

      ctx.strokeStyle = "#1B9E5A";
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(jx, jy);
      ctx.stroke();

      const det = a * d - b * c;
      return `det(M) = ${det.toFixed(2)} · î=(${a.toFixed(1)}, ${c.toFixed(1)}) · ĵ=(${b.toFixed(1)}, 1.0)`;
    }

    case "M08": {
      drawAxes(ctx, cx, cy, w, h);
      const n = Math.round(p3);
      for (let gx = 0; gx <= n; gx++) {
        for (let gy = 0; gy <= n; gy++) {
          const px = 30 + (gx / n) * (w - 60);
          const py = 20 + (gy / n) * (h - 40);
          const x = (px - cx) / 80;
          const y = -(py - cy) / 80;
          const vx = -y * p1 + x * p2;
          const vy = x * p1 + y * p2;
          const mag = Math.hypot(vx, vy) || 1;
          const len = Math.min(18, 6 + mag * 7);
          const ux = (vx / mag) * len;
          const uy = -(vy / mag) * len;
          ctx.strokeStyle = "#123850";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px + ux, py + uy);
          ctx.stroke();
          ctx.fillStyle = "#D69A3F";
          ctx.beginPath();
          ctx.arc(px + ux, py + uy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      return `rot(F)=${(2 * p1).toFixed(1)} · div(F)=${(2 * p2).toFixed(1)}`;
    }

    case "M09": {
      const n = Math.round(p1);
      const p = p2;
      const barW = Math.max(10, Math.floor((w - 60) / (n + 1)) - 4);
      const fact = (m: number): number => (m <= 1 ? 1 : m * fact(m - 1));
      const comb = (nn: number, kk: number) => fact(nn) / (fact(kk) * fact(nn - kk));
      let maxProb = 0;
      const probs: number[] = [];
      for (let k = 0; k <= n; k++) {
        const pr = comb(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
        probs.push(pr);
        if (pr > maxProb) maxProb = pr;
      }
      const baseY = h - 30;
      probs.forEach((pr, k) => {
        const bh = (pr / (maxProb || 1)) * (h - 70) * p3;
        const bx = 30 + k * (barW + 4);
        ctx.fillStyle = "#2DC5F4";
        ctx.strokeStyle = "#123850";
        ctx.lineWidth = 1.5;
        ctx.fillRect(bx, baseY - bh, barW, bh);
        ctx.strokeRect(bx, baseY - bh, barW, bh);
      });
      return `E[X] = np = ${(n * p).toFixed(2)} · Var(X) = ${(n * p * (1 - p)).toFixed(2)}`;
    }

    case "M10": {
      const V = Math.round(p1);
      const thresh = p2;
      const seed = Math.round(p3);
      const R = 92;
      const pts: [number, number][] = [];
      for (let i = 0; i < V; i++) {
        const a = (i * Math.PI * 2) / V - Math.PI / 2;
        pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
      }
      let edges = 0;
      ctx.strokeStyle = "#355870";
      ctx.lineWidth = 1.6;
      for (let i = 0; i < V; i++) {
        for (let j = i + 1; j < V; j++) {
          const hash = Math.abs(Math.sin(i * 12.9898 + j * 78.233 + seed * 37.719));
          if (hash <= thresh) {
            edges += 1;
            ctx.beginPath();
            ctx.moveTo(pts[i][0], pts[i][1]);
            ctx.lineTo(pts[j][0], pts[j][1]);
            ctx.stroke();
          }
        }
      }
      pts.forEach(([x, y], idx) => {
        ctx.fillStyle = "#D69A3F";
        ctx.strokeStyle = "#123850";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#123850";
        ctx.font = "bold 10px monospace";
        ctx.fillText(String(idx + 1), x - 3, y + 3);
      });
      return `V=${V} vértices · E=${edges} aristas`;
    }

    case "M11": {
      const N = Math.round(p1);
      const step = Math.round(p2);
      const cell = Math.round(p3);
      const cols = Math.ceil(Math.sqrt(N));
      const isPrime = (num: number) => {
        if (num < 2) return false;
        for (let d = 2; d * d <= num; d++) if (num % d === 0) return false;
        return true;
      };
      let primes = 0;
      const ox = cx - (cols * cell) / 2;
      const oy = cy - (cols * cell) / 2;
      for (let k = 1; k <= N; k++) {
        const r = Math.floor((k - 1) / cols);
        const c = (k - 1) % cols;
        const prime = isPrime(k);
        if (prime) primes += 1;
        ctx.fillStyle = prime
          ? "#123850"
          : k % step === 0
          ? "rgba(214,154,63,0.45)"
          : "rgba(18,56,80,0.08)";
        ctx.fillRect(ox + c * cell, oy + r * cell, cell - 1, cell - 1);
      }
      return `π(${N}) = ${primes} primos · Múltiplos de ${step} resaltados`;
    }

    case "M12": {
      const N = Math.round(p1);
      const seed = Math.round(p2);
      const rRel = p3;
      const side = 190;
      const x0 = cx - side / 2;
      const y0 = cy - side / 2;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2;
      ctx.strokeRect(x0, y0, side, side);
      ctx.beginPath();
      ctx.arc(x0, y0 + side, side * rRel, -Math.PI / 2, 0);
      ctx.stroke();

      let inside = 0;
      for (let i = 1; i <= N; i++) {
        const rx = Math.abs(Math.sin(i * 19.31 + seed * 11.7)) % 1;
        const ry = Math.abs(Math.sin(i * 43.17 + seed * 7.3)) % 1;
        const inCircle = rx * rx + ry * ry <= rRel * rRel;
        if (inCircle) inside += 1;
        ctx.fillStyle = inCircle ? "#1B9E5A" : "#E05347";
        ctx.fillRect(x0 + rx * side, y0 + (1 - ry) * side, 2.5, 2.5);
      }
      const piEst = (4 * inside) / (N * rRel * rRel);
      return `Dentro=${inside}/${N} · π estimado ≈ ${piEst.toFixed(4)}`;
    }

    case "M13": {
      drawAxes(ctx, cx, cy, w, h);
      const N = Math.round(p3);
      const pts: [number, number][] = [];
      let sumX = 0;
      let sumY = 0;
      for (let i = 0; i < N; i++) {
        const x = -2 + (4 * i) / (N - 1);
        const noise = (Math.sin(i * 91.7 + 3.1) * 0.8 + Math.cos(i * 17.3)) * p2;
        const y = p1 * x + noise;
        pts.push([x, y]);
        sumX += x;
        sumY += y;
      }
      const mx = sumX / N;
      const my = sumY / N;
      let num = 0;
      let den = 0;
      pts.forEach(([x, y]) => {
        num += (x - mx) * (y - my);
        den += (x - mx) * (x - mx);
      });
      const mHat = num / (den || 1);
      const bHat = my - mHat * mx;

      const sx = 75;
      const sy = 50;
      pts.forEach(([x, y]) => {
        ctx.fillStyle = "#2DC5F4";
        ctx.strokeStyle = "#123850";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx + x * sx, cy - y * sy, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      ctx.strokeStyle = "#E05347";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - 2.2 * sx, cy - (mHat * -2.2 + bHat) * sy);
      ctx.lineTo(cx + 2.2 * sx, cy - (mHat * 2.2 + bHat) * sy);
      ctx.stroke();
      return `ŷ = ${mHat.toFixed(2)}x + ${bHat.toFixed(2)} (N=${N})`;
    }

    case "M14": {
      drawAxes(ctx, cx, cy, w, h);
      let x = p3;
      let v = 0;
      const dt = 0.03;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 450; i++) {
        const px = cx + x * 95;
        const py = cy - v * 55;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
        const a = -p1 * v - p2 * p2 * x;
        v += a * dt;
        x += v * dt;
      }
      ctx.stroke();
      return `Espacio fase (x, v) · γ=${p1.toFixed(2)} · ω₀=${p2.toFixed(1)}`;
    }

    case "M15": {
      drawAxes(ctx, 50, cy + 35, w, h);
      const ox = 50;
      const oy = cy + 35;
      const sx = 95;
      const sy = 26;
      const f = (x: number) => x * x - p3;
      const df = (x: number) => 2 * x;

      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let px = 0; px < w; px += 2) {
        const x = (px - ox) / sx;
        const py = oy - f(x) * sy;
        if (px === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      let xn = p1;
      const iters = Math.round(p2);
      ctx.strokeStyle = "#E05347";
      ctx.lineWidth = 1.8;
      for (let i = 0; i < iters; i++) {
        const yn = f(xn);
        const nextX = xn - yn / (df(xn) || 0.001);
        ctx.beginPath();
        ctx.moveTo(ox + xn * sx, oy);
        ctx.lineTo(ox + xn * sx, oy - yn * sy);
        ctx.lineTo(ox + nextX * sx, oy);
        ctx.stroke();
        xn = nextX;
      }
      return `Raíz √${p3.toFixed(1)} ≈ ${xn.toFixed(5)} tras ${iters} pasos`;
    }

    case "M16": {
      drawAxes(ctx, cx, cy, w, h);
      for (let r = 1; r <= 5; r++) {
        ctx.strokeStyle = "rgba(18,56,80,0.22)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 32, (r * 32) / p3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      let x = 2.2;
      let y = 1.6;
      const sx = 55;
      ctx.strokeStyle = "#E05347";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx + x * sx, cy - y * sx);
      const steps = Math.round(p2);
      for (let i = 0; i < steps; i++) {
        const gx = x;
        const gy = p3 * y;
        x -= p1 * gx;
        y -= p1 * gy;
        ctx.lineTo(cx + x * sx, cy - y * sx);
      }
      ctx.stroke();
      return `Costo final f(x,y)=${(0.5 * (x * x + p3 * y * y)).toFixed(4)} · η=${p1.toFixed(2)}`;
    }

    case "M17": {
      drawAxes(ctx, 45, h - 30, w, h);
      const ox = 45;
      const oy = h - 30;
      const gw = w - 80;
      const gh = h - 60;
      const H = (p: number) =>
        p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);

      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 1; i < 100; i++) {
        const pr = i / 100;
        const px = ox + pr * gw;
        const py = oy - H(pr) * gh * p3;
        if (i === 1) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const curH = H(p1);
      const cap = 1 - H(p2);
      ctx.fillStyle = "#D69A3F";
      ctx.beginPath();
      ctx.arc(ox + p1 * gw, oy - curH * gh * p3, 6, 0, Math.PI * 2);
      ctx.fill();
      return `H(${p1.toFixed(2)}) = ${curH.toFixed(3)} bits · Capacidad BSC(ε=${p2.toFixed(2)}) = ${cap.toFixed(3)} bits`;
    }

    case "M18": {
      const L = cy;
      const epsPx = p1 * 90;
      ctx.fillStyle = "rgba(27, 158, 90, 0.14)";
      ctx.fillRect(20, L - epsPx, w - 40, epsPx * 2);
      ctx.strokeStyle = "#1B9E5A";
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(20, L - epsPx);
      ctx.lineTo(w - 20, L - epsPx);
      ctx.moveTo(20, L + epsPx);
      ctx.lineTo(w - 20, L + epsPx);
      ctx.stroke();
      ctx.setLineDash([]);

      const N = Math.round(p2);
      let firstInside = N;
      for (let n = 1; n <= N; n++) {
        const val = (p3 * Math.sin(n)) / n;
        const px = 30 + ((n - 1) / Math.max(1, N - 1)) * (w - 60);
        const py = L - val * 90;
        const inside = Math.abs(val) <= p1;
        if (!inside) firstInside = n + 1;
        ctx.fillStyle = inside ? "#123850" : "#E05347";
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      return `Banda ε=${p1.toFixed(2)} · N₀ ≈ ${Math.min(firstInside, N)}`;
    }

    case "M19": {
      drawAxes(ctx, cx, cy, w, h);
      const n = p1;
      const s = 62;
      ctx.strokeStyle = "#2DC5F4";
      ctx.lineWidth = 1.6;
      for (let r = 0.3; r <= 1.2; r += 0.3) {
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const th = (i / 80) * Math.PI * 2;
          const wr = Math.pow(r, n) * Math.cos(n * th) + p2;
          const wi = Math.pow(r, n) * Math.sin(n * th) + p3;
          const px = cx + wr * s;
          const py = cy - wi * s;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      return `w = z^${n.toFixed(1)} + (${p2.toFixed(1)} + ${p3.toFixed(1)}i)`;
    }

    case "M20": {
      drawAxes(ctx, 20, cy, w, h);
      const N = Math.round(p1);
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let px = 20; px < w - 20; px += 2) {
        const x = ((px - 20) / (w - 40)) * Math.PI * 2 * p2;
        let sum = 0;
        for (let k = 1; k <= N; k++) {
          const m = 2 * k - 1;
          sum += Math.sin(m * x) / m;
        }
        const y = cy - (4 / Math.PI) * sum * 62 * p3;
        if (px === 20) ctx.moveTo(px, y);
        else ctx.lineTo(px, y);
      }
      ctx.stroke();
      return `Suma parcial N=${N} armónicos impares (fenómeno de Gibbs)`;
    }

    case "M21": {
      const n = Math.round(p1);
      const rotK = Math.round(p2) % n;
      const refl = Math.round(p3) === 1;
      const R = 88;
      const angleOffset = (rotK * Math.PI * 2) / n;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const idx = refl ? (n - (i % n)) % n : i % n;
        const a = angleOffset + (idx * Math.PI * 2) / n - Math.PI / 2;
        const x = cx + R * Math.cos(a);
        const y = cy + R * Math.sin(a);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      for (let i = 0; i < n; i++) {
        const idx = refl ? (n - i) % n : i;
        const a = angleOffset + (i * Math.PI * 2) / n - Math.PI / 2;
        const x = cx + (R + 14) * Math.cos(a);
        const y = cy + (R + 14) * Math.sin(a);
        ctx.fillStyle = idx === 0 ? "#E05347" : "#123850";
        ctx.font = "bold 12px monospace";
        ctx.fillText(String(idx + 1), x - 4, y + 4);
      }
      return `D_${n} (${2 * n} elementos) · r^${rotK}${refl ? " · s" : ""}`;
    }

    case "M22": {
      const R = p1;
      const r = p2;
      const tilt = p3;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 1.2;
      for (let u = 0; u < 24; u++) {
        const phi = (u / 24) * Math.PI * 2;
        ctx.beginPath();
        for (let v = 0; v <= 24; v++) {
          const th = (v / 24) * Math.PI * 2;
          const x3 = (R + r * Math.cos(th)) * Math.cos(phi);
          const y3 = (R + r * Math.cos(th)) * Math.sin(phi);
          const z3 = r * Math.sin(th);
          const px = cx + x3;
          const py = cy + y3 * Math.cos(tilt) - z3 * Math.sin(tilt);
          if (v === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      return `Toro T² = S¹×S¹ · χ(T²)=0 · R=${R}, r=${r}`;
    }

    case "M23": {
      const R = 95;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      const lat = (p1 * Math.PI) / 180;
      const dLon = (p2 * Math.PI) / 180;
      const rot = (p3 * Math.PI) / 180;
      const pTop: [number, number] = [cx, cy - R];
      const pL: [number, number] = [
        cx + R * Math.cos(lat) * Math.sin(rot - dLon / 2),
        cy - R * Math.sin(lat) * 0.4 + R * 0.35,
      ];
      const pR: [number, number] = [
        cx + R * Math.cos(lat) * Math.sin(rot + dLon / 2),
        cy - R * Math.sin(lat) * 0.4 + R * 0.35,
      ];

      ctx.fillStyle = "rgba(214, 154, 63, 0.25)";
      ctx.strokeStyle = "#E05347";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(pTop[0], pTop[1]);
      ctx.quadraticCurveTo((pTop[0] + pL[0]) / 2 - 14, (pTop[1] + pL[1]) / 2, pL[0], pL[1]);
      ctx.quadraticCurveTo(cx, pL[1] + 18, pR[0], pR[1]);
      ctx.quadraticCurveTo((pTop[0] + pR[0]) / 2 + 14, (pTop[1] + pR[1]) / 2, pTop[0], pTop[1]);
      ctx.fill();
      ctx.stroke();

      const excess = ((p2 * (1 - Math.sin(lat) * 0.4)) / 180) * 180;
      return `Exceso esférico E ≈ ${Math.max(8, excess * 0.45).toFixed(1)}° > 0`;
    }

    case "M24": {
      const hy = p1;
      const vx = p2;
      const divs = Math.round(p3);
      ctx.strokeStyle = "#2DC5F4";
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(20, hy);
      ctx.lineTo(w - 20, hy);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 1.6;
      for (let i = 0; i <= divs; i++) {
        const bx = 40 + (i / divs) * (w - 80);
        ctx.beginPath();
        ctx.moveTo(vx, hy);
        ctx.lineTo(bx, h - 20);
        ctx.stroke();
      }
      ctx.fillStyle = "#E05347";
      ctx.beginPath();
      ctx.arc(vx, hy, 5, 0, Math.PI * 2);
      ctx.fill();
      return `Punto de fuga (${vx}, ${hy}) · ${divs} rayos proyectivos`;
    }

    case "M25": {
      const R = 100;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      const count = Math.round(p1);
      const rot = (p3 * Math.PI) / 180;
      ctx.strokeStyle = "#2DC5F4";
      ctx.lineWidth = 1.8;
      for (let i = 0; i < count; i++) {
        const a1 = rot + (i * Math.PI * 2) / count;
        const a2 = a1 + Math.PI * p2;
        const x1 = cx + R * Math.cos(a1);
        const y1 = cy + R * Math.sin(a1);
        const x2 = cx + R * Math.cos(a2);
        const y2 = cy + R * Math.sin(a2);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(cx, cy, x2, y2);
        ctx.stroke();
      }
      return `Disco de Poincaré · ${count} geodésicas hiperbólicas`;
    }

    case "M26": {
      drawAxes(ctx, cx, cy, w, h);
      const a = p3 * p2;
      const b = p3 / p2;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const th = (i / 120) * Math.PI * 2;
        const px = cx + a * Math.cos(th);
        const py = cy + b * Math.sin(th);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const t = p1;
      const x = a * Math.cos(t);
      const y = b * Math.sin(t);
      const dx = -a * Math.sin(t);
      const dy = b * Math.cos(t);
      const ddx = -a * Math.cos(t);
      const ddy = -b * Math.sin(t);
      const denom = Math.pow(dx * dx + dy * dy, 1.5) || 1;
      const kappa = Math.abs(dx * ddy - dy * ddx) / denom;
      const rad = Math.min(120, 1 / (kappa || 0.01));
      const nx = -dy / Math.hypot(dx, dy);
      const ny = dx / Math.hypot(dx, dy);
      const sign = dx * ddy - dy * ddx >= 0 ? 1 : -1;

      ctx.strokeStyle = "#D69A3F";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx + x + sign * nx * rad, cy + y + sign * ny * rad, rad, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#E05347";
      ctx.beginPath();
      ctx.arc(cx + x, cy + y, 5, 0, Math.PI * 2);
      ctx.fill();
      return `Curvatura κ = ${(kappa * 100).toFixed(2)}×10⁻² · Radio osculador R=${rad.toFixed(1)}`;
    }

    case "M27": {
      const size = 190;
      const ox = cx - size / 2;
      const oy = cy + size / 2;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(ox, oy - size, size, size);
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + size, oy - size);
      ctx.stroke();

      ctx.strokeStyle = "#2DC5F4";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const x = i / 100;
        const y = p1 * x * (1 - x);
        const px = ox + x * size;
        const py = oy - y * size;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      let x = p2;
      const iters = Math.round(p3);
      ctx.strokeStyle = "#E05347";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(ox + x * size, oy);
      for (let i = 0; i < iters; i++) {
        const y = p1 * x * (1 - x);
        ctx.lineTo(ox + x * size, oy - y * size);
        ctx.lineTo(ox + y * size, oy - y * size);
        x = y;
      }
      ctx.stroke();
      return `r=${p1.toFixed(2)} · x_${iters}=${x.toFixed(4)}`;
    }

    case "M28": {
      let x = 0.1;
      let y = 0;
      let z = 0;
      const dt = 0.008;
      const steps = Math.round(p3);
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (let i = 0; i < steps; i++) {
        const dx = p2 * (y - x);
        const dy = x * (p1 - z) - y;
        const dz = x * y - (8 / 3) * z;
        x += dx * dt;
        y += dy * dt;
        z += dz * dt;
        const px = cx + x * 7;
        const py = h - 22 - z * 4;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      return `Lorenz (σ=${p2}, ρ=${p1}, β=8/3) · ${steps} pasos`;
    }

    case "M29": {
      const depth = Math.round(p1);
      const ang = (p2 * Math.PI) / 180;
      const ratio = p3;
      const drawBranch = (x: number, y: number, len: number, a: number, d: number) => {
        if (d <= 0) return;
        const nx = x + len * Math.cos(a);
        const ny = y + len * Math.sin(a);
        ctx.strokeStyle = d <= 2 ? "#1B9E5A" : "#123850";
        ctx.lineWidth = Math.max(1, d * 0.7);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        drawBranch(nx, ny, len * ratio, a - ang, d - 1);
        drawBranch(nx, ny, len * ratio, a + ang, d - 1);
      };
      drawBranch(cx, h - 18, 65, -Math.PI / 2, depth);
      const dim = Math.log(2) / Math.log(1 / ratio);
      return `Profundidad=${depth} · Dimensión Hausdorff D=${dim.toFixed(2)}`;
    }

    case "M30": {
      const p = Math.round(p1);
      const q = Math.round(p2);
      const rot = (p3 * Math.PI) / 180;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 360; i++) {
        const t = (i / 360) * Math.PI * 2;
        const r = 60 + 26 * Math.cos(q * t);
        const px = cx + r * Math.cos(p * t + rot);
        const py = cy + r * Math.sin(p * t + rot);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      return `Nudo toroidal T(${p}, ${q})`;
    }

    case "M31": {
      drawAxes(ctx, cx, cy, w, h);
      const s = p3;
      ctx.fillStyle = "#123850";
      for (let px = 0; px < w; px += 1.5) {
        const x = (px - cx) / s;
        const rhs = x * x * x + p1 * x + p2;
        if (rhs >= 0) {
          const y = Math.sqrt(rhs);
          ctx.fillRect(px, cy - y * s, 2, 2);
          ctx.fillRect(px, cy + y * s, 2, 2);
        }
      }
      const disc = -16 * (4 * p1 * p1 * p1 + 27 * p2 * p2);
      return `y² = x³ + (${p1.toFixed(1)})x + (${p2.toFixed(1)}) · Δ = ${disc.toFixed(1)}`;
    }

    case "M32": {
      const sep = p1;
      const curve = p2;
      const showF = Math.round(p3) === 1;
      const nodes: [string, number, number][] = [
        ["A", cx - sep, cy - 35],
        ["B", cx, cy - 35],
        ["C", cx + sep, cy - 35],
      ];
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2;
      // f: A->B, g: B->C
      ctx.beginPath();
      ctx.moveTo(nodes[0][1] + 18, nodes[0][2]);
      ctx.lineTo(nodes[1][1] - 18, nodes[1][2]);
      ctx.moveTo(nodes[1][1] + 18, nodes[1][2]);
      ctx.lineTo(nodes[2][1] - 18, nodes[2][2]);
      ctx.stroke();
      // g o f: A->C
      ctx.strokeStyle = "#D69A3F";
      ctx.beginPath();
      ctx.moveTo(nodes[0][1] + 12, nodes[0][2] - 12);
      ctx.quadraticCurveTo(cx, nodes[0][2] - 40 - curve, nodes[2][1] - 12, nodes[2][2] - 12);
      ctx.stroke();

      nodes.forEach(([lbl, x, y]) => {
        ctx.fillStyle = "#FEFEFA";
        ctx.strokeStyle = "#123850";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(x, y, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#123850";
        ctx.font = "bold 13px monospace";
        ctx.fillText(lbl, x - 5, y + 5);
      });

      if (showF) {
        const fNodes: [string, number, number][] = [
          ["F(A)", cx - sep, cy + 55],
          ["F(B)", cx, cy + 55],
          ["F(C)", cx + sep, cy + 55],
        ];
        ctx.strokeStyle = "#1B9E5A";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(fNodes[0][1] + 22, fNodes[0][2]);
        ctx.lineTo(fNodes[1][1] - 22, fNodes[1][2]);
        ctx.moveTo(fNodes[1][1] + 22, fNodes[1][2]);
        ctx.lineTo(fNodes[2][1] - 22, fNodes[2][2]);
        ctx.stroke();
        fNodes.forEach(([lbl, x, y]) => {
          ctx.fillStyle = "#FEFEFA";
          ctx.strokeStyle = "#1B9E5A";
          ctx.beginPath();
          ctx.roundRect(x - 22, y - 14, 44, 28, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#123850";
          ctx.font = "bold 11px monospace";
          ctx.fillText(lbl, x - 15, y + 4);
        });
      }
      return `F(g ∘ f) = F(g) ∘ F(f) ${showF ? "(Funtor activo)" : "(Solo categoría base)"}`;
    }

    case "F01": {
      const v0 = p1;
      const th = (p2 * Math.PI) / 180;
      const g = p3;
      const ox = 35;
      const oy = h - 26;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(20, oy);
      ctx.lineTo(w - 20, oy);
      ctx.stroke();

      const tMax = (2 * v0 * Math.sin(th)) / g;
      const range = v0 * Math.cos(th) * tMax;
      const hMax = (v0 * v0 * Math.sin(th) * Math.sin(th)) / (2 * g);
      const sx = (w - 70) / Math.max(120, range);
      const sy = sx;

      ctx.strokeStyle = "#E05347";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const t = (i / 80) * tMax;
        const x = v0 * Math.cos(th) * t;
        const y = v0 * Math.sin(th) * t - 0.5 * g * t * t;
        const px = ox + x * sx;
        const py = oy - y * sy;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      return `Alcance R=${range.toFixed(1)} m · Altura máx=${hMax.toFixed(1)} m · Tiempo=${tMax.toFixed(2)} s`;
    }

    case "F02": {
      drawAxes(ctx, 20, cy, w, h);
      const d = p1;
      const lam = p2;
      ctx.strokeStyle = "#2DC5F4";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let px = 20; px < w - 20; px += 2) {
        const th = ((px - cx) / (w / 2)) * 0.6;
        const arg = (Math.PI * d * Math.sin(th)) / lam + p3 * 0.5;
        const intensity = Math.pow(Math.cos(arg), 2);
        const py = h - 25 - intensity * (h - 60);
        if (px === 20) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      return `Patrón de interferencia · d/λ = ${(d / lam).toFixed(2)}`;
    }

    case "F03": {
      drawAxes(ctx, 45, h - 30, w, h);
      const ox = 45;
      const oy = h - 30;
      const T = p1;
      const n = p2;
      ctx.strokeStyle = "#E05347";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 1; i <= 80; i++) {
        const V = 0.6 + (i / 80) * 5;
        const P = (n * 8.314 * T) / V;
        const px = ox + (V / 6) * (w - 80);
        const py = oy - Math.min(h - 50, P / 65);
        if (i === 1) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      const P0 = (n * 8.314 * T) / p3;
      ctx.fillStyle = "#123850";
      ctx.beginPath();
      ctx.arc(ox + (p3 / 6) * (w - 80), oy - Math.min(h - 50, P0 / 65), 5, 0, Math.PI * 2);
      ctx.fill();
      return `Isoterma T=${T} K · En V₀=${p3} L, P=${(P0 / 100).toFixed(2)} bar`;
    }

    case "F04": {
      const x1 = cx - p3 / 2;
      const x2 = cx + p3 / 2;
      for (let gx = 20; gx < w; gx += 26) {
        for (let gy = 20; gy < h; gy += 26) {
          const dx1 = gx - x1;
          const dy1 = gy - cy;
          const r1 = Math.max(18, Math.hypot(dx1, dy1));
          const dx2 = gx - x2;
          const dy2 = gy - cy;
          const r2 = Math.max(18, Math.hypot(dx2, dy2));
          const ex = (p1 * dx1) / (r1 * r1 * r1) + (p2 * dx2) / (r2 * r2 * r2);
          const ey = (p1 * dy1) / (r1 * r1 * r1) + (p2 * dy2) / (r2 * r2 * r2);
          const mag = Math.hypot(ex, ey) || 1;
          const len = 14;
          ctx.strokeStyle = "#123850";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(gx, gy);
          ctx.lineTo(gx + (ex / mag) * len, gy + (ey / mag) * len);
          ctx.stroke();
        }
      }
      [
        [x1, p1],
        [x2, p2],
      ].forEach(([qx, q]) => {
        ctx.fillStyle = q >= 0 ? "#E05347" : "#2DC5F4";
        ctx.strokeStyle = "#123850";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(qx, cy, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      return `q₁=${p1} μC, q₂=${p2} μC · Separación=${p3} px`;
    }

    case "F05": {
      const R = p3;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(20, cy - R);
      ctx.lineTo(w - 20, cy - R);
      ctx.moveTo(20, cy + R);
      ctx.lineTo(w - 20, cy + R);
      ctx.stroke();

      const vmax = (p1 / p2) * 55;
      for (let r = -R + 8; r <= R - 8; r += 12) {
        const v = vmax * (1 - (r * r) / (R * R));
        ctx.strokeStyle = "#2DC5F4";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(60, cy + r);
        ctx.lineTo(60 + Math.min(260, v * 2.2), cy + r);
        ctx.stroke();
      }
      return `Perfil parabólico Poiseuille · v_max ∝ ΔP/η = ${(p1 / p2).toFixed(2)}`;
    }

    case "F06": {
      drawAxes(ctx, 35, h - 25, w, h);
      const ox = 35;
      const oy = h - 25;
      ctx.strokeStyle = "#D69A3F";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const a = p2 / (p1 / 300);
      for (let px = 0; px < w - 55; px += 2) {
        const v = (px / (w - 55)) * 4;
        const fv = Math.pow(a, 1.5) * v * v * Math.exp(-a * v * v);
        const py = oy - fv * 190 * p3;
        if (px === 0) ctx.moveTo(ox + px, py);
        else ctx.lineTo(ox + px, py);
      }
      ctx.stroke();
      return `T=${p1} K · Masa=${p2} u · v_mp ∝ √(T/m)`;
    }

    case "F07": {
      drawAxes(ctx, cx, cy, w, h);
      // Light cones
      ctx.strokeStyle = "#D69A3F";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx - 100, cy + 100);
      ctx.lineTo(cx + 100, cy - 100);
      ctx.moveTo(cx + 100, cy + 100);
      ctx.lineTo(cx - 100, cy - 100);
      ctx.stroke();
      ctx.setLineDash([]);

      // Boosted axes
      ctx.strokeStyle = "#2DC5F4";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - p1 * 90, cy + 90);
      ctx.lineTo(cx + p1 * 90, cy - 90);
      ctx.moveTo(cx - 90, cy + p1 * 90);
      ctx.lineTo(cx + 90, cy - p1 * 90);
      ctx.stroke();

      const gamma = 1 / Math.sqrt(1 - p1 * p1);
      ctx.fillStyle = "#E05347";
      ctx.beginPath();
      ctx.arc(cx + p3 * 30, cy - p2 * 30, 5, 0, Math.PI * 2);
      ctx.fill();
      return `β=${p1.toFixed(2)}c · Factor Lorentz γ=${gamma.toFixed(3)}`;
    }

    case "F08": {
      const n = Math.round(p3);
      for (let i = 0; i <= n; i++) {
        ctx.strokeStyle = "rgba(18,56,80,0.35)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let j = 0; j <= 40; j++) {
          const x = 30 + (j / 40) * (w - 60);
          const y0 = 20 + (i / n) * (h - 40);
          const dist = Math.max(22, Math.hypot(x - cx, y0 - cy));
          const pull = (p1 * 380) / (dist * dist + 150);
          const y = y0 + (cy - y0) * pull;
          if (j === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.fillStyle = "#123850";
      ctx.beginPath();
      ctx.arc(cx, cy, 10 + p1 * 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#D69A3F";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(20, cy - p2);
      ctx.quadraticCurveTo(cx, cy - p2 + p1 * 18, w - 20, cy - p2 + p1 * 32);
      ctx.stroke();
      return `Deflexión gravitacional Δθ ∝ M/b = ${(p1 / p2).toFixed(3)}`;
    }

    case "F09": {
      const n = Math.round(p1);
      const boxW = Math.min(w - 80, p2 * 160);
      const x0 = cx - boxW / 2;
      const oy = h - 30;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x0, 25);
      ctx.lineTo(x0, oy);
      ctx.lineTo(x0 + boxW, oy);
      ctx.lineTo(x0 + boxW, 25);
      ctx.stroke();

      ctx.strokeStyle = "#2DC5F4";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const u = i / 120;
        const prob = Math.pow(Math.sin(n * Math.PI * u), 2);
        const px = x0 + u * boxW;
        const py = oy - prob * (h - 75);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      return `Estado n=${n} · Nodos internos=${n - 1} · Ancho L=${p2} nm`;
    }

    case "F10": {
      const ni = Math.round(p1);
      const nf = Math.min(ni - 1, Math.round(p2));
      const Z = Math.round(p3);
      for (let n = 1; n <= 6; n++) {
        const E = (-13.6 * Z * Z) / (n * n);
        const y = 30 + (1 - Math.abs(E) / (13.6 * Z * Z)) * (h - 60);
        ctx.strokeStyle = n === ni || n === nf ? "#E05347" : "#123850";
        ctx.lineWidth = n === ni || n === nf ? 2.5 : 1.5;
        ctx.beginPath();
        ctx.moveTo(70, y);
        ctx.lineTo(w - 70, y);
        ctx.stroke();
        ctx.fillStyle = "#123850";
        ctx.font = "bold 11px monospace";
        ctx.fillText(`n=${n} (${E.toFixed(1)} eV)`, 74, y - 4);
      }
      const dE = 13.6 * Z * Z * (1 / (nf * nf) - 1 / (ni * ni));
      return `Transición n=${ni}→${nf} (Z=${Z}) · Fotón ΔE=${dE.toFixed(2)} eV`;
    }

    case "F11": {
      const a = p1;
      const shear = p2;
      const rad = p3;
      for (let ix = -5; ix <= 5; ix++) {
        for (let iy = -3; iy <= 3; iy++) {
          const px = cx + (ix + shear * iy) * a;
          const py = cy + iy * a;
          if (px > 12 && px < w - 12 && py > 12 && py < h - 12) {
            ctx.fillStyle = (ix + iy) % 2 === 0 ? "#123850" : "#2DC5F4";
            ctx.beginPath();
            ctx.arc(px, py, rad, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      return `Red 2D · Constante a=${a} Å · Cizalla=${shear.toFixed(2)}`;
    }

    case "F12": {
      drawAxes(ctx, 45, h - 25, w, h);
      const ox = 45;
      const oy = h - 25;
      ctx.strokeStyle = "#1B9E5A";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const t = (i / 100) * p3;
        const N = p2 * Math.exp(-p1 * t);
        const px = ox + (i / 100) * (w - 70);
        const py = oy - (N / 1000) * (h - 50);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      const halfLife = Math.LN2 / p1;
      return `t₁/₂ = ln(2)/λ = ${halfLife.toFixed(2)} s · N₀=${p2}`;
    }

    case "F13": {
      const rL = (p2 / p1) * 32;
      ctx.strokeStyle = "#2DC5F4";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 240; i++) {
        const t = (i / 240) * Math.PI * 6;
        const px = 60 + p3 * t * 18 + rL * Math.cos(t);
        const py = cy + rL * Math.sin(t);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      return `Radio de Larmor r_L ∝ v/B = ${(p2 / p1).toFixed(2)} · Deriva E×B=${p3}`;
    }

    case "F14": {
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2.5;
      const spread = p3;
      // Incoming & outgoing fermions
      ctx.beginPath();
      ctx.moveTo(60, cy - spread);
      ctx.lineTo(cx - 50, cy);
      ctx.lineTo(60, cy + spread);
      ctx.moveTo(w - 60, cy - spread);
      ctx.lineTo(cx + 50, cy);
      ctx.lineTo(w - 60, cy + spread);
      ctx.stroke();

      // Wavy boson propagator
      ctx.strokeStyle = "#D69A3F";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = cx - 50; x <= cx + 50; x += 2) {
        const y = cy + 6 * Math.sin(((x - (cx - 50)) / 100) * Math.PI * 6);
        if (x === cx - 50) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      const amp = (p2 * p2) / (p1 * p1);
      return `Amplitud M ∝ α²/q² = ${amp.toFixed(4)} (q=${p1} GeV)`;
    }

    case "F15": {
      ctx.strokeStyle = "rgba(18,56,80,0.25)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 95, 0, Math.PI * 2);
      ctx.stroke();
      const tracks = Math.round(p3);
      for (let i = 0; i < tracks; i++) {
        const a = (i * Math.PI * 2) / tracks;
        const curv = (p1 / p2) * (i % 2 === 0 ? 1 : -1) * 35;
        ctx.strokeStyle = i % 2 === 0 ? "#E05347" : "#2DC5F4";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(
          cx + 50 * Math.cos(a) - curv * Math.sin(a),
          cy + 50 * Math.sin(a) + curv * Math.cos(a),
          cx + 95 * Math.cos(a),
          cy + 95 * Math.sin(a)
        );
        ctx.stroke();
      }
      return `${tracks} trazas · Curvatura B/p = ${(p1 / p2).toFixed(2)} T/(GeV/c)`;
    }

    case "F16": {
      const e = p1;
      const a = p2;
      const b = a * Math.sqrt(1 - e * e);
      const c = a * e;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Star at focus
      ctx.fillStyle = "#D69A3F";
      ctx.beginPath();
      ctx.arc(cx + c, cy, 8, 0, Math.PI * 2);
      ctx.fill();

      const th = (p3 * Math.PI) / 180;
      const r = (a * (1 - e * e)) / (1 + e * Math.cos(th));
      const px = cx + c + r * Math.cos(th);
      const py = cy - r * Math.sin(th);
      ctx.fillStyle = "#2DC5F4";
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
      return `e=${e.toFixed(2)} · r(θ)=${r.toFixed(1)} UA · Perihelio=${(a * (1 - e)).toFixed(1)} UA`;
    }

    case "F17": {
      drawAxes(ctx, cx, cy, w, h);
      const dt = p1;
      const steps = Math.round(p2);
      let x = 1;
      let y = 0;
      let vx = 0;
      let vy = p3;
      ctx.strokeStyle = "#1B9E5A";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < steps; i++) {
        const px = cx + x * 65;
        const py = cy - y * 65;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
        const r3 = Math.pow(x * x + y * y, 1.5) || 1;
        const ax = -x / r3;
        const ay = -y / r3;
        const nx = x + vx * dt + 0.5 * ax * dt * dt;
        const ny = y + vy * dt + 0.5 * ay * dt * dt;
        const nr3 = Math.pow(nx * nx + ny * ny, 1.5) || 1;
        vx += 0.5 * (ax - nx / nr3) * dt;
        vy += 0.5 * (ay - ny / nr3) * dt;
        x = nx;
        y = ny;
      }
      ctx.stroke();
      return `Verlet simpléctico · Δt=${dt} · ${steps} pasos`;
    }

    case "F18": {
      const R = p3;
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(18,56,80,0.28)";
      ctx.beginPath();
      ctx.ellipse(cx, cy, R, R * 0.3, 0, 0, Math.PI * 2);
      ctx.stroke();

      const th = (p1 * Math.PI) / 180;
      const ph = (p2 * Math.PI) / 180;
      const bx = R * Math.sin(th) * Math.cos(ph);
      const by = R * Math.sin(th) * Math.sin(ph) * 0.3;
      const bz = R * Math.cos(th);
      ctx.strokeStyle = "#E05347";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + bx, cy - bz + by);
      ctx.stroke();
      ctx.fillStyle = "#D69A3F";
      ctx.beginPath();
      ctx.arc(cx + bx, cy - bz + by, 5.5, 0, Math.PI * 2);
      ctx.fill();
      const p0 = Math.pow(Math.cos(th / 2), 2);
      return `P(|0⟩)=${(p0 * 100).toFixed(1)}% · P(|1⟩)=${((1 - p0) * 100).toFixed(1)}%`;
    }

    case "F19": {
      drawAxes(ctx, 35, h - 25, w, h);
      let x = p3;
      let y = 0.7;
      const dt = 0.05;
      const ox = 35;
      const oy = h - 25;
      ctx.strokeStyle = "#1B9E5A";
      ctx.lineWidth = 2;
      ctx.beginPath();
      const ys: number[] = [];
      for (let i = 0; i < 200; i++) {
        const px = ox + (i / 200) * (w - 60);
        const py = oy - Math.min(h - 45, x * 50);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
        ys.push(y);
        const dx = p1 * x - p2 * x * y;
        const dy = 0.6 * x * y - 0.8 * y;
        x = Math.max(0.02, x + dx * dt);
        y = Math.max(0.02, y + dy * dt);
      }
      ctx.stroke();
      ctx.strokeStyle = "#E05347";
      ctx.beginPath();
      ys.forEach((yv, i) => {
        const px = ox + (i / 200) * (w - 60);
        const py = oy - Math.min(h - 45, yv * 50);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      return `Presas (verde) vs Depredadores (rojo) · α=${p1}, β=${p2}`;
    }

    case "F20": {
      const rs = 22 + p1 * 12;
      ctx.fillStyle = "#123850";
      ctx.beginPath();
      ctx.arc(cx, cy, rs, 0, Math.PI * 2);
      ctx.fill();

      const modes = Math.round(p2);
      for (let i = 0; i < modes; i++) {
        const a = p3 + (i * Math.PI * 2) / modes;
        ctx.strokeStyle = "#D69A3F";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx + (rs + 4) * Math.cos(a), cy + (rs + 4) * Math.sin(a));
        ctx.lineTo(cx + (rs + 34) * Math.cos(a), cy + (rs + 34) * Math.sin(a));
        ctx.stroke();
      }
      return `Radio Schwarzschild r_s ∝ M=${p1} M☉ · T_H ∝ 1/M=${(1 / p1).toFixed(2)}`;
    }

    default: {
      drawAxes(ctx, cx, cy, w, h);
      ctx.strokeStyle = "#123850";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let px = 0; px < w; px += 2) {
        const x = (px - cx) / 50;
        const y = p1 * Math.sin(p2 * x + p3);
        const py = cy - y * 14;
        if (px === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      return `Simulador ${fieldId} · A=${p1} · ω=${p2} · φ=${p3}`;
    }
  }
}

export function FieldInteractiveLab({
  field,
  explorado = false,
  onMarcarExplorado,
}: {
  field: CurriculumField;
  explorado?: boolean;
  onMarcarExplorado?: () => void;
}) {
  const spec = useMemo(() => LAB_SPECS[field.id] ?? DEFAULT_SPEC, [field.id]);
  const [p1, setP1] = useState<number>(spec.p1.initial);
  const [p2, setP2] = useState<number>(spec.p2.initial);
  const [p3, setP3] = useState<number>(spec.p3.initial);
  const [readout, setReadout] = useState<string>("");
  const [audioActivo, setAudioActivo] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);

  useEffect(() => {
    setP1(spec.p1.initial);
    setP2(spec.p2.initial);
    setP3(spec.p3.initial);
  }, [spec]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const text = renderLabCanvas(ctx, field.id, p1, p2, p3, canvas.width, canvas.height);
    setReadout(text);
  }, [field.id, p1, p2, p3]);

  useEffect(() => {
    if (field.id !== "M02" || !audioActivo) return;
    if (osc1Ref.current && audioCtxRef.current) {
      osc1Ref.current.frequency.setValueAtTime(p2, audioCtxRef.current.currentTime);
    }
    if (osc2Ref.current && audioCtxRef.current) {
      osc2Ref.current.frequency.setValueAtTime(p2 * p3, audioCtxRef.current.currentTime);
    }
  }, [field.id, audioActivo, p2, p3]);

  useEffect(() => {
    return () => {
      try {
        osc1Ref.current?.stop();
        osc2Ref.current?.stop();
        audioCtxRef.current?.close();
      } catch {
        // Ignore WebAudio cleanup errors
      }
    };
  }, []);

  const toggleWebAudio = () => {
    if (audioActivo) {
      try {
        osc1Ref.current?.stop();
        osc2Ref.current?.stop();
        audioCtxRef.current?.close();
      } catch {
        // Ignore
      }
      osc1Ref.current = null;
      osc2Ref.current = null;
      audioCtxRef.current = null;
      setAudioActivo(false);
      return;
    }

    try {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtor();
      const gain = ctx.createGain();
      gain.gain.value = 0.08;
      gain.connect(ctx.destination);

      const osc1 = ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.value = p2;
      osc1.connect(gain);
      osc1.start();

      const osc2 = ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.value = p2 * p3;
      osc2.connect(gain);
      osc2.start();

      audioCtxRef.current = ctx;
      osc1Ref.current = osc1;
      osc2Ref.current = osc2;
      setAudioActivo(true);
    } catch {
      setAudioActivo(false);
    }
  };

  return (
    <section className="rounded-3xl border-[3px] border-[#123850] bg-[#FEFEFA] p-5 shadow-[6px_6px_0px_#123850]">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-dashed border-[#123850]/25 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#123850] bg-[#2DC5F4]/25 px-3 py-0.5 font-mono text-xs font-black text-[#123850]">
            <IconoDoodle nombre="herramienta" size={14} />
            {field.id} · {field.widgetInteractivo}
          </span>
          <h3 className="mt-2 text-lg font-black text-[#123850]">{spec.titulo}</h3>
          <p className="text-xs font-semibold text-[#355870]">{spec.subtitulo}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {field.id === "M02" && (
            <button
              type="button"
              onClick={toggleWebAudio}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#123850] px-3 py-1.5 text-xs font-black transition-transform active:translate-y-0.5 ${
                audioActivo
                  ? "bg-[#E05347] text-[#FEFEFA]"
                  : "bg-[#2DC5F4] text-[#123850]"
              }`}
            >
              <IconoDoodle nombre={audioActivo ? "sonido-on" : "sonido-off"} size={14} />
              {audioActivo ? "Detener armónico WebAudio" : "Escuchar armónico (WebAudio)"}
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              playToggle(true);
              onMarcarExplorado?.();
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#123850] px-3.5 py-1.5 text-xs font-black shadow-[3px_3px_0px_#123850] transition-transform active:translate-y-0.5 ${
              explorado
                ? "bg-[#1B9E5A] text-[#FEFEFA]"
                : "bg-[#D69A3F] text-[#123850]"
            }`}
          >
            <IconoDoodle nombre={explorado ? "check" : "estrella"} size={14} />
            {explorado ? "Laboratorio explorado ✓" : "Marcar laboratorio explorado"}
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="overflow-hidden rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] p-2">
          <canvas
            ref={canvasRef}
            width={440}
            height={250}
            className="h-auto w-full rounded-xl"
            aria-label={`Simulador interactivo de ${field.nombreEs}`}
          />
          <div className="mt-2 rounded-xl border border-[#123850]/20 bg-[#123850]/5 px-3 py-1.5 font-mono text-xs font-bold text-[#123850]">
            {readout}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] p-4">
          <div className="space-y-4">
            <p className="font-mono text-xs font-black uppercase tracking-wide text-[#355870]">
              Controles en vivo
            </p>

            {[
              { cfg: spec.p1, val: p1, set: setP1 },
              { cfg: spec.p2, val: p2, set: setP2 },
              { cfg: spec.p3, val: p3, set: setP3 },
            ].map((item, idx) => (
              <label key={idx} className="block space-y-1">
                <div className="flex items-center justify-between text-xs font-black text-[#123850]">
                  <span>{item.cfg.label}</span>
                  <span className="font-mono text-[#355870]">
                    {item.val} {item.cfg.unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={item.cfg.min}
                  max={item.cfg.max}
                  step={item.cfg.step}
                  value={item.val}
                  onChange={(e) => item.set(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-[#123850]"
                />
              </label>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setP1(spec.p1.initial);
              setP2(spec.p2.initial);
              setP3(spec.p3.initial);
            }}
            className="w-full cursor-pointer rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-xs font-black text-[#123850] hover:bg-[#D69A3F]/15"
          >
            Restablecer parámetros iniciales
          </button>
        </div>
      </div>
    </section>
  );
}
