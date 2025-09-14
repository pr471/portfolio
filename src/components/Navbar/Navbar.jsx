import React, { useState } from 'react'
import './navbar.css'
import { RiMenu3Line, RiCloseLine } from 'react-icons/ri'


const Navbar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);

  return (

    <div className='portfolio__navbar'>
      <div className='portfolio__navbar-links'>
        <div className='portfolio__navbar-links_logo'>
          <p><span>P</span><span>R</span></p>
        </div>
        <div className='portfolio__navbar-links_container'>
          <p> <a href="#home">خونه</a> </p>
          <p> <a href="#services">سرویسهامون</a> </p>
          <p> <a href="#project">نمونه پروژه</a> </p>
          <p> <a href="#contact">ارتباط با ما</a> </p>
        </div>
      </div>
      <div className='portfolio__navbar-menu'>
        {
          toggleMenu
            ? <RiCloseLine color='#fff' size={27} onClick={() => setToggleMenu(false)} />
            : <RiMenu3Line color='#fff' size={27} onClick={() => setToggleMenu(true)} />
        }
        {toggleMenu && (
          <div className='portfolio__navbar-menu_container scale-up-center' >
          <p> <a href='#home'>خونه</a> </p>
          <p> <a href='#services'>سرویسهامون</a> </p>
          <p> <a href='#project'>نمونه پروژه</a> </p>
          <p> <a href='#contact'>ارتباط با ما</a> </p>
          </div>

      )
        }

      </div>
    </div>
  );

}

export default Navbar