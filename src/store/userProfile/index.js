import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import profileAPI from './profileAPI'
import SweetAlert from 'sweetalert2';

// const initialState = {
//   firstName: '',
//   lastName: '',
//   level: { '7+/11+': false, 'Primary': false, "Secondary": false, "GCSE": false, "A-level": false, 'Degree/Adult': false }, // -1 ~ 7
//   exam: { 'AQA': false, 'OCR': false, 'Edexcel': false, 'WJEC': false, 'CCEA': false, 'Other': false },
//   range: [0, 100],
//   online: false, // 'Face to face' = 0, 'online' = 1,
//   faceToFace: false,
//   distance: 30,
//   avatar: null,
//   about: '',
//   gender: -1, // male, female, other = 0, 1, 2
//   socialLinks: {
//     facebook: null,
//     website: null,
//     whatsapp: null,
//     instagram: null,
//     linkedin: null,
//   },
//   qualifications: { 'Degree': false, 'QualifiedTeacher': false, 'Enhanced Teacher': false, 'Examiner': false, 'A-level Student': false },
//   phone: '',
//   email: '',
//   location: '',
//   title: ''
// }

const initialState = {
  firstName: 'Ali',
  lastName: 'Lima',
  level: { '7+/11+': true, 'Primary': true, "Secondary": true, "GCSE": true, "A-level": true, 'Degree/Adult': true }, // -1 ~ 7
  exam: { 'AQA': true, 'OCR': true, 'Edexcel': true, 'WJEC': true, 'CCEA': true, 'Other': true },
  range: [0, 100],
  online: 1, // 'Face to face' = 0, 'online' = 1,
  faceToFace: 1,
  distance: 20,
  avatar: null,
  about: 'This is about user',
  gender: 1, // male, female, other = 0, 1, 2
  socialLinks: {
    facebook: 'facebook.com',
    website: 'website.com',
    whatsapp: 'whatsapp.com',
    instagram: 'instagram.com',
    linkedin: 'linkedin.com',
  },
  qualifications: { 'Degree': 1, 'QualifiedTeacher': 1, 'Enhanced Teacher': 1, 'Examiner': 1, 'A-level Student': 1 },
  phone: '1361236126',
  email: 'user@gmail.com',
  location: 'London, UK',
  title: 'Experienced Maths Tutor'
}

export const uploadAvatar = createAsyncThunk('profile/uploadAvatar', async (avatarFile) => {
  const response = await profileAPI.uploadAvatar(avatarFile)
  return response.data
})

const userProfileReducer = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    nextStep: state => {
      let newStep = state.step >= 5 ? 5 : state.step + 1
      if (newStep === 1 && (state.level !== 3 && state.level !== 4 && state.level !== 5)) newStep++;
      return {
        ...state,
        step: newStep
      }
    },
    backStep: state => {
      let newStep = state.step <= 0 ? 0 : state.step - 1
      if (newStep === 1 && (state.level !== 3 && state.level !== 4 && state.level !== 5)) newStep--;
      return {
        ...state,
        step: newStep
      }
    },
    setLevel: (state, action) => ({ ...state, level: action.payload }),
    setExam: (state, action) => ({ ...state, exam: action.payload }),
    setRange: (state, action) => ({ ...state, range: action.payload }),
    setTutorWay: (state, action) => ({ ...state, tutorWay: action.payload }),
    setTitle: (state, action) => ({ ...state, title: action.payload }),
    setAbout: (state, action) => ({ ...state, about: action.payload }),
    setLinks: (state, action) => ({ ...state, socialLinks: { ...state.socialLinks, ...action.payload } }),
    setGender: (state, action) => ({ ...state, gender: action.payload }),
    setQualifications: (state, action) => ({ ...state, qualifications: { ...state.qualifications, ...action.payload } }),
    setEmail: (state, action) => ({ ...state, email: action.payload }),
    setPhone: (state, action) => ({ ...state, phone: action.payload }),
    initProfile: (state) => initialState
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
          text: action.message ?? 'Failed uploading Avatar.',
          confirmButtonColor: '#0099FF'
        }
      )
    })
  }
});

export const { nextStep, backStep, setLevel, setExam, setRange, setTutorWay, setTitle, setAbout, setEmail, setGender, setPhone, setQualifications, setLinks, initProfile } = userProfileReducer.actions;

export default userProfileReducer.reducer;