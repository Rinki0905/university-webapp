import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

const About = ({setPlayState}) => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_img} alt="" className='about-img'/>
        <img src={play_icon} alt="" className='play-icon' onClick={()=>{setPlayState(true)}}/>
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tommorrow's Leaders Today</h2>
        <p> we believe in shaping not just graduates but future leaders who will drive change, innovate, and make meaningful contributions to society. Our commitment goes beyond academics — we foster critical thinking, ethical leadership, and a spirit of lifelong learning.</p>
        <p>Through state-of-the-art facilities, a dynamic curriculum, and industry-driven programs, we ensure our students are well-prepared to excel in the real world. Our faculty, mentors, and global alumni network work together to empower students with knowledge, skills, and the confidence to lead with integrity and vision</p>
        <p>Join us in a journey where education meets purpose, and every student is nurtured to become a catalyst of positive change.</p>
      </div>
    </div>
  )
}

export default About
