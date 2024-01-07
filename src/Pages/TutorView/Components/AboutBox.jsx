import React from 'react';

const AboutBox = (props) => {
  const { about } = props.tutor

  return (

    <div className="box about bd-grey">
      <h3>About the Tutor</h3>
      <pre className='grey'>{about}</pre>
    </div>
  );
};

export default AboutBox;
