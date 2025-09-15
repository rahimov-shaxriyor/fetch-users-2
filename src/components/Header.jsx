import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className="min-h-[3.75rem] bg-gray-600 text-white flex justify-center items-center mb-[1.875rem]">
          <div className="container">
            <Link to={'/'} className="font-semibold text-[1.25rem]">Travel vlog</Link>
          </div>
    </header>
  )
}

export default Header