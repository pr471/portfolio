import React from 'react'
import './home.css'
import profile from '../../assest/profile.jpeg'

const Home = () => {
  return (
    <div className='portfolio__home' id="home">
      <div className='portfolio__home-content'>
        <h3>سلام ! من پویام </h3>
        <h3>دانشجوی مهندسی کامپیوتر</h3>
        <p>من دانشجوی مهندسی کامپیوتر هستم و به‌تازگی مسیر یادگیری خودم را در زمینه هوش مصنوعی، داده‌کاوی و توسعه نرم‌افزار متمرکز کرده‌ام. علاقه‌ی اصلی من طراحی راه‌حل‌های خلاقانه و کاربردی برای مسائل واقعی است.</p>
        <div className='portfolio__home-content_socialMedias'>

          <a href='https://github.com/pr471'><i class='bx bxl-github' ></i></a>
          <a href='#'><i class='bx bxl-instagram' ></i></a>
          <a href='@dyn8mic'><i class='bx bxl-telegram' ></i></a>
          <a href='@pr471'><i class='bx bxl-linkedin' ></i></a>

        </div>
      </div>
      <div className='portfolio__home-img'>
        <p>
          <img src={profile}>

          </img>
        </p>
      </div>

    </div>
  )
}

export default Home