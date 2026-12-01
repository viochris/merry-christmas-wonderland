import {
  CALLIGRAPHY_FONT_OPTIONS,
  type ChristmasCardConfig,
  type PaperStyleId,
  type WaxSealEmblemId,
} from '../data/christmasJourneyData'

const PAPER_THEMES: Record<
  PaperStyleId,
  { bgTop: string; bgBottom: string; border: string; ink: string; accent: string; sub: string }
> = {
  parchment: {
    bgTop: '#FCF5E5',
    bgBottom: '#F3E3C3',
    border: '#C8963E',
    ink: '#1F2937',
    accent: '#9E1B1B',
    sub: '#78552B',
  },
  evergreen: {
    bgTop: '#F2F8F4',
    bgBottom: '#DCECE2',
    border: '#1F6344',
    ink: '#102A1E',
    accent: '#14452F',
    sub: '#2D6A4F',
  },
  candy: {
    bgTop: '#FFFDFB',
    bgBottom: '#FDF3F0',
    border: '#C81E1E',
    ink: '#1E293B',
    accent: '#B81D1D',
    sub: '#64748B',
  },
  midnight: {
    bgTop: '#13263E',
    bgBottom: '#0A1626',
    border: '#F4C95D',
    ink: '#FFF9F0',
    accent: '#FFE28A',
    sub: '#CBD5E1',
  },
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const test = current ? `${current} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current)
      current = word
    } else {
      current = test
    }
  }
  if (current) lines.push(current)
  return lines
}

function drawWaxSealEmblem(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  seal: WaxSealEmblemId,
) {
  ctx.save()
  ctx.translate(cx, cy)

  // Soft drop shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.24)'
  ctx.shadowBlur = 16
  ctx.shadowOffsetY = 6

  // Wax disc gradient
  const waxGrad = ctx.createRadialGradient(-radius * 0.25, -radius * 0.25, 6, 0, 0, radius)
  waxGrad.addColorStop(0, '#DF2929')
  waxGrad.addColorStop(0.7, '#B81D1D')
  waxGrad.addColorStop(1, '#7F1111')
  ctx.fillStyle = waxGrad
  ctx.beginPath()
  ctx.arc(0, 0, radius, 0, Math.PI * 2)
  ctx.fill()

  ctx.shadowColor = 'transparent'
  ctx.strokeStyle = '#F4C95D'
  ctx.lineWidth = 4
  ctx.stroke()

  // Inner dashed gold ring
  ctx.setLineDash([5, 5])
  ctx.strokeStyle = 'rgba(255, 226, 138, 0.65)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(0, 0, radius * 0.76, 0, Math.PI * 2)
  ctx.stroke()
  ctx.setLineDash([])

  // Crest vector artwork matching HTML badge
  ctx.fillStyle = '#F4C95D'
  ctx.strokeStyle = '#F4C95D'
  if (seal === 'star') {
    ctx.beginPath()
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? radius * 0.48 : radius * 0.2
      const a = (i * Math.PI) / 5 - Math.PI / 2
      const px = Math.cos(a) * r
      const py = Math.sin(a) * r
      if (i === 0) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    }
    ctx.closePath()
    ctx.fill()
  } else if (seal === 'pine') {
    ctx.beginPath()
    ctx.moveTo(0, -radius * 0.46)
    ctx.lineTo(-radius * 0.34, radius * 0.04)
    ctx.lineTo(-radius * 0.14, radius * 0.04)
    ctx.lineTo(-radius * 0.4, radius * 0.42)
    ctx.lineTo(radius * 0.4, radius * 0.42)
    ctx.lineTo(radius * 0.14, radius * 0.04)
    ctx.lineTo(radius * 0.34, radius * 0.04)
    ctx.closePath()
    ctx.fill()
  } else if (seal === 'bell') {
    ctx.beginPath()
    ctx.moveTo(0, -radius * 0.42)
    ctx.quadraticCurveTo(-radius * 0.3, -radius * 0.34, -radius * 0.34, radius * 0.14)
    ctx.lineTo(-radius * 0.44, radius * 0.3)
    ctx.lineTo(radius * 0.44, radius * 0.3)
    ctx.lineTo(radius * 0.34, radius * 0.14)
    ctx.quadraticCurveTo(radius * 0.3, -radius * 0.34, 0, -radius * 0.42)
    ctx.fill()
    ctx.fillStyle = '#FFF9F0'
    ctx.beginPath()
    ctx.arc(0, radius * 0.42, radius * 0.11, 0, Math.PI * 2)
    ctx.fill()
  } else {
    // Reindeer crest
    ctx.lineWidth = 4.5
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(-radius * 0.18, -radius * 0.12)
    ctx.lineTo(-radius * 0.34, -radius * 0.42)
    ctx.moveTo(radius * 0.18, -radius * 0.12)
    ctx.lineTo(radius * 0.34, -radius * 0.42)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(0, radius * 0.08, radius * 0.25, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#FFE28A'
    ctx.beginPath()
    ctx.arc(0, radius * 0.16, radius * 0.1, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.restore()
}

function drawCandyStripeBorder(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.save()
  ctx.lineWidth = 18
  const stripe = ctx.createLinearGradient(0, 0, 120, 120)
  // Build crisp diagonal stripe pattern via offscreen canvas
  const patCanvas = document.createElement('canvas')
  patCanvas.width = 64
  patCanvas.height = 64
  const pCtx = patCanvas.getContext('2d')
  if (pCtx) {
    pCtx.fillStyle = '#FFFDFB'
    pCtx.fillRect(0, 0, 64, 64)
    pCtx.strokeStyle = '#C81E1E'
    pCtx.lineWidth = 14
    pCtx.beginPath()
    pCtx.moveTo(-16, 48)
    pCtx.lineTo(48, -16)
    pCtx.moveTo(16, 80)
    pCtx.lineTo(80, 16)
    pCtx.stroke()

    pCtx.strokeStyle = '#165B3C'
    pCtx.beginPath()
    pCtx.moveTo(-16, 16)
    pCtx.lineTo(16, -16)
    pCtx.moveTo(16, 48)
    pCtx.lineTo(48, 16)
    pCtx.moveTo(48, 80)
    pCtx.lineTo(80, 48)
    pCtx.stroke()

    const pattern = ctx.createPattern(patCanvas, 'repeat')
    ctx.strokeStyle = pattern ?? stripe
  } else {
    ctx.strokeStyle = '#C81E1E'
  }
  ctx.strokeRect(24, 24, width - 48, height - 48)
  ctx.restore()
}

export async function renderLetterPngDataUrl(config: ChristmasCardConfig): Promise<string | null> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await document.fonts.ready
  }

  const width = 1240
  const padX = 116
  const contentWidth = width - padX * 2
  const fontMeta =
    CALLIGRAPHY_FONT_OPTIONS.find((f) => f.id === config.font) ?? CALLIGRAPHY_FONT_OPTIONS[0]!
  const palette = PAPER_THEMES[config.paper]

  const measureCanvas = document.createElement('canvas')
  const mCtx = measureCanvas.getContext('2d')
  if (!mCtx) return null

  const stylePrefix = fontMeta.bodyStyle === 'italic' ? 'italic 600' : '600'
  const lineAdvance = Math.round(fontMeta.pngBodyPx * 1.42)
  mCtx.font = `${stylePrefix} ${fontMeta.pngBodyPx}px ${fontMeta.cssFamily}`
  const wrappedParagraphs = config.paragraphs.map((p) => wrapLines(mCtx, p, contentWidth))
  const totalBodyLines = wrappedParagraphs.reduce((acc, l) => acc + l.length, 0)

  // Compute exact dynamic height so the bottom margin cleanly hugs the signature & wax seal
  const salutationY = 266
  const bodyStartY = salutationY + 62
  const bodyEndY =
    bodyStartY + totalBodyLines * lineAdvance + wrappedParagraphs.length * 22
  const footerDividerY = bodyEndY + 4
  const height = Math.round(footerDividerY + 218)

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  // Background paper gradient
  const grad = ctx.createLinearGradient(0, 0, 0, height)
  grad.addColorStop(0, palette.bgTop)
  grad.addColorStop(1, palette.bgBottom)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, width, height)

  // Border treatment matching chosen stationery style
  if (config.paper === 'candy') {
    drawCandyStripeBorder(ctx, width, height)
    ctx.strokeStyle = 'rgba(200, 30, 30, 0.25)'
    ctx.lineWidth = 2
    ctx.strokeRect(46, 46, width - 92, height - 92)
  } else {
    ctx.strokeStyle = palette.border
    ctx.lineWidth = 6
    ctx.strokeRect(36, 36, width - 72, height - 72)
    ctx.lineWidth = 2
    ctx.strokeRect(52, 52, width - 104, height - 104)
  }

  // Top Header Row: Postmark Stamp (left) + Merry Christmas Script Title (right)
  ctx.save()
  ctx.translate(padX + 195, 134)
  ctx.rotate(-0.025)
  ctx.strokeStyle = config.paper === 'midnight' ? '#FFE28A' : '#B81D1D'
  ctx.lineWidth = 3
  ctx.strokeRect(-195, -24, 390, 48)
  ctx.fillStyle = config.paper === 'midnight' ? '#FFE28A' : '#B81D1D'
  ctx.font = `700 20px 'JetBrains Mono', monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('MERRY CHRISTMAS · DEC 25', 0, 1)
  ctx.restore()

  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = palette.accent
  ctx.font = `700 42px 'Berkshire Swash', Georgia, serif`
  ctx.fillText('Merry Christmas', width - padX, 134)

  // Top dashed rule below postmark header
  ctx.save()
  ctx.strokeStyle = 'rgba(120, 113, 108, 0.35)'
  ctx.lineWidth = 2
  ctx.setLineDash([7, 7])
  ctx.beginPath()
  ctx.moveTo(padX, 198)
  ctx.lineTo(width - padX, 198)
  ctx.stroke()
  ctx.restore()

  // Salutation
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  let cursorY = salutationY
  ctx.fillStyle = palette.accent
  ctx.font = `${fontMeta.bodyStyle === 'italic' ? 'italic ' : ''}700 54px ${fontMeta.cssFamily}`
  ctx.fillText(`Dear ${config.to},`, padX, cursorY)
  cursorY = bodyStartY

  // Body paragraphs rendered cleanly in the selected font
  ctx.fillStyle = palette.ink
  ctx.font = `${stylePrefix} ${fontMeta.pngBodyPx}px ${fontMeta.cssFamily}`
  for (const lines of wrappedParagraphs) {
    for (const line of lines) {
      ctx.fillText(line, padX, cursorY)
      cursorY += lineAdvance
    }
    cursorY += 22
  }

  // Signature Divider Line
  ctx.save()
  ctx.strokeStyle = 'rgba(120, 113, 108, 0.35)'
  ctx.lineWidth = 2
  ctx.setLineDash([7, 7])
  ctx.beginPath()
  ctx.moveTo(padX, footerDividerY)
  ctx.lineTo(width - padX, footerDividerY)
  ctx.stroke()
  ctx.restore()

  // Bottom-Left: Closing wish & calligraphy signature
  ctx.fillStyle = palette.sub
  ctx.font = `${stylePrefix} ${Math.round(fontMeta.pngBodyPx * 0.86)}px ${fontMeta.cssFamily}`
  ctx.fillText('Warmest wishes,', padX, footerDividerY + 52)

  ctx.fillStyle = palette.accent
  ctx.font = `${fontMeta.bodyStyle === 'italic' ? 'italic ' : ''}700 58px ${fontMeta.cssFamily}`
  ctx.fillText(config.from, padX, footerDividerY + 118)

  // Bottom-Right: Embossed Wax Seal Stamp right beside signature!
  if (config.includeSeal) {
    drawWaxSealEmblem(ctx, width - padX - 66, footerDividerY + 84, 58, config.seal)
  }

  return canvas.toDataURL('image/png')
}

export async function downloadLetterAsPng(config: ChristmasCardConfig): Promise<void> {
  const dataUrl = await renderLetterPngDataUrl(config)
  if (!dataUrl) return

  const safeSlug =
    config.to
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'friend'

  const link = document.createElement('a')
  link.download = `merry-christmas-${safeSlug}.png`
  link.href = dataUrl
  link.click()
}
