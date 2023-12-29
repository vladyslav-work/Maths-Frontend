import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import profileAPI from './profileAPI'
import SweetAlert from 'sweetalert2';


const initialState = {
  step: 0,
  levels: { '7+/11+': false, 'Primary': false, "Secondary": false, "GCSE": false, "A-level": false, 'Degree/Adult': false }, // -1 ~ 7
  exam: { 'AQA': false, 'OCR': false, 'Edexcel': false, 'WJEC': false, 'CCEA': false, 'Other': false }, // AQA, OCR, Edcxcel, WJEC, CCEA, Other
  range: [0, 100],
  online: false, // 'Face to face' = 0, 'online' = 1,
  faceToFace: false,
  title: '',
  avatar: null,
  about: '',
  gender: -1, // male, female, other = 0, 1, 2
  links: {
    facebook: null,
    website: null,
    whatsapp: null,
    instagram: null,
    linkedin: null,
  },
  qualifications: { 'Degree': -1, 'QualifiedTeacher': -1, 'Enhanced Teacher': -1, 'Examiner': -1, 'Student':-1, 'A-level Student': -1 },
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
      const needTest = state.levels['A-level'] || state.levels['GCSE'] || state.levels['Secondary']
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
      const needTest = state.levels['A-level'] || state.levels['GCSE'] || state.levels['Secondary']
      return {
        ...state,
        step: needTest ? 1 : 0
      }
    },
    setLevels: (state, action) => ({ ...state, levels: {...state.levels, ...action.payload} }),
    setExam: (state, action) => ({ ...state, exam:{...state.exam, ...action.payload} }),
    setRange: (state, action) => ({ ...state, range: action.payload }),
    setOnline: (state, action) => ({ ...state, online: action.payload }),
    setFaceToFace: (state, action) => ({ ...state, faceToFace: action.payload }),
    setTitle: (state, action) => ({ ...state, title: action.payload }),
    setAbout: (state, action) => ({ ...state, about: action.payload.slice(0, 1000) }),
    setLinks: (state, action) => ({ ...state, links: {...state.links, ...action.payload} }),
    setGender: (state, action) => ({ ...state, gender: action.payload }),
    setQualifications: (state, action) => ({ ...state, qualifications: {...state.qualifications, ...action.payload} }),
    setEmail: (state, action) => ({ ...state, email: action.payload }),
    setPhone: (state, action) => ({ ...state, phone: action.payload }),
    setPostcode: (state, action) => ({...state, postcode: action.payload.slice(0, 10)}),
    setDistance: (state, action) => ({...state, distance: action.payload}),
    setPublish: (state, action) => ({...state, publish: action.payload})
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

export const { nextStep, backStep, setLevels, setExam, setRange, setTitle, setAbout, setEmail, setGender, setPhone, setQualifications, setLinks, setFaceToFace, setOnline, setDistance, setPostcode, setPublish } = setProfileReducer.actions;

export default setProfileReducer.reducer;