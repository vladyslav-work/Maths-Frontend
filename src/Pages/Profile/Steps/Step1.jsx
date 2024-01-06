import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2';
import { setExam } from '../../../store/setProfile'
import Checkbox from '@mui/material/Checkbox';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';

const Step1 = (props) => {
  const {goBack, goNext, save} = props
  // const navigate = useNavigate();
  const exam = useSelector(state => state.profile.information.exam)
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
            <FormGroup
              aria-labelledby="demo-radio-buttons-group-label"
              name="radio-buttons-group"
            >
              <FormControlLabel value="0" control={<Checkbox checked={exam['AQA']} onChange={e => dispatch(setExam({'AQA' : e.target.checked}))}/>} label="AQA" />
              <FormControlLabel value="1" control={<Checkbox checked={exam['OCR']} onChange={e => dispatch(setExam({'OCR' : e.target.checked}))}/>} label="OCR" />
              <FormControlLabel value="2" control={<Checkbox checked={exam['Edexcel']} onChange={e => dispatch(setExam({'Edexcel' : e.target.checked}))}/>} label="Edexcel" />
              <FormControlLabel value="3" control={<Checkbox checked={exam['WJEC']} onChange={e => dispatch(setExam({'WJEC' : e.target.checked}))}/>} label="WJEC" />
              <FormControlLabel value="4" control={<Checkbox checked={exam['CCEA']} onChange={e => dispatch(setExam({'CCEA' : e.target.checked}))}/>} label="CCEA" />
              <FormControlLabel value="5" control={<Checkbox checked={exam['Other']} onChange={e => dispatch(setExam({'Other' : e.target.checked}))}/>} label="Other" />
            </FormGroup>
            <span className='button-box'>
              <Button
                type="button"
                variant="outlined"
                size="large"
                className='blue bd-blue'
                onClick={save}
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
