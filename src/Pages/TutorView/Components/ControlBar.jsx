import React from 'react';
import { KeyboardBackspace, NavigateBefore, NavigateNext } from  '@mui/icons-material'
import './ControlBar.css'
import { useNavigate } from 'react-router-dom';

const ControlBar = (props) => {
  const { tutor } = props
  const navigate= useNavigate()
  const backToSearch = () => {
    let params = new URLSearchParams();
    params.append('searching', true)
    navigate('/search?' + params.toString());
  }

  return (
    <div className="control-bar">
      <div className='back' onClick={backToSearch}><KeyboardBackspace/><span> Back <span className='to-search'>to Search</span></span></div>
      <div className='pre-next'>
        <span className='back'><NavigateBefore/> Previous</span>
        <span className='back'>Next<NavigateNext/> </span>
      </div>
    </div>
  );
};

export default ControlBar;
