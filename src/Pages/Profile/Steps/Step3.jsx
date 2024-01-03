import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2';
import { backStep, nextStep, setTitle, uploadAvatar, setLinks, setAbout, setGender, setPublish, setIsAgency } from '../../../store/setProfile'
import { FormLabel, FormControl, FormControlLabel, RadioGroup, Radio, TextField, Select, MenuItem, IconButton } from '@mui/material';
import SocialLinkInput from '../../../Components/SocialLinkInput';
import { Check, Delete } from "@mui/icons-material"


const Step3 = () => {
  const maleAvatar = '/assets/image/user/male.png'
  const femaleAvatar = '/assets/image/user/female.png'

  const { title, about, avatar, gender, links, publish, isAgency } = useSelector(state => state.profile)
  const [newLink, setNewLink] = useState(null)
  const [error, setError] = useState({})
  const [linkError, setLinkError] = useState({})

  const defaultAvatar = gender === 1 ? femaleAvatar : maleAvatar
  const dispatch = useDispatch()
  const next = () => {
    let newError = {}
    if (title.trim().length === 0) {
      newError['title'] = true
    }
    if (about.trim().length === 0) {
      newError['about'] = true;
    }
    if (gender < 0) newError['gender'] = true
    if (publish < 0) newError['publish'] = true
    setError(newError)
    if (Object.keys(newError).length > 0) {
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Please fill required fields.',
        confirmButtonColor: '#0099FF',
      });
      return;
    }
    dispatch(nextStep())
  }

  const back = () => {
    dispatch(backStep())
  }

  const setNewTitle = (newTitle) => {
    if (title === newTitle) return;
    dispatch(setTitle(newTitle))
  }

  const setNewAbout = (newAbout) => {
    if (about === newAbout) return;
    dispatch(setAbout(newAbout))
  }

  const setNewGender = (newGender) => {
    newGender = parseInt(newGender)
    if (gender === newGender) return;
    dispatch(setGender(newGender))
  }

  const setLink = () => {
    let newLinkError = {};
    if (newLink.linkName === '') newLinkError['name'] = true
    if (newLink.linkValue.trim().length === 0) newLinkError['value'] = true
    setLinkError(newLinkError)
    console.log(newLinkError);
    if (Object.keys(newLinkError).length > 0) return;
    dispatch(setLinks({ [newLink.linkName]: newLink.linkValue }))
    setNewLink(null)
  }

  const addNewLink = () => {
    if (newLink) return;
    setLinkError({})
    setNewLink({
      linkName: '',
      linkValue: ''
    })
  }

  // const handleChangeNewLinkName = (e) => {
  //   if (!newLink) return
  //   const newLinkName = e.target.value;
  //   setNewLink({
  //     ...newLink,
  //     linkName: newLinkName,
  //   })
  // }

  const uploadNewAvatar = (fileList) => {
    if (fileList.length === 0) return;
    const avatarFile = fileList[0];
    // Method 1: Using File.type property
    if (avatarFile.type.startsWith('image/')) {
      uploadAvatar(avatarFile)
    } else {
      // Not an image file
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Please select Image file!',
        confirmButtonColor: '#0099FF'
      })
    }
  }

  // const handleChangeNewLinkValue = (e) => {
  //   if (!newLink) return
  //   const newLinkValue = e.target.value;
  //   setNewLink({
  //     ...newLink,
  //     linkValue: newLinkValue,
  //   })
  // }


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
        <p className='step-title blue'>Create your tutor profile</p>
        <hr style={{ marginBottom: '2rem' }} />
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ maxWidth: '800px', width: '100%' }} className='name-box'>
            <FormControl className='name-box' style={{ marginTop: '1rem' }}>
              <FormLabel id="demo-row-radio-buttons-group-label" className='mb-1'>Are you a private tutor or do you onw your own tutoring agency?</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue={-1}
                value={isAgency}
                onChange={(e) => dispatch(setIsAgency(e.target.value))} className='gender-select'
                style={{ border: error['gender'] ? 'solid red 1px' : 0, borderRadius: '5px' }}
              >
                <FormControlLabel value={0} control={<Radio />} label="Private tutor" className='grey' />
                <FormControlLabel value={1} control={<Radio />} label="Own a tutoring agency" className='grey' />
              </RadioGroup>
            </FormControl>
            {isAgency > -1 && <>
              <FormControl className='name-box'>
                <FormLabel id="price-range" className='mb-1'>{isAgency ? 'Write a title for you tutoring agency' : 'Write a title of your profile'}</FormLabel>
                <TextField id="outlined-basic" variant="outlined" hiddenLabel style={{ margin: '0' }} onChange={(e) => setNewTitle(e.target.value)} placeholder='E.g. Experienced and committed maths tutor. Limit: 35 characters' error={error['title']} />
              </FormControl>
              <FormControl style={{ marginTop: '1rem' }} className='name-box'>
                <FormLabel id="demo-row-radio-buttons-group-label" className='mb-1'>Upload a professional profile of yourself or your company's logo</FormLabel>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <Button variant="contained" component="span" className='image-input'>
                    <label htmlFor="contained-button-file"><img
                      width="100%"
                      alt='avatar'
                      src={avatar ?? defaultAvatar}
                    /></label>
                    <input
                      id="contained-button-file"
                      type="file"
                      onChange={(e) => uploadNewAvatar(e.target.value)}
                    />
                  </Button>
                </div>
              </FormControl>
              <FormControl className='name-box' style={{ marginTop: '1rem' }}>
                <FormLabel id="price-range" className='mb-1'>{isAgency ? 'About your agency' : 'About you'}</FormLabel>
                <TextField id="outlined-basic" variant="outlined" hiddenLabel style={{ margin: '0' }} multiline rows={5} value={about} onChange={e => setNewAbout(e.target.value)} placeholder={isAgency ? 'Tell us about your tutoring agency e.g. experience, how long it has been established, what makes you different from other companies etc. Limit 1000 characters.' : 'Tell us about yourself e.g. experience as a maths tutor, teaching style or approach. Limit: 1000 characters.'} error={error['about']} />
              </FormControl>
              {isAgency > 0 || <FormControl className='name-box' style={{ marginTop: '1rem' }}>
                <FormLabel id="demo-row-radio-buttons-group-label" className='mb-1'>Gender</FormLabel>
                <RadioGroup
                  row
                  aria-labelledby="demo-row-radio-buttons-group-label"
                  name="row-radio-buttons-group"
                  defaultValue={-1}
                  value={gender}
                  onChange={(e) => setNewGender(e.target.value)} className='gender-select'
                  style={{ border: error['gender'] ? 'solid red 1px' : 0, borderRadius: '5px' }}
                >
                  <FormControlLabel value="0" control={<Radio />} label="Female" className='grey' />
                  <FormControlLabel value="1" control={<Radio />} label="Male" className='grey' />
                  <FormControlLabel value="2" control={<Radio />} label="Other" className='grey' />
                </RadioGroup>
              </FormControl>}
              <FormControl className='name-box' style={{ marginTop: '1rem' }}>
                <FormLabel id="demo-row-radio-buttons-group-label" className='mb-1'>Allow my profile to be published on search engines (e.g. google, safari)</FormLabel>
                <RadioGroup
                  row
                  aria-labelledby="demo-row-radio-buttons-group-label"
                  name="row-radio-buttons-group"
                  value={publish}
                  onChange={(e) => dispatch(setPublish(parseInt(e.target.value)))} className='gender-select'
                  style={{ border: error['publish'] ? 'solid red 1px' : 0, borderRadius: '5px' }}
                >
                  <FormControlLabel value="0" control={<Radio />} label="Yes" className='grey' />
                  <FormControlLabel value="1" control={<Radio />} label="No" className='grey' />
                </RadioGroup>
              </FormControl>
              <FormControl className='name-box' style={{ marginTop: '1rem' }}>
                <FormLabel id="demo-row-radio-buttons-group-label" className='mb-1'>Social Links</FormLabel>
                {Object.keys(links).filter(key => links[key]).map((key, index) => (
                  <SocialLinkInput key={index} linkName={key} linkValue={links[key]} />
                ))}
                {newLink && (
                  <>
                    <div className='first-control'>
                      <FormControl style={{ flex: 3 }}>
                        <Select
                          value={newLink['linkName']}
                          onChange={(e) => {
                            setNewLink({
                              ...newLink,
                              linkName: e.target.value
                            })
                          }}
                          displayEmpty
                          inputProps={{ 'aria-label': 'Without label' }}
                          error={linkError['name']}
                        >
                          <MenuItem value="">
                            <em>None</em>
                          </MenuItem>
                          {
                            Object.keys(links).filter(key => !links[key]).map((linkName, index) => <MenuItem key={index} value={linkName}>{linkName}</MenuItem>)
                          }
                        </Select>
                      </FormControl>
                      <TextField id="outlined-basic" variant="outlined" hiddenLabel style={{ flex: '7', margin: '0' }} value={newLink?.linkValue} onChange={e => setNewLink({ ...newLink, linkValue: e.target.value })} error={linkError['value']} />
                      <IconButton aria-label="delete" style={{ flex: '0' }} onClick={setLink}>
                        <Check />
                      </IconButton>
                      <IconButton aria-label="delete" style={{ flex: '0' }}>
                        <Delete />
                      </IconButton>
                    </div>
                    <div className='second-control'>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <FormControl style={{ flex: 3 }}>
                          <Select
                            value={newLink['linkName']}
                            onChange={(e) => {
                              setNewLink({
                                ...newLink,
                                linkName: e.target.value
                              })
                            }}
                            displayEmpty
                            inputProps={{ 'aria-label': 'Without label' }}
                            error={linkError['name']}
                          >
                            <MenuItem value="">
                              <em>None</em>
                            </MenuItem>
                            {
                              Object.keys(links).filter(key => !links[key]).map((linkName, index) => <MenuItem key={index} value={linkName}>{linkName}</MenuItem>)
                            }
                          </Select>
                        </FormControl>
                        <IconButton aria-label="delete" style={{ flex: '0' }} onClick={setLink}>
                          <Check />
                        </IconButton>
                        <IconButton aria-label="delete" style={{ flex: '0' }}>
                          <Delete />
                        </IconButton>
                      </div>
                      <TextField id="outlined-basic" variant="outlined" hiddenLabel style={{ flex: '7', margin: '0' }} value={newLink?.value} onChange={e => setNewLink({ ...newLink, linkValue: e.target.value })} error={linkError['value']} />
                    </div>
                  </>)}
                <div className='name-box' style={{ display: 'flex', justifyContent: 'flex-start', marginTop: '0.5rem' }}>
                  <Button
                    type="button"
                    variant="contained"
                    onClick={addNewLink}
                    disabled={Object.keys(links).filter(key => !links[key]).length === 0 || !!newLink}
                    className={Object.keys(links).filter(key => !links[key]).length === 0 || newLink ? '' : 'bg-blue'}
                  >
                    Add Link
                  </Button>
                </div>
              </FormControl>
            </>}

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

export default Step3;
