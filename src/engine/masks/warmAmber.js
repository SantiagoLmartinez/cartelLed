/**
 * Warm Amber - Máscara LED ámbar vintage
 * 
 * Inspirado en los displays alfanuméricos vintage.
 * LEDs ámbar cálido sobre fondo marrón oscuro.
 */
export const warmAmberMask = {
  id: 'warm-amber',
  name: 'Warm Amber',
  description: 'Ámbar cálido vintage retro',

  palette: {
    active: '#ff8800',
    glow: '#ffaa33',
    bg: '#080500',
    dim: '#331500'
  },

  effects: ['scroll-horizontal', 'glow'],

  defaultSpeed: 2,

  drawLed(ctx, x, y, config) {
    const { size, spacing, color, glowColor, time } = config
    const radius = (size - spacing) / 2
    const centerX = x + size / 2
    const centerY = y + size / 2

    // Parpadeo vintage suave
    const pulseIntensity = 0.75 + 0.25 * Math.sin(time * 0.04 + Math.sin(time * 0.1) * 0.5)

    // Glow ámbar
    ctx.save()
    ctx.shadowBlur = 16 * pulseIntensity
    ctx.shadowColor = glowColor
    ctx.fillStyle = color
    ctx.globalAlpha = 0.25 * pulseIntensity
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius + 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // LED principal
    ctx.save()
    ctx.shadowBlur = 8
    ctx.shadowColor = glowColor
    ctx.globalAlpha = pulseIntensity

    const gradient = ctx.createRadialGradient(
      centerX - radius * 0.3, centerY - radius * 0.3, radius * 0.1,
      centerX, centerY, radius
    )
    gradient.addColorStop(0, '#ffcc66')
    gradient.addColorStop(0.5, color)
    gradient.addColorStop(1, '#663300')

    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // Highlight
    ctx.save()
    ctx.fillStyle = 'rgba(255, 220, 150, 0.45)'
    ctx.beginPath()
    ctx.arc(centerX - radius * 0.25, centerY - radius * 0.25, radius * 0.2, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  },

  drawBackground(ctx, width, height) {
    ctx.fillStyle = '#080500'
    ctx.fillRect(0, 0, width, height)

    // Grid de LEDs apagados amarronados
    ctx.fillStyle = 'rgba(30, 15, 0, 0.3)'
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