import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import axios from 'axios';
import { API_URL } from '../../api';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import CssTextField from '../../Components/CssTextField';

import './contact.css';

const Contact = () => {
  const navigate = useNavigate();
  const [error, setError] = useState({})
  const [contact, setContact] = React.useState({
    fullName: '',
    email: '',
    message: ''
  });


  const createContact = (contact) => {
    axios
      .post(`${API_URL}/api/contact`, contact)
      .then((res) => {
        Swal.fire({
          // position: 'top-end',
          imageUrl: 'https://pixlok.com/wp-content/uploads/2021/12/Green-Tick-Icon-SVG-03vd.png',
          imageHeight: '100px',
          title: 'Thank you for your message.',
          html: 'I will respond to you as soon as I can.<br/>---Meera Vasudeva---',
          // text: ' I will respond to you as soon as I can.   ---Meera Vasudeva---',
          width: 600,
          confirmButtonColor: '#0099FF',
          customClass: {
            icon: 'no-before-icon',
          },
        });
        navigate('/');
      })
      .catch((err) => {
        Swal.fire({
          imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
          imageHeight: '100px',
          title: 'Oops...',
          text: err.response?.message || 'Your message could not be sent, please try again!',
          confirmButtonColor: '#0099FF',
        });
      });
  };

  const handleSubmit = (e) => {
    let newError = {}
    e.preventDefault();
    if(!(/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(contact?.email.trim()))) newError.email = 'Please input a valid email.'
    if(contact.fullName.length > 100) newError.fullName = `Length limit : 100 characters. Current : ${contact.fullName.length}`
    if(contact.message.length > 1000) newError.message = `Length limit : 1000 characters. Current : ${contact.message.length}`
    if(contact.email.trim().length === 0) newError.email = 'Please input your email.'
    if(contact.fullName.trim().length === 0) newError.fullName = 'Please input your fullName.'
    if(contact.message.trim().length === 0) newError.message = 'Please input your message.'
    setError(newError)
    if(Object.keys(newError).length > 0) return
    createContact(contact);
  };

  return (
    <div className='contact-container'>
      <div className="contact bd-grey">
        <div className="page-heading">
          <h1>We're here to help!</h1>
        </div>
        <div className="contact-container">
          <Box
            component="form"
            className="boxx"
            onSubmit={handleSubmit}
            sx={{
              '& .MuiTextField-root': { m: 1, maxWidth: '100%' },
              '& .captcha': { m: 1, mt: 2 },
              '& .submitbtn': { m: 1, mt: 4 },
              '& .heading': { m: 1, textAlign: 'center' },
            }}
            noValidate
            autoComplete="off"
          >
            <div className="form">
              <div style={{ flexWrap: 'wrap', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p
                  className="heading"
                  style={{ maxWidth: '700px', marginBottom: '12px', fontSize: '17px', fontFamily: 'Open Sans' }}
                >
                  If you would like to get in touch, don't hesitate to drop us a message by emailing us at <span className='blue'>info@mathsdirectory.co.uk</span>. Or alternatively, write your message below:
                </p>
              </div>
              <hr style={{ width: '98%' }} />
              <div style={{ marginTop: '20px' }}>
                <CssTextField
                  required
                  id="custom-css-outlined-input"
                  label="Your Full Name"
                  type="text"
                  value={contact?.fullName}
                  onChange={(e) => setContact({ ...contact, fullName: e.target.value })}
                  className='mx-0'
                  style={{ width: '100%' }}
                  error={error.fullName}
                  helperText={error.fullName}
                />
                <CssTextField
                  required
                  id="custom-css-outlined-input"
                  label="Your Email"
                  type="text"
                  value={contact?.email}
                  onChange={(e) => setContact({ ...contact, email: e.target.value })}
                  className='mx-0'
                  style={{ width: '100%' }}
                  error={error.email}
                  helperText={error.email}
                />
              </div>

              <div>
                <CssTextField
                  id="custom-css-outlined-input"
                  required
                  label="Your Message"
                  placeholder="Limit : 1000 characters"
                  multiline
                  maxRows={12}
                  minRows={6}
                  className="text-field mx-0"
                  value={contact?.message}
                  style={{ width: '100%' }}
                  onChange={(e) => setContact({ ...contact, message: e.target.value })}
                  error={error.message}
                  helperText={error.message}
                />

              </div>
              <span className="submit-contact">
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  className='bg-blue'
                >
                  Submit
                </Button>
              </span>
            </div>
          </Box>
        </div>
      </div>
    </div>

  );
};

export default Contact;
