/**
 * RGB Rainbow - Máscara LED arcoíris dinámico
 * 
 * LEDs multicolor que cambian de color en un ciclo arcoíris.
 * Cada LED tiene un color diferente basado en su posición y el tiempo.
 */
export const rgbRainbowMask = {
  id: 'rgb-rainbow',
  name: 'RGB Rainbow',
  description: 'Arcoíris dinámico multicolor',

  palette: {
    active: '#ff0000',
    glow: '#ff0066',
    bg: '#050000',
    dim: '#1a0000'
  },

  effects: ['scroll-horizontal', 'glow', 'rainbow'],

  defaultSpeed: 2,

  drawLed(ctx, x, y, config) {
    const { size, spacing, time, pixelX, pixelY } = config
    const radius = (size - spacing) / 2
    const centerX = x + size / 2
    const centerY = y + size / 2

    // Color basado en posición y tiempo (ciclo arcoíris)
    const hue = (pixelX * 8 + pixelY * 12 + time * 2) % 360
    const color = `hsl(${hue}, 100%, 55%)`
    const glowColor = `hsl(${hue}, 100%, 70%)`
    const highlightColor = `hsl(${hue}, 100%, 80%)`

    const pulseIntensity = 0.8 + 0.2 * Math.sin(time * 0.05)

    // Glow del color actual
    ctx.save()
    ctx.shadowBlur = 15 * pulseIntensity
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
    gradient.addColorStop(0, highlightColor)
    gradient.addColorStop(0.5, color)
    gradient.addColorStop(1, `hsl(${hue}, 100%, 30%)`)

    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // Highlight
    ctx.save()
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)'
    ctx.beginPath()
    ctx.arc(centerX - radius * 0.25, centerY - radius * 0.25, radius * 0.2, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  },

  drawBackground(ctx, width, height) {
    ctx.fillStyle = '#050000'
    ctx.fillRect(0, 0, width, height)

    // Grid de LEDs apagados tenues
    ctx.fillStyle = 'rgba(30, 0, 0, 0.3)'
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