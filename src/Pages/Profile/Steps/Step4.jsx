import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2';
import { backStep, nextStep, setTutorWay } from '../../../store/setProfile'
import { FormLabel,  FormControl, FormControlLabel, RadioGroup, Radio } from '@mui/material';

const Step2 = () => {
  const tutorWay = useSelector(state => state.profile.tutorWay)
  const studying = -1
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

  const setNewTutorWay = (newTutorWay) => {
    if (tutorWay === parseInt(newTutorWay)) return;
    dispatch(setTutorWay(parseInt(newTutorWay)))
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
        <p className='step-title'>Tell us about your qualifications</p>
        <hr style={{ marginBottom: '2rem' }} />
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ maxWidth: '800px', width: '100%' }}>
            <FormControl style={{ marginTop: '1rem', flexDirection: 'row', alignItems:'center'}}  className='name-box qualification'>
              <FormLabel id="demo-row-radio-buttons-group-label">Degree</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue='-1'
                value={tutorWay}
                onChange={(e) => setNewTutorWay(e.target.value)}
                className='answer-box'
              >
                <FormControlLabel value="1" control={<Radio />} label="Yes" />
                <FormControlLabel value="0" control={<Radio />} label="No" />
              </RadioGroup>
            </FormControl>
            <FormControl style={{ marginTop: '1rem', flexDirection: 'row', alignItems:'center'}}  className='name-box qualification'>
              <FormLabel id="demo-row-radio-buttons-group-label">Qualified Teacher</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue='-1'
                value={tutorWay}
                onChange={(e) => setNewTutorWay(e.target.value)}
                className='answer-box'
              >
                <FormControlLabel value="1" control={<Radio />} label="Yes" />
                <FormControlLabel value="0" control={<Radio />} label="No" />
              </RadioGroup>
            </FormControl>
            <FormControl style={{ marginTop: '1rem', flexDirection: 'row', alignItems:'center'}}  className='name-box qualification'>
              <FormLabel id="demo-row-radio-buttons-group-label">Examiner</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue='-1'
                value={tutorWay}
                onChange={(e) => setNewTutorWay(e.target.value)}
                className='answer-box'
              >
                <FormControlLabel value="1" control={<Radio />} label="Yes" />
                <FormControlLabel value="0" control={<Radio />} label="No" />
              </RadioGroup>
            </FormControl>
            <FormControl style={{ marginTop: '1rem', flexDirection: 'row', alignItems:'center'}}  className='name-box qualification'>
              <FormLabel id="demo-row-radio-buttons-group-label">Enhanced DBS</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue='-1'
                value={tutorWay}
                onChange={(e) => setNewTutorWay(e.target.value)}
                className='answer-box'
              >
                <FormControlLabel value="1" control={<Radio />} label="Yes" />
                <FormControlLabel value="0" control={<Radio />} label="No" />
              </RadioGroup>
            </FormControl>
            <FormControl style={{ marginTop: '1rem', flexDirection: 'row', alignItems:'center'}}  className='name-box qualification'>
              <FormLabel id="demo-row-radio-buttons-group-label">Are you currently studying?</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue='-1'
                value={tutorWay}
                onChange={(e) => setNewTutorWay(e.target.value)}
                className='answer-box'
              >
                <FormControlLabel value="1" control={<Radio />} label="Yes" />
                <FormControlLabel value="0" control={<Radio />} label="No" />
              </RadioGroup>
            </FormControl>
            <FormControl style={{ marginTop: '1rem', flexDirection: 'row', alignItems:'center', display:(studying > 0 ? 'flex' : 'none')}}  className='name-box qualification'>
              <FormLabel id="demo-row-radio-buttons-group-label">A-level student or University student</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue='-1'
                value={tutorWay}
                onChange={(e) => setNewTutorWay(e.target.value)}
                className='study-answer-box'
              >
                <FormControlLabel value="1" control={<Radio />} label="A-levels" />
                <FormControlLabel value="0" control={<Radio />} label="for degree" />
              </RadioGroup>
            </FormControl>
            <span className='button-box'  style={{ maxWidth: '800px' }}>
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
          </div>
        </div>
      </div>
    </Box>
  );
};

export default Step2;
