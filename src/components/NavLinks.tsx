//This component entails the list of the navbar links.
// Both desktop view and mobile menu view to use this component.

const links = [
  {label:"Home",href:"#home"},
  {label:"Services",href:"#services"},
  {label:"Products",href:"#products"},
  {label:"Pricing",href:"#pricing"},
  {label:"About",href:"#about"},
  {label:"Contact",href:"#contact"},
]

type NavLinksProps = {
  className?:string;
  onNavigate?:() => void;
}

export default function NavLinks ({className = "",onNavigate}: NavLinksProps){
  return(
    <ul className={className}>
      {links.map((link) => (
        <li key={link.href} className="[&:first-child>a]:text-purple">
          <a
            href={link.href}
            onClick={onNavigate}
            className="rounded-button px-2 py-1 font-medium text-navy transition-colors hover:text-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )

}