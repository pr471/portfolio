import React from 'react'
import './services.css'

const Services = () => {
  return (
    <div className='portfolio__services' id="services">
      <h1>سرویسها</h1>
      <div className='underline'></div>
      <div className='portfolio__services-container'>
        <div className='portfolio__services-container_box'>
        <div className='portfolio__services-container_box-slide'>
          <i class='bx bxs-paint' ></i>
          <h4>یادگیری دیتا ساینس</h4>
          <p>یه مدتی هست در آکادمی همراه اول دارم دیتا ساینس یاد میگیرم.</p>
        </div>
        </div>
        <div className='portfolio__services-container_box'>
        <div className='portfolio__services-container_box-slide'>
        <i class='bx bx-code-alt' ></i>
        <h4>برنامه نویسی فرانت</h4>
          <p>مدتی با تکنولوژی‌هایی مثل HTML, CSS, JavaScript و فریم‌ورک‌های مرتبط کار کردم و پروژه‌های کوچک و متوسطی را توسعه داده‌ام. در حال حاضر تمرکزم بیشتر روی یادگیری عمیق‌تر مفاهیم نرم‌افزار و حرکت به سمت زمینه‌های جدید مثل داده‌کاوی و هوش مصنوعی است. علاقه‌مندم تجربه‌های گذشته‌ام در فرانت‌اند را با دانش جدید ترکیب کنم و در مسیر حرفه‌ای خود پیشرفت کنم.</p>
        </div>
        </div>
        <div className='portfolio__services-container_box'>
        <div className='portfolio__services-container_box-slide'>
        <i class='bx bxs-camera' ></i>
          <h4>عکاسی</h4>
          <p>قبلا عکاسی ام میکردم اما الان دیگه تقریبا تفریحی انجامش میدم و به ندرت میتونم واسش تایم بزارم</p>
        </div>
        </div>
      </div>
      <h6>پروژه ها</h6>
      
    </div>
  )
}

export default Services