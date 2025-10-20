import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="w-full bg-white/10 backdrop-blur-md shadow-lg  border-white/20">
      <nav className="flex justify-center gap-12 py-4 text-white text-lg font-medium">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `transition duration-300 ease-in-out px-4 py-2 rounded-lg ${isActive
              ? 'bg-cyan-500 text-white shadow-md scale-105'
              : 'hover:bg-white/20 hover:scale-105'
            }`
          }
        >
          🏠 Home
        </NavLink>
        <NavLink
          to="/pastes"
          className={({ isActive }) =>
            `transition duration-300 ease-in-out px-4 py-2 rounded-lg ${isActive
              ? 'bg-cyan-500 text-white shadow-md scale-105'
              : 'hover:bg-white/20 hover:scale-105'
            }`
          }
        >
          📝 All Notes
        </NavLink>
      </nav>
    </div>

  )
}

export default Navbar