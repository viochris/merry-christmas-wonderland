import type { ChristmasCardConfig } from '../data/christmasJourneyData'

/**
 * Builds an official universal WhatsApp deep link (`https://api.whatsapp.com/send?text=...`)
 * that opens WhatsApp directly on Android, iOS, Windows/macOS WhatsApp Desktop, and WhatsApp Web
 * without being intercepted by generic OS share sheets or popup blockers.
 */
export function buildWhatsAppShareUrl(config: ChristmasCardConfig, shareUrl: string): string {
  const lines = [
    `*Merry Christmas, ${config.to}!*`,
    '',
    'I put together an interactive Christmas card for you. Open the link when you have a moment to wipe the snowy window, trim the tree, shake the snow globe, and read my note inside:',
    '',
    shareUrl,
    '',
    `Warmest wishes,\n${config.from}`,
  ]
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(lines.join('\n'))}`
}
