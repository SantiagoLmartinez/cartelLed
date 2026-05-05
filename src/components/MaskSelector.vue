<script setup>
import { ref } from 'vue'
import { useBannerStore } from '../stores/bannerStore'

const store = useBannerStore()
const showMasks = ref(false)

const selectMask = (maskId) => {
  store.setActiveMask(maskId)
  store.saveToStorage()
}

const getMaskColor = (maskId) => {
  const colors = {
    'classic-red': '#ff0000',
    'neon-green': '#00ff41',
    'cool-blue': '#0088ff',
    'warm-amber': '#ff8800',
    'rgb-rainbow': '#ff00ff'
  }
  return colors[maskId] || '#ff0000'
}

const getMaskGradient = (maskId) => {
  const gradients = {
    'classic-red': 'linear-gradient(135deg, #330000 0%, #660000 100%)',
    'neon-green': 'linear-gradient(135deg, #003300 0%, #006600 100%)',
    'cool-blue': 'linear-gradient(135deg, #001133 0%, #002266 100%)',
    'warm-amber': 'linear-gradient(135deg, #331500 0%, #663300 100%)',
    'rgb-rainbow': 'linear-gradient(135deg, #330033 0%, #660066 100%)'
  }
  return gradients[maskId] || 'linear-gradient(135deg, #333333 0%, #666666 100%)'
}
</script>

<template>
  <div class="mask-selector">
    <button class="mask-toggle" @click="showMasks = !showMasks">
      <span class="toggle-icon">{{ showMasks ? '▼' : '▶' }}</span>
      <span class="toggle-text">Estilos de Máscara</span>
      <span class="toggle-badge">{{ store.masks.length }}</span>
      <span v-if="store.activeMask" class="active-name">{{ store.activeMask.name }}</span>
    </button>

    <div v-if="showMasks" class="masks-body">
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
        
        <!-- Próximamente -->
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
  </div>
</template>

<style scoped>
.mask-selector {
  background: rgba(18, 18, 18, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.mask-toggle {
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

.mask-toggle:hover {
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
  background: rgba(255, 51, 51, 0.15);
  color: #ff6666;
  padding: 0.15rem 0.5rem;
  border-radius: 10px;
  font-weight: 700;
}

.active-name {
  font-size: 0.65rem;
  color: #888;
  font-weight: 400;
  text-transform: none;
  letter-spacing: 0;
}

.masks-body {
  padding: 0 1rem 0.75rem 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  padding-top: 0.75rem;
}

.masks-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 0.6rem;
}

.mask-card {
  position: relative;
  background: rgba(30, 30, 30, 0.8);
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.25s ease;
  border: 2px solid transparent;
}

.mask-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
  border-color: #444;
}

.mask-card.active {
  border-color: #ff3333;
  box-shadow: 0 0 20px rgba(255, 51, 51, 0.2);
}

.mask-card.coming-soon {
  opacity: 0.5;
  cursor: not-allowed;
}

.mask-preview {
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.preview-leds {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3px;
  padding: 8px;
}

.preview-led {
  width: 10px;
  height: 10px;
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
  color: #666;
  font-size: 0.7rem;
}

.mask-info {
  padding: 0.6rem;
}

.mask-name {
  margin: 0 0 0.2rem 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: #fff;
}

.mask-description {
  margin: 0;
  font-size: 0.65rem;
  color: #999;
  line-height: 1.3;
}

.mask-indicator {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #333;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.65rem;
  color: #fff;
  font-weight: bold;
  transition: all 0.2s ease;
}

.mask-card.active .mask-indicator {
  background: #ff3333;
  transform: scale(1.1);
}

@media (max-width: 480px) {
  .masks-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
