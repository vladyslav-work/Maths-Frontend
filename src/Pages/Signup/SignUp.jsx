import React, { useEffect, useState } from 'react';
import './SignUp.css';
import Box from '@mui/material/Box';
import { Link, useNavigate } from 'react-router-dom';
import SweetAlert from 'sweetalert2';

import CssTextField from '../../Components/CssTextField';
import { useDispatch, useSelector } from 'react-redux';
import { signup, initSignup } from '../../store/main';

import { LoadingButton } from '@mui/lab';

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { waiting, success, message } = useSelector(state => state.main.signup)
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    password: '',
    email: ''
  });

  useEffect(() => {
    if (success > 0) {
      SweetAlert.fire({
        // position: 'top-end',
        imageUrl: '/assets/success-icon.png',
        imageHeight: '100px',
        title: 'Thank you for your signup.',
        html: 'I will send you an email for verification',
        width: 600,
        confirmButtonColor: '#0099FF',
        customClass: {
          icon: 'no-before-icon',
        },
      });
      navigate('/signin');
    }
    if (success < 0) {
      SweetAlert.fire({
        imageUrl:
          '/assets/error-icon.png',
        imageHeight: '100px',
        title: 'Oops...',
        // text: 'Your message could not be sent!',
        text: message || 'Can\'t connect with server. Please try again.',
        confirmButtonColor: '#0099FF',
      });
    }
    dispatch(initSignup());
  }, [success, navigate, dispatch, message])

  

  const createUser = async (user) => {
    if (waiting) return;
    if (user.firstName.trim().length <= 0) {
      return SweetAlert.fire({
        imageUrl: '/assets/error-icon.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'First Name is Required',
        confirmButtonColor: '#0099FF',
      });
    }
    if (user.lastName.trim().length <= 0) {
      return SweetAlert.fire({
        imageUrl: '/assets/error-icon.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Last Name is Required',
        confirmButtonColor: '#0099FF',
      });
    }
    if (user.email.trim() === '') {
      return SweetAlert.fire({
        imageUrl: '/assets/error-icon.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Email is Required',
        confirmButtonColor: '#0099FF',
      });
    }
    if ((!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(user?.email.trim()))) {
      return SweetAlert.fire({
        imageUrl: '/assets/error-icon.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'You are writing invalid email address!',
        confirmButtonColor: '#0099FF',
      });
    }
    if (user.password.trim() === '') {
      return SweetAlert.fire({
        imageUrl: '/assets/error-icon.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Password is Required',
        confirmButtonColor: '#0099FF',
      });
    }
    if (user.password.trim().length < 6) {
      return SweetAlert.fire({
        imageUrl: '/assets/error-icon.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Password length have to be longer than 6',
        confirmButtonColor: '#0099FF',
      });
    }
    dispatch(signup(user))
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createUser(user);
  };

  return (
    <div className='sign-up-container'>
      <div className="child-profile bd-grey">
        <div className="child-profile-container">
          <h1 style={{ textAlign: 'center' }}>Join the Directory of Maths Tutors</h1>
          <Box
            component="form"
            className="box"
            onSubmit={handleSubmit}
            sx={{
              '& .MuiTextField-root': { m: 1, maxWidth: '100%' },
              '& .captcha': { m: 1, mt: 2 },
              '& .heading': { m: 1, textAlign: 'center' },
            }}
            noValidate
            autoComplete="off"
          >
            <div className="form">
              <hr />
              <div style={{ width: '100%' }} className='name-box'>
                <CssTextField
                  required
                  id="custom-css-outlined-input"
                  className='name bd-blue'
                  label="First Name"
                  type="text"
                  value={user?.fullName}
                  onChange={(e) => setUser({ ...user, firstName: e.target.value })}
                />
                <CssTextField
                  required
                  id="custom-css-outlined-input"
                  label="Last Name"
                  className='name'
                  type="text"
                  value={user?.fullName}
                  onChange={(e) => setUser({ ...user, lastName: e.target.value })}
                />
              </div>
              <div style={{ width: '100%' }} className='name-box'>
                <CssTextField
                  required
                  id="custom-css-outlined-input"
                  label="Email"
                  type="email"
                  style={{ flex: 1 }}
                  value={user?.email}
                  onChange={(e) => setUser({ ...user, email: e.target.value })}
                />
              </div>
              <div style={{ width: '100%' }} className='name-box'>
                <CssTextField
                  id="custom-css-outlined-input"
                  label="Password"
                  type='password'
                  style={{ flex: 1 }}
                  className="text-field"
                  value={user?.description}
                  onChange={(e) => setUser({ ...user, password: e.target.value })}
                />
              </div>
              <span style={{ width: '100%', padding: '0.5rem' }} className='name-box'>
                <LoadingButton
                  type='submit'
                  loading={waiting}
                  variant="contained"
                  size="large"
                  style={{ flex: 1 }}
                >
                  <span>Submit</span>
                </LoadingButton>
              </span>
              <p style={{ width: '100%', padding: '0.5rem', textAlign: 'center', margin: '0' }}>
                Already have an account?  <Link to='/signin' className='blue'> Sign in </Link>
              </p>
            </div>
          </Box>
        </div>
      </div></div>

  );
};

export default SignUp;
