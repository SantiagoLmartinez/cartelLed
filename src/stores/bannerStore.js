import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useBannerStore = defineStore('banner', () => {
  // Estado
  const text = ref('HOLA MUNDO')
  const activeMaskId = ref('classic-red')
  const isPlaying = ref(true)
  const isFullscreen = ref(false)
  const speedMultiplier = ref(1)
  const fontSize = ref(40)      // Tamaño de fuente (20-72px)
  const ledSize = ref(4)        // cellSize (3-6px)

  // Máscaras disponibles (Fase 2 completa)
  const masks = ref([
    {
      id: 'classic-red',
      name: 'Classic Red',
      description: 'LED clásico rojo de los 80s/90s'
    },
    {
      id: 'neon-green',
      name: 'Neon Green',
      description: 'Verde neón cyberpunk estilo Matrix'
    },
    {
      id: 'cool-blue',
      name: 'Cool Blue',
      description: 'Azul hielo moderno y elegante'
    },
    {
      id: 'warm-amber',
      name: 'Warm Amber',
      description: 'Ámbar cálido vintage retro'
    },
    {
      id: 'rgb-rainbow',
      name: 'RGB Rainbow',
      description: 'Arcoíris dinámico multicolor'
    }
  ])

  // Getters
  const activeMask = computed(() => {
    return masks.value.find(m => m.id === activeMaskId.value)
  })

  // Actions
  function setText(newText) {
    text.value = newText
    saveToStorage()
  }

  function setActiveMask(maskId) {
    activeMaskId.value = maskId
    saveToStorage()
  }

  function togglePlay() {
    isPlaying.value = !isPlaying.value
  }

  function toggleFullscreen() {
    isFullscreen.value = !isFullscreen.value
  }

  function setSpeedMultiplier(multiplier) {
    speedMultiplier.value = multiplier
    saveToStorage()
  }

  function setFontSize(size) {
    fontSize.value = Math.max(20, Math.min(72, size))
    saveToStorage()
  }

  function setLedSize(size) {
    ledSize.value = Math.max(3, Math.min(6, size))
    saveToStorage()
  }

  function addMask(mask) {
    if (!masks.value.find(m => m.id === mask.id)) {
      masks.value.push(mask)
    }
  }

  // Persistencia
  function loadFromStorage() {
    try {
      const saved = localStorage.getItem('led-banner-state')
      if (saved) {
        const state = JSON.parse(saved)
        if (state.text) text.value = state.text
        if (state.activeMaskId) activeMaskId.value = state.activeMaskId
        if (state.speedMultiplier) speedMultiplier.value = state.speedMultiplier
        if (state.fontSize) fontSize.value = state.fontSize
        if (state.ledSize) ledSize.value = state.ledSize
      }
    } catch (e) {
      console.error('Error loading from localStorage:', e)
    }
  }

  function saveToStorage() {
    try {
      const state = {
        text: text.value,
        activeMaskId: activeMaskId.value,
        speedMultiplier: speedMultiplier.value,
        fontSize: fontSize.value,
        ledSize: ledSize.value
      }
      localStorage.setItem('led-banner-state', JSON.stringify(state))
    } catch (e) {
      console.error('Error saving to localStorage:', e)
    }
  }

  loadFromStorage()

  return {
    text,
    activeMaskId,
    isPlaying,
    isFullscreen,
    speedMultiplier,
    fontSize,
    ledSize,
    masks,
    activeMask,
    setText,
    setActiveMask,
    togglePlay,
    toggleFullscreen,
    setSpeedMultiplier,
    setFontSize,
    setLedSize,
    addMask,
    saveToStorage
  }
})