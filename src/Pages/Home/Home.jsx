import React from 'react'
import './home.css'
import headerImg from '.././../assets/headerImg.png'
const Home = () => {
  return (
    <div className='header'>
      <div className="header-image">
        <img src={headerImg} alt='' />
      </div>

      <div className="header-container">
        <div className="header-content">
          <h1>Looking for a Maths Tutors</h1>
          <h2>Search out Maths Tutor's Directory</h2>
          <h4>Primary / 11+</h4>
          <h4>Secondary / GCSE</h4>
          <h4>A Level</h4>
          <h4>University</h4>
        </div>
      </div>
    </div>
  )
}

export default Home