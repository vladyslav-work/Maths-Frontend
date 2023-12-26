import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2';
import { backStep, nextStep, setTitle, uploadAvatar, setLinks, setAbout, setGender } from '../../../store/setProfile'
import { FormLabel, FormControl, FormControlLabel, RadioGroup, Radio, TextField, Select, MenuItem, IconButton } from '@mui/material';
import SocialLinkInput from '../../../Components/SocialLinkInput';
import { Check, Delete } from "@mui/icons-material"


const Step3 = () => {
  const maleAvatar = '/assets/image/user/male.png'
  const femaleAvatar = '/assets/image/user/female.png'

  const SOCIAL_LINKS = ['facebook', 'website', 'whatsapp', 'Instagram', 'Linkedin']

  const title = useSelector(state => state.profile.title)
  const about = useSelector(state => state.profile.about)
  const avatar = useSelector(state => state.profile.avatar)
  const gender = useSelector(state => state.profile.gerder)
  const links = useSelector(state => state.profile.socialLinks)
  const [newLink, setNewLink] = useState(false)

  const defaultAvatar = gender === 1 ? femaleAvatar : maleAvatar
  const dispatch = useDispatch()
  const next = () => {
    if (title.trim().length < 0) {
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Please write your title.',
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

  const setLink = (newLink) => {
    if (newLink.linkName < 0) return;
    dispatch(setLinks({ [newLink.linkName]: newLink.linkValue }))
    setNewLink(null)
  }

  const addNewLink = () => {
    if (newLink) return;
    setNewLink({
      linkName: -1,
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
        <p className='step-title'>Create your tutor profile</p>
        <hr style={{ marginBottom: '2rem' }} />
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ maxWidth: '800px', width: '100%' }} className='name-box'>

            <FormControl className='name-box'>
              <FormLabel id="price-range" className='mb-1'>Write a title of your profile</FormLabel>
              <TextField id="outlined-basic" variant="outlined" hiddenLabel style={{ margin: '0' }} onChange={(e) => setNewTitle(e.target.value)} placeholder='E.g. Experienced and committed maths tutor' />
            </FormControl>
            <FormControl style={{ marginTop: '1rem' }} className='name-box'>
              <FormLabel id="demo-row-radio-buttons-group-label" className='mb-1'>Upload a professional profile of yourself</FormLabel>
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
              <FormLabel id="price-range" className='mb-1'>About you</FormLabel>
              <TextField id="outlined-basic" variant="outlined" hiddenLabel style={{ margin: '0' }} multiline rows={5} value={about} onChange={e => setNewAbout(e.target.value)} placeholder='Tell us about yourself e.g. experience as a maths tutor, teaching style or approach. Limit: 1000 characters.' />
            </FormControl>
            <FormControl className='name-box' style={{ marginTop: '1rem' }}>
              <FormLabel id="demo-row-radio-buttons-group-label" className='mb-1'>Gender</FormLabel>
              <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                defaultValue={-1}
                value={gender}
                onChange={(e) => setNewGender(e.target.value)} className='gender-select'
              >
                <FormControlLabel value="0" control={<Radio />} label="Female" />
                <FormControlLabel value="1" control={<Radio />} label="Male" />
                <FormControlLabel value="2" control={<Radio />} label="Other" />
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
                      >
                        <MenuItem value="-1">
                          <em>None</em>
                        </MenuItem>
                        {
                          SOCIAL_LINKS.map((linkName, index) => <MenuItem key={index} value={index}>{linkName}</MenuItem>)
                        }
                      </Select>
                    </FormControl>
                    <TextField id="outlined-basic" variant="outlined" hiddenLabel style={{ flex: '7', margin: '0' }} value={newLink?.linkValue} onChange={e => setNewLink({ ...newLink, linkValue: e.target.value })} />
                    <IconButton aria-label="delete" style={{ flex: '0' }} onClick={setLink}>
                      <Check />
                    </IconButton>
                    <IconButton aria-label="delete" style={{ flex: '0' }}>
                      <Delete />
                    </IconButton>
                  </div>
                  <div class='second-control'>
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
                        >
                          <MenuItem value="-1">
                            <em>None</em>
                          </MenuItem>
                          {
                            Object.keys(links).filter(key => !links[key]).map((linkName, index) => <MenuItem key={index} value={index}>{linkName}</MenuItem>)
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
                    <TextField id="outlined-basic" variant="outlined" hiddenLabel style={{ flex: '7', margin: '0' }} value={newLink?.value} onChange={e => setNewLink({ ...newLink, linkValue: e.targe.value })} />
                  </div>
                </>)}
              <div className='name-box' style={{ display: 'flex', justifyContent: 'flex-start', marginTop: '0.5rem' }}>
                <Button
                  type="button"
                  variant="contained"
                  onClick={addNewLink}
                  disabled={Object.keys(links).filter(key => !links[key]).length === 0 || newLink}
                >
                  Add Link
                </Button>
              </div>
            </FormControl>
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

export default Step3;
