import React from 'react'
import an from'../assets/an.jpg'

import { IoArrowForward } from "react-icons/io5"; // Fixed import

const About = () => {
  return (
    <div className='text-white md:flex overflow-hidden items-center md:flex-wrapmd:justify-center bg-black shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12'>
        <div>
            <h2 className='text-2xl md:text-4xl font-bold'>About</h2>
       <div className='md:flex flex-wrap flex-col md:flex-row items-center'>
        <img className='md:h-80' src={an}/>
      
      <ul>
        <div className='flex gap-3 py-4 '>

<IoArrowForward size={30} className="mt-1" />

            <span className='w-98'>
                <h1 className='text-xl md:text-2xl front-semibold leading-tight'>Backend Developer</h1>
                <p className='text-sm md:text-md lead'>Lorem ipsum dolor sit amet consectetur, adipisicing . 
                    Dolorem iste ipsum rem dolore, obcaecati dignissimos error repellat voluptatem ea  dolor.
                     Ea quam mollitia aliquid, cum tenetur repellat,delectus,elit.
                     tempora eligendi optio rem, sit eius provident recusandae sapiente sed fugit corrupti.</p>
            </span>
        </div>

          <div className='flex gap-3 py-4 '>

            <IoArrowForward size={30} className="mt-1"/>

            <span className='w-98'>
                <h1 className='text-xl md:text-2xl front-semibold leading-tight'>Frontend_Developer</h1>
                <p className='text-sm md:text-md lead'>Lorem ipsum dolor sit amet consectetur, adipisicing . 
                    Dolorem iste ipsum rem dolore, obcaecati dignissimos error repellat voluptatem ea  dolor.
                      Lorem ipsum dolor sit amet consectetur.lorem6ellat,delectus,elit.
                     tempora eligendi optio rem, sit eius provident recusandae sapiente sed fugit corrupti.</p>
            </span>
        </div>

          <div className='flex gap-3 py-4 '>

            <IoArrowForward size={30} className="mt-1"/>

            <span className='w-98'>
                <h1 className='text-xl md:text-2xl front-semibold leading-tight'>UI/UX Developer</h1>
                <p className='text-sm md:text-md lead'>Lorem ipsum dolor sit amet consectetur, adipisicing . 
                   adipisicing elit. Totam natus, qui tenetur eveniet accusamus praesentium. tus?                 
                     tempora eligendi optio rem, sit eius provident recusandae sapiente sed fugit corrupti.</p>
            </span>
        </div>
      </ul>
      
       </div>
        </div>
    </div>
  )
}

export default About





