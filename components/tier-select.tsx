'use client'

import { TIERS, TIER_ORDER, type ListingTier } from '@/lib/tiers'
import { CheckCircle2 } from 'lucide-react'

/**
 * Tier picker shared by all add-listing forms.
 *
 * Listing on LocalePak is FREE — the Free tier is offered whenever
 * the free quota is open (10 approved free listings per 90 days).
 * The selected plan's price is shown big and centered above the
 * cards, so the buyer always sees what they will pay; tapping a
 * different card updates it. The full price breakdown appears again
 * on the payment screen that follows for paid tiers.
 */
export default function TierSelect({
  value,
  onChange,
  freeQuotaOpen = true,
  freeQuotaNextOpenLabel = '',
}: {
  value: ListingTier
  onChange: (tier: ListingTier) => void
  /** False when the 10-per-90-day free quota is already full. */
  freeQuotaOpen?: boolean
  /** '15 Feb 2027' style label for when the next free listings open. */
  freeQuotaNextOpenLabel?: string
}) {
  // The selected plan's price, big and centered above the cards —
  // it updates the moment the buyer taps a different card.
  const selectedDef = TIERS[value]
  return (
    <div className="space-y-3">
      <p className="block text-xs font-bold text-slate-700">Choose your listing plan *</p>
      <div className="text-center rounded-2xl border-2 border-emerald-600 bg-emerald-50 py-4 px-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
          {selectedDef.label} plan
        </p>
        <p className="text-3xl font-extrabold text-emerald-700 mt-1">
          {value === 'free' ? 'Free' : `PKR ${selectedDef.price}`}
        </p>
        <p className="text-[11px] text-slate-600 font-semibold mt-0.5">{selectedDef.tagline}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3" role="radiogroup" aria-label="Listing plan">
        {TIER_ORDER.map((tier) => {
          const def = TIERS[tier]
          const selected = value === tier
          const disabled = tier === 'free' && !freeQuotaOpen
          return (
            <button
              key={tier}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={disabled}
              onClick={() => onChange(tier)}
              className={`text-left rounded-2xl border-2 p-4 transition-all ${
                disabled
                  ? 'border-slate-200 bg-slate-50 opacity-70 cursor-not-allowed'
                  : selected
                    ? 'border-emerald-600 bg-emerald-50 shadow-md cursor-pointer'
                    : 'border-slate-200 bg-white hover:border-emerald-300 cursor-pointer'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-extrabold text-slate-900 text-sm">{def.label}</span>
                {selected && !disabled && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
              </div>
              <p className="text-[11px] text-slate-500 font-semibold mt-0.5">{def.tagline}</p>
              {disabled ? (
                <p className="text-[11px] text-amber-700 font-semibold leading-snug mt-2">
                  Free quota filled — next free listings open {freeQuotaNextOpenLabel}. Choose a fast-track plan to
                  list now.
                </p>
              ) : (
                <ul className="mt-2 space-y-1">
                  {def.features.map((f) => (
                    <li key={f} className="text-[11px] text-slate-600 leading-snug">• {f}</li>
                  ))}
                </ul>
              )}
            </button>
          )
        })}
      </div>
      <p className="text-[11px] text-slate-400">
        Free listings are reviewed and approved within the free quota (10 approved free listings per 90 days).
        Fast-track plans are verified by our team before your listing is approved. Free and Basic listings cannot
        be edited after submission — Premium and Featured listings can request edits from your dashboard.
      </p>
    </div>
  )
}
