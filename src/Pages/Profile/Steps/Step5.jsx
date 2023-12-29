import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2';
import { backStep, nextStep } from '../../../store/setProfile'
import { FormLabel, FormControl, TextField } from '@mui/material';

const Step2 = () => {
  const tutorWay = useSelector(state => state.profile.tutorWay)
  const dispatch = useDispatch()
  const next = () => {
    if (tutorWay < 0) {
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Please select your private tutoring options available.',
        confirmButtonColor: '#0099FF',
      });
      return;
    }
    dispatch(nextStep())
  }

  const back = () => {
    dispatch(backStep())
  }


  return (
    <Box
      component="form"
      className="box"
      onSubmit={null}
      sx={{
        '& .MuiTextField-root': { m: 1, maxWidth: '100%' },
        '& .captcha': { m: 1, mt: 2 },
        '& .heading': { m: 1, textAlign: 'center' },
      }}
      noValidate
      autoComplete="off"
    >
      <div className="form">
        <p className='step-title blue'>How do clients get in touch with you?</p>
        <hr style={{ marginBottom: '2rem' }} />
        <p style={{display:'flex', justifyContent:'center'}}><div style={{maxWidth:"800px", textAlign:'center'}}>You will receive emails from potential clients via our message system and will be notified by email; the one you use to sign up with. In addition to this, you can have your email / telephone number show on your profile for others to see. Of course, this is optional!</div></p>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ maxWidth: '400px', width: '100%' }}>
            <FormControl className='name-box'>
              <FormLabel id="price-range" className='mb-1'>Your Email</FormLabel>
              <TextField id="outlined-basic" variant="outlined" hiddenLabel style={{ margin: '0' }} helperText="Your email will be shown in your profile" />
            </FormControl>
            <FormControl className='name-box' style={{ marginTop: '1rem' }}>
              <FormLabel id="price-range" className='mb-1'>Your Telephone</FormLabel>
              <TextField id="outlined-basic" variant="outlined" hiddenLabel style={{ margin: '0' }} helperText="Your telephone number will be shown on your profile" />

            </FormControl>
            <span className='button-box' style={{ maxWidth: '800px' }}>
              <Button
                type="button"
                variant="outlined"
                size="large"
                className='blue bd-blue'
              >
                Draft
              </Button>
              <div>
                <Button
                  type="button"
                  variant="contained"
                  size="large"
                  onClick={back}
                  className='bg-blue'
                >
                  Back
                </Button>
                <Button
                  type="button"
                  variant="contained"
                  size="large"
                  onClick={next}
                  className='bg-blue'
                >
                  Submit
                </Button></div>

            </span>
          </div>
        </div>
      </div>
    </Box>
  );
};

export default Step2;
