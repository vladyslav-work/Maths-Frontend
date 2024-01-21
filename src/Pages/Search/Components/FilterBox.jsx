import React, { useEffect } from 'react';
import { FormControl, Select, MenuItem, Box, FormControlLabel, Slider, FormLabel, TextField, Radio, RadioGroup } from '@mui/material';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2'
import { useDispatch, useSelector } from 'react-redux';
import { setGender, setLevel, setPostcode, setDistance, setIsOnline, setPrice, setFilters, setExam, fetchTutors } from '../../../store/search';
import { useLocation, useNavigate } from 'react-router-dom';
import { getPositionFromPostcode } from '../../../utils';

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
        level: -1,
        distance: 3,
        gender: -1,
        isOnline: 1,
        price: [0, 100],
        postcode: '',
        load: 1,
        latitude: -1,
        longitude: -1,
        exam: '',
      }
      const params = new URLSearchParams(location.search)
      const paramsLevel = params.get('level'),
        paramsIsOnline = params.get('option'),
        paramsDistance = params.get('distance'),
        paramsPrice = params.get('price'),
        paramsPostcode = params.get('postcode'),
        paramsGender = params.get('gender'),
        paramsExam = params.get('exam')
      let filterParams = {}
      if (paramsLevel && parseInt(paramsLevel) > -1 && parseInt(paramsLevel) < 7)
        filterParams.level = parseInt(paramsLevel)
      if (paramsGender && parseInt(paramsGender) > -1 && parseInt(paramsGender) < 7)
        filterParams.gender = parseInt(paramsGender)
      if (paramsExam) {
        const exams = ['AQA', 'OCR', 'Edexcel', 'WJEC', 'CCEA', 'Other']
        if (exams.findIndex(exam => exam === paramsExam) > -1) filterParams.exam = paramsExam
      }
      console.log(paramsIsOnline, 'paramsIsOnline');
      if (paramsIsOnline && parseInt(paramsIsOnline) > -1 && parseInt(paramsIsOnline) < 2)
        filterParams.isOnline = parseInt(paramsIsOnline)
      if (paramsDistance && parseInt(paramsDistance) >= 0 && parseInt(paramsDistance) <= 30)
        filterParams.distance = parseInt(paramsDistance)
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
            SweetAlert.fire({
              imageUrl: '/assets/error-icon.png',
              imageHeight: '100px',
              title: 'Oops...',
              text: 'Your postcode is not valid, please use valid postcode.',
              confirmButtonColor: '#0099FF',
            });
            return
          }
          filterParams.postcode = paramsPostcode
          filterParams.latitude = result.position.latitude
          filterParams.longitude = result.position.longitude
        } catch (error) {
          SweetAlert.fire({
            imageUrl: '/assets/error-icon.png',
            imageHeight: '100px',
            title: 'Oops...',
            text: 'Your postcode is not valid, please use valid postcode.',
            confirmButtonColor: '#0099FF',
          });
          return
        }
        filterParams.level = parseInt(paramsLevel) || -1
        if (filterParams.level < -1 || filterParams.level > 6) filterParams.level = -1
      } else if (paramsIsOnline && parseInt(paramsIsOnline) === 0) {
        SweetAlert.fire({
          imageUrl: '/assets/error-icon.png',
          imageHeight: '100px',
          title: 'Oops...',
          text: 'Please input your postcode.',
          confirmButtonColor: '#0099FF',
        });
        return
      }
      if (filterParams.isOnline === 0 && !filterParams.latitude) {
        SweetAlert.fire({
          imageUrl: '/assets/error-icon.png',
          imageHeight: '100px',
          title: 'Oops...',
          text: 'Please input your postcode',
          confirmButtonColor: '#0099FF',
        });
        return
      }
      console.log('setFiltering', filterParams);
      dispatch(setFilters({ ...defaultFilters, ...filterParams }))
      dispatch(fetchTutors(filterParams))
    }
    searchTeachers()
  }, [location, dispatch])

  const searchHandle = () => {
    let filterParams = {};
    if (level > -1) filterParams.level = level;
    if (isOnline > -1) filterParams.option = isOnline;
    if (isOnline === 0) {
      filterParams.distance = distance;
      filterParams.postcode = postcode;
    }
    if (gender > -1) filterParams.gender = gender;
    filterParams.price = price.join(',');
    if (exam) filterParams.exam = exam;

    const params = new URLSearchParams(filterParams);
    const url = '/search?' + params.toString();
    navigate(url);
  };


  const clear = () => {
    const defaultFilters = {
      level: -1,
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
                    value={level}
                    onChange={(e) => dispatch(setLevel(parseInt(e.target.value)))}
                  >
                    <MenuItem value={-1}><em>None</em></MenuItem>
                    <MenuItem value={0}>Maths ( 7+/11+ )</MenuItem>
                    <MenuItem value={1}>Maths ( Primary )</MenuItem>
                    <MenuItem value={2}>Maths ( Secondary )</MenuItem>
                    <MenuItem value={3}>Maths ( GCSE )</MenuItem>
                    <MenuItem value={4}>Maths ( A-level )</MenuItem>
                    <MenuItem value={5}>Maths ( Degree/Adult )</MenuItem>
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
                    <TextField label="Postcode" variant="outlined"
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
                    value={exam === '' ? ' ' : exam}
                    placeholder='Exam Board'
                    onChange={(e) => dispatch(setExam(e.target.value))}
                  >
                    <MenuItem value=' '><em>None</em></MenuItem>
                    <MenuItem value='AQA'>AQA</MenuItem>
                    <MenuItem value='OCR'>OCR</MenuItem>
                    <MenuItem value='Edexcel'>Edexcel</MenuItem>
                    <MenuItem value='WJEC'>WJEC</MenuItem>
                    <MenuItem value='CCEA'>CCEA</MenuItem>
                    <MenuItem value='Other'>Other</MenuItem>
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
