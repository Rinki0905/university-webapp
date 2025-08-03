import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'
const Hero = () => {
  return (
    <div className='hero container'>
      <div className="hero-text">
        <h1>Creating Future-Ready Professionals for a Global Impact</h1>
        <p>Our cutting-edge curriculum is designed to equip students with the critical knowledge, hands-on skills, and global exposure needed to thrive in an ever-evolving professional world. We believe in fostering creativity, leadership, and a passion for lifelong learning.</p>
        <button className='btn'>Explore more<img src={dark_arrow} alt=""/></button>
      </div>
    </div>
  )
}

export default Hero
