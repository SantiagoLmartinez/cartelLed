/**
 * Classic Red - Máscara LED clásico rojo de los 80s/90s
 * 
 * El estilo icónico de los carteles LED de los 80s/90s.
 * LEDs circulares sobre fondo negro profundo con glow rojo característico.
 */
export const classicRedMask = {
  // Identificador único
  id: 'classic-red',
  
  // Nombre visible al usuario
  name: 'Classic Red',
  
  // Descripción
  description: 'LED clásico rojo de los 80s/90s',
  
  // Paleta de colores
  palette: {
    active: '#ff0000',      // Rojo brillante
    glow: '#ff3333',        // Rojo más claro para glow
    bg: '#000000',          // Negro profundo
    dim: '#330000'          // Rojo muy oscuro para LEDs apagados
  },
  
  // Efectos activos para esta máscara
  effects: ['scroll-horizontal', 'glow'],
  
  // Velocidad de scroll por defecto (px/frame)
  defaultSpeed: 2,
  
  /**
   * Dibujar un LED individual
   * @param {CanvasRenderingContext2D} ctx 
   * @param {number} x - Posición X
   * @param {number} y - Posición Y
   * @param {Object} config - Configuración del LED
   */
  drawLed(ctx, x, y, config) {
    const { size, spacing, color, glowColor, time } = config
    
    // Calcular radio del LED
    const radius = (size - spacing) / 2
    
    // Centro del LED
    const centerX = x + size / 2
    const centerY = y + size / 2
    
    // Efecto de brillo pulsante sutil
    const pulseIntensity = 0.8 + 0.2 * Math.sin(time * 0.05)
    
    // Dibujar glow (resplandor)
    ctx.save()
    ctx.shadowBlur = 15 * pulseIntensity
    ctx.shadowColor = glowColor
    ctx.fillStyle = color
    ctx.globalAlpha = 0.3 * pulseIntensity
    
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius + 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
    
    // Dibujar LED principal
    ctx.save()
    ctx.shadowBlur = 8
    ctx.shadowColor = glowColor
    ctx.fillStyle = color
    ctx.globalAlpha = pulseIntensity
    
    // Gradiente radial para efecto 3D
    const gradient = ctx.createRadialGradient(
      centerX - radius * 0.3,
      centerY - radius * 0.3,
      radius * 0.1,
      centerX,
      centerY,
      radius
    )
    gradient.addColorStop(0, '#ff6666')
    gradient.addColorStop(0.7, color)
    gradient.addColorStop(1, '#990000')
    
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
    
    // Punto de luz (highlight)
    ctx.save()
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)'
    ctx.beginPath()
    ctx.arc(
      centerX - radius * 0.25,
      centerY - radius * 0.25,
      radius * 0.2,
      0,
      Math.PI * 2
    )
    ctx.fill()
    ctx.restore()
  },
  
  /**
   * Dibujar fondo del canvas
   * @param {CanvasRenderingContext2D} ctx 
   * @param {number} width - Ancho del canvas
   * @param {number} height - Alto del canvas
   */
  drawBackground(ctx, width, height) {
    // Fondo negro con grid sutil
    ctx.fillStyle = '#050505'
    ctx.fillRect(0, 0, width, height)
    
    // Grid de LEDs "apagados" (muy sutil)
    ctx.fillStyle = 'rgba(30, 0, 0, 0.3)'
    const gridSize = 10 // Tamaño de celda del grid
    for (let x = 0; x < width; x += gridSize) {
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath()
        ctx.arc(x + gridSize / 2, y + gridSize / 2, 1, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }
}