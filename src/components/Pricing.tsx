import { useState } from 'react'
import { plans } from '../data/plans'
import type { Billing } from '../data/plans'
import PricingCard from './ PricingCard'
import BillingToggle from './BillingToggle'


export default function Pricing() {
  const [billing, setBilling] = useState<Billing>('one-off')

  return (
    <section id="pricing" className="bg-lavender px-6 py-16">
      <p className="text-purple flex items-center justify-center">PRICING</p>
      <h1  className="text-4xl text-purple/120 flex items-center justify-center font-bold">Simple pricing for every stage</h1>
      <p  className=" flex items-center justify-center mt-3 text-base text-muted-text md:text-xl">Pick a package that fits your business today.You can always grow into the next one.</p>
        <div className="mt-8  flex items-center justify-center">
          <BillingToggle value={billing} onChange={setBilling} />
        </div>
      <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-1 lg:grid-cols-3">
        {plans.map((plan) => (
          <PricingCard key={plan.id} plan={plan} billing={billing} />
        ))}
      </div>
    </section>
  )
}
