<script setup>
import { useBannerStore } from '../stores/bannerStore'
import { ref } from 'vue'

const store = useBannerStore()

const togglePlay = () => {
  store.togglePlay()
}

const showConfig = ref(false)
const showParams = ref(false)

// Etiqueta descriptiva para ledSize
const ledSizeLabel = (size) => {
  const labels = { 3: 'Fina', 4: 'Normal', 5: 'Media', 6: 'Gruesa' }
  return labels[size] || 'Normal'
}
</script>

<template>
  <!-- Sección CONFIGURACIÓN (colapsable) -->
  <div class="accordion-section">
    <button class="accordion-toggle" @click="showConfig = !showConfig">
      <span class="toggle-icon">{{ showConfig ? '▼' : '▶' }}</span>
      <span class="toggle-text">Reproducción</span>
      <span class="toggle-badge" :class="{ playing: store.isPlaying }">
        {{ store.isPlaying ? '▶' : '⏸' }}
      </span>
    </button>

    <div v-if="showConfig" class="accordion-body">
      <div class="param-row">
        <button 
          class="play-btn"
          :class="{ playing: store.isPlaying }"
          @click="togglePlay"
        >
          <span class="play-icon">{{ store.isPlaying ? '⏸' : '▶' }}</span>
          {{ store.isPlaying ? 'Pausar' : 'Iniciar' }}
        </button>
      </div>
    </div>
  </div>

  <!-- Sección PARAMETRIZACIÓN (colapsable) -->
  <div class="accordion-section">
    <button class="accordion-toggle" @click="showParams = !showParams">
      <span class="toggle-icon">{{ showParams ? '▼' : '▶' }}</span>
      <span class="toggle-text">Parametrización</span>
      <span class="toggle-badge">{{ store.fontSize }}px</span>
    </button>

    <div v-if="showParams" class="accordion-body">
      <!-- Tamaño de letra -->
      <div class="param-row">
        <div class="param-info">
          <span class="param-label">Tamaño de letra</span>
          <span class="param-value">{{ store.fontSize }}px</span>
        </div>
        <input
          type="range"
          min="20"
          max="72"
          step="2"
          :value="store.fontSize"
          @input="store.setFontSize(parseInt($event.target.value))"
          class="param-slider"
        >
      </div>

      <!-- Velocidad de movimiento -->
      <div class="param-row">
        <div class="param-info">
          <span class="param-label">Velocidad</span>
          <span class="param-value">{{ store.speedMultiplier }}x</span>
        </div>
        <input
          type="range"
          min="0.5"
          max="4"
          step="0.5"
          :value="store.speedMultiplier"
          @input="store.setSpeedMultiplier(parseFloat($event.target.value))"
          class="param-slider"
        >
      </div>

      <!-- Resolución de LEDs -->
      <div class="param-row">
        <div class="param-info">
          <span class="param-label">Resolución LED</span>
          <span class="param-value">{{ ledSizeLabel(store.ledSize) }}</span>
        </div>
        <input
          type="range"
          min="3"
          max="6"
          step="1"
          :value="store.ledSize"
          @input="store.setLedSize(parseInt($event.target.value))"
          class="param-slider"
        >
        <div class="param-hints">
          <span>Alta</span>
          <span>Baja</span>
        </div>
      </div>

      <!-- Preview rápido de valores -->
      <div class="param-preview">
        <span class="preview-dot" :style="{ width: store.ledSize + 'px', height: store.ledSize + 'px' }"></span>
        <span class="preview-text">{{ store.text || 'Preview' }}</span>
        <span class="preview-px">{{ store.fontSize }}px</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.accordion-section {
  background: rgba(18, 18, 18, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.accordion-toggle {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.75rem 1rem;
  background: transparent;
  border: none;
  color: #cccccc;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.accordion-toggle:hover {
  background: rgba(255, 255, 255, 0.03);
  color: #ffffff;
}

.toggle-icon {
  font-size: 0.6rem;
  color: #666;
}

.toggle-text {
  flex: 1;
  text-align: left;
}

.toggle-badge {
  font-size: 0.7rem;
  background: rgba(255, 255, 255, 0.06);
  color: #888;
  padding: 0.15rem 0.5rem;
  border-radius: 10px;
  font-weight: 700;
}

.toggle-badge.playing {
  background: rgba(0, 255, 68, 0.12);
  color: #00ff44;
}

.accordion-body {
  padding: 0.75rem 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.param-row {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.param-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.param-label {
  font-size: 0.78rem;
  color: #888;
  font-weight: 500;
}

.param-value {
  font-size: 0.78rem;
  font-weight: 700;
  color: #ff6666;
  min-width: 32px;
  text-align: right;
}

.param-slider {
  width: 100%;
  height: 4px;
  -webkit-appearance: none;
  appearance: none;
  background: #333;
  border-radius: 2px;
  outline: none;
  margin: 2px 0;
}

.param-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  background: #ff3333;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 0 6px rgba(255, 51, 51, 0.4);
}

.param-slider::-webkit-slider-thumb:hover {
  transform: scale(1.2);
  box-shadow: 0 0 12px rgba(255, 51, 51, 0.6);
}

.param-slider::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: #ff3333;
  border-radius: 50%;
  cursor: pointer;
  border: none;
}

.param-hints {
  display: flex;
  justify-content: space-between;
  font-size: 0.6rem;
  color: #555;
  margin-top: -2px;
}

/* Botón Play */
.play-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  width: 100%;
  padding: 0.5rem;
  font-size: 0.8rem;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: #ccc;
  cursor: pointer;
  transition: all 0.2s ease;
}

.play-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.play-btn.playing {
  background: rgba(255, 51, 51, 0.12);
  border-color: rgba(255, 51, 51, 0.25);
  color: #ff6666;
}

.play-icon {
  font-size: 0.9rem;
}

/* Preview */
.param-preview {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.6rem;
  background: rgba(0, 0, 0, 0.4);
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  margin-top: 0.25rem;
}

.preview-dot {
  border-radius: 50%;
  background: #ff3333;
  box-shadow: 0 0 6px rgba(255, 51, 51, 0.6);
  flex-shrink: 0;
}

.preview-text {
  flex: 1;
  font-size: 0.7rem;
  color: #666;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview-px {
  font-size: 0.65rem;
  color: #555;
  font-weight: 600;
}
</style>