import React, { useEffect } from 'react';
import { FormControl, Select, MenuItem, Box, FormControlLabel, Slider, FormLabel, Radio, RadioGroup } from '@mui/material';
import Button from '@mui/material/Button';
import { useDispatch, useSelector } from 'react-redux';
import { setGender, setLevel, setPostcode, setDistance, setIsOnline, setPrice, setFilters, setExam, fetchTutors } from '../../../store/search';
import { useLocation, useNavigate } from 'react-router-dom';
import { getPositionFromPostcode, showErrorMessage } from '../../../utils';
import PostcodeSelect from '../../../Components/PostcodeSelect/PostcodeSelect';

const FilterBox = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { filters } = useSelector(state => state.search)
  const { level, gender, isOnline, price, distance, postcode, exam } = filters


  // --------- set params of url -----------
  useEffect(() => {
    const searchTeachers = async () => {
      
      const defaultFilters = {
        level: null,
        distance: 3,
        gender: -1,
        isOnline: 1,
        price: [0, 100],
        postcode: '',
        load: 1,
        latitude: -1,
        longitude: -1,
        exam: -1
      }
      const params = new URLSearchParams(location.search)
      const getValidValue = (paramName, minValue, maxValue) => {
        const paramValue = params.get(paramName);
        if (paramValue && !Number.isNaN(parseInt(paramValue)) && parseInt(paramValue) >= minValue && parseInt(paramValue) <= maxValue) {
          return parseInt(paramValue);
        }
        return undefined;
      };
      const paramsLevel = params.get('level'),
        paramsIsOnline = getValidValue('option', 0, 1),
        paramsDistance = getValidValue('distance', 0, 30),
        paramsPrice = params.get('price'),
        paramsPostcode = params.get('postcode'),
        paramsGender = getValidValue('gender', 0, 2),
        paramsExam = getValidValue('exam', 0, 5)
      console.log('paramsIsOnline', paramsIsOnline);
      let filterParams = {}
      if (paramsLevel)
        filterParams.level = paramsLevel
      if (paramsGender !== undefined)
        filterParams.gender = paramsGender
      if (paramsExam !== undefined) {
        filterParams.exam = paramsExam
      }
      if (paramsIsOnline !== undefined)
        filterParams.isOnline = paramsIsOnline
      if (paramsDistance !== undefined)
        filterParams.distance = paramsDistance
      if (paramsPrice) {
        let priceStringArray = paramsPrice.split(',').map(v => parseInt(v))
        console.log('price', priceStringArray);
        let priceFilter = []
        priceFilter.push(
          (priceStringArray[0]
            && !isNaN(parseInt(priceStringArray[0]))
            && parseInt(priceStringArray[0]) >= 0
            && parseInt(priceStringArray[0]) <= 100)
            ? parseInt(priceStringArray[0]) : 0
        )
        priceFilter.push(
          (priceStringArray[1]
            && !isNaN(parseInt(priceStringArray[1]))
            && parseInt(priceStringArray[1]) >= 0
            && parseInt(priceStringArray[1]) <= 100)
            ? parseInt(priceStringArray[1]) : 0
        )
        if (priceFilter[0] > priceFilter[1]) {
          priceFilter = [priceFilter[1], priceFilter[0]]
        }
        filterParams.price = priceFilter
      }
      if (paramsPostcode) {
        try {
          let result = await getPositionFromPostcode(paramsPostcode)
          if (result < 1) {
            showErrorMessage('Your postcode is not valid, please use valid postcode.');
            return
          }
          filterParams.postcode = paramsPostcode
          filterParams.latitude = result.position.latitude
          filterParams.longitude = result.position.longitude
        } catch (error) {
          showErrorMessage('Your postcode is not valid, please use valid postcode.');
          return
        }
      } else if (paramsIsOnline === 0) {
        showErrorMessage('Please input your postcode.');
        return
      }
      if (filterParams.isOnline === 0 && !filterParams.latitude) {
        showErrorMessage('Please input your postcode')
        return
      }
      dispatch(setFilters({ ...defaultFilters, ...filterParams }))
      dispatch(fetchTutors(filterParams))
    }
    searchTeachers()
  }, [location, dispatch])

  const searchHandle = () => {
    let filterParams = {};
    if (level) filterParams.level = level;
    if (isOnline > -1) filterParams.option = isOnline;
    if (isOnline === 0) {
      filterParams.distance = distance;
      filterParams.postcode = postcode;
    }
    if (gender > -1) filterParams.gender = gender;
    filterParams.price = price.join(',');
    if (exam > -1) filterParams.exam = exam;

    const params = new URLSearchParams(filterParams);
    const url = '/search?' + params.toString();
    navigate(url);
  };


  const clear = () => {
    const defaultFilters = {
      level: null,
      distance: 3,
      gender: -1,
      isOnline: 1,
      price: [0, 100],
      postcode: ''
    }
    dispatch(setFilters(defaultFilters))
  }


  //  ------- pricing ---------
  const marks = [
    {
      value: 0,
      label: '\u00A30',
    },
    {
      value: price[0],
      label: '\u00A3' + price[0],
    },
    {
      value: price[1],
      label: '\u00A3' + price[1],
    },
    {
      value: 100,
      label: '\u00A3100',
    },
  ];
  if (price[0] < 10) marks.shift()
  if (price[1] > 90) marks.pop()
  const valuetext = value => `\u00A3${value}`
  const minDistance = 0
  const setNewPrice = (_, newPrice, activeThumb) => {
    if (!Array.isArray(newPrice)) {
      return;
    }

    if (activeThumb === 0) {
      dispatch(setPrice([Math.min(newPrice[0], price[1] - minDistance), price[1]]));
    } else {
      dispatch(setPrice([price[0], Math.max(newPrice[1], price[0] + minDistance)]));
    }
  }
  const setNewDistance = (_, value) => {
    dispatch(setDistance(value))
  }

  // ---------- location -----------
  const handleIsOnlineChange = (e) => {
    dispatch(setIsOnline(parseInt(e.target.value)))
  }

  return (
    <div className='filter-box'>
      <div className="box bd-grey">
        <div className="search-box">
          <h2 style={{ marginTop: '0' }}>Filter Options</h2>
          <Box
            component="form"
            onSubmit={null}
            sx={{
              '& .MuiTextField-root': { m: 1, maxWidth: '100%' },
              '& .captcha': { m: 1, mt: 2 },
              '& .heading': { m: 1, textAlign: 'center' },
            }}
            noValidate
            autoComplete="off"
          >
            <div style={{ width: '100%' }} className='sub-search-box'>
              <div style={{ width: '100%' }} className='name-box'>
                <FormControl fullWidth>
                  <FormLabel id="maths-level" className='label'> Maths Level</FormLabel>
                  {/* <InputLabel id="demo-simple-select-label">Math Level</InputLabel> */}
                  <Select
                    aria-labelledby="maths-level"
                    id="demo-simple-select"
                    value={level || ' '}
                    onChange={(e) => dispatch(setLevel(e.target.value === ' ' ? null : e.target.value))}
                  >
                    <MenuItem value=' '><em>None</em></MenuItem>
                    <MenuItem value='7+/11+'>Maths ( 7+/11+ )</MenuItem>
                    <MenuItem value='Primary'>Maths ( Primary )</MenuItem>
                    <MenuItem value='Secondary'>Maths ( Secondary )</MenuItem>
                    <MenuItem value='GCSE'>Maths ( GCSE )</MenuItem>
                    <MenuItem value='A-level'>Maths ( A-level )</MenuItem>
                    <MenuItem value='Degree/Adult'>Maths ( Degree/Adult )</MenuItem>
                  </Select>
                </FormControl>
                <FormControl sx={{ m: 0, mt: 0 }} component="fieldset" variant="standard" style={{ width: '100%' }}>
                  {/* <FormLabel component="label" sx={{ mb: 1 }} style={{ fontWeight: 600 }}>Lesson Location</FormLabel> */}
                  <FormLabel id="location" className='label'> Location </FormLabel>
                  <RadioGroup aria-labelledby="location" value={isOnline} onChange={handleIsOnlineChange} defaultValue={1} row className='name-box'>
                    <FormControlLabel
                      control={
                        <Radio value={1} />
                      }
                      label="Online"
                    />
                    <FormControlLabel
                      control={<Radio value={0} />}
                      label="Face To Face"
                    />
                  </RadioGroup>
                </FormControl>
                {isOnline === 0 && <>
                  <FormControl fullWidth>
                    <FormLabel className='label'>Postcode</FormLabel>
                    <PostcodeSelect variant="outlined"
                      placeholder="your postcode" style={{ width: '100%', margin: 0 }} fullWidth value={postcode} onChange={(e) => dispatch(setPostcode(e.target.value))} />
                  </FormControl>
                  <FormControl fullWidth>
                    <FormLabel><span className='label'>Distance</span> : Within {distance} Miles</FormLabel>
                    <div style={{ padding: '0 0.5rem', width: '100%' }}>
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
                    </div>
                  </FormControl>
                </>}
                <FormControl fullWidth>
                  <FormLabel id="price-price"> <span className='label'>Pricing</span> : {valuetext(price[0])} - {valuetext(price[1])}</FormLabel>
                  <div style={{ padding: '0 0.5rem', width: '100%' }}><Slider
                    getAriaLabel={() => 'Minimum distance'}
                    value={price}
                    onChange={setNewPrice}
                    valueLabelDisplay="auto"
                    getAriaValueText={valuetext}
                    marks={marks}
                    disableSwap
                    aria-labelledby="price-price"
                  /></div>
                </FormControl>
                <FormControl fullWidth>
                  <FormLabel id="exam-board" className='label'> Exam board</FormLabel>
                  <Select
                    id="exam-board"
                    value={exam}
                    placeholder='Exam Board'
                    onChange={(e) => dispatch(setExam(e.target.value))}
                  >
                    <MenuItem value={-1}><em>None</em></MenuItem>
                    <MenuItem value={0}>AQA</MenuItem>
                    <MenuItem value={1}>OCR</MenuItem>
                    <MenuItem value={2}>Edexcel</MenuItem>
                    <MenuItem value={3}>WJEC</MenuItem>
                    <MenuItem value={4}>CCEA</MenuItem>
                    <MenuItem value={5}>Other</MenuItem>
                  </Select>
                </FormControl>
                <FormControl fullWidth>
                  <FormLabel id="demo-simple-select-label" className='label'>Gender</FormLabel>
                  <Select
                    id="demo-simple-select"
                    value={gender}
                    onChange={(e) => dispatch(setGender(parseInt(e.target.value)))}
                  >
                    <MenuItem value={-1}><em>None</em></MenuItem>
                    <MenuItem value={0}>Female</MenuItem>
                    <MenuItem value={1}>Male</MenuItem>
                    <MenuItem value={2}>Other</MenuItem>
                  </Select>
                </FormControl>
              </div>
            </div>
            <span style={{ width: '100%', gap: '0.5rem', marginTop: '0.5rem' }} className='name-box'>
              <Button
                type="button"
                variant="contained"
                size="large"
                style={{ flex: 1 }}
                onClick={searchHandle}
                className='clear'
              >
                Search
              </Button>
              <Button
                type="button"
                variant="contained"
                size="large"
                style={{ flex: 1 }}
                onClick={clear}
                className='clear'
              >
                Clear
              </Button>
            </span>
          </Box>
        </div>
      </div>
    </div>
  );
};

export default FilterBox;
