<script setup>
import { onMounted, onUnmounted } from 'vue'
import LedCanvas from './components/LedCanvas.vue'
import TextInput from './components/TextInput.vue'
import ControlBar from './components/ControlBar.vue'
import MaskSelector from './components/MaskSelector.vue'
import { useBannerStore } from './stores/bannerStore'
import { storeToRefs } from 'pinia'

const store = useBannerStore()
const { isFullscreen } = storeToRefs(store)

// Alternar modo Display con Fullscreen API
const toggleDisplay = async () => {
  const goingToFullscreen = !store.isFullscreen
  store.toggleFullscreen()
  
  if (goingToFullscreen) {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen()
      }
    } catch (error) {
      console.log('Fullscreen API no disponible:', error)
    }
  } else {
    try {
      if (document.exitFullscreen) {
        await document.exitFullscreen()
      }
    } catch (error) {
      console.log('Error al salir de fullscreen:', error)
    }
  }
}

// Detectar cuando se sale de fullscreen con Escape
const onFullscreenChange = () => {
  if (!document.fullscreenElement && store.isFullscreen) {
    store.isFullscreen = false
  }
}

onMounted(() => {
  document.addEventListener('fullscreenchange', onFullscreenChange)
})

onUnmounted(() => {
  document.removeEventListener('fullscreenchange', onFullscreenChange)
})
</script>

<template>
  <div class="app-container" :class="{ fullscreen: isFullscreen }">
    <!-- Modo Editor -->
    <div v-if="!isFullscreen" class="editor-mode">
      <!-- Header moderno con gradiente y efecto glass -->
      <header class="app-header">
        <div class="header-content">
          <div class="header-brand">
            <div class="header-logo">
              <span class="logo-dot"></span>
              <span class="logo-dot"></span>
              <span class="logo-dot"></span>
            </div>
            <h1>LED Banner</h1>
          </div>
          <div class="header-badge">
            <span class="badge-dot"></span>
            <span class="badge-text">En Vivo</span>
          </div>
        </div>
      </header>

      <main class="editor-content">
        <TextInput />
        
        <!-- Marco del display LED -->
        <div class="led-frame-wrapper">
          <div class="led-frame">
            <div class="frame-corner tl"></div>
            <div class="frame-corner tr"></div>
            <div class="frame-corner bl"></div>
            <div class="frame-corner br"></div>
            <LedCanvas />
          </div>
          <div class="frame-label">DISPLAY</div>
        </div>

        <!-- Secciones de control colapsables -->
        <div class="controls-stack">
          <ControlBar />
          <MaskSelector />
        </div>
      </main>

      <!-- Botón Display flotante -->
      <button class="floating-display-btn" @click="toggleDisplay" title="Modo Display">
        <span class="floating-icon">🖥</span>
        <span class="floating-label">Display</span>
      </button>
    </div>

    <!-- Modo Display (Fullscreen) -->
    <div v-else class="display-mode" @click="store.toggleFullscreen()">
      <LedCanvas :fullscreen="true" />
      <div class="exit-hint">Toca en cualquier lado para salir</div>
    </div>
  </div>
</template>

<style scoped>
/* ============================================
   VARIABLES Y BASE
   ============================================ */
.app-container {
  min-height: 100vh;
  background: radial-gradient(ellipse at center, #0d0d0d 0%, #050505 100%);
  color: #ffffff;
  font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
  overflow-x: hidden;
}

.editor-mode {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  max-width: 900px;
  margin: 0 auto;
}

/* ============================================
   HEADER - Moderno con glassmorphism
   ============================================ */
.app-header {
  background: rgba(18, 18, 18, 0.95);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 51, 51, 0.1);
  padding: 0.75rem 1.5rem;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 900px;
  margin: 0 auto;
}

.header-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.header-logo {
  display: flex;
  gap: 3px;
  align-items: center;
}

.logo-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ff3333;
  box-shadow: 0 0 6px rgba(255, 51, 51, 0.8);
  animation: logoPulse 2s ease-in-out infinite;
}

.logo-dot:nth-child(2) {
  animation-delay: 0.3s;
}

.logo-dot:nth-child(3) {
  animation-delay: 0.6s;
}

@keyframes logoPulse {
  0%, 100% { opacity: 0.5; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.2); }
}

