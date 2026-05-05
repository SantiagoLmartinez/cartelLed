<script setup>
import { useBannerStore } from '../stores/bannerStore'

const store = useBannerStore()

const selectMask = (maskId) => {
  store.setActiveMask(maskId)
  store.saveToStorage()
}

// Función para obtener un color representativo de la máscara
const getMaskColor = (maskId) => {
  const colors = {
    'classic-red': '#ff0000'
    // Se agregarán más colores cuando se implementen más máscaras en Fase 2
  }
  return colors[maskId] || '#ff0000'
}

// Función para obtener un gradiente de fondo
const getMaskGradient = (maskId) => {
  const gradients = {
    'classic-red': 'linear-gradient(135deg, #330000 0%, #660000 100%)'
  }
  return gradients[maskId] || 'linear-gradient(135deg, #333333 0%, #666666 100%)'
}
</script>

<template>
  <div class="mask-selector">
    <div class="selector-header">
      <span class="header-icon">🎨</span>
      <h3 class="header-title">Estilos de Máscara</h3>
      <span class="mask-count">({{ store.masks.length }} disponible{{ store.masks.length !== 1 ? 's' : '' }})</span>
    </div>
    
    <div class="masks-grid">
      <div
        v-for="mask in store.masks"
        :key="mask.id"
        class="mask-card"
        :class="{ active: store.activeMaskId === mask.id }"
        @click="selectMask(mask.id)"
      >
        <div 
          class="mask-preview"
          :style="{ 
            background: getMaskGradient(mask.id),
            boxShadow: store.activeMaskId === mask.id ? `0 0 20px ${getMaskColor(mask.id)}` : 'none'
          }"
        >
          <!-- Simulación de LEDs en el preview -->
          <div class="preview-leds">
            <div 
              v-for="i in 9" 
              :key="i"
              class="preview-led"
              :style="{ 
                backgroundColor: getMaskColor(mask.id),
                opacity: 0.3 + (i % 3) * 0.3,
                animationDelay: `${i * 0.1}s`
              }"
            ></div>
          </div>
        </div>
        
        <div class="mask-info">
          <h4 class="mask-name">{{ mask.name }}</h4>
          <p class="mask-description">{{ mask.description }}</p>
        </div>
        
        <div 
          class="mask-indicator"
          :style="{ backgroundColor: getMaskColor(mask.id) }"
        >
          {{ store.activeMaskId === mask.id ? '✓' : '' }}
        </div>
      </div>
      
      <!-- Tarjeta de "Próximamente" para futuras máscaras -->
      <div class="mask-card coming-soon">
        <div class="mask-preview">
          <div class="coming-soon-text">
            <span>🔜</span>
            <small>Próximamente</small>
          </div>
        </div>
        <div class="mask-info">
          <h4 class="mask-name">Más Estilos</h4>
          <p class="mask-description">En la Fase 2</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mask-selector {
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.selector-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.header-icon {
  font-size: 1.25rem;
}

.header-title {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: #cccccc;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.mask-count {
  margin-left: auto;
  font-size: 0.75rem;
  color: #666666;
}

.masks-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 0.75rem;
}

.mask-card {
  position: relative;
  background-color: #2a2a2a;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.mask-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
  border-color: #555555;
}

.mask-card.active {
  border-color: #ff3333;
  box-shadow: 0 0 20px rgba(255, 51, 51, 0.3);
}

.mask-card.coming-soon {
  opacity: 0.6;
  cursor: not-allowed;
}

.mask-preview {
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.preview-leds {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  padding: 10px;
}

.preview-led {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

.coming-soon-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  color: #666666;
  font-size: 0.75rem;
}

.mask-info {
  padding: 0.75rem;
}

.mask-name {
  margin: 0 0 0.25rem 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: #ffffff;
}

.mask-description {
  margin: 0;
  font-size: 0.75rem;
  color: #999999;
  line-height: 1.3;
}

.mask-indicator {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: #333333;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  color: #ffffff;
  font-weight: bold;
  transition: all 0.2s ease;
}

.mask-card.active .mask-indicator {
  background-color: #ff3333;
  transform: scale(1.1);
}

@media (max-width: 480px) {
  .masks-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 768px) {
  .masks-grid {
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  }
}
</style>