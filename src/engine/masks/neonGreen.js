/**
 * Neon Green - Máscara LED verde neón cyberpunk
 * 
 * Inspirado en la estética cyberpunk/Matrix.
 * LEDs verdes vibrantes sobre fondo negro con glow verde brillante.
 */
export const neonGreenMask = {
  id: 'neon-green',
  name: 'Neon Green',
  description: 'Verde neón cyberpunk estilo Matrix',

  palette: {
    active: '#00ff41',
    glow: '#39ff14',
    bg: '#000500',
    dim: '#003300'
  },

  effects: ['scroll-horizontal', 'glow', 'flicker'],

  defaultSpeed: 2,

  drawLed(ctx, x, y, config) {
    const { size, spacing, color, glowColor, time } = config
    const radius = (size - spacing) / 2
    const centerX = x + size / 2
    const centerY = y + size / 2

    // Flicker rápido estilo digital
    const flicker = Math.random() > 0.95 ? 0.2 : 1
    const pulseIntensity = (0.7 + 0.3 * Math.sin(time * 0.08)) * flicker

    // Glow exterior
    ctx.save()
    ctx.shadowBlur = 20 * pulseIntensity
    ctx.shadowColor = glowColor
    ctx.fillStyle = color
    ctx.globalAlpha = 0.25 * pulseIntensity
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius + 3, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // LED principal con gradiente
    ctx.save()
    ctx.shadowBlur = 10
    ctx.shadowColor = glowColor
    ctx.globalAlpha = pulseIntensity

    const gradient = ctx.createRadialGradient(
      centerX - radius * 0.3, centerY - radius * 0.3, radius * 0.1,
      centerX, centerY, radius
    )
    gradient.addColorStop(0, '#80ff80')
    gradient.addColorStop(0.5, color)
    gradient.addColorStop(1, '#006600')

    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // Highlight
    ctx.save()
    ctx.fillStyle = `rgba(200, 255, 200, ${0.4 * flicker})`
    ctx.beginPath()
    ctx.arc(centerX - radius * 0.25, centerY - radius * 0.25, radius * 0.2, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  },

  drawBackground(ctx, width, height) {
    ctx.fillStyle = '#000500'
    ctx.fillRect(0, 0, width, height)

    // Grid de LEDs apagados verdosos
    ctx.fillStyle = 'rgba(0, 30, 0, 0.4)'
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