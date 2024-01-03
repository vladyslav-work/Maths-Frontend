import React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import axios from 'axios';
import { API_URL } from '../../api';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import CssTextField from '../../Components/CssTextField';

import './contact.css';

const recaptchaRef = React.createRef();



const Contact = () => {
  const navigate = useNavigate();

  const [child, setChild] = React.useState({
    parentName: '',
    email: '',
    childName: '',
    school: '',
    group: '',
    information: '',
    reference: '',
  });


  const createChild = (child) => {
    axios
      .post(`${API_URL}/api/child`, child)
      .then((res) => {
        // alert('Your message has been sent');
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
      // .catch((err) => alert('Your message could not be sent'));
      .catch((err) => {
        Swal.fire({
          imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
          imageHeight: '100px',
          title: 'Oops...',
          text: 'Your message could not be sent!',
          confirmButtonColor: '#0099FF',
        });
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    recaptchaRef.current.execute();
    createChild(child);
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
                  value={child?.parentName}
                  onChange={(e) => setChild({ ...child, parentName: e.target.value })}
                  className='mx-0'
                  style={{ width: '100%' }}
                />
                <CssTextField
                  required
                  id="custom-css-outlined-input"
                  label="Your Email "
                  type="text"
                  value={child?.email}
                  onChange={(e) => setChild({ ...child, email: e.target.value })}
                  className='mx-0'
                  style={{ width: '100%' }}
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
                  value={child?.information}
                  style={{ width: '100%' }}
                  onChange={(e) => setChild({ ...child, information: e.target.value })}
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
