import React from 'react'
import Logo from '../assets/Logo.svg'
import './Styles/Footer.css'

const Footer = () => {
  return (
    <div className='footer'>
      <img src={Logo} alt="" className='footer-pic'/>
      <span>Copyright © 2024 by D-Huhu Inc </span>
    </div>
  )
}

export default Footer