import React from 'react';
import './SignIn.css';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import axios from 'axios';
import { API_URL } from '../../api';
import { Link, useNavigate } from 'react-router-dom';
import SweetAlert from 'sweetalert2';
import { useEffect } from 'react';
import { makeStyles } from '@mui/styles';
import CssTextField from '../../Components/CssTextField';

const SignIn = () => {
  const navigate = useNavigate();

  const [joinTeam, setJoinTeam] = React.useState({});

  const [user, setUser] = React.useState({
    fullName: '',
    email: '',
    telephone: '',
    cvFile: '',
    description: '',
  });

  const createUser = (user) => {
    if (user.email.trim() === '') {
      return SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Email is Required',
        confirmButtonColor: '#0099FF',
      });
    }
    if (user.password.trim() === '') {
      return SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Password is Required',
        confirmButtonColor: '#0099FF',
      });
    }
    if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(user?.email.trim())) {
      axios
        .post(API_URL + '/api/join-team', user)
        .then((res) => {
          // alert('Your message has been sent');
          SweetAlert.fire({
            // position: 'top-end',
            imageUrl: 'https://pixlok.com/wp-content/uploads/2021/12/Green-Tick-Icon-SVG-03vd.png',
            imageHeight: '100px',
            title: 'Thank you for your message.',
            html: 'I will respond to you as soon as I can.' + '<br/>' + '---Meera Vasudeva---',
            // text: ' I will respond to you as soon as I can. "<br/>" ---Meera Vasudeva---',
            width: 600,
            confirmButtonColor: '#0099FF',
            customClass: {
              icon: 'no-before-icon',
            },
          });
          navigate('/');
        })
        // .catch((err) => alert('Your message could not be sent'));
        .catch((err) => {
          console.log(err.response.data.message);
          SweetAlert.fire({
            imageUrl:
              'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
            imageHeight: '100px',
            title: 'Oops...',
            // text: 'Your message could not be sent!',
            text: err?.response?.data?.message || 'Please log in again!',
            confirmButtonColor: '#0099FF',
          });
        });
    } else {
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'You are writing invalid email address!',
        confirmButtonColor: '#0099FF',
      });
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createUser(user);
  };

  useEffect(() => {
    // get join team page detail
    axios
      .get(`${API_URL}/api/join-team-title`)
      .then((res) => {
        console.log('team-title', res);
        setJoinTeam(res?.data);
      })
      .catch((error) => console.log(error));
  }, []);
  return (
    <div className='sign-up-container'>
      <div className="child-profile">
        <div className="child-profile-container">
          <h1>Sign In</h1>
          <Box
            component="form"
            className="box"
            onSubmit={handleSubmit}
            sx={{
              '& .MuiTextField-root': { m: 1, maxWidth: '100%' },
              '& .captcha': { m: 1, mt: 2 },
              // '& .submitbtn': { m: 1 },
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
                  label="email"
                  type="text"
                  style={{ flex: 1 }}
                  value={user?.email}
                  onChange={(e) => setUser({ ...user, email: e.target.value })}
                />
              </div>
              <div style={{ width: '100%' }} className='name-box'>
                <CssTextField
                  id="custom-css-outlined-input"
                  label="password"
                  type='password'
                  style={{ flex: 1 }}
                  className="text-field"
                  value={user?.description}
                  onChange={(e) => setUser({ ...user, description: e.target.value })}
                />
              </div>
              <span style={{ width: '100%', padding: '0.5rem' }} className='name-box'>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  style={{ flex: 1 }}
                  sx={{ backgroundColor: '#0099FF', ':hover': { bgcolor: '#0099FFD4' } }}
                >
                  Submit
                </Button>
              </span>
              <p style={{ width: '100%', padding: '0.5rem', textAlign: 'center', margin: '0' }}>
                New user?  <Link to='/signup'> Create an account </Link>
              </p>
            </div>
          </Box>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
