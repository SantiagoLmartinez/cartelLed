<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useBannerStore } from '../stores/bannerStore'
import { LedRenderer } from '../engine/LedRenderer'
import { classicRedMask } from '../engine/masks/classicRed'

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

// Inicializar renderer
const initRenderer = () => {
  if (canvasRef.value) {
    const canvas = canvasRef.value
    const ctx = canvas.getContext('2d')
    
    renderer = new LedRenderer(canvas, ctx, {
      mask: classicRedMask,
      text: store.text,
      speed: 2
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
      canvas.height = 300 // Altura fija en modo editor
    }
    
    if (renderer) {
      renderer.resize(canvas.width, canvas.height)
    }
  }
}

// Watchers
watch(() => store.text, (newText) => {
  if (renderer) {
    renderer.setText(newText)
  }
})

watch(() => store.activeMaskId, () => {
  // Por ahora solo tenemos Classic Red
  // En Fase 2 se cargará la máscara correspondiente
  if (renderer) {
    renderer.setMask(classicRedMask)
  }
})

watch(() => store.isPlaying, () => {
  // El loop ya maneja el estado isPlaying
})

// Lifecycle
onMounted(() => {
  nextTick(() => {
    initRenderer()
    resizeCanvas()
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