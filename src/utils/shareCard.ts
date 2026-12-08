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
    'Wishing you a warm, peaceful, and joyful holiday season. Please take a little moment to open this Christmas card I prepared for you:',
    '',
    shareUrl,
    '',
    `Warmest wishes,\n${config.from}`,
  ]
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(lines.join('\n'))}`
}
