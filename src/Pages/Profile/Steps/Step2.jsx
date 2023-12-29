import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2';
import { backStep, nextStep, setOnline, setFaceToFace, setRange, setDistance, setPostcode } from '../../../store/setProfile'
import { FormLabel, Slider, FormControl, FormControlLabel, FormGroup, TextField, Checkbox, FormHelperText } from '@mui/material';

const Step2 = () => {
  const {range, online, faceToFace, distance, postcode} = useSelector(state => state.profile)
  const dispatch = useDispatch()
  //----------- price -------------
  const minDistance = 0;
  const priceMarks = [
    {
      value: 0,
      label: '\u00A30',
    },
    {
      value: 100,
      label: '\u00A3100',
    },
  ];
  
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

  const valuetext = value => `\u00A3${value}`;
  // ----- control ---------
  const next = () => {
    if (!online && !faceToFace) {
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Please select your private tutoring options.',
        confirmButtonColor: '#0099FF',
      });
      // return;
    }
    dispatch(nextStep())
  }
  const back = () => {
    dispatch(backStep())
  }

  // ----------- distance -----------
  const setNewDistance = (_, value) => {
    dispatch(setDistance(value))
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
        <p className='step-title blue'>Select your price range and tutoring options</p>
        <hr style={{ marginBottom: '2rem' }} />
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ maxWidth: '400px', width: '100%' }}>
            <FormControl className='name-box'>
              <FormLabel id="price-range">Your pricing range : {valuetext(range[0])} ~ {range[1]}</FormLabel>
              <Slider
                getAriaLabel={() => 'Minimum distance'}
                value={range}
                onChange={setNewRange}
                valueLabelDisplay="auto"
                getAriaValueText={valuetext}
                marks={priceMarks}
                disableSwap
                aria-labelledby="price-range"
              />
            </FormControl>

            <FormControl style={{ marginTop: '1rem' }} className='name-box'>
              <FormLabel id="demo-row-radio-buttons-group-label">Your private tutoring options</FormLabel>
              <FormGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue='-1'
                className='name-box'
              >
                <FormControlLabel value="1" control={<Checkbox checked={online} onChange={e => dispatch(setOnline(e.target.checked))}/>} label="Online" />
                <FormControlLabel value="0" control={<Checkbox checked={faceToFace} onChange={e => dispatch(setFaceToFace(e.target.checked))}/>} label="Face to face" />
              </FormGroup>
            </FormControl>
            {faceToFace && <><TextField id="outlined-basic" label="Postcode" variant="outlined"
              helperText="Your full address will never be shown. Only area e.g. London, Muswell Hill
            " className='name-box' value={postcode} onChange={e => dispatch(setPostcode(e.target.value))}/>
            <FormControl className='name-box'>
              <FormLabel id="distance">Distance : Within {distance} Miles</FormLabel>
              <Slider
                aria-label="distance"
                valueLabelDisplay="auto"
                step={1}
                marks
                min={0}
                max={30}
                value={distance}
                onChange={setNewDistance}
              />
              <FormHelperText  id="distance" style={{fontSize:'10pt!important'}}>Select how far you are willing to travel.
              </FormHelperText>
            </FormControl></>}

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
