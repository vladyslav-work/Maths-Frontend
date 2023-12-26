import React from 'react';
import './TutorView.css';
import MainBox from './Components/MainBox';
import AboutBox from './Components/AboutBox';
import MessageBox from './Components/MessageBox';
import SocialLinksBox from './Components/SocialLinksBox';
import ControlBar from './Components/ControlBar';

const TutorView = () => {

  return (
    <div className='tutor-view-container'>
      <ControlBar/>
      <div className='tutor-view-box'>
        <div className="left-container">
          <MainBox />
          <AboutBox />
        </div>
        <div className="right-container">
          <MessageBox />
          <SocialLinksBox />
        </div>
      </div>
    </div>
  );
};

export default TutorView;
