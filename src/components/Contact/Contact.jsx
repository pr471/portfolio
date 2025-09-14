import React from 'react'
import './contact.css'

const Contact = () => {
  return (
    <div className='portfolio__contact' id="contact">
        <h3> ارتباط با ما</h3>
        <br/>
        <h3>pouyarashidy471@gmail.com</h3>
        <h3></h3>
      <div className='portfolio__contact-container'>
        <div className='portfolio__contact-container_info'>
      
        <input type='text' placeholder='   اسم شما    ' required />
        <input type='email' placeholder='   ایمیل   ' required />
        </div>
        <div className='portfolio__contact-container_textarea'>
        <textarea placeholder='نظر ، پیشنهاد یا انتقاد    '  />
        </div>
      </div>
      <div className='portfolio__contact-btn'>
      <a href='#'>
      <button type='button'>برو</button>
      </a>
      </div>

    </div>
  )
}

export default Contact
