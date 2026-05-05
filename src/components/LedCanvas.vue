<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useBannerStore } from '../stores/bannerStore'
import { LedRenderer } from '../engine/LedRenderer'

// Importar todas las máscaras
import { classicRedMask } from '../engine/masks/classicRed'
import { neonGreenMask } from '../engine/masks/neonGreen'
import { coolBlueMask } from '../engine/masks/coolBlue'
import { warmAmberMask } from '../engine/masks/warmAmber'
import { rgbRainbowMask } from '../engine/masks/rgbRainbow'

// Mapa de máscaras por ID
const maskMap = {
  'classic-red': classicRedMask,
  'neon-green': neonGreenMask,
  'cool-blue': coolBlueMask,
  'warm-amber': warmAmberMask,
  'rgb-rainbow': rgbRainbowMask
}

const props = defineProps({
  fullscreen: {
    type: Boolean,
    default: false
  }
})

const canvasRef = ref(null)
const store = useBannerStore()
let renderer = null
let animationId = null

// Obtener la máscara activa según el store
const getActiveMask = () => {
  return maskMap[store.activeMaskId] || classicRedMask
}

// Inicializar renderer con parámetros del store
const initRenderer = () => {
  if (canvasRef.value) {
    const canvas = canvasRef.value
    const ctx = canvas.getContext('2d')
    
    renderer = new LedRenderer(canvas, ctx, {
      mask: getActiveMask(),
      text: store.text,
      speed: store.speedMultiplier * 2,
      fontSize: store.fontSize,
      cellSize: store.ledSize
    })
  }
}

// Loop de animación
const animate = () => {
  if (renderer && store.isPlaying) {
    renderer.update()
    renderer.draw()
  }
  animationId = requestAnimationFrame(animate)
}

// Ajustar canvas al tamaño del contenedor
const resizeCanvas = () => {
  if (canvasRef.value) {
    const canvas = canvasRef.value
    const parent = canvas.parentElement
    
    if (props.fullscreen) {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    } else {
      canvas.width = parent.clientWidth
      canvas.height = 250
    }
    
    if (renderer) {
      renderer.resize(canvas.width, canvas.height)
    }
  }
}

// Reconstruir el renderer con nuevos parámetros
const rebuildRenderer = () => {
  if (renderer) {
    renderer.fontSize = store.fontSize
    renderer.cellSize = store.ledSize
    renderer.ledRadius = store.ledSize * 0.38
    renderer.speed = store.speedMultiplier * 2
    renderer.updateTextPixels()
    renderer.resetOffset()
  }
}

// Watchers
watch(() => store.text, (newText) => {
  if (renderer) {
    renderer.setText(newText)
  }
})

watch(() => store.activeMaskId, () => {
  if (renderer) {
    renderer.setMask(getActiveMask())
  }
})

watch(() => store.isPlaying, () => {
  // El loop ya maneja isPlaying
})

// Watchers para parámetros de renderizado
watch(() => store.fontSize, () => {
  rebuildRenderer()
})

watch(() => store.ledSize, () => {
  rebuildRenderer()
})

watch(() => store.speedMultiplier, () => {
  if (renderer) {
    renderer.speed = store.speedMultiplier * 2
  }
})

// Lifecycle
onMounted(() => {
  nextTick(() => {
    resizeCanvas()
    initRenderer()
    animate()
  })
  
  window.addEventListener('resize', resizeCanvas)
})

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  window.removeEventListener('resize', resizeCanvas)
})
</script>

<template>
  <div class="led-canvas-container" :class="{ fullscreen }">
    <canvas ref="canvasRef" class="led-canvas"></canvas>
  </div>
</template>

<style scoped>
.led-canvas-container {
  width: 100%;
  background-color: #000;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}

.led-canvas-container.fullscreen {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  border-radius: 0;
}

.led-canvas {
  display: block;
  width: 100%;
  height: 100%;
}
</style>