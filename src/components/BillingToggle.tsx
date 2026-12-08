import type { Billing } from '../data/plans'

interface BillingToggleProps {
  value: Billing
  onChange: (billing: Billing) => void
}

const options: { value: Billing; label: string }[] = [
  { value: 'one-off', label: 'One-off' },
  { value: 'monthly', label: 'Monthly' },
]

export default function BillingToggle({ value, onChange }: BillingToggleProps) {
  return (
    <div
      role="group"
      aria-label="Billing type"
      className="inline-flex rounded-full border border-borders bg-white p-1"
    >
      {options.map((option) => {
        const active = value === option.value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`cursor-pointer rounded-full px-5 py-2 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple ${
              active ? 'bg-navy text-white' : 'text-muted-text hover:text-navy'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}