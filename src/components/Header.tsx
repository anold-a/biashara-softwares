import {useEffect,useState} from "react"
import logo from '../assets/logo.png' 
import Button from './Button'
import NavLinks from './NavLinks'



export default function Header(){
  const [openMenu,setOpenMenu] = useState(false);

  useEffect(() => {
    if (!openMenu) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [openMenu])

  return(
    <header className="border-b border-borders bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top">
          <img src={logo} alt="Biashara Softwares Logo" className="h-8 w-auto"/>
        </a>
        <nav aria-label="Main" className="hidden lg:block">
         <NavLinks  className="flex items-center gap-6"/>
        </nav>

      <Button className="!hidden lg:!inline-flex">Get a quote</Button>
        <button
         type="button"
          aria-expanded={openMenu}
          aria-controls="mobile-nav"
          aria-label={openMenu ? 'Close menu' : 'Open menu'}
          onClick={() => setOpenMenu((open) => !open)}
          className="rounded-button p-2 text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple lg:hidden"
        >
          <span aria-hidden="true" className="text-2xl leading-none">
            {openMenu ? '✕' : '☰'}
          </span>
        </button>

      </div>
        {openMenu && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-borders px-6 py-4 lg:hidden">
          <NavLinks
            className="flex flex-col gap-2"
            onNavigate={() => setOpenMenu(false)}
          />
          <Button className="mt-4 w-full">Get a quote</Button>
        </nav>
      )}
    </header>
  )

}