import { useState } from "react";
import {
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import logo from "../assets/llogo.png";
const navLinks = [
  {
    name: "Home",
    href: "#home",
    active: true,
  },
  {
    name: "Services",
    href: "#services",
  },
  {
    name: "AI Solutions",
    href: "#ai",
  },
  {
    name: "Contact",
    href: "#contact",
  },
];
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const section = document.getElementById(
      id.replace("#", "")
    );
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 96,
        behavior: "smooth",
      });
    }
    setMenuOpen(false);
  };
  return (
    <nav className="
      fixed top-0 left-0 w-full z-50
      bg-[#071423]/95 backdrop-blur-xl
      border-b border-white/10
      shadow-lg
    ">
      <div className="
        absolute left-1/2 top-0
        -translate-x-1/2
        w-[500px] h-[180px]
        bg-blue-500/20
        blur-[130px]
        rounded-full
        pointer-events-none
      "/>
      <div className="
        relative max-w-7xl mx-auto
        h-24 px-8
        flex items-center
        justify-between
      ">


        {/* Logo */}
        <a
          href="#home"
          onClick={(e)=>scrollToSection(e,"#home")}
          className="flex items-center"
        >
          <img
            src={logo}
            alt="SoftTechCloud"
            className="
              h-20 w-auto
              object-contain
              transition duration-300
              hover:scale-105
            "
          />
        </a>



        {/* Desktop Menu */}
        <ul className="
          hidden lg:flex
          items-center
          gap-3
        ">

          {navLinks.map((item)=>(

            <li key={item.name}>

              <a
                href={item.href}
                onClick={(e)=>scrollToSection(e,item.href)}
               className={`
  group
  relative
  px-6 py-4
  rounded-2xl
  font-medium
  transition-all
  duration-300

  ${
    item.active
    ?
    "bg-blue-500/10 border border-blue-500/50 text-white shadow-lg shadow-blue-500/20"
    :
    "text-slate-300 hover:text-white"
  }
`}
              >
                {item.name}


               {!item.active && (

  <span
    className="
      absolute
      left-1/2
      -bottom-1
      h-[2px]
      w-0
      -translate-x-1/2
      rounded-full
      bg-cyan-400
      transition-all
      duration-300
      group-hover:w-10
    "
  ></span>

)} </a>
            </li>

          ))}

        </ul>
        <a
          href="#contact"
          onClick={(e)=>scrollToSection(e,"#contact")}
          className="
            hidden lg:flex
            items-center gap-3
            rounded-2xl
            bg-gradient-to-r
            from-blue-600
            to-cyan-500
            px-9 py-4
            font-semibold
            text-white
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-xl
            hover:shadow-cyan-500/30
          "
        >

          Get In Touch

          <ArrowRight size={18}/>

        </a>
        <button
          onClick={()=>setMenuOpen(!menuOpen)}
          className="
            lg:hidden
            text-white
          "
        >

          {
            menuOpen
            ?
            <X size={30}/>
            :
            <Menu size={30}/>
          }

        </button>
      </div>
      {
        menuOpen && (

          <div className="
            lg:hidden
            border-t
            border-white/10
            bg-[#071423]
          ">
            <div className="
              px-6 py-6
              flex flex-col
              gap-5
            ">
              {
                navLinks.map((item)=>(

                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e)=>scrollToSection(e,item.href)}
                    className="
                      px-4 py-3
                      rounded-xl
                      text-slate-300
                      transition
                      hover:bg-blue-500/10
                      hover:text-white
                    "
                  >
                    {item.name}

                  </a>

                ))
              }
              <a
                href="#contact"
                onClick={(e)=>scrollToSection(e,"#contact")}
                className="
                  mt-2
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-gradient-to-r
                  from-blue-600
                  to-cyan-500
                  py-4
                  font-semibold
                  text-white
                "
              >
                Get In Touch
                <ArrowRight size={18}/>
              </a>
            </div>
          </div>
        )
      }
    </nav>
  );
} 