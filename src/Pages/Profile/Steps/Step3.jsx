import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SweetAlert from 'sweetalert2';
import { setTitle, setLinks, setAbout, setGender, setPublish, setIsAgency } from '../../../store/setProfile'
import { FormLabel, FormControl, FormControlLabel, RadioGroup, Radio, TextField, Select, MenuItem, IconButton } from '@mui/material';
import SocialLinkInput from '../../../Components/SocialLinkInput';
import { Check, Delete } from "@mui/icons-material"
import UploadAvatar from '../Components/UploadAvatar';
import { API_URL } from '../../../api';


const Step3 = (props) => {
  const {goBack, goNext, save} = props
  const maleAvatar = '/assets/image/user/male.png'
  const femaleAvatar = '/assets/image/user/female.png'
  const defaultUserAvatar = '/assets/image/user/User-avatar.svg.png'

  const { title, about, avatar, gender, links, publish, isAgency } = useSelector(state => state.profile.information)
  const [newLink, setNewLink] = useState(null)
  const [error, setError] = useState({})
  const [linkError, setLinkError] = useState({})

  const defaultAvatar = gender === 1 ? femaleAvatar : gender === 0 ? maleAvatar : defaultUserAvatar
  const userAvatar = avatar ? `${API_URL}${avatar}` : defaultAvatar
  console.log('userAvatar', userAvatar);
  const dispatch = useDispatch()
  const next = () => {
    let newError = {}
    if (isAgency < 0) {
      newError['agency'] = true
    } else {
      if (title.trim().length === 0) newError['title'] = true
      if (about.trim().length === 0) newError['about'] = true;
      if (isAgency === 0 && gender < 0) newError['gender'] = true
      if (publish < 0) newError['publish'] = true
    }
    
    setError(newError)
    if (Object.keys(newError).length > 0) {
      SweetAlert.fire({
        imageUrl: '/assets/error-icon.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Please fill required fields.',
        confirmButtonColor: '#0099FF',
      });
      return;
    }
    goNext()
  }

  const back = () => {
    goBack()
  }

  const setNewTitle = (newTitle) => {
    dispatch(setTitle(newTitle))
  }

  const setNewAbout = (newAbout) => {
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
                style={{ border: error['agency'] ? 'solid red 1px' : 0, borderRadius: '5px' }}
              >
                <FormControlLabel value={0} control={<Radio />} label="Private tutor" className='grey' />
                <FormControlLabel value={1} control={<Radio />} label="Own a tutoring agency" className='grey' />
              </RadioGroup>
            </FormControl>
            {isAgency > -1 && <>
              <FormControl className='name-box'>
                <FormLabel id="price-price" className='mb-1'>{isAgency ? 'Write a title for you tutoring agency' : 'Write a title of your profile'}</FormLabel>
                <TextField variant="outlined" hiddenLabel style={{ margin: '0' }} onChange={(e) => setNewTitle(e.target.value)} placeholder='E.g. Experienced and committed maths tutor. Limit: 50 characters' error={error['title']} value={title}/>
              </FormControl>
              <FormControl style={{ marginTop: '1rem' }} className='name-box'>
                <FormLabel id="demo-row-radio-buttons-group-label" className='mb-1'>Upload a professional profile of yourself or your company's logo</FormLabel>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <div className='image-input'>
                    <div className='avatar' style={{backgroundImage: `url("${userAvatar}")`}}>
                    </div>
                    <UploadAvatar/>
                  </div>
                </div>
              </FormControl>
              <FormControl className='name-box' style={{ marginTop: '1rem' }}>
                <FormLabel id="price-price" className='mb-1'>{isAgency ? 'About your agency' : 'About you'}</FormLabel>
                <TextField variant="outlined" hiddenLabel style={{ margin: '0' }} multiline rows={5} value={about} onChange={e => setNewAbout(e.target.value)} placeholder={isAgency ? 'Tell us about your tutoring agency e.g. experience, how long it has been established, what makes you different from other companies etc. Limit 1000 characters.' : 'Tell us about yourself e.g. experience as a maths tutor, teaching style or approach. Limit: 1000 characters.'} error={error['about']} />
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
                  <FormControlLabel value="0" control={<Radio />} label="Male" className='grey' />
                  <FormControlLabel value="1" control={<Radio />} label="Female" className='grey' />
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
              <FormControl className='name-box' style={{ marginTop: '1rem', gap: '0.5rem' }}>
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
                      <TextField variant="outlined" hiddenLabel style={{ flex: '7', margin: '0' }} value={newLink?.linkValue} onChange={e => setNewLink({ ...newLink, linkValue: e.target.value })} error={linkError['value']} />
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
                      <TextField variant="outlined" hiddenLabel style={{ flex: '7', margin: '0' }} value={newLink?.value} onChange={e => setNewLink({ ...newLink, linkValue: e.target.value })} error={linkError['value']} />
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
