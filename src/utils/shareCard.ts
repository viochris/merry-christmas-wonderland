import type { ChristmasCardConfig } from '../data/christmasJourneyData'

/**
 * Builds an official universal WhatsApp deep link (`https://api.whatsapp.com/send?text=...`)
 * that opens WhatsApp directly on Android, iOS, Windows/macOS WhatsApp Desktop, and WhatsApp Web
 * without being intercepted by generic OS share sheets or popup blockers.
 */
export function buildWhatsAppShareUrl(config: ChristmasCardConfig, shareUrl: string): string {
  const greeting = `Merry Christmas, ${config.to}!`
  const intro = `${config.from} sent you a Christmas greeting card with music and surprises.`
  const message = `${greeting}\n${intro}\n\nOpen your Christmas card here:\n${shareUrl}`
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`
}
