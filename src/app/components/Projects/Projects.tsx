import React from 'react';
import ProjectCard from './ProjectsCard'; 

export default function Projects () {
  return (
    <div id="Projects" className='p-10 md:p-24 text-white'>
      <h1 className='flex justify-center text-2xl md:text-4xl text-white font-bold'>Projects</h1>
    <div className="py-12 px-8 flex flex-wrap gap-6 justify-center">
      
      {/* Project Card 1 */}
      <ProjectCard
        title="Project 1: ToDo List App"
        main="A Node.js & TypeScript based App for managing and organizing your tasks efficiently."
        demoLink="https://vercel.com/erum-saeed-88s-projects/todo-list"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/Todo-List-By-Erum" 
      />
      
      {/* Project Card 2 */}
      <ProjectCard
        title="Project 2: Interactive Dynamic Resume "
        main="A TypeScript based Interactive Resume built with HTML & CSS,allowing users to showcase their skills dynamically ."
        demoLink="https://vercel.com/erum-saeed-88s-projects/dynamic-resume-builder"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/dynamic-resume-builder" 
      />

      <ProjectCard
        title="Project 3: Animated Mobile Website "
        main="An Interactive & Responsive Animated website built with HTML & CSS."
        demoLink="https://animated-website-01.netlify.app/"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/Animated-Website" 
      />

      <ProjectCard
        title="Project 4: Interactive Portfolio"
        main="An Interactive Portfolio built with HTML & CSS,allowing users to showcase their skills."
        demoLink="https://portfolioassignment11.netlify.app/"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/SMIT-Portfolio-Assignment" 
      />

      <ProjectCard
        title="Project 5: BMI Calculator"
        main="A Python based Simple Calculator built with Python & Streamlit."
        demoLink="https://bmi-calculator-by-erum.streamlit.app/"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/BMI-Calculator" 
      />

      <ProjectCard
        title="Project 6: Weather Updates Conditions"
        main="A Javascript based weather website built with HTML, CSS & JAVASCRIPT."
        demoLink="https://weather-website-02.netlify.app/"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/weather-updates-website.git" 
      />

    </div>
    </div>
  )
}