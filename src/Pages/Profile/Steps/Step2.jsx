import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2';
import { setIsOnline, setPrice, setDistance, setPostcode, setPosition } from '../../../store/setProfile'
import { FormLabel, Slider, FormControl, FormControlLabel, TextField, FormHelperText, Radio, RadioGroup } from '@mui/material';
import axios from 'axios';

const getPositionFromPostcode = async (postcode) => {
  try {
    // Construct the URL for Postcodes.io API
    axios.defaults.withCredentials = true;
    const apiUrl = `https://api.postcodes.io/postcodes/${encodeURIComponent(postcode)}`;

    // Perform the API request
    const response = await axios.get(apiUrl);

    if (response.status === 200 && response.data.result) {
      return {
        ok: 1,
        position: {
          latitude: response.data.result.latitude,
          longitude: response.data.result.longitude
        }
      };
    } else {
      // Return an error message if the postcode was not found
      return { ok: 0 };
    }
  } catch (error) {
    // Handle network errors or other fetch issues
    return { ok: -1 };
  }
}


const Step2 = (props) => {
  const { goBack, goNext, save } = props
  const { price, isOnline, distance, postcode } = useSelector(state => state.profile.information)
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

  const setNewPrice = (event, newPrice, activeThumb) => {
    if (!Array.isArray(newPrice)) {
      return;
    }

    if (activeThumb === 0) {
      dispatch(setPrice([Math.min(newPrice[0], price[1] - minDistance), price[1]]));
    } else {
      dispatch(setPrice([price[0], Math.max(newPrice[1], price[0] + minDistance)]));
    }
  }

  const valuetext = value => `\u00A3${value}`;
  // ----- control ---------
  const next = async () => {
    if (isOnline < 0) {
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Please select your private tutoring options.',
        confirmButtonColor: '#0099FF',
      });
      return;
    }
    if (isOnline === 0) {
      if (postcode.trim().length === 0) {
        SweetAlert.fire({
          imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
          imageHeight: '100px',
          title: 'Oops...',
          text: 'Please input your postcode.',
          confirmButtonColor: '#0099FF',
        });
        return;
      }
      const result = await getPositionFromPostcode(postcode)
      if (result.ok === -1) {
        SweetAlert.fire({
          imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
          imageHeight: '100px',
          title: 'Oops...',
          text: 'Can\'t check your postcode. Please try again!',
          confirmButtonColor: '#0099FF',
        });
        return 
      }
      if (result.ok === 0) {
        SweetAlert.fire({
          imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
          imageHeight: '100px',
          title: 'Oops...',
          text: 'Your postcode is not valid. Please input correct postcode!',
          confirmButtonColor: '#0099FF',
        });
        return 
      }
      dispatch(setPosition(result.position))
    }
    goNext()
  }
  const back = () => {
    goBack()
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
        <p className='step-title blue'>Select your price price and tutoring options</p>
        <hr style={{ marginBottom: '2rem' }} />
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ maxWidth: '400px', width: '100%' }}>
            <FormControl className='name-box'>
              <FormLabel id="price-price">Your pricing price : {valuetext(price[0])} ~ {price[1]}</FormLabel>
              <Slider
                getAriaLabel={() => 'Minimum distance'}
                value={price}
                onChange={setNewPrice}
                valueLabelDisplay="auto"
                getAriaValueText={valuetext}
                marks={priceMarks}
                disableSwap
                aria-labelledby="price-price"
              />
            </FormControl>
            <FormControl style={{ marginTop: '1rem' }} className='name-box'>
              <FormLabel id="demo-row-radio-buttons-group-label">Your private tutoring options</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue='-1'
                className='name-box'
                value={isOnline}
                onChange={e => dispatch(setIsOnline(parseInt(e.target.value)))}
              >
                <FormControlLabel value="1" control={<Radio value={1} />} label="Online" />
                <FormControlLabel value="0" control={<Radio value={0} />} label="Face to face" />
              </RadioGroup>
            </FormControl>
            {!isOnline && <><TextField label="Postcode" variant="outlined"
              helperText="Your full address will never be shown. Only area e.g. London, Muswell Hill" className='name-box' value={postcode} onChange={e => dispatch(setPostcode(e.target.value))} />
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
                <FormHelperText id="distance" style={{ fontSize: '10pt!important' }}>Select how far you are willing to travel.
                </FormHelperText>
              </FormControl></>}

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
                  onClick={async (e) => await next(e)}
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