.header-brand h1 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.5px;
  background: linear-gradient(135deg, #ff3333 0%, #ff6666 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.header-badge {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  background: rgba(255, 51, 51, 0.1);
  border: 1px solid rgba(255, 51, 51, 0.2);
  padding: 0.3rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #ff6666;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #00ff44;
  animation: livePulse 1.5s ease-in-out infinite;
}

@keyframes livePulse {
  0%, 100% { opacity: 1; box-shadow: 0 0 4px #00ff44; }
  50% { opacity: 0.4; box-shadow: none; }
}

/* ============================================
   CONTENIDO EDITOR
   ============================================ */
.editor-content {
  flex: 1;
  padding: 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

/* ============================================
   MARCO DEL DISPLAY LED - con padding horizontal
   ============================================ */
.led-frame-wrapper {
  position: relative;
}

.led-frame {
  position: relative;
  background: #000000;
  border-radius: 6px;
  border: 2px solid #1a1a1a;
  padding: 2.5rem 2rem;  /* ← PADDING HORIZONTAL! */
  box-shadow: 
    0 0 0 1px rgba(255, 51, 51, 0.05),
    0 8px 32px rgba(0, 0, 0, 0.8),
    inset 0 0 60px rgba(0, 0, 0, 0.5);
  transition: border-color 0.3s ease;
}

.led-frame:hover {
  border-color: #2a2a2a;
}

/* Esquinas decorativas */
.frame-corner {
  position: absolute;
  width: 16px;
  height: 16px;
  border-color: #ff3333;
  border-style: solid;
  opacity: 0.6;
  transition: opacity 0.3s ease;
}

.led-frame:hover .frame-corner {
  opacity: 1;
}

.frame-corner.tl {
  top: 8px;
  left: 8px;
  border-width: 2px 0 0 2px;
  border-radius: 2px 0 0 0;
}

.frame-corner.tr {
  top: 8px;
  right: 8px;
  border-width: 2px 2px 0 0;
  border-radius: 0 2px 0 0;
}

.frame-corner.bl {
  bottom: 8px;
  left: 8px;
  border-width: 0 0 2px 2px;
  border-radius: 0 0 0 2px;
}

.frame-corner.br {
  bottom: 8px;
  right: 8px;
  border-width: 0 2px 2px 0;
  border-radius: 0 0 2px 0;
}

.frame-label {
  text-align: center;
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 3px;
  color: #333;
  margin-top: 6px;
  text-transform: uppercase;
}

/* ============================================
   CONTROLES STACK (accordion sections)
   ============================================ */
.controls-stack {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

/* ============================================
   BOTÓN DISPLAY FLOTANTE
   ============================================ */
.floating-display-btn {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 200;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 14px;
  background: linear-gradient(135deg, #ff3333 0%, #cc0000 100%);
  border: none;
  border-radius: 14px;
  color: #fff;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(255, 51, 51, 0.4);
  transition: all 0.25s ease;
  min-width: 56px;
}

.floating-display-btn:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 8px 30px rgba(255, 51, 51, 0.6);
}

.floating-display-btn:active {
  transform: scale(0.95);
}

.floating-icon {
  font-size: 1.3rem;
  line-height: 1;
}

.floating-label {
  font-size: 0.6rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  opacity: 0.9;
}

@media (max-width: 480px) {
  .floating-display-btn {
    bottom: 16px;
    right: 16px;
    padding: 10px 12px;
    min-width: 48px;
    border-radius: 12px;
  }

  .floating-icon {
    font-size: 1.1rem;
  }

  .floating-label {
    font-size: 0.55rem;
  }
}

/* ============================================
   MODO DISPLAY (Fullscreen)
   ============================================ */
.display-mode {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.exit-hint {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 10px 20px;
  border-radius: 24px;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 500;
  letter-spacing: 0.3px;
  transition: all 0.3s ease;
}

.display-mode:hover .exit-hint {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
}

/* ============================================
   RESPONSIVE
   ============================================ */
@media (max-width: 480px) {
  .editor-content {
    padding: 1rem;
  }
  
  .led-frame {
    padding: 1.5rem 1rem;
  }
  
  .header-badge .badge-text {
    display: none;
  }
  
  .header-brand h1 {
    font-size: 1rem;
  }
}
</style>
