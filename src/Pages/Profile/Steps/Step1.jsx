import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { setExam } from '../../../store/setProfile'
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import { FormGroup, Checkbox } from '@mui/material';

const Step1 = (props) => {
  const {goBack, goNext, save} = props
  // const navigate = useNavigate();
  const {exam, _id: profileId} = useSelector(state => state.profile.information)
  const dispatch = useDispatch()
  const next = () => {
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
              defaultValue="-1"
              name="radio-buttons-group"
            >
              <FormControlLabel control={<Checkbox checked={exam['AQA']} onChange={(e) => dispatch(setExam({ 'AQA': e.target.checked }))} size='large'/>} label="AQA" />
              <FormControlLabel control={<Checkbox checked={exam['OCR']} onChange={(e) => dispatch(setExam({ 'OCR': e.target.checked }))}  size='large'/>} label="OCR" />
              <FormControlLabel control={<Checkbox checked={exam['Edexcel']} onChange={(e) => dispatch(setExam({ 'Edexcel': e.target.checked }))}  size='large'/>} label="Edexcel" />
              <FormControlLabel control={<Checkbox checked={exam['WJEC']} onChange={(e) => dispatch(setExam({ 'WJEC': e.target.checked }))}  size='large'/>} label="WJEC"  size='large'/>
              <FormControlLabel control={<Checkbox checked={exam['CCEA']} onChange={(e) => dispatch(setExam({ 'CCEA': e.target.checked }))}  size='large'/>} label="CCEA" />
              <FormControlLabel control={<Checkbox checked={exam['Other']} onChange={(e) => dispatch(setExam({ 'Other': e.target.checked }))}  size='large'/>} label="Other" />
            </FormGroup>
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
