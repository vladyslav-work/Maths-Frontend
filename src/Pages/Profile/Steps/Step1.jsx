import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2';
import { backStep, nextStep, setExam } from '../../../store/setProfile'
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';

const Step1 = () => {
  // const navigate = useNavigate();
  const exam = useSelector(state => state.profile.exam)
  const dispatch = useDispatch()
  const next = () => {
    if (exam < 0) {
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Please select the exam board you can teach.',
        confirmButtonColor: '#0099FF',
      });
      return;
    }
    dispatch(nextStep())
  }

  const back = () => {
    dispatch(backStep())
  }

  const setNewExam = (newExam) => {
    if (exam === parseInt(newExam)) return;
    dispatch(setExam(parseInt(newExam)))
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
        <p className='step-title'>What exam board can you teach?</p>
        <hr style={{marginBottom:'2rem'}}/>
        <div style={{display:'flex', justifyContent:'center'}}>
          <FormControl style={{ maxWidth: '400px', width:'100%' }}>
            <RadioGroup
              aria-labelledby="demo-radio-buttons-group-label"
              defaultValue="-1"
              name="radio-buttons-group"
              value={exam}
              onChange={(e) => setNewExam(e.target.value)}
            >
              <FormControlLabel value="0" control={<Radio />} label="AQA" />
              <FormControlLabel value="1" control={<Radio />} label="OCR" />
              <FormControlLabel value="2" control={<Radio />} label="Edexcel" />
              <FormControlLabel value="3" control={<Radio />} label="WJEC" />
              <FormControlLabel value="4" control={<Radio />} label="CCEA)" />
              <FormControlLabel value="5" control={<Radio />} label="Other" />
            </RadioGroup>
            <span className='button-box'>
              <Button
                type="button"
                variant="outlined"
                size="large"
              >
                Draft
              </Button>
              <div>
                <Button
                  type="button"
                  variant="contained"
                  size="large"
                  onClick={back}
                >
                  Back
                </Button>
                <Button
                  type="button"
                  variant="contained"
                  size="large"
                  onClick={next}
                >
                  Next
                </Button></div>

            </span>
          </FormControl>
          
        </div>
        
      </div>
    </Box>
  );
};

export default Step1;
