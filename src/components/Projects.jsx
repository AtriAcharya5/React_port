import React from 'react'
import ProjectCard from './ProjectCard'
const Projects = () => {
  return (
    <div className='p-10 md:p-24 text-white'>
        <h1 className='text-2xl md:text-4xl text-white front-bold'>Projects</h1>
        <div className='py-12 px-8 flex flex-wrap gap-5'>
          
            <ProjectCard title="Blogging Website" main="This is a Blogging Webpage Created by using React Js and Tailwind CSS
            This is most reusable blog that is most sufficient to use"/>

 
            <ProjectCard title="Youtube Clone" main="This is a Blogging Webpage Created by using React Js and Tailwind CSS
            This is most reusable blog that is most sufficient to use"/>
             
            <ProjectCard title="Netflix Clone" main="This is a Blogging Webpage Created by using React Js and Tailwind CSS
            This is most reusable blog that is most sufficient to use"/>
        </div>
    </div>
  )
}

export default Projects