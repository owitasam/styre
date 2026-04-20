import React from 'react'
import { FaOpencart } from "react-icons/fa";
import { IoMdSearch, IoMdPerson } from "react-icons/io";


const Navbar = () => {

  const navItems = [
    { name: 'Home', link: '#' },
    { name: 'Shop', link: '/Shop' },
    { name: 'About', link: '/About' },
    { name: 'Contact', link: '/Contact' },
  ];
  
  return (
    <div className=' flex justify-around mx-auto bg-bg-primary w-full text-white p-2 items-center h-16 md:h-18 shadow' >
        <div><a href="#"><img src="/logoSM.png" alt="STYRE Logo"  className='w-16'/></a>
        </div>
        <div className='md:flex gap-3 text-md font-light hidden font-Montserrat'>
          {navItems.map((item, index) => (
            <a key={index} href={item.link} className='hover:text-gray-400 transition duration-300'>
              {item.name}
            </a>
          ))}
        </div>
        <div className='hidden md:flex gap-5 text-2xl'>
          <button><FaOpencart /></button>
          <button><IoMdSearch /></button>
          <button><IoMdPerson /></button>
        </div>
    </div>
  )
}

export default Navbar