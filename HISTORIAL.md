# 📋 Bitácora del Proyecto - LED Banner PWA

## 🎯 Visión General
Aplicación web progresiva (PWA) con soporte nativo Android como cartel LED digital interactivo.

**Stack Tecnológico:** Vue 3 + Vite + Canvas 2D + Pinia (+ Capacitor en Fase 4)

---

## 📅 Registro de Actividades

### [2026-05-04] - Inicio del Proyecto + MVP Core

#### ✅ Fase 1 - MVP Core — Completada (100%)
- Setup Vue 3 + Vite + Pinia
- Componente LedCanvas con renderizado Canvas 2D
- Motor de renderizado LedRenderer.js con scroll horizontal infinito a 60 FPS
- Máscara "Classic Red" con glow y gradiente 3D
- Input de texto con contador de caracteres (max 100)
- Selector de máscaras (1 disponible)
- Persistencia en localStorage via Pinia
- Configuración PWA (vite-plugin-pwa)

#### 🐛 Correcciones de Legibilidad
- Muestreo completo de bloques (antes solo 1 píxel cada 8×8)
- Detección RGB de blanco sobre negro (antes solo canal alpha)
- cellSize reducido de 8px → 4px (4× más resolución)
- Espaciado unificado entre muestreo y renderizado
- Scroll de derecha a izquierda con efecto fade-in

---

### [2026-05-04] - Mejoras de UI/UX + Parametrización

#### ✅ Cambios Realizados:

1. **Diseño visual moderno** en `App.vue`:
   - Fondo con radial gradient oscuro
   - Header con efecto glassmorphism (blur)
   - Logo animado con 3 LEDs pulsantes
   - Título con gradiente de texto
   - Badge "En Vivo" con punto verde intermitente
   - Ancho máximo de 900px centrado

2. **Marco del Display LED** con padding horizontal:
   - `padding: 2.5rem 2rem` para separación del texto
   - Esquinas decorativas rojas en cada vértice
   - Sombra interior/exterior para profundidad
   - Etiqueta "DISPLAY" debajo del marco

3. **Secciones colapsables (accordion)** - 3 secciones:
   - **Reproducción** (Play/Pause)
   - **Parametrización** (Tamaño letra, Velocidad, Resolución LED)
   - **Estilos de Máscara** (selector de máscaras)

4. **Botón Display flotante**:
   - Botón rojo con gradiente en esquina inferior derecha
   - Fijo, visible solo en modo editor
   - Efecto hover con elevación y glow

5. **Parametrización de letra** (nuevo):
   - **Tamaño de fuente**: slider 20px - 72px (step 2)
   - **Velocidad**: slider 0.5x - 4x (step 0.5)
   - **Resolución LED**: slider 3-6 (Alta → Baja)
   - Preview visual de configuración actual
   - Persistencia en localStorage

6. **Arquitectura reactiva**:
   - `bannerStore.js`: nuevos estados `fontSize` y `ledSize` con persistencia
   - `LedRenderer.js`: acepta `cellSize` y `fontSize` como opciones dinámicas
   - `LedCanvas.vue`: watchers que reconstruyen el renderer al cambiar parámetros
   - El display se actualiza en tiempo real al mover los sliders

7. **Modo Display mejorado**:
   - Hint de salida con glassmorphism

---

## 📊 Estado del Proyecto

| Fase | Estado | Progreso |
|------|--------|----------|
| **Fase 1 - MVP Core** | ✅ **Completada** | **100%** |
| Fase 2 - Máscaras y Efectos | ⏳ Pendiente | 0% |
| Fase 3 - UX, Fullscreen y Orientación | ⏳ Pendiente | 0% |
| Fase 4 - PWA + Android | ⏳ Pendiente | 0% |

**Progreso General:** ~30%

---

## 🔄 Próximas Actividades

### Fase 2 - Máscaras y Efectos
- [ ] Neon Green - verde neón cyberpunk
- [ ] Cool Blue - azul hielo moderno
- [ ] Warm Amber - ámbar vintage
- [ ] RGB Rainbow - arcoíris dinámico
- [ ] Módulo de efectos visuales

### Fase 3 - UX, Fullscreen y Orientación
- [ ] Screen Orientation API
- [ ] Transiciones animadas

### Fase 4 - PWA + Android
- [ ] Testing de instalación PWA
- [ ] Integración de Capacitor + keep-awake

---

## 🛠️ Decisiones Técnicas

| Decisión | Detalle |
|----------|---------|
| Motor 2 fases | Canvas oculto (bitmap) + Canvas principal (LEDs) |
| Máscaras modulares | Cada máscara exporta drawLed() + drawBackground() |
| Persistencia | Pinia + localStorage (texto, máscara, velocidad, fontSize, ledSize) |
| Renderizado reactivo | Los sliders actualizan el store → watchers reconstruyen el renderer |
| UI Colapsable | 3 secciones accordion para no saturar la interfaz |

---

## 🐛 Issues Registrados

| Issue | Solución |
|-------|----------|
| Texto no legible (puntos dispersos) | Muestreo completo + detección RGB + cellSize 4px |
| Display sin padding horizontal | Marco LED con `padding: 2.5rem 2rem` |
| UI básica | Rediseño completo glassmorphism + animaciones |
| Sin control de tamaño/velocidad | Sliders de parametrización con preview y persistencia |

---

## 📅 Última Actualización
**Fecha:** 2026-05-04 — **Progreso:** 30% — **Fase Actual:** 1 (Completada)
