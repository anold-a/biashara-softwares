# Biashara Softwares: Hero and Pricing

The hero and pricing sections of the Biashara Softwares website, built for the Frontend Developer Intern task.

**Live site:** https://biashara-softwares-two.vercel.app/
**Repository:** https://github.com/anold-a/biashara-softwares

## Tech stack

- React + TypeScript (Vite)
- Tailwind CSS v4 with design tokens in `src/index.css`
- Inter font
- pnpm

## Run it locally

```bash
pnpm install
pnpm dev
```

Then open the local URL that Vite prints. To make a production build:

```bash
pnpm build
pnpm preview
```

## Features

- Responsive at 390px, 768px and 1280px, checked at the widths in between
- Pricing cards rendered from one `plans` array
- One-off / Monthly toggle that changes the prices on the cards
- Mobile menu on tablet and mobile: opens and closes with the menu button, closes on Escape and when a link is clicked
- Accessibility basics: semantic HTML, alt text, visible focus states, real buttons, `aria-expanded` and `aria-pressed` where needed

## Project structure

```
src/
  assets/              logo and mascot
  components/
    Header.tsx         logo, nav, menu button (owns menu state)
    NavLinks.tsx       link list shared by desktop and mobile nav
    HeroSection.tsx
    Pricing.tsx        owns billing state, maps over plans
    BillingToggle.tsx  controlled: receives value and onChange
    PricingCard.tsx    one card from a plan and the billing mode
    Button.tsx         shared primary/secondary styles and focus ring
  data/
    plans.ts           Plan and Billing types, plans array, formatPrice
  App.tsx
  index.css            Tailwind import and design tokens
```

## Decisions

- **Vite, not Next.js.** It is a single page with no routing or server, and the starter already used Vite.
- **State lives where it is needed.** `billing` is in `Pricing` because the toggle and the cards share it. `menuOpen` is in `Header` because nothing else uses it.
- **Hamburger menu up to `lg` (1024px).** The brief wants the menu button on tablet, so the desktop nav only appears from `lg`.
- **Toggle as two buttons with `aria-pressed`,** inside a labelled `role="group"`. They are real buttons, so keyboard use works without extra code.
- **Prices are numbers in the data,** formatted in one `formatPrice` helper. The Custom plan has `price: null` and shows "Let's talk".
- **Monthly mode swaps the prices.** The big price becomes the monthly amount with `/month`, and the line below shows the one-off amount. The brief only says the prices change, so this is my reading of it.
- **Design tokens as Tailwind theme variables,** so components use `bg-purple` or `text-navy` and never raw hex values.
- **Button variants for colour.** `className` on `Button` is only for layout, which avoids class conflicts.

## What I would improve with more time

- Trap focus inside the mobile menu and return focus to the menu button when it closes
- Animate the menu and the price change
- Add tests for the toggle and the menu
- Check colour contrast on the orange badge
- Self-host the font to avoid a layout shift

Prices shown are sample data for this task only.