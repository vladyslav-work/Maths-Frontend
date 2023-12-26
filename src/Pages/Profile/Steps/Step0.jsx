import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2';
import { nextStep, setLevel } from '../../../store/setProfile'
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';

const Step0 = () => {
  // const navigate = useNavigate();
  const level = useSelector(state => state.profile.level)
  const dispatch = useDispatch()
  const next = () => {
    if (level < 0) {
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Please select your level of maths you can teach.',
        confirmButtonColor: '#0099FF',
      });
      return;
    }
    dispatch(nextStep())
  }

  const setNewLevel = (newLevel) => {
    if (level === parseInt(newLevel)) return;
    dispatch(setLevel(parseInt(newLevel)))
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
        <p className='step-title'>What level of maths can you teach?</p>
        <hr style={{ marginBottom: '2rem' }} />
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <FormControl style={{ maxWidth: '400px', width: '100%' }}>
            <RadioGroup
              aria-labelledby="demo-radio-buttons-group-label"
              defaultValue="-1"
              name="radio-buttons-group"
              value={level}
              onChange={(e) => setNewLevel(e.target.value)}
            >
              <FormControlLabel value="0" control={<Radio />} label="Maths (All)" />
              <FormControlLabel value="1" control={<Radio />} label="Maths (7+ / 11+)" />
              <FormControlLabel value="2" control={<Radio />} label="Maths (Primary)" />
              <FormControlLabel value="3" control={<Radio />} label="Maths (Secondary)" />
              <FormControlLabel value="4" control={<Radio />} label="Maths (GCSE)" />
              <FormControlLabel value="5" control={<Radio />} label="Maths (A-level)" />
              <FormControlLabel value="6" control={<Radio />} label="Maths (Degree / Adult)" />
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

export default Step0;
