import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import profileAPI from './profileAPI'
import SweetAlert from 'sweetalert2';


const initialState = {
  step: 0,
  isAgency: -1,
  level: -1, // -1 ~ 7
  exam: { 'AQA': false, 'OCR': false, 'Edexcel': false, 'WJEC': false, 'CCEA': false, 'Other': false }, // AQA, OCR, Edcxcel, WJEC, CCEA, Other
  range: [0, 100],
  isOnline: false,
  title: '',
  avatar: null,
  about: '',
  gender: -1, // male, female, other = 0, 1, 2
  links: {
    facebook: null,
    website: null,
    twitter: null,
    instagram: null,
    linkedin: null,
  },
  qualifications: { 'Degree': -1, 'Qualified Teacher': -1, 'Enhanced Teacher': -1, 'Examiner': -1, 'Student':-1, 'A-level Student': -1 },
  phone: '',
  postcode: '',
  distance: 30,
  publish: -1
}

export const uploadAvatar = createAsyncThunk('profile/uploadAvatar', async (avatarFile) => {
  const response = await profileAPI.uploadAvatar(avatarFile)
  return response.data
})

const setProfileReducer = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    nextStep: state => {
      if (state.step === 5) {
        return
      }
      if (state.step !== 0 ) {
        return {
          ...state,
          step: state.step + 1
        }
      }
      const needTest = state.level === 4 || state.level === 3 || state.level === 2
      return {
        ...state,
        step: needTest ? 1 : 2
      }
    },
    backStep: state => {
      if (state.step === 0) {
        return
      }
      if (state.step !== 2 ) {
        return {
          ...state,
          step: state.step - 1
        }
      }
      const needTest = state.level === 4 || state.level === 3 || state.level === 2
      return {
        ...state,
        step: needTest ? 1 : 0
      }
    },
    setLevel: (state, action) => ({ ...state, level: parseInt(action.payload) }),
    setExam: (state, action) => ({ ...state, exam:{...state.exam, ...action.payload} }),
    setRange: (state, action) => ({ ...state, range: action.payload }),
    setIsOnline: (state, action) => ({ ...state, isOnline: action.payload }),
    setTitle: (state, action) => ({ ...state, title: action.payload.slice(0,35) }),
    setAbout: (state, action) => ({ ...state, about: action.payload.slice(0, 1000) }),
    setLinks: (state, action) => ({ ...state, links: {...state.links, ...action.payload} }),
    setGender: (state, action) => ({ ...state, gender: action.payload }),
    setQualifications: (state, action) => ({ ...state, qualifications: {...state.qualifications, ...action.payload} }),
    setEmail: (state, action) => ({ ...state, email: action.payload }),
    setPhone: (state, action) => ({ ...state, phone: action.payload }),
    setPostcode: (state, action) => ({...state, postcode: action.payload.slice(0, 10)}),
    setDistance: (state, action) => ({...state, distance: action.payload}),
    setPublish: (state, action) => ({...state, publish: action.payload}),
    setIsAgency: (state, action) => ({...state, isAgency: parseInt(action.payload)}),
    setAvatar: (state, action) => ({...state, avatar: action.payload})
  },
  extraReducers: (builder) => {
    builder.addCase(uploadAvatar.fulfilled, (state, action) => {
      return { ...state, avatar: action.payload }
    }).addCase(uploadAvatar.rejected, (_, action) => {
      SweetAlert.fire(
        {
          imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
          imageHeight: '100px',
          title: 'Oops...',
          text:action.message ?? 'Failed uploading Avatar.',
          confirmButtonColor: '#0099FF'
        }
      )
    })
  }
});

export const { nextStep, backStep, setLevel, setExam, setRange, setTitle, setAbout, setEmail, setGender, setPhone, setQualifications, setLinks, setFaceToFace, setIsOnline, setDistance, setPostcode, setPublish, setIsAgency, setAvatar } = setProfileReducer.actions;

export default setProfileReducer.reducer;