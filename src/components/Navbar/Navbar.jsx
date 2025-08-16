import React from "react";
import { Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { Link , NavLink} from "react-router-dom";
import { useEffect , useState } from "react";



const notduplicated = [
    {
        to: "/about",
        name: "About"
    },
    {
        to: "/portfolio",
        name: "Portfolio"
    },
    {
        to: "/contact",
        name: "Contact"
    },

];





export default function TheNavbar() {



    const[isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
    function handleScroll() {

        if(window.scrollY >= 200 ){
            setIsScrolled(true)
        }else{
            setIsScrolled(false)
        }
}
document.addEventListener('scroll', handleScroll);
return () => {
    document.removeEventListener('scroll', handleScroll);
}
},[]
)




  return (
    <Navbar className={` bg-secondary text-white fixed w-full transition-all duration-300 z-999 ${!isScrolled && 'py-5'}`}>
      <NavbarBrand as={Link} to="/" >
        <span className="uppercase self-center whitespace-nowrap font-bold text-[30px] py-2.5 px-5">Start Framework</span>
      </NavbarBrand>
      <NavbarToggle />
      <NavbarCollapse className="background-transparent  flex-col justify-left i w-full">
        {
            notduplicated.map((item, index) =>
                 {
                return(
                    <NavbarLink key={index} as = {NavLink} to = {item.to} className="text-white text-lg uppercase font-bold">{item.name}</NavbarLink>
                );
            }
            )
        }
      </NavbarCollapse>
    </Navbar>
  );
}
