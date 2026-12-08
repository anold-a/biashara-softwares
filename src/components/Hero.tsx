import Button from "./Button"
import mascort from '../assets/mascots.png'

export default function HeroSection(){
  return (
    <section className="flex flex-col items-center gap-12 px-6 py-10 md:px-10 md:py-16 lg:flex-row lg:gap-16 lg:p-20">
    <div className="min-w-0 text-center lg:text-left">
      
        <p className="inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/10 px-3 py-1 text-sm font-medium text-orange">
  <span aria-hidden="true" className="size-2 rounded-full bg-orange" />
  Smart Tech For Business
</p>
        <h1 className="font-bold text-4xl md:text-5xl mt-3"
        >
          Take your business <br className="hidden md:block"  /> <span className="text-purple">online</span>,the smart way.
        </h1>
        <p className="mt-3 text-base text-muted-text md:text-xl">Websites,web apps and mobile apps for Kenyan businesses,<br className="hidden md:block" />built fast,ready for for M-PESA,and supported by a local team.</p>
        <div className="mt-4 flex flex-col md:flex-row gap-5"> 
        <Button>Start your project</Button>
        <Button variant="secondary">See our work</Button>
        </div>

        <div className="mt-5 flex flex-col items-center gap-5 md:flex-row md:justify-center">
         <p className="flex items-center gap-2">
  <span
    aria-hidden="true"
    className="flex size-5 shrink-0 items-center justify-center rounded-full bg-purple/10 text-xs text-purple"
  >
    &#10003;
  </span>
  Mobile-friendly
</p>
          <p className="flex items-center gap-2">
  <span
    aria-hidden="true"
    className="flex size-5 shrink-0 items-center justify-center rounded-full bg-purple/10 text-xs text-purple"
  >&#10003;</span>M-PESA ready</p>
          <p className="flex items-center gap-2">
  <span
    aria-hidden="true"
    className="flex size-5 shrink-0 items-center justify-center rounded-full bg-purple/10 text-xs text-purple"
  >&#10003;</span>Local support</p>
        </div>
        </div>
      

<div className="relative size-95 shrink-0">
  
  <div className="flex size-full items-center justify-center rounded-full bg-purple/10">
    <img
      src={mascort}
      alt="Biashara Softwares mascot"
      className="h-100 w-auto"
    />
  </div>

  <span className="absolute -left-20 top-8 flex items-center gap-2 rounded-button border border-borders bg-white px-3 py-3 text-sm font-medium text-navy shadow-sm">
  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-orange" />
  Site launched<br></br>
  Kawa House . 2min ago
</span>

  <span className="absolute bottom-13 -right-13 flex items-center gap-2 rounded-button border border-borders bg-white px-3 py-1 text-sm font-medium text-navy shadow-sm">
     <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-orange" />
    New order via M-PESA<br></br>
    KES 2,450 . Duka Fresh
  </span>
</div>

    
    </section>
  )
}