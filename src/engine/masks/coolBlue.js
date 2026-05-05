/**
 * Cool Blue - Máscara LED azul hielo moderno
 * 
 * Estilo moderno y elegante con LEDs azul hielo.
 * Fondo azul oscuro con glow azul brillante.
 */
export const coolBlueMask = {
  id: 'cool-blue',
  name: 'Cool Blue',
  description: 'Azul hielo moderno y elegante',

  palette: {
    active: '#0088ff',
    glow: '#44aaff',
    bg: '#000510',
    dim: '#001133'
  },

  effects: ['scroll-horizontal', 'glow'],

  defaultSpeed: 2,

  drawLed(ctx, x, y, config) {
    const { size, spacing, color, glowColor, time } = config
    const radius = (size - spacing) / 2
    const centerX = x + size / 2
    const centerY = y + size / 2

    // Pulso suave
    const pulseIntensity = 0.8 + 0.2 * Math.sin(time * 0.03)

    // Glow exterior frío
    ctx.save()
    ctx.shadowBlur = 18 * pulseIntensity
    ctx.shadowColor = glowColor
    ctx.fillStyle = color
    ctx.globalAlpha = 0.2 * pulseIntensity
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius + 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // LED principal con gradiente azul
    ctx.save()
    ctx.shadowBlur = 8
    ctx.shadowColor = glowColor
    ctx.globalAlpha = pulseIntensity

    const gradient = ctx.createRadialGradient(
      centerX - radius * 0.3, centerY - radius * 0.3, radius * 0.1,
      centerX, centerY, radius
    )
    gradient.addColorStop(0, '#88ccff')
    gradient.addColorStop(0.5, color)
    gradient.addColorStop(1, '#003366')

    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // Highlight
    ctx.save()
    ctx.fillStyle = 'rgba(200, 230, 255, 0.5)'
    ctx.beginPath()
    ctx.arc(centerX - radius * 0.25, centerY - radius * 0.25, radius * 0.2, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  },

  drawBackground(ctx, width, height) {
    ctx.fillStyle = '#000510'
    ctx.fillRect(0, 0, width, height)

    // Grid de LEDs apagados azulados
    ctx.fillStyle = 'rgba(0, 20, 40, 0.3)'
    const gridSize = 10
    for (let x = 0; x < width; x += gridSize) {
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath()
        ctx.arc(x + gridSize / 2, y + gridSize / 2, 1, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }
}