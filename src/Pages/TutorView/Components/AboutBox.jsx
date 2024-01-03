import React from 'react';
import { useSelector } from 'react-redux';

const AboutBox = () => {
  const { about } = useSelector(state => state.tutorView)

  return (

    <div className="box about bd-grey">
      <h3>About the Tutor</h3>
      <pre className='grey'>{about}</pre>
    </div>
  );
};

export default AboutBox;
