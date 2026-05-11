import React from 'react'
import {NavLink} from 'react-router'


const Head = () => {

  const items = [
    { name: "Home", path: "/"},
    { name: "Practice", path: "/practice"},
    { name: "Learn", path: "/learn"},
    { name: "Dashboard", path: "/dashboard"},
  ]

  return (
    <div className='backdrop-blur-2xl shadow-xl py-1 border-b border-(--base-border)'>
      <ul className="flex flex-row justify-evenly w-full mx-auto mt-0  items-center  text-(--text-heading) ">

      {items.map((item, i) => {

        const Icon = item.icon

        return (
          <NavLink
            key={i}
            to={item.path}
            className={({ isActive }) =>
              `relative flex items-center rounded-2xl cursor-pointer font-medium tracking-wide group hover:text-(--primary-color) transition-all duration-300 hover:shadow-2xl
              ${isActive ? "text-(--primary-color)" : ""}`
            }
          >
            {item.name}

          </NavLink>
        )
      })}
    </ul>
    </div>
   
  )
}

export default Head
