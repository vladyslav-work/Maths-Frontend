import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2';
import { nextStep, setLevels } from '../../../store/setProfile'
import Checkbox from '@mui/material/Checkbox';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';

const Step0 = () => {
  // const navigate = useNavigate();
  const levels = useSelector(state => state.profile.levels)
  const countLevels = Object.keys(levels).filter(level => levels[level]).length
  const isAll = Object.keys(levels).filter(level => !levels[level]).length === 0
  const dispatch = useDispatch()
  const next = () => {
    if (countLevels === 0) {
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'You should select at least one level of math that you can teach.',
        confirmButtonColor: '#0099FF',
      });
      return;
    }
    dispatch(nextStep())
  }

  const setNewLevels = (newLevels) => {
    dispatch(setLevels(newLevels))
  }

  const checkAll = () => {
    if (isAll) {
      setNewLevels({ '7+/11+': false, 'Primary': false, "Secondary": false, "GCSE": false, "A-level": false, 'Degree/Adult': false })
    } else {
      setNewLevels({ '7+/11+': true, 'Primary': true, "Secondary": true, "GCSE": true, "A-level": true, 'Degree/Adult': true })
    }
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
            <FormGroup
              aria-labelledby="demo-radio-buttons-group-label"
              defaultValue="-1"
              name="radio-buttons-group"
            >
              <FormControlLabel control={<Checkbox checked={isAll} onChange={checkAll}/>} label="Maths (All)" />
              <FormControlLabel control={<Checkbox checked={levels['7+/11+']} onChange={(e) => setNewLevels({'7+/11+':e.target.checked})}/>} label="Maths (7+ / 11+)" />
              <FormControlLabel control={<Checkbox checked={levels['Primary']} onChange={(e) => setNewLevels({'Primary':e.target.checked})}/>} label="Maths (Primary)" />
              <FormControlLabel control={<Checkbox checked={levels['Secondary']} onChange={(e) => setNewLevels({'Secondary':e.target.checked})}/>} label="Maths (Secondary)" />
              <FormControlLabel control={<Checkbox checked={levels['GCSE']} onChange={(e) => setNewLevels({'GCSE':e.target.checked})}/>} label="Maths (GCSE)" />
              <FormControlLabel control={<Checkbox checked={levels['A-level']} onChange={(e) => setNewLevels({'A-level':e.target.checked})}/>} label="Maths (A-level)" />
              <FormControlLabel control={<Checkbox checked={levels['Degree/Adult']} onChange={(e) => setNewLevels({'Degree/Adult':e.target.checked})}/>} label="Maths (Degree / Adult)" />
            </FormGroup>
            <span className='button-box'>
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
