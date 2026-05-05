import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useBannerStore = defineStore('banner', () => {
  // Estado
  const text = ref('HOLA MUNDO')
  const activeMaskId = ref('classic-red')
  const isPlaying = ref(true)
  const isFullscreen = ref(false)
  const speedMultiplier = ref(1)

  // Máscaras disponibles (se irán cargando dinámicamente)
  const masks = ref([
    {
      id: 'classic-red',
      name: 'Classic Red',
      description: 'LED clásico rojo de los 80s/90s'
    }
    // Se agregarán más máscaras en la Fase 2
  ])

  // Getters
  const activeMask = computed(() => {
    return masks.value.find(m => m.id === activeMaskId.value)
  })

  // Actions
  function setText(newText) {
    text.value = newText
  }

  function setActiveMask(maskId) {
    activeMaskId.value = maskId
  }

  function togglePlay() {
    isPlaying.value = !isPlaying.value
  }

  function toggleFullscreen() {
    isFullscreen.value = !isFullscreen.value
  }

  function setSpeedMultiplier(multiplier) {
    speedMultiplier.value = multiplier
  }

  function addMask(mask) {
    if (!masks.value.find(m => m.id === mask.id)) {
      masks.value.push(mask)
    }
  }

  // Persistencia en localStorage
  function loadFromStorage() {
    try {
      const saved = localStorage.getItem('led-banner-state')
      if (saved) {
        const state = JSON.parse(saved)
        if (state.text) text.value = state.text
        if (state.activeMaskId) activeMaskId.value = state.activeMaskId
        if (state.speedMultiplier) speedMultiplier.value = state.speedMultiplier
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
        speedMultiplier: speedMultiplier.value
      }
      localStorage.setItem('led-banner-state', JSON.stringify(state))
    } catch (e) {
      console.error('Error saving to localStorage:', e)
    }
  }

  // Cargar estado al inicializar
  loadFromStorage()

  // Guardar cuando cambie el estado
  // (se podría usar un watcher en Vue 3.2+)

  return {
    // Estado
    text,
    activeMaskId,
    isPlaying,
    isFullscreen,
    speedMultiplier,
    masks,
    // Getters
    activeMask,
    // Actions
    setText,
    setActiveMask,
    togglePlay,
    toggleFullscreen,
    setSpeedMultiplier,
    addMask,
    saveToStorage
  }
})