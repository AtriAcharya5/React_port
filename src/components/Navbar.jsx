import React, { useState } from 'react'
import {RiCloseLine,RiMenu2Line} from '@remixicon/react'
const Navbar = () => {
    const [menu,openMenu]=useState(false)
    const[showMenu,setShowMenu]=useState(true)
  return (
    <nav className='flex flex-wrap justify-between md:iteams-center text-white px-10 pt-6  md:px-20'>
<span className='text-xl font-bold tracking-wide mt-5'>Portfolio</span>

<ul className={` ${menu ? "block":"hidden"}
  mx-24 py-2 mt-4 font-semibold md:mt-5 px-2 rounded-xl bg-opacity-30 md:border-none text-center md:bg-treanparent
 md:static md:mx-0 md:flex gap-6`}>

    <a href="">
            <li className='text-medium transition-all duration-300 p-1 md:0'>About               
            </li>
    </a>

    <a href="">
    <li className='text-medium transition-all duration-300 p-1 md:0'>Experience</li>
</a>

<a href="">
    <li className='text-medium transition-all duration-300 p-1 md:0'>Project</li>
</a>

<a href="">
    <li className='text-medium transition-all duration-300 p-1 md:0'>Contact</li>
</a>

</ul>

{showMenu?(
    <RiMenu2Line size={30} className='md:hidden absoute right-10 top-6 transition-all duration-300 ' onClick={()=>
    {
        openMenu(!menu)
        setShowMenu(!showMenu)}
    }/>
):<RiCloseLine size={30}  className='md:hidden absoute right-10 top-6 transition-all duration-300 '/>}
    </nav>
  )
}

export default Navbar