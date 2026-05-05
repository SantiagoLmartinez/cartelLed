<script setup>
import { ref } from 'vue'
import { useBannerStore } from '../stores/bannerStore'

const store = useBannerStore()
const localText = ref(store.text)

const updateText = () => {
  store.setText(localText.value)
  store.saveToStorage()
}

const handleKeyDown = (event) => {
  if (event.key === 'Enter') {
    event.preventDefault()
    updateText()
  }
}
</script>

<template>
  <div class="text-input-container">
    <label for="banner-text" class="input-label">
      <span class="label-icon">✏️</span>
      Texto del Banner
    </label>
    <div class="input-wrapper">
      <input
        id="banner-text"
        v-model="localText"
        type="text"
        class="text-input"
        placeholder="Escribe tu mensaje aquí..."
        maxlength="100"
        @blur="updateText"
        @keydown="handleKeyDown"
      >
      <button 
        class="apply-btn"
        @click="updateText"
        title="Aplicar texto"
      >
        Aplicar
      </button>
    </div>
    <div class="char-counter">
      {{ localText.length }}/100
    </div>
  </div>
</template>

<style scoped>
.text-input-container {
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.input-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #cccccc;
  margin-bottom: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.label-icon {
  font-size: 1rem;
}

.input-wrapper {
  display: flex;
  gap: 0.5rem;
}

.text-input {
  flex: 1;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  font-family: 'Courier New', monospace;
  background-color: #0a0a0a;
  border: 2px solid #333333;
  border-radius: 6px;
  color: #ffffff;
  outline: none;
  transition: border-color 0.2s ease;
}

.text-input:focus {
  border-color: #ff3333;
  box-shadow: 0 0 0 3px rgba(255, 51, 51, 0.2);
}

.text-input::placeholder {
  color: #666666;
  font-style: italic;
}

.apply-btn {
  padding: 0.75rem 1.25rem;
  font-size: 0.875rem;
  font-weight: 600;
  background: linear-gradient(135deg, #ff3333 0%, #cc0000 100%);
  color: #ffffff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.apply-btn:hover {
  background: linear-gradient(135deg, #ff4444 0%, #dd1111 100%);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(255, 51, 51, 0.4);
}

.apply-btn:active {
  transform: translateY(0);
}

.char-counter {
  text-align: right;
  font-size: 0.75rem;
  color: #666666;
  margin-top: 0.5rem;
}

@media (max-width: 480px) {
  .input-wrapper {
    flex-direction: column;
  }
  
  .apply-btn {
    width: 100%;
  }
}
</style>