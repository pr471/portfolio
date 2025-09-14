import React from 'react'
import './project.css'
import img from '../../assest/image.jpg'
import project1 from '../../assest/ai.png'
import dice from '../../assest/dice6.jpg'
import car from '../../assest/car.png'
const Project = () => {
  return (
    <div className='portfolio__project' id="project">
    {/* <h6>پروژه ها</h6> */}
      <a href='https://gpt3-learned1.vercel.app/' target='_blank'>
      <div className='portfolio__project-container'>
        <div className='portfolio__project-container_box'>
        <div className="card">
        <div className="image-box">
          <img src={project1} />
        </div>
        <div class="content">
          <h2>پروژه یک</h2>
          <p>یه پروژه کاملا ریسپانسیو</p>
        </div>
      </div>
        </div>
      </div>
      </a>

      <a href='https://dice-game-omega-azure.vercel.app/' target='_blank'>
      <div className='portfolio__project-container'>
        <div className='portfolio__project-container_box'>
        <div className="card">
        <div className="image-box">
          <img src={dice} />
        </div>
        <div class="content">
          <h2>پروژه دوم</h2>
          <p>یه بازی ساده با جاوااسکریپت که رفرش کردن کار میکنه و میتونین با دوستتون بازی کنین!</p>
        </div>
      </div>
        </div>
      </div>
      </a>
      
      <a href='https://car-psd.vercel.app/' target='_blank'>

      <div className='portfolio__project-container'>
        <div className='portfolio__project-container_box'>
        <div className="card">
        <div className="image-box">
          <img src={car} />
        </div>
        <div class="content">
          <h2>پروژه سوم</h2>
          <p>یه طرح که از صفر تا صد فقط با اچ تی ام ال و سی اس اس ساده زده شده</p>
        </div>
      </div>
        </div>
      </div>
      </a>

      

    </div>
  )
}

export default Project