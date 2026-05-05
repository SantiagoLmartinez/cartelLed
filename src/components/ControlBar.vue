<script setup>
import { useBannerStore } from '../stores/bannerStore'

const store = useBannerStore()

const togglePlay = () => {
  store.togglePlay()
}

const toggleFullscreen = async () => {
  store.toggleFullscreen()
  
  // Intentar fullscreen API
  if (store.isFullscreen) {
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
</script>

<template>
  <div class="control-bar">
    <div class="controls-left">
      <!-- Botón Play/Pause -->
      <button 
        class="control-btn"
        :class="{ active: store.isPlaying }"
        @click="togglePlay"
        :title="store.isPlaying ? 'Pausar' : 'Reproducir'"
      >
        <span class="btn-icon">
          {{ store.isPlaying ? '⏸️' : '▶️' }}
        </span>
        <span class="btn-label">
          {{ store.isPlaying ? 'Pausar' : 'Play' }}
        </span>
      </button>
    </div>
    
    <div class="controls-center">
      <!-- Control de velocidad -->
      <div class="speed-control">
        <label class="speed-label">Velocidad:</label>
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
    
    <div class="controls-right">
      <!-- Botón Fullscreen -->
      <button 
        class="control-btn primary"
        :class="{ active: store.isFullscreen }"
        @click="toggleFullscreen"
        :title="store.isFullscreen ? 'Salir de Pantalla Completa' : 'Pantalla Completa'"
      >
        <span class="btn-icon">
          {{ store.isFullscreen ? '📐' : '🖥️' }}
        </span>
        <span class="btn-label">
          {{ store.isFullscreen ? 'Salir' : 'Display' }}
        </span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.control-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  gap: 1rem;
}

.controls-left,
.controls-center,
.controls-right {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.controls-left {
  flex: 1;
}

.controls-center {
  flex: 2;
  justify-content: center;
}

.controls-right {
  flex: 1;
  justify-content: flex-end;
}

.control-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1rem;
  font-size: 0.875rem;
  font-weight: 600;
  background-color: #2a2a2a;
  color: #cccccc;
  border: 2px solid #444444;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.control-btn:hover {
  background-color: #3a3a3a;
  border-color: #666666;
  transform: translateY(-1px);
}

.control-btn:active {
  transform: translateY(0);
}

.control-btn.active {
  background-color: #ff3333;
  border-color: #ff3333;
  color: #ffffff;
}

.control-btn.primary {
  background: linear-gradient(135deg, #ff3333 0%, #cc0000 100%);
  border-color: #ff3333;
  color: #ffffff;
}

.control-btn.primary:hover {
  background: linear-gradient(135deg, #ff4444 0%, #dd1111 100%);
  box-shadow: 0 4px 12px rgba(255, 51, 51, 0.4);
}

.control-btn.primary.active {
  background: linear-gradient(135deg, #cc0000 0%, #990000 100%);
}

.btn-icon {
  font-size: 1rem;
}

.btn-label {
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.speed-control {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background-color: #1a1a1a;
  padding: 0.5rem 1rem;
  border-radius: 6px;
}

.speed-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #999999;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.speed-slider {
  width: 120px;
  height: 4px;
  -webkit-appearance: none;
  appearance: none;
  background: #444444;
  border-radius: 2px;
  outline: none;
}

.speed-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  background: #ff3333;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s ease;
}

.speed-slider::-webkit-slider-thumb:hover {
  transform: scale(1.2);
  box-shadow: 0 0 10px rgba(255, 51, 51, 0.5);
}

.speed-slider::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: #ff3333;
  border-radius: 50%;
  cursor: pointer;
  border: none;
}

.speed-value {
  font-size: 0.875rem;
  font-weight: 700;
  color: #ff3333;
  min-width: 30px;
  text-align: center;
}

@media (max-width: 768px) {
  .control-bar {
    flex-wrap: wrap;
    gap: 0.75rem;
  }
  
  .controls-left,
  .controls-center,
  .controls-right {
    flex: 1 1 100%;
    justify-content: center;
  }
  
  .btn-label {
    display: none;
  }
  
  .control-btn {
    padding: 0.75rem;
  }
}
</style>