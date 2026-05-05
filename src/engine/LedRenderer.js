/**
 * LedRenderer - Motor de renderizado para LED Banner PWA
 * 
 * Renderiza texto como una matriz de LEDs con scroll horizontal.
 * 
 * Funcionamiento:
 * 1. Dibuja el texto en un canvas oculto
 * 2. Extrae los píxeles activos formando una grilla de LEDs
 * 3. Los desplaza horizontalmente de derecha a izquierda (scroll infinito)
 */
export class LedRenderer {
  constructor(canvas, ctx, options = {}) {
    this.canvas = canvas
    this.ctx = ctx
    this.mask = options.mask
    this.text = options.text || 'HOLA MUNDO'
    this.speed = options.speed || 2

    // Configuración de la grilla LED
    // cellSize controla tanto la resolución de muestreo como el espaciado de dibujo
    this.cellSize = 4        // Tamaño de cada celda en la grilla (px)
    this.ledRadius = 1.5     // Radio del LED dentro de la celda
    this.fontSize = 48       // Tamaño de fuente para renderizar el texto

    // Estado de animación
    this.offsetX = 0
    this.textPixelGrid = []  // Grid de LEDs activos
    this.gridWidth = 0       // Ancho de la grilla en celdas
    this.gridHeight = 0      // Alto de la grilla en celdas
    this.animationTime = 0

    // Canvas oculto para extraer mapa de bits del texto
    this.hiddenCanvas = document.createElement('canvas')
    this.hiddenCtx = this.hiddenCanvas.getContext('2d')

    // Procesar texto inicial
    this.updateTextPixels()
  }

  setText(text) {
    this.text = text || 'HOLA MUNDO'
    this.updateTextPixels()
  }

  setMask(mask) {
    this.mask = mask
  }

  setSpeed(speed) {
    this.speed = speed
  }

  resize(width, height) {
    this.canvas.width = width
    this.canvas.height = height
  }

  /**
   * Extraer píxeles activos del texto como una grilla de LEDs.
   * El muestreo y el dibujo usan el MISMO cellSize para consistencia.
   */
  updateTextPixels() {
    if (!this.text || this.text.trim() === '') {
      this.textPixelGrid = []
      this.gridWidth = 0
      this.gridHeight = 0
      return
    }

    // Canvas oculto: dibujar texto a resolución normal
    const padding = 20
    const totalWidth = Math.ceil(this.text.length * this.fontSize * 0.65) + padding * 2
    const totalHeight = Math.ceil(this.fontSize * 1.8)

    this.hiddenCanvas.width = totalWidth
    this.hiddenCanvas.height = totalHeight

    // Fondo negro
    this.hiddenCtx.fillStyle = '#000000'
    this.hiddenCtx.fillRect(0, 0, totalWidth, totalHeight)

    // Texto en blanco
    this.hiddenCtx.fillStyle = '#ffffff'
    this.hiddenCtx.font = `bold ${this.fontSize}px Arial, sans-serif`
    this.hiddenCtx.textBaseline = 'middle'
    this.hiddenCtx.textAlign = 'center'
    this.hiddenCtx.fillText(this.text, totalWidth / 2, totalHeight / 2)

    // Extraer datos de imagen
    const imageData = this.hiddenCtx.getImageData(0, 0, totalWidth, totalHeight)
    const data = imageData.data

    // Dimensiones de la grilla (en celdas de cellSize)
    this.gridWidth = Math.ceil(totalWidth / this.cellSize)
    this.gridHeight = Math.ceil(totalHeight / this.cellSize)

    // Construir grilla de LEDs
    this.textPixelGrid = []

    // Umbral: cuántos píxeles blancos debe tener la celda para encender el LED
    // Con cellSize=4, cada celda tiene 16 píxeles. Activamos si al menos 2 son blancos.
    const threshold = 2

    for (let gy = 0; gy < this.gridHeight; gy++) {
      for (let gx = 0; gx < this.gridWidth; gx++) {
        let whiteCount = 0

        // Revisar TODOS los píxeles dentro de la celda cellSize×cellSize
        for (let dy = 0; dy < this.cellSize; dy++) {
          for (let dx = 0; dx < this.cellSize; dx++) {
            const px = gx * this.cellSize + dx
            const py = gy * this.cellSize + dy
            if (px < totalWidth && py < totalHeight) {
              const idx = (py * totalWidth + px) * 4
              // Píxel blanco
              if (data[idx] > 200 && data[idx + 1] > 200 && data[idx + 2] > 200) {
                whiteCount++
              }
            }
          }
        }

        if (whiteCount >= threshold) {
          this.textPixelGrid.push({
            gx: gx,
            gy: gy,
            // Guardamos cuánto blanco había para posible brillo variable
            intensity: Math.min(1, whiteCount / 8)
          })
        }
      }
    }

    // Iniciar desde la derecha (efecto cartel LED)
    this.resetOffset()
  }

