import React, {useEffect, useState} from 'react';
import './SignIn.css';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { Link, useNavigate } from 'react-router-dom';
import SweetAlert from 'sweetalert2';
import CssTextField from '../../Components/CssTextField';
import { useDispatch, useSelector } from 'react-redux';
import { initLogin, login } from '../../store/main';

const SignIn = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: '',
    password: ''
  });

  const createUser = (user) => {
    if(waiting) return;
    if (user.email.trim() === '') {
      return SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Email is Required',
        confirmButtonColor: '#0099FF',
      });
    }
    
    if (!(/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(user?.email.trim()))) {
      return SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'You are writing invalid email address!',
        confirmButtonColor: '#0099FF',
      });
      // axios
      //   .post(API_URL + '/api/join-team', user)
      //   .then((res) => {
      //     // alert('Your message has been sent');
      //     SweetAlert.fire({
      //       // position: 'top-end',
      //       imageUrl: 'https://pixlok.com/wp-content/uploads/2021/12/Green-Tick-Icon-SVG-03vd.png',
      //       imageHeight: '100px',
      //       title: 'Thank you for your message.',
      //       html: 'I will respond to you as soon as I can.<br/>---Meera Vasudeva---',
      //       // text: ' I will respond to you as soon as I can. "<br/>" ---Meera Vasudeva---',
      //       width: 600,
      //       confirmButtonColor: '#0099FF',
      //       customClass: {
      //         icon: 'no-before-icon',
      //       },
      //     });
      //     navigate('/');
      //   })
      //   // .catch((err) => alert('Your message could not be sent'));
      //   .catch((err) => {
      //     console.log(err.response.data.message);
      //     SweetAlert.fire({
      //       imageUrl:
      //         'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
      //       imageHeight: '100px',
      //       title: 'Oops...',
      //       // text: 'Your message could not be sent!',
      //       text: err?.response?.data?.message || 'Please log in again!',
      //       confirmButtonColor: '#0099FF',
      //     });
      //   });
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
    dispatch(login(user))
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createUser(user);
  };

  const { waiting, success, message } = useSelector(state => state.main.login)

  useEffect(() => {
    if (success > 0) {
      navigate('/');
    }
    if (success < 0) {
      SweetAlert.fire({
        imageUrl:
          'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        // text: 'Your message could not be sent!',
        text: message || 'Can\'t connect with server. Please try again.',
        confirmButtonColor: '#0099FF',
      });
    }
    dispatch(initLogin());
  }, [success, navigate, dispatch, message])



  return (
    <div className='sign-up-container'>
      <div className="child-profile bd-grey">
        <div className="child-profile-container">
          <h1>Sign In</h1>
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
                  value={user?.password}
                  onChange={(e) => setUser({ ...user, password: e.target.value })}
                />
              </div>
              <span style={{ width: '100%', padding: '0.5rem' }} className='name-box'>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  style={{ flex: 1 }}
                  className='bg-blue'
                >
                  Submit
                </Button>
              </span>
              <p style={{ width: '100%', padding: '0.5rem', textAlign: 'center', margin: '0' }}>
                New user?  <Link to='/signup' className='blue'> Create an account </Link>
              </p>
            </div>
          </Box>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
