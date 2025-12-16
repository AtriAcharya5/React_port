import React from 'react'
import avatar from'../assets/avatar.png'
const Home = () => {
  return (
    <div className='text-white flex w-full justify-between iteams-start p-10 md:p-20'>

        <div className='md:w-2/4 md:pt-10 '>
        <h1 className='text-3xl md:text-6xl font-bold flex leading-normal tracking-tighter'>Hello I am Anush</h1>
        <p className='text-sm md:text-2xl tracking-tight '>Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
            Nobis magnam, magni numquam impedit 
            saepe alias, vero quidem, totam perspiciatis
             cupiditate sint inventore. Iste tempora labore nulla repudiandae! Cum, sit in.</p>
        
        <button className='mt-5 md:md-10 text-white py-2 px-3 text-sm md:text-ld md:py-2 md:px-4 hover:opacity-85 duaration-300 hover:scale-105 front-semibold rounded-3xl bg-[#465697]'>Contact Me</button>
        </div>
        <div><img className='rounded-md w-3/5' src={avatar} alt='Image'></img></div>
    </div>
  )
}

export default Home