import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'


const Testimonials =() => {
   
   const slider =useRef();
   let tx=0;


const slideForward = () =>{
  if(tx>-50){
    tx-=25;
  }
  slider.current.style.transform = `translateX(${tx}%)`;
}
const slideBackward = () =>{
if(tx<0){
    tx+=25;
  }
  slider.current.style.transform = `translateX(${tx}%)`;
}


  return (
    <div className='testimonials'>
      <img src={next_icon} alt="" className='next-btn' onClick={slideForward}/>
      <img src={back_icon} alt="" className='back-btn' onClick={slideBackward}/>
      <div className="slider">
        <ul ref={slider}>
            <li>
                <div className="slide"> 
                    <div className="user-info">
                        <img src={user_1} alt=""/>
                        <div>
                            <h3>Ishita Verma</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>The university's focus on practical learning and exposure to real-world projects has truly shaped my technical skills. The faculty and countless workshops helped me secure a dream internship at a leading tech company</p>
                </div>
            </li>
             <li>
                <div className="slide"> 
                    <div className="user-info">
                        <img src={user_2} alt=""/>
                        <div>
                            <h3>Aarav Sharma</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>Beyond academics, the university's emphasis on leadership and communication has been transformative. Participating in business fests and live projects gave me the confidence to present in front of industry experts</p>
                </div>
            </li>
             <li>
                <div className="slide"> 
                    <div className="user-info">
                        <img src={user_3} alt=""/>
                        <div>
                            <h3>Priya Nair</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>The global exposure through exchange programs and interactive sessions with international faculty broadened my perspective. This university truly prepares you for a global career</p>
                </div>
            </li>
             <li>
                <div className="slide"> 
                    <div className="user-info">
                        <img src={user_4} alt=""/>
                        <div>
                            <h3>Rohan Mehta</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>The campus culture is very inclusive and vibrant. Various student clubs and volunteering activities helped me develop personally and make lifelong friends. It’s a perfect place for holistic growth.</p>
                </div>
            </li>
        </ul>
      </div>
    </div>
  )
}

export default Testimonials
