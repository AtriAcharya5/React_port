import React from 'react'
import { MdOutlineEmail } from "react-icons/md";
import {CiLinkedin} from "react-icons/ci"
import {FaGithub} from "react-icons/fa"
const Footer = () => {
  return (
    <div id='Footer' className='flex justify-around bg-green-500  text-white p-10 md:p-12 items-center'>

        <div>
            <h1 className='text-2xl md:text-6xl font-bold '>Contact</h1>
            <h3 className='text-sm md:text-2xl font-normal '>Feel Free to Ask</h3>
        </div>

        <ul className='text-sm md:text-xl'>
            <li className=''>
            <MdOutlineEmail size={30}/>
            anushacharya1@gmail.com
            </li>
            <li>
            <CiLinkedin size={30}/>
            LinkedInAnush
            </li>
            <li>
                <FaGithub size={30}/>
                anushacharyaGit
            </li>
        </ul>
    </div>
  )

}

export default Footer