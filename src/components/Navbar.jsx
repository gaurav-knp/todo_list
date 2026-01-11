import React from 'react'

const Navbar = () => {
  return (
    <div className=''>
        <nav className='flex md:justify-around p-2 justify-between  items-center bg-violet-800 text-white'>
            <h2 className='text-2xl font-bold'>iTask</h2>
            <ul className='flex gap-20'>
                <li className='hover:font-bold hover:cursor-pointer transition-all'>Home</li>
                <li className='hover:font-bold hover:cursor-pointer transition-all'>Show Tasks</li>
            </ul>
        </nav>
    </div>
  )
}

export default Navbar
