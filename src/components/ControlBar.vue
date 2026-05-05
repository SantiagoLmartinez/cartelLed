<script setup>
import { useBannerStore } from '../stores/bannerStore'
import { ref } from 'vue'

const store = useBannerStore()

const togglePlay = () => {
  store.togglePlay()
}

const showConfig = ref(false)
</script>

<template>
  <!-- Sección de configuración colapsable -->
  <div class="config-section">
    <button class="config-toggle" @click="showConfig = !showConfig">
      <span class="toggle-icon">{{ showConfig ? '▼' : '▶' }}</span>
      <span class="toggle-text">Configuración</span>
      <span class="toggle-badge">{{ store.speedMultiplier }}x</span>
    </button>

    <div v-if="showConfig" class="config-body">
      <!-- Play / Pause -->
      <div class="config-row">
        <span class="config-label">Reproducción</span>
        <button 
          class="play-btn"
          :class="{ playing: store.isPlaying }"
          @click="togglePlay"
        >
          <span class="play-icon">{{ store.isPlaying ? '⏸' : '▶' }}</span>
          {{ store.isPlaying ? 'Pausar' : 'Play' }}
        </button>
      </div>

      <!-- Velocidad -->
      <div class="config-row">
        <span class="config-label">Velocidad</span>
        <div class="speed-control">
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.5"
            :value="store.speedMultiplier"
            @input="store.setSpeedMultiplier(parseFloat($event.target.value))"
            class="speed-slider"
          >
          <span class="speed-value">{{ store.speedMultiplier }}x</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.config-section {
  background: rgba(18, 18, 18, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.config-toggle {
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

.config-toggle:hover {
  background: rgba(255, 255, 255, 0.03);
  color: #ffffff;
}

.toggle-icon {
  font-size: 0.6rem;
  color: #666;
  transition: transform 0.2s ease;
}

.toggle-text {
  flex: 1;
  text-align: left;
}

.toggle-badge {
  font-size: 0.7rem;
  background: rgba(255, 51, 51, 0.15);
  color: #ff6666;
  padding: 0.15rem 0.5rem;
  border-radius: 10px;
  font-weight: 700;
}

.config-body {
  padding: 0 1rem 0.75rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  padding-top: 0.75rem;
}

.config-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.config-label {
  font-size: 0.8rem;
  color: #888;
  font-weight: 500;
  min-width: 90px;
}

.play-btn {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.8rem;
  font-size: 0.8rem;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  color: #ccc;
  cursor: pointer;
  transition: all 0.2s ease;
}

.play-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.play-btn.playing {
  background: rgba(255, 51, 51, 0.15);
  border-color: rgba(255, 51, 51, 0.3);
  color: #ff6666;
}

.play-icon {
  font-size: 0.8rem;
}

.speed-control {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.speed-slider {
  width: 100px;
  height: 4px;
  -webkit-appearance: none;
  appearance: none;
  background: #333;
  border-radius: 2px;
  outline: none;
}

.speed-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 14px;
  height: 14px;
  background: #ff3333;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s ease;
}

.speed-slider::-webkit-slider-thumb:hover {
  transform: scale(1.2);
  box-shadow: 0 0 8px rgba(255, 51, 51, 0.5);
}

.speed-slider::-moz-range-thumb {
  width: 14px;
  height: 14px;
  background: #ff3333;
  border-radius: 50%;
  cursor: pointer;
  border: none;
}

.speed-value {
  font-size: 0.8rem;
  font-weight: 700;
  color: #ff3333;
  min-width: 28px;
  text-align: center;
}
</style>
