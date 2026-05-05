<script setup>
import LedCanvas from './components/LedCanvas.vue'
import TextInput from './components/TextInput.vue'
import ControlBar from './components/ControlBar.vue'
import MaskSelector from './components/MaskSelector.vue'
import { useBannerStore } from './stores/bannerStore'
import { storeToRefs } from 'pinia'

const store = useBannerStore()
const { isFullscreen } = storeToRefs(store)
</script>

<template>
  <div class="app-container" :class="{ fullscreen: isFullscreen }">
    <!-- Modo Editor -->
    <div v-if="!isFullscreen" class="editor-mode">
      <header class="app-header">
        <h1>LED Banner PWA</h1>
      </header>

      <main class="editor-content">
        <TextInput />
        <LedCanvas />
        <MaskSelector />
      </main>

      <ControlBar />
    </div>

    <!-- Modo Display (Fullscreen) -->
    <div v-else class="display-mode" @click="store.toggleFullscreen()">
      <LedCanvas :fullscreen="true" />
      <div class="exit-hint">Toca para salir</div>
    </div>
  </div>
</template>

<style scoped>
.app-container {
  min-height: 100vh;
  background-color: #0a0a0a;
  color: #ffffff;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.editor-mode {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-header {
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  padding: 1rem;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

.app-header h1 {
  margin: 0;
  font-size: 1.5rem;
  color: #ff3333;
  text-shadow: 0 0 10px rgba(255, 51, 51, 0.5);
}

.editor-content {
  flex: 1;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.display-mode {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.exit-hint {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(255, 255, 255, 0.1);
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.875rem;
  opacity: 0.7;
}
</style>