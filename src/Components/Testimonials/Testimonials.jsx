import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const Testimonials = () => {

    const slider = useRef();
    let tx = 0;

    const slideForward = ()=>{
        if(tx > -50){
            tx -= 25
        }
        slider.current.style.transform=`TranslateX(${tx}%)`;
    }

    const slideBackward = ()=>{
         if(tx < 0){
            tx += 25
        }
        slider.current.style.transform=`TranslateX(${tx}%)`;
    }



  return (
   <div className="testimonials">
    <img src={next_icon} alt="" className='next-btn' onClick={slideForward} />
        <img src={back_icon} alt="" className='back-btn' onClick={slideBackward} />
    <div className="slider">
        <ul ref={slider}>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_1} alt="" />
                        <div>
                            <h3> Sophia Martinez</h3>
                            <span>Edusity, Spain</span>
                        </div>
                    </div>
                    <p>Choosing to pursue my degree at Edusity 
                        was one of the best decisions I've ever made. 
                        The supportive community, state-of-the-art facilities,
                         and commitment to academic excellence have truly 
                         exceeded my expectations.</p>
                </div>
            </li>
               <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_2} alt="" />
                        <div>
                            <h3>William Jackson</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>Edusity has provided me with the perfect blend of theory and practical knowledge.
                         The supportive faculty and innovative facilities make learning enjoyable 
                         and truly meaningful every day.</p>
                </div>
            </li>
               <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_3} alt="" />
                        <div>
                            <h3>Amina Rahman</h3>
                            <span>Edusity, UAE</span>
                        </div>
                    </div>
                    <p>Studying at Edusity has been one of my most rewarding experiences.
                         The curriculum is thoughtfully designed, and the support from the
                          staff has made my academic journey smooth and inspiring.</p>
                </div>
            </li>
               <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_4} alt="" />
                        <div>
                            <h3>Lukas Schneider</h3>
                            <span>Edusity, Germany</span>
                        </div>
                    </div>
                    <p>Edusity has completely transformed how I view education.
                         The balance between academic challenge and support helped me 
                         develop not just knowledge, but confidence and career-ready
                          skills as well.</p>
                </div>
            </li>
        </ul>
    </div>
   </div>
  )
}

export default Testimonials
