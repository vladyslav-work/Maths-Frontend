import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { setQualifications } from '../../../store/setProfile'
import { FormLabel,  FormControl, FormControlLabel, RadioGroup, Radio, FormGroup, Checkbox } from '@mui/material';
import { showErrorMessage } from '../../../utils';

const Step2 = (props) => {
  const [term, setTerm] = useState(false)
  const {goBack, goNext, save} = props
  const dispatch = useDispatch()
  const { qualifications, _id: profileId } = useSelector(state => state.profile.information)
  let answersCount = Object.keys(qualifications).filter(qualification => qualifications[qualification] > -1).length
  if (qualifications['Student'] > -1) {
    answersCount -= 1
  }
  const next = () => {
    if (answersCount < 5) return showErrorMessage('Please answer all questions')
    if (!term) return showErrorMessage('Please confirm the "Terms and Conditions"')
    goNext()
  }

  const back = () => {
    goBack()
  }



  return (
    <Box
      component="form"
      className="box "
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
        <p className='step-title blue'>Tell us about your qualifications</p>
        <hr style={{ marginBottom: '2rem' }} />
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ maxWidth: '800px', width: '100%' }}>
            <FormControl style={{ marginTop: '1rem', flexDirection: 'row', alignItems:'center'}}  className='name-box qualification'>
              <FormLabel id="demo-row-radio-buttons-group-label">Do you have degree?</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue='-1'
                value={qualifications['Degree']}
                onChange={(e) => dispatch(setQualifications({'Degree': parseInt(e.target.value)}))}
                className='answer-box'
              >
                <FormControlLabel value="1" control={<Radio />} label="Yes" />
                <FormControlLabel value="0" control={<Radio />} label="No" />
              </RadioGroup>
            </FormControl>
            <FormControl style={{ marginTop: '1rem', flexDirection: 'row', alignItems:'center'}}  className='name-box qualification'>
              <FormLabel id="demo-row-radio-buttons-group-label">Are you a qualified teacher (e.g. teaching certificate)?</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue='-1'
                value={qualifications['Qualified Teacher']}
                onChange={(e) => dispatch(setQualifications({'Qualified Teacher': parseInt(e.target.value)}))}
                className='answer-box'
              >
                <FormControlLabel value="1" control={<Radio />} label="Yes" />
                <FormControlLabel value="0" control={<Radio />} label="No" />
              </RadioGroup>
            </FormControl>
            <FormControl style={{ marginTop: '1rem', flexDirection: 'row', alignItems:'center'}}  className='name-box qualification'>
              <FormLabel id="demo-row-radio-buttons-group-label">Have you been an examiner last five years?</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue='-1'
                value={qualifications['Examiner']}
                onChange={(e) => dispatch(setQualifications({'Examiner': parseInt(e.target.value)}))}
                className='answer-box'
              >
                <FormControlLabel value="1" control={<Radio />} label="Yes" />
                <FormControlLabel value="0" control={<Radio />} label="No" />
              </RadioGroup>
            </FormControl>
            <FormControl style={{ marginTop: '1rem', flexDirection: 'row', alignItems:'center'}}  className='name-box qualification'>
              <FormLabel id="demo-row-radio-buttons-group-label">Do you have an enhanced DBS? (not a basic DBS).</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue='-1'
                value={qualifications['Enhanced DBS']}
                onChange={(e) => dispatch(setQualifications({'Enhanced DBS': parseInt(e.target.value)}))}
                className='answer-box'
              >
                <FormControlLabel value="1" control={<Radio />} label="Yes" />
                <FormControlLabel value="0" control={<Radio />} label="No" />
              </RadioGroup>
            </FormControl>
            <FormControl style={{ marginTop: '1rem', flexDirection: 'row', alignItems:'center'}}  className='name-box qualification'>
              <FormLabel id="demo-row-radio-buttons-group-label">Are currently study for your A-levels or Degree?</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue='-1'
                value={qualifications['Student']}
                onChange={(e) => dispatch(setQualifications({'Student': parseInt(e.target.value)}))}
                className='answer-box'
              >
                <FormControlLabel value="1" control={<Radio />} label="Yes" />
                <FormControlLabel value="0" control={<Radio />} label="No" />
              </RadioGroup>
            </FormControl>
            <FormControl style={{ marginTop: '1rem', flexDirection: 'row', alignItems:'center', display:(qualifications['Student'] > 0 ? 'flex' : 'none')}}  className='name-box qualification'>
              <FormLabel id="demo-row-radio-buttons-group-label">A-level student or University student</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue='-1'
                value={qualifications['A-level Student']}
                onChange={(e) => dispatch(setQualifications({'A-level Student': parseInt(e.target.value)}))}
                className='study-answer-box'
              >
                <FormControlLabel value="1" control={<Radio />} label="A-levels" />
                <FormControlLabel value="0" control={<Radio />} label="University" />
              </RadioGroup>
            </FormControl>
            <FormGroup
              aria-labelledby="demo-radio-buttons-group-label"
              defaultValue="-1"
              name="radio-buttons-group"
              style={{marginTop: '3rem'}}
            >
              <FormControlLabel control={<Checkbox checked={term} onChange={(e) => setTerm(e.target.checked)}/>}  className='term-label' label="Terms and Conditions" >Terms and Conditions</FormControlLabel>
              <p style={{margin: 0}}>By agreeing to our terms and conditions, you acknowledge that any false or misleading information (e.g. having a teaching qualification) provided will result in your profile being suspended.</p>
            </FormGroup>
            <span className='button-box'  style={{ maxWidth: '800px' }}>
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
          </div>
        </div>
      </div>
    </Box>
  );
};

export default Step2;
