import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2';
import { setLevel } from '../../../store/setProfile'
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import { RadioGroup, Radio } from '@mui/material';

const Step0 = (props) => {
  const { goNext, save } = props
  // const navigate = useNavigate();
  const level = useSelector(state => state.profile.information?.level)
  const dispatch = useDispatch()
  const next = () => {
    if (level < 0) {
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'You should select at least one level of math that you can teach.',
        confirmButtonColor: '#0099FF',
      });
      return;
    }
    goNext()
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
        <p className='step-title blue'>What level of maths can you teach?</p>
        <hr style={{ marginBottom: '2rem' }} />
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <FormControl style={{ maxWidth: '400px', width: '100%' }}>
            <RadioGroup
              aria-labelledby="demo-radio-buttons-group-label"
              defaultValue="-1"
              name="radio-buttons-group"
              value={level}
              onChange={(e) => dispatch(setLevel(e.target.value))}
            >
              <FormControlLabel control={<Radio value={0} />} label="Maths (7+ / 11+)" />
              <FormControlLabel control={<Radio value={1} />} label="Maths (Primary)" />
              <FormControlLabel control={<Radio value={2} />} label="Maths (Secondary)" />
              <FormControlLabel control={<Radio value={3} />} label="Maths (GCSE)" />
              <FormControlLabel control={<Radio value={4} />} label="Maths (A-level)" />
              <FormControlLabel control={<Radio value={5} />} label="Maths (Degree / Adult)" />
            </RadioGroup>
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

export default Step0;
