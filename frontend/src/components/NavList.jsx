import React from 'react'
import { BookOpen, Home, LayoutDashboard, BrainCircuit, Code , Icon } from 'lucide-react'
import {NavLink} from 'react-router'


const NavList = () => {

  const items = [
    { name: "Home", path: "/", icon: Home },
    { name: "Practice", path: "/practice", icon: Code },
    { name: "Learn", path: "/learn", icon: BookOpen },
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "AskAI", path: "/askai", icon: BrainCircuit }
  ]

  return (
    <div className='backdrop-blur-2xl bg-linear-to-b from-zinc-800 via-black to-zinc-800 shadow-2xl rounded-4xl py-2 px-4 '>
      <ul className="flex md:flex-row flex-col justify-evenly px-4 gap-2 w-full mx-auto mt-0  items-center  text-(--text-heading) ">

      {items.map((item, i) => {

        const Icon = item.icon

        return (
          <NavLink
            key={i}
            to={item.path}
            className={({ isActive }) =>
              `relative flex items-center rounded-4xl cursor-pointer font-medium tracking-wide group hover:text-(--primary-color) w-full px-6 py-3 md:py-2 bg-(--secondary-color)/10 md:bg-transparent transition-all duration-500 ease-out hover:scale-105 hover:translate-y-1 hover:shadow-2xl gap-2 hover:rotate-x-360
              ${isActive ? "text-(--primary-color)" : ""}`
            }
          >
            <Icon
              size={18}
              className="transition group-hover:text-(--primary-color)"
            />

            {item.name}

          </NavLink>
        )
      })}
    </ul>
    </div>
   
  )
}


export default NavList