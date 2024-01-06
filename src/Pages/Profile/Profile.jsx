import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import './Profile.css';
import Step0 from './Steps/Step0';
import Step1 from './Steps/Step1';
import Step2 from './Steps/Step2';
import Step3 from './Steps/Step3';
import Step4 from './Steps/Step4';
import Step5 from './Steps/Step5';
import { useLocation, useNavigate } from 'react-router-dom';
import { saveProfile, submitProfile, setSuccess, initInformation } from '../../store/setProfile';
import SweetAlert from "sweetalert2"

const Profile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryParams = new URLSearchParams(location.search);

  // Access individual query parameters by name
  const step = parseInt(queryParams.get('step') || 0);
  const level = useSelector(state => state.profile.information.level)

  const goToStep = (newStep) => {

    const queryParams = new URLSearchParams(location.search);
    queryParams.set('step', newStep);

    navigate(`${location.pathname}?${queryParams.toString()}`);
  };

  const nextStep = () => {
    if (step === 5) return
    if (step !== 0) return goToStep(step + 1)
    const needTest = level === 4 || level === 3 || level === 2
    goToStep(needTest ? 1 : 2)
  }

  const backStep = () => {
    if (step === 0) return
    if (step !== 2) return goToStep(step - 1)
    const needTest = level === 4 || level === 3 || level === 2
    goToStep(needTest ? 1 : 0)
  }

  const { information, success, message } = useSelector(state => state.profile)

  const save = () => dispatch(saveProfile(information))
  const submit = () => dispatch(submitProfile(information))

  useEffect(() => {
    console.log('success', success);
    if(success > 0){
      dispatch(setSuccess({success:0, message:''}))
      navigate('/dashboard')
      return
    }
    if(success < 0){
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: message.length > 0 ? message : 'Can\'t connect with server, Please try again',
        confirmButtonColor: '#0099FF',
      });
      dispatch(setSuccess({success:0, message:''}))
    }
  }, [success, message, navigate, dispatch])

  const profileContents = step === 0
    ? <Step0 goBack={backStep} goNext={nextStep} save={save} />
    : step === 1
      ? <Step1 goBack={backStep} goNext={nextStep} save={save} />
      : step === 2
        ? <Step2 goBack={backStep} goNext={nextStep} save={save} />
        : step === 3
          ? <Step3 goBack={backStep} goNext={nextStep} save={save} />
          : step === 4
            ? <Step4 goBack={backStep} goNext={nextStep} save={save} />
            : step === 5
              ? <Step5 goBack={backStep} goNext={nextStep} save={save} submit={submit} />
              : <p>No Step</p>

  useEffect(() => {
    dispatch(setSuccess({success:0, message:''}))
    return () => {
      dispatch(initInformation());
      console.log('destroy profile');
    }
  }, [dispatch])

  return (
    <div className='profile-container'>
      {profileContents}
    </div>
  );
};

export default Profile;
