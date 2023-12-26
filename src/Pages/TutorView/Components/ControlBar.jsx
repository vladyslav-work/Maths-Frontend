import React from 'react';
import { useSelector } from 'react-redux';
import { KeyboardBackspace } from  '@mui/icons-material'
import './ControlBar.css'

const ControlBar = () => {

  return (
    <div className="control-bar">
      <div className='back'><KeyboardBackspace/><span> Back to Search</span></div>
      <div className='pre-next'>
        <span>Previous</span>
        <span>Next</span>
      </div>
    </div>
  );
};

export default ControlBar;
