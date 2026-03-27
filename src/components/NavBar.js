import React from 'react'
import { NavLink } from 'react-router-dom'

const NavBar = () => {
  return (
    <div className='flex items-center justify-center  font-semibold text-blue-600 mt-[50px] flex-row gap-[170px] place-content-between'>
        <NavLink
         to="/">
            Home

        </NavLink>
        <NavLink
        to="/pastes">
          pastes
        </NavLink>
      
    </div>
  )
}

export default NavBar
