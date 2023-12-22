import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2';
import { backStep, nextStep, setTutorWay, setRange } from '../../../store/profile'
import { FormLabel, Slider, FormControl, FormControlLabel, RadioGroup, Radio } from '@mui/material';

const Step2 = () => {
  const range = useSelector(state => state.profile.range)
  const tutorWay = useSelector(state => state.profile.tutorWay)
  const dispatch = useDispatch()
  const minDistance = 0;
  const marks = [
    {
      value: 0,
      label: '\u00A30',
    },
    {
      value: 100,
      label: '\u00A3100',
    },
  ];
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
  const setNewRange = (event, newRange, activeThumb) => {
    if (!Array.isArray(newRange)) {
      return;
    }

    if (activeThumb === 0) {
      dispatch(setRange([Math.min(newRange[0], range[1] - minDistance), range[1]]));
    } else {
      dispatch(setRange([range[0], Math.max(newRange[1], range[0] + minDistance)]));
    }
  }

  function valuetext(value) {
    console.log(`\u00A3${value}`);
    return `\u00A3${value}`;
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
              <FormLabel id="demo-row-radio-buttons-group-label">Do you have a degree?</FormLabel>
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
              <FormLabel id="demo-row-radio-buttons-group-label">Do you have a teaching qualification?</FormLabel>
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
              <FormLabel id="demo-row-radio-buttons-group-label">Do you have an enhanced DBS?</FormLabel>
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
              <FormLabel id="demo-row-radio-buttons-group-label">Have you been an examiner?</FormLabel>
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
              <FormLabel id="demo-row-radio-buttons-group-label">Are you currently a student?</FormLabel>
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
              <FormLabel id="demo-row-radio-buttons-group-label">If you are a student, are you studying A levels or for degree?</FormLabel>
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
              </Button>
            </span>
          </div>
        </div>
      </div>
    </Box>
  );
};

export default Step2;
