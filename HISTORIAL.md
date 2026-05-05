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
- Selector de máscaras
- Persistencia en localStorage via Pinia
- Configuración PWA (vite-plugin-pwa)
- Respaldo con git en GitHub

#### 🐛 Correcciones de Legibilidad
- Muestreo completo de bloques (antes solo 1 píxel cada 8×8)
- Detección RGB de blanco sobre negro (antes solo canal alpha)
- cellSize reducido de 8px → 4px (4× más resolución)
- Scroll derecha→izquierda con fade-in

---

### [2026-05-04] - Mejoras de UI/UX + Parametrización
- Rediseño visual (glassmorphism, marco LED con esquinas decorativas)
- Secciones colapsables (Parametrización + Máscaras)
- Botones flotantes Play/Pause + Display
- Sliders de parametrización (tamaño letra, velocidad, resolución LED)
- Fullscreen API con detector de Escape
- Header eliminado, reset CSS global

---

### [2026-05-05] - Fase 2: Máscaras y Efectos ✅

#### ✅ 5 Máscaras implementadas:

| Máscara | Color | Efecto especial | Descripción |
|---------|-------|-----------------|-------------|
| **Classic Red** | 🔴 Rojo | Glow pulsante | LED clásico rojo 80s/90s |
| **Neon Green** | 🟢 Verde | Flicker digital aleatorio | Estilo Matrix/cyberpunk |
| **Cool Blue** | 🔵 Azul | Pulso suave frío | Azul hielo moderno |
| **Warm Amber** | 🟠 Ámbar | Parpadeo vintage | Display alfanumérico retro |
| **RGB Rainbow** | 🌈 Multicolor | Ciclo arcoíris HSL | Cada LED cambia de color |

#### Arquitectura de máscaras:
- Cada máscara en su propio archivo en `/src/engine/masks/`
- Módulos exportables con `drawLed()` y `drawBackground()`
- Mapa de máscaras cargado dinámicamente en LedCanvas.vue
- Selector actualizado con colores y gradientes propios
- Persistencia del `activeMaskId` en localStorage

---

## 📊 Estado del Proyecto

| Fase | Estado | Progreso |
|------|--------|----------|
| **Fase 1 - MVP Core** | ✅ **Completada** | **100%** |
| **Fase 2 - Máscaras y Efectos** | ✅ **Completada** | **100%** |
| Fase 3 - UX, Fullscreen y Orientación | ⏳ Pendiente | 0% |
| Fase 4 - PWA + Android | ⏳ Pendiente | 0% |

**Progreso General:** ~50%

---

## 📁 Estructura del Proyecto

```
/src
  /components
    App.vue           # Layout principal (Editor + Display)
    LedCanvas.vue     # Canvas con renderizado LED
    TextInput.vue     # Input de texto (max 100 chars)
    ControlBar.vue    # Sección "Parametrización" colapsable
    MaskSelector.vue  # Sección "Estilos de Máscara" colapsable
  /engine
    LedRenderer.js    # Motor de renderizado Canvas 2D
    /masks
      classicRed.js   # 🔴 Classic Red
      neonGreen.js    # 🟢 Neon Green
      coolBlue.js     # 🔵 Cool Blue
      warmAmber.js    # 🟠 Warm Amber
      rgbRainbow.js   # 🌈 RGB Rainbow
    /effects          # (vacío - pendiente)
  /stores
    bannerStore.js    # Pinia store con persistencia localStorage
  /composables        # (vacío)
```

---

## 🔄 Próximas Actividades

### Fase 3 - UX, Fullscreen y Orientación
- [ ] Screen Orientation API (bloqueo landscape en Display)
- [ ] Transiciones animadas entre modos
- [ ] Mejora de experiencia mobile

### Fase 4 - PWA + Android
- [ ] Testing de instalación PWA
- [ ] Integración de Capacitor + keep-awake

---

## 🛠️ Decisiones Técnicas

| Decisión | Detalle |
|----------|---------|
| Motor 2 fases | Canvas oculto (bitmap) + Canvas principal (LEDs) |
| Máscaras modulares | drawLed() + drawBackground() exportables por archivo |
| Resolución LED | cellSize=4px para equilibrio calidad/rendimiento |
| UI Colapsable | Accordion para no saturar la interfaz |
| Botones flotantes | FABs en esquina inferior derecha (Play + Display) |

---

## 🐛 Issues Registrados

| Issue | Solución | Fecha |
|-------|----------|-------|
| Texto no legible | Muestreo completo + detección RGB + cellSize 4px | 04/05 |
| Config se pierde al cambiar modo | Watchers + initRenderer con valores del store | 04/05 |
| Margen blanco en body | Reset CSS global | 04/05 |
| Faltaban máscaras | Creadas 4 nuevas (Neon Green, Cool Blue, Warm Amber, RGB Rainbow) | 05/05 |

---

## 📅 Última Actualización
**Fecha:** 2026-05-05 — **Progreso:** 50% — **Fase Actual:** 2 (Completada) ✅

### Resumen del día:
- ✅ Fase 2 completada: 5 máscaras funcionales
- ✅ Cada máscara con su propio efecto visual
- ✅ Selector de máscaras actualizado
- ✅ Persistencia de máscara activa
- ⏳ Fase 3 lista para comenzar