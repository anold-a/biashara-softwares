import logo from '../assets/logo.png' 
import Button from './Button'
import NavLinks from './NavLinks'



export default function Header(){
  return(
    <header className="border-b border-borders bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top">
          <img src={logo} alt="Biashara Softwares Logo" className="h-8 w-auto"/>
        </a>
        <nav aria-label="Main">
         <NavLinks  className="flex items-center gap-6"/>
        </nav>

        <Button>Get a quote</Button>
      </div>
    </header>
  )

}