  /**
   * Reinicia el offset: el texto comienza fuera de pantalla por la derecha
   */
  resetOffset() {
    const textWidth = this.gridWidth * this.cellSize
    this.offsetX = this.canvas ? this.canvas.width : 500
  }

  /**
   * Actualizar estado de animación (scroll de derecha a izquierda)
   */
  update() {
    this.animationTime += 1

    // Scroll left
    this.offsetX -= this.speed

    // Cuando el texto sale completamente por la izquierda, reiniciar
    const textWidth = this.gridWidth * this.cellSize
    if (this.offsetX + textWidth < 0) {
      this.offsetX = this.canvas ? this.canvas.width : 500
    }
  }

  /**
   * Dibujar frame completo
   */
  draw() {
    const { width, height } = this.canvas

    // Limpiar canvas
    this.ctx.fillStyle = '#000000'
    this.ctx.fillRect(0, 0, width, height)

    // Fondo de máscara
    if (this.mask && this.mask.drawBackground) {
      this.mask.drawBackground(this.ctx, width, height)
    }

    // Centrar verticalmente la grilla
    const gridPixelHeight = this.gridHeight * this.cellSize
    const offsetY = Math.floor((height - gridPixelHeight) / 2)

    // Color desde la máscara
    const color = this.mask ? this.mask.palette.active : '#ff0000'
    const glowColor = this.mask ? this.mask.palette.glow : '#ff3333'

    // Para cada celda activa, dibujar un LED en la posición correspondiente
    for (const cell of this.textPixelGrid) {
      // Posición en píxeles (consistente con el muestreo: cellSize como paso)
      const ledX = cell.gx * this.cellSize + this.offsetX
      const ledY = offsetY + cell.gy * this.cellSize

      // Solo dibujar LEDs visibles en pantalla
      if (ledX + this.cellSize > 0 && ledX < width &&
          ledY + this.cellSize > 0 && ledY < height) {

        // Efecto de fade-in al entrar por la derecha
        const fadeDistance = 40
        const distFromRight = width - ledX
        let alpha = 1
        if (distFromRight < fadeDistance && distFromRight > 0) {
          alpha = distFromRight / fadeDistance
        }

        // Centro del LED dentro de su celda
        const cx = ledX + this.cellSize / 2
        const cy = ledY + this.cellSize / 2

        // Dibujar LED con glow
        this.ctx.save()
        this.ctx.globalAlpha = alpha * (0.7 + 0.3 * cell.intensity)

        // Glow exterior
        this.ctx.shadowBlur = 8
        this.ctx.shadowColor = glowColor

        // Círculo del LED
        this.ctx.fillStyle = color
        this.ctx.beginPath()
        this.ctx.arc(cx, cy, this.ledRadius, 0, Math.PI * 2)
        this.ctx.fill()

        this.ctx.restore()
      }
    }
  }

  /**
   * Dibujar LED simple (fallback - no usado actualmente)
   */
  drawSimpleLed(x, y, color) {
    const cx = x + this.cellSize / 2
    const cy = y + this.cellSize / 2

    this.ctx.shadowBlur = 8
    this.ctx.shadowColor = color
    this.ctx.fillStyle = color
    this.ctx.beginPath()
    this.ctx.arc(cx, cy, this.ledRadius, 0, Math.PI * 2)
    this.ctx.fill()
    this.ctx.shadowBlur = 0
  }
}