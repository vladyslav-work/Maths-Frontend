import React from 'react';
import { useSelector } from 'react-redux';
import './Profile.css';
import axios from 'axios';
import { API_URL } from '../../api';
import { useNavigate } from 'react-router-dom';
import SweetAlert from 'sweetalert2';
import Step0 from './Steps/Step0';
import Step1 from './Steps/Step1';
import Step2 from './Steps/Step2';
import Step3 from './Steps/Step3';
import Step4 from './Steps/Step4';
import Step5 from './Steps/Step5';

const Profile = () => {
  const navigate = useNavigate();
  const step = useSelector(state => state.profile.step)


  const profileContents = step === 0 ? <Step0 /> : step === 1 ? <Step1 /> : step === 2 ? <Step2 /> : step === 3 ? <Step3 /> : step === 4 ? <Step4 /> : step === 5 ? <Step5 /> : <p>No Step</p>

  return (
    <div className='profile-container'>
      {profileContents}
    </div>

  );
};

export default Profile;
