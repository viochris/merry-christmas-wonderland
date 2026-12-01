import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { soundEngine } from '../audio/soundEngine'
import {
  CALLIGRAPHY_FONT_OPTIONS,
  HOLIDAY_QUOTES,
  LETTER_PRESETS,
  PAPER_STYLE_OPTIONS,
  type CalligraphyFontId,
  type ChristmasCardConfig,
  type PaperStyleId,
  type WaxSealEmblemId,
} from '../data/christmasJourneyData'
import { downloadLetterAsPng } from '../utils/exportLetterPng'
import { buildWhatsAppShareUrl } from '../utils/shareCard'
import { WhatsAppGlyph } from './moments/MomentFiresideCard'

interface PersonalizeStudioModalProps {
  readonly isOpen: boolean
  readonly config: ChristmasCardConfig
  readonly buildShareUrlFor: (cfg: ChristmasCardConfig) => string
  readonly onApply: (next: ChristmasCardConfig) => void
  readonly onClose: () => void
  readonly onTriggerConfetti: () => void
}

export function PersonalizeStudioModal({
  isOpen,
  config,
  buildShareUrlFor,
  onApply,
  onClose,
  onTriggerConfetti,
}: PersonalizeStudioModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)

  const [to, setTo] = useState(config.to)
  const [from, setFrom] = useState(config.from)
  const [bodyText, setBodyText] = useState(config.paragraphs.join('\n\n'))
  const [paper, setPaper] = useState<PaperStyleId>(config.paper)
  const [font, setFont] = useState<CalligraphyFontId>(config.font)
  const [seal, setSeal] = useState<WaxSealEmblemId>(config.seal)
  const [includeSeal, setIncludeSeal] = useState<boolean>(config.includeSeal)
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null)

  useEffect(() => {
    if (!isOpen) return
    setTo(config.to)
    setFrom(config.from)
    setBodyText(config.paragraphs.join('\n\n'))
    setPaper(config.paper)
    setFont(config.font)
    setSeal(config.seal)
    setIncludeSeal(config.includeSeal)
    setCopiedMsg(null)
    closeBtnRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, config, onClose])

  if (!isOpen || typeof document === 'undefined') return null

  const assembleDraft = (): ChristmasCardConfig => {
    const parsedParas = bodyText
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean)
    return {
      to: to.trim() || 'Dear Friend',
      from: from.trim() || 'With Warmest Wishes',
      paragraphs:
        parsedParas.length > 0 ? parsedParas : LETTER_PRESETS[0]!.paragraphs,
      paper,
      font,
      seal,
      includeSeal,
    }
  }

  const handleSaveAndClose = (e: React.FormEvent) => {
    e.preventDefault()
    const next = assembleDraft()
    soundEngine.playUnwrapFanfare()
    onApply(next)
    onTriggerConfetti()
    onClose()
  }

  const handleCopyPersonalizedUrl = async () => {
    const next = assembleDraft()
    onApply(next)
    const url = buildShareUrlFor(next)
    try {
      await navigator.clipboard.writeText(url)
      soundEngine.playUnwrapFanfare()
      onTriggerConfetti()
      setCopiedMsg('Shareable link copied! Send it to your recipient anytime.')
    } catch {
      setCopiedMsg('Link updated in your browser address bar!')
    }
  }

  const handleExportPngFromStudio = async () => {
    const next = assembleDraft()
    onApply(next)
    soundEngine.playUnwrapFanfare()
    await downloadLetterAsPng(next)
    setCopiedMsg('High-resolution PNG keepsake downloaded!')
  }

  const liveDraft = assembleDraft()
  const liveShareUrl = buildShareUrlFor(liveDraft)
  const liveWhatsAppUrl = buildWhatsAppShareUrl(liveDraft, liveShareUrl)

  return createPortal(
    <div
      className="journey-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="studio-modal-dialog">
        <div className="studio-modal-header">
          <div>
            <p className="studio-kicker">Edit Your Card</p>
            <h2 id="studio-modal-title" className="studio-heading">
              Edit Name, Message &amp; Card Style
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close-pill"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSaveAndClose} className="studio-form-grid">
          <div className="studio-two-col">
            <div className="studio-field">
              <label htmlFor="studio-to-input">To (Recipient Name)</label>
              <input
                id="studio-to-input"
                type="text"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="e.g., Claire or Maya & Family"
                maxLength={50}
              />
            </div>

            <div className="studio-field">
              <label htmlFor="studio-from-input">From (Your Name)</label>
              <input
                id="studio-from-input"
                type="text"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                placeholder="e.g., Silvio Christian"
                maxLength={50}
              />
            </div>
          </div>

          <div className="studio-field">
            <label htmlFor="studio-letter-textarea">
              Your Message (press Enter twice for a new paragraph)
            </label>
            <textarea
              id="studio-letter-textarea"
              rows={4}
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              maxLength={1400}
            />
            <div className="studio-presets-block">
              <div className="studio-presets-header">
                <span className="preset-hint">Quick message templates (choose any mood):</span>
                <button
                  type="button"
                  className="random-wish-pill"
                  onClick={() => {
                    soundEngine.playPop()
                    const q1 = HOLIDAY_QUOTES[Math.floor(Math.random() * HOLIDAY_QUOTES.length)]!
                    const base = LETTER_PRESETS[Math.floor(Math.random() * LETTER_PRESETS.length)]!
                    setBodyText([q1, ...base.paragraphs.slice(1)].join('\n\n'))
                  }}
                >
                  Mix Random Wish ↻
                </button>
              </div>
              <div className="studio-preset-chips">
                {LETTER_PRESETS.map((tpl) => (
                  <button
                    key={tpl.label}
                    type="button"
                    className="mini-filter-pill"
                    onClick={() => {
                      soundEngine.playPop()
                      setBodyText(tpl.paragraphs.join('\n\n'))
                    }}
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 1. Card Style Picker */}
          <div className="studio-field">
            <span className="studio-section-label">1. Card Style</span>
            <div className="studio-paper-cards">
              {PAPER_STYLE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`studio-choice-card ${paper === opt.id ? 'is-chosen' : ''}`}
                  onClick={() => {
                    soundEngine.playBulbChime(2)
                    setPaper(opt.id)
                  }}
                >
                  <strong>{opt.name}</strong>
                  <span>{opt.subtitle}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Font Style Picker */}
          <div className="studio-field">
            <span className="studio-section-label">2. Font Style</span>
            <div className="studio-font-cards">
              {CALLIGRAPHY_FONT_OPTIONS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`studio-choice-card ${font === f.id ? 'is-chosen' : ''}`}
                  onClick={() => {
                    soundEngine.playPop()
                    setFont(f.id)
                  }}
                >
                  <span
                    className="font-sample-glyph"
                    style={{ fontFamily: f.cssFamily }}
                  >
                    Aa
                  </span>
                  <strong>{f.name}</strong>
                  <span>{f.mood}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="studio-seal-row">
            <label className="studio-checkbox-label">
              <input
                type="checkbox"
                checked={includeSeal}
                onChange={(e) => setIncludeSeal(e.target.checked)}
              />
              <span>Show Red Wax Seal</span>
            </label>

            <div className="studio-seal-select-wrap">
              <label htmlFor="studio-seal-select">Seal Icon:</label>
              <select
                id="studio-seal-select"
                value={seal}
                onChange={(e) => setSeal(e.target.value as WaxSealEmblemId)}
              >
                <option value="star">Star</option>
                <option value="reindeer">Reindeer</option>
                <option value="pine">Pine Tree</option>
                <option value="bell">Bell</option>
              </select>
            </div>
          </div>

          {copiedMsg && (
            <p className="keepsake-toast-pill" role="status" aria-live="polite">
              {copiedMsg}
            </p>
          )}

          <div className="studio-bottom-actions">
            <a
              href={liveWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-festive-whatsapp whatsapp-direct-link"
              onClick={() => {
                onApply(liveDraft)
                soundEngine.playUnwrapFanfare()
                onTriggerConfetti()
                setCopiedMsg('Opening WhatsApp with your Christmas card!')
              }}
            >
              <WhatsAppGlyph />
              <span>Share via WhatsApp</span>
            </a>

            <button
              type="button"
              className="btn-festive-secondary"
              onClick={() => void handleCopyPersonalizedUrl()}
            >
              Copy Share Link
            </button>

            <button
              type="button"
              className="btn-festive-secondary"
              onClick={() => void handleExportPngFromStudio()}
            >
              Download PNG
            </button>

            <button type="submit" className="btn-festive-primary">
              Save &amp; Preview
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  )
}
