# 📋 Bitácora del Proyecto - LED Banner PWA

## 🎯 Visión General
Aplicación web progresiva (PWA) con soporte nativo Android que funciona como un cartel LED digital interactivo.

**Stack Tecnológico:** Vue 3 + Vite + Canvas 2D + Capacitor + Pinia

---

## 📅 Registro de Actividades

### [2026-05-04] - Inicio del Proyecto

#### ✅ Actividades Realizadas:
1. **Lectura y análisis del documento de planificación** (`Planificacion_LED_Banner_PWA.pdf`)
   - Se revisó completamente la documentación técnica
   - Se identificaron los requerimientos principales
   - Se comprendió la arquitectura propuesta

2. **Creación de estructura de carpetas**
   ```
   /src
     /components      # Componentes Vue
     /engine          # Motor de renderizado
       /masks         # Máscaras de estilo
       /effects       # Efectos visuales
     /stores          # Store Pinia
     /composables     # Composables Vue
   /public            # Assets estáticos
   ```

3. **Creación de este archivo de bitácora** (`HISTORIAL.md`)
   - Sistema de registro de actividades
   - Historial de cambios y decisiones técnicas

#### 🎯 Objetivo del Día:
- [x] Analizar documentación
- [x] Crear estructura base
- [ ] Inicializar proyecto npm + Vite
- [ ] Configurar Vue 3 + Pinia
- [ ] Crear primer componente LedCanvas

#### 📝 Notas:
- El proyecto sigue las 4 fases planificadas en el PDF
- Se comenzará con el MVP (Fase 1) como está indicado
- La máscara inicial será "Classic Red"

---

### [2026-05-04] - Revisión de Progreso y Correcciones

#### ✅ Actividades Realizadas:
1. **Revisión completa del código existente** - Todos los archivos verificados y funcionales
2. **Verificación del servidor de desarrollo** - `npm run dev` ejecuta sin errores

#### 🐛 Corrección de Legibilidad del Cartel LED
Se identificaron y corrigieron 3 problemas críticos en `LedRenderer.js`:

1. **Muestreo insuficiente de píxeles** - Originalmente solo se sampleaba 1 píxel cada 8×8 (un punto cada 64 píxeles). Los trazos finos de letras caían entre puntos de muestra. Se cambió a revisar TODOS los píxeles dentro de cada bloque.
   
2. **Detección de color incorrecta** - Se usaba solo el canal alpha. Se cambió a detectar píxeles blancos (R>200, G>200, B>200) sobre fondo negro.

3. **Espaciado inconsistente entre LEDs** - El muestreo usaba `ledSize` como paso pero el dibujo usaba `ledSize + ledSpacing`, causando desalineación. Se unificó en `cellSize` tanto para muestreo como para renderizado.

4. **Resolución de grilla** - Se redujo `cellSize` de 8 → 6 → 4 px para una densidad de LEDs mucho mayor (4× más LEDs que el original). Con `ledRadius=1.5` y `fontSize=48`, ahora las letras se forman claramente.

| Parámetro | Original | Corregido |
|-----------|----------|-----------|
| cellSize | 8px | 4px |
| Muestreo | 1 píxel/bloque | Todos los píxeles/bloque |
| Detección | solo alpha | RGB > 200 |
| LEDs por carácter | ~10 | ~30+ |
| Scroll | de derecha a izquierda | de derecha a izquierda (con fade-in) |

#### 📊 Estado Actual del Proyecto:

| Fase | Estado | Progreso |
|------|--------|----------|
| Fase 1 - MVP Core | ✅ Completada | 100% |
| Fase 2 - Máscaras y Efectos | 🔄 Pendiente | 0% |
| Fase 3 - UX, Fullscreen y Orientación | 🔄 Pendiente | 0% |
| Fase 4 - PWA + Android | 🔄 Pendiente | 0% |

---

## 🔄 Próximas Actividades Planificadas

### Fase 1 - MVP Core (Semana 1-2) ✅ COMPLETADA
- [x] Setup del proyecto: Vue 3 + Vite + Pinia
- [x] Componente LedCanvas.vue con renderizado básico de texto a píxeles
- [x] Motor de LEDs circulares con scroll horizontal infinito
- [x] Máscara "Classic Red" como única opción initial
- [x] Input de texto funcional y loop de animación estable a 60 FPS

### Fase 2 - Máscaras y Efectos (Semana 3-4)
- [ ] Arquitectura modular de máscaras (Neon Green, Cool Blue, Warm Amber, RGB Rainbow)
- [ ] Módulo de efectos visuales
- [ ] Componente MaskSelector.vue actualizado con todas las máscaras
- [ ] Persistencia en localStorage via Pinia

### Fase 3 - UX, Fullscreen y Orientación (Semana 5)
- [ ] Fullscreen API y modo Display
- [ ] Screen Orientation API + fallback CSS
- [ ] Control de velocidad de scroll
- [ ] Tap-to-exit del modo Display
- [ ] UI pulida con transiciones suaves

### Fase 4 - PWA + Android (Semana 6)
- [ ] Configuración de vite-plugin-pwa
- [ ] Testing de instalación PWA
- [ ] Integración de Capacitor
- [ ] Plugin @capacitor/keep-awake

---

## 🛠️ Decisiones Técnicas Importantes

1. **Motor de renderizado en dos fases:**
   - Canvas oculto para extraer píxeles del texto
   - Canvas principal para renderizar LEDs con efectos

2. **Máscaras como objetos modulares:**
   - Cada máscara exporta `drawLed()` y `drawBackground()`
   - Paleta de colores configurable por máscara
   - Fácil extensión para nuevas máscaras

3. **Persistencia con Pinia + localStorage:**
   - Estado del banner se guarda automáticamente
   - Texto, máscara activa y velocidad se persisten

---

## 🐛 Issues y Soluciones

| Issue | Solución |
|-------|----------|
| Texto no legible - solo puntos rojos | Muestreo completo de bloques + detección RGB en lugar de solo alpha |
| Texto no se veía completo | Reducción de cellSize de 8px a 4px para mayor densidad de LEDs |
| Espaciado inconsistente de LEDs | Unificar cellSize para muestreo y renderizado |

---

## 📊 Estado del Proyecto

- **Progreso General:** 25%
- **Fase Actual:** Fase 1 Completada ✅ - Iniciando Fase 2
- **Última Actualización:** 2026-05-04