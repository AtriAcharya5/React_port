// import React from 'react'
// import {FaCss3, FaFigma,FaHtml5,FaJs, FaReact} from "react-icons/fa";
// import { SiRedis } from "react-icons/si";
// import { FaGoogle } from 'react-icons/fa';
// import { SiMongodb } from 'react-icons/si';
// import { RiNetflixFill } from '@remixicon/react';
// import { FaAmazon } from 'react-icons/fa';

// const Experience = () => {
//   return (
//     <div id='Experience' className='p-10 md:p-24'>

//         <h1 className='text-2xl md:text-4xl text-white front-bold'>Experience</h1>
//         <div className='flex flex-wrap items-center justify-around'>
//         <div className='flex flex-wrap md:w-2/5 gap-8 md:p-12 py-10'>
      
//         <span className='p-3 bg-zinc-950 items-center rounded-2xl'>
//             <FaHtml5 color='#E34F26' size={50}/>
//         </span>

//          <span className='p-3 bg-zinc-950 items-center rounded-2xl'>
//             <FaCss3 color='#E35F26' size={50}/>
//         </span>

//          <span className='p-3 bg-zinc-950 items-center rounded-2xl'>
//             <FaReact color='#E34F26' size={50}/>
//         </span>

//          <span className='p-3 bg-zinc-950 items-center rounded-2xl'>
//             <FaJs color='#E34F26' size={50}/>
//         </span>

//          <span className='p-3 bg-zinc-950 items-center rounded-2xl'>
//             <FaFigma color='#F24E1E' size={50}/>
//         </span>

//          <span className='p-3 bg-zinc-950 items-center rounded-2xl'>
//             <SiMongodb color='green' size={50}/>
//         </span>

//          <span className='p-3 bg-zinc-950 items-center rounded-2xl'>
//             <SiRadis color='FF4438' size={50}/>           
//         </span>

//     </div>


// {/* experience section */}
// <div className='flex gap-10 bg-slate-950 bg-opacity-45 rounded-lg items-center'>
//     <FaGoogle color='#4285f4' size={50}/>
//      <span className='text-white'>
//                 <h2 className='leadinf-tight'>Software Engineer,Google</h2>
//                 <p className='text-sm leading-tight front-thin'>July 2022 -Present</p>
//                 <ul className='text-sm p-2'>
//                     <li>Work as Software Developer</li>
//                     <li>Sinior SDE Developer</li>
//                 </ul>
//             </span>
// </div>


// <div className='flex gap-10 bg-slate-950 bg-opacity-45 rounded-lg items-center'>
//     <FaNetflx color='#E50914' size={50}/>
//      <span className='text-white'>
//                 <h2 className='leadinf-tight'>Software Engineer,Netflix</h2>
//                 <p className='text-sm leading-tight front-thin'>July 2022 -Present</p>
//                 <ul className='text-sm p-2'>
//                     <li>Work as Master Developer</li>
//                     <li>Sinior SDE Developer</li>
//                 </ul>
//             </span>
// </div>


// <div className='flex gap-10 bg-slate-950 bg-opacity-45 rounded-lg items-center'>
//     <FaAmazon color='#FF9900' size={50}/>
//      <span className='text-white'>
//                 <h2 className='leadinf-tight'>Software Engineer,Amazon</h2>
//                 <p className='text-sm leading-tight front-thin'>July 2022 -Present</p>
//                 <ul className='text-sm p-2'>
//                     <li>Work as Video Exporter</li>
//                     <li>Sinior SDE Developer</li>
//                 </ul>
//             </span>
// </div>

// </div>
//     </div>
//   )
// }

// export default Experience














import React from 'react'
import { FaCss3, FaFigma, FaHtml5, FaJs, FaReact, FaGoogle, FaAmazon } from "react-icons/fa";
import { SiRedis, SiMongodb, SiNetflix } from "react-icons/si";

const Experience = () => {
  return (
    <div id='Experience' className='p-10 md:p-24'>
      <h1 className='text-2xl md:text-4xl text-white font-bold'>Experience</h1>

      <div className='flex flex-wrap items-center justify-around'>
        <div className='flex flex-wrap md:w-2/5 gap-8 md:p-12 py-10'>
          <span className='p-3 bg-zinc-950 items-center rounded-2xl'>
            <FaHtml5 color='#E34F26' size={50}/>
          </span>

          <span className='p-3 bg-zinc-950 items-center rounded-2xl'>
            <FaCss3 color='#1572B6' size={50}/>
          </span>

          <span className='p-3 bg-zinc-950 items-center rounded-2xl'>
            <FaReact color='#61DBFB' size={50}/>
          </span>

          <span className='p-3 bg-zinc-950 items-center rounded-2xl'>
            <FaJs color='#F7DF1E' size={50}/>
          </span>

          <span className='p-3 bg-zinc-950 items-center rounded-2xl'>
            <FaFigma color='#F24E1E' size={50}/>
          </span>

          <span className='p-3 bg-zinc-950 items-center rounded-2xl'>
            <SiMongodb color='green' size={50}/>
          </span>

          <span className='p-3 bg-zinc-950 items-center rounded-2xl'>
            <SiRedis color='#FF4438' size={50}/>           
          </span>
        </div>

        {/* experience section */}
        <div className=''>
        <div className='flex gap-10 bg-slate-950 bg-opacity-45 rounded-lg items-center p-4 mb-5'>
          <FaGoogle color='#4285f4' size={50}/>
          <span className='text-white'>
            <h2 className='leading-tight'>Software Engineer, Google</h2>
            <p className='text-sm leading-tight font-thin'>July 2022 - Present</p>
            <ul className='text-sm p-2'>
              <li>Work as Software Developer</li>
              <li>Senior SDE Developer</li>
            </ul>
          </span>
        </div>

        <div className='flex gap-10 bg-slate-950 bg-opacity-45 rounded-lg items-center p-4 mb-5'>
          <SiNetflix color='#E50914' size={50}/>
          <span className='text-white'>
            <h2 className='leading-tight'>Software Engineer, Netflix</h2>
            <p className='text-sm leading-tight font-thin'>July 2022 - Present</p>
            <ul className='text-sm p-2'>
              <li>Work as Master Developer</li>
              <li>Senior SDE Developer</li>
            </ul>
          </span>
        </div>

        <div className='flex gap-10 bg-slate-950 bg-opacity-45 rounded-lg items-center p-4'>
          <FaAmazon color='#FF9900' size={50}/>
          <span className='text-white'>
            <h2 className='leading-tight'>Software Engineer, Amazon</h2>
            <p className='text-sm leading-tight font-thin'>July 2022 - Present</p>
            <ul className='text-sm p-2'>
              <li>Work as Video Exporter</li>
              <li>Senior SDE Developer</li>
            </ul>
          </span>
        </div>
        
</div>

      </div>
    </div>
  )
}

export default Experience
