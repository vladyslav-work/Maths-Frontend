import React from 'react';
import { useSelector } from 'react-redux';

const AboutBox = () => {
  const { about } = useSelector(state => state.tutorView)

  return (

    <div className="box about">
      <h3>About the Tutor</h3>
      <p dangerouslySetInnerHTML={{ __html: about.replace(/\n/g, '<br>') }} style={{color:'darkgray'}}/>
    </div>
  );
};

export default AboutBox;
