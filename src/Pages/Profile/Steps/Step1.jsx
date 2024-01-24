import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2';
import { setExam } from '../../../store/setProfile'
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import { Radio, RadioGroup } from '@mui/material';

const Step1 = (props) => {
  const {goBack, goNext, save} = props
  // const navigate = useNavigate();
  const {exam, _id: profileId} = useSelector(state => state.profile.information)
  const dispatch = useDispatch()
  const next = () => {
    if (exam < 0) {
      SweetAlert.fire({
        imageUrl: '/assets/error-icon.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Please select the exam board you can teach.',
        confirmButtonColor: '#0099FF',
      });
      return;
    }
    goNext()
  }

  const back = () => {
    goBack()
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
        <p className='step-title blue'>What exam board can you teach?</p>
        <hr style={{marginBottom:'2rem'}}/>
        <div style={{display:'flex', justifyContent:'center'}}>
          <FormControl style={{ maxWidth: '400px', width:'100%' }}>
            <RadioGroup
              aria-labelledby="demo-radio-buttons-group-label"
              name="radio-buttons-group"
              value={exam}
              onChange={e => dispatch(setExam(parseInt(e.target.value)))}
            >
              <FormControlLabel value="0" control={<Radio />} label="AQA" />
              <FormControlLabel value="1" control={<Radio />} label="OCR" />
              <FormControlLabel value="2" control={<Radio />} label="Edexcel" />
              <FormControlLabel value="3" control={<Radio />} label="WJEC" />
              <FormControlLabel value="4" control={<Radio />} label="CCEA" />
              <FormControlLabel value="5" control={<Radio />} label="Other" />
            </RadioGroup>
            <span className='button-box'>
              <Button
                type="button"
                variant="outlined"
                size="large"
                className='blue bd-blue'
                onClick={save}
              >
                {profileId ? 'Save' : 'Draft'}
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
