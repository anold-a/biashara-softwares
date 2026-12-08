import type { Billing, Plan } from '../data/plans'
import { formatPrice } from '../data/plans'
import Button from './Button'

interface PricingCardProps {
  plan: Plan
  billing: Billing
}

export default function PricingCard({ plan, billing }: PricingCardProps) {
  const other: Billing = billing === 'one-off' ? 'monthly' : 'one-off'

  return (
    <article
      className={`relative flex flex-col rounded-card bg-white p-8 ${
        plan.highlighted
          ? 'border-2 border-purple shadow-xl shadow-purple/10'
          : 'border border-borders'
      }`}
    >
      {plan.badge && (
        <span className="absolute -top-3 left-6 rounded-full bg-orange px-3 py-1 text-xs font-semibold text-white">
          {plan.badge}
        </span>
      )}

      <h3 className="text-2xl font-extrabold text-navy">{plan.name}</h3>
      <p className="mt-2 text-muted-text">{plan.description}</p>

      <div className="mt-6">
        {plan.price ? (
          <>
            <p className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-navy">
                {formatPrice(plan.price[billing])}
              </span>
              <span className="text-muted-text">
                {billing === 'one-off' ? 'one-off' : '/month'}
              </span>
            </p>
            <p className="mt-1 text-sm text-muted-text">
              or {formatPrice(plan.price[other])}
              {other === 'monthly' ? '/month' : ' one-off'}
            </p>
          </>
        ) : (
          <>
            <p className="text-4xl font-extrabold text-navy">Let&apos;s talk</p>
            <p className="mt-1 text-sm text-muted-text">{plan.priceNote}</p>
          </>
        )}
      </div>

      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 text-navy">
            <span
              aria-hidden="true"
              className="flex size-5 shrink-0 items-center justify-center rounded-full bg-purple/10 text-xs text-purple"
            >
              &#10003;
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <Button
        variant={plan.highlighted ? 'primary' : 'secondary'}
        className="mt-8 w-full"
      >
        {plan.cta}
      </Button>
    </article>
  )
}