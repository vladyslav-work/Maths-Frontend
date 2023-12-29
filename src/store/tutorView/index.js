import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import tutorviewAPI from './tutorViewAPI.js'
import SweetAlert from 'sweetalert2';


const initialState = {
  firstName: 'Ali',
  lastName: 'Lei',
  title: 'Maths Teacher',
  about: 'about soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo',
  online: true,
  faceToFace: true,
  location: 'London, UK',
  range: [30, 50],
  qualifications:{ 'Degree': 1, 'QualifiedTeacher': 1, 'Enhanced Teacher': 1, 'Examiner': 1, 'A-level Student': 1 },
  avatar: null,
  email: 'user@gmail.com',
  phone: '12345678',
  level: { '7+/11+': true, 'Primary': true, "Secondary": true, "GCSE": true, "A-level": true, 'Degree/Adult': true },
  gender: 'male',
  socialLinks: {
    'facebook': '/',
    'website': '/',
    'linkedin': '/',
    'instagram': '/',
    'twitter': '/',
  },
  exam:{ 'AQA': true, 'OCR': true, 'Edexcel': true, 'WJEC': true, 'CCEA': true, 'Other': true }
}

export const uploadAvatar = createAsyncThunk('search/uploadAvatar', async (avatarFile) => {
  const response = await tutorviewAPI.uploadAvatar(avatarFile)
  return response.data
})

const tutorViewSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setLevel: (state, action) => ({ ...state, filters: { ...state.filters, level: action.payload } }),
    setLocation: (state, action) => ({ ...state, filters: { ...state.filters, location: action.payload } }),
    setRange: (state, action) => ({ ...state, filters: { ...state.filters, range: action.payload } }),
    setOnLine: (state, action) => ({ ...state, filters: { ...state.filters, online: action.payload } }),
    setTitle: (state, action) => ({ ...state, filters: { ...state.filters, title: action.payload } }),
    setInPerson: (state, action) => ({ ...state, filters: { ...state.filters, inPerson: action.payload } }),
    setGender: (state, action) => ({ ...state, filters: { ...state.filters, gender: action.payload } }),
    setPage: (state, action) => ({ ...state, page: action.payload })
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

export const { setLevel, setLocation, setRange, setInPerson, setOnLine, setGender, setPage } = tutorViewSlice.actions;

export default tutorViewSlice.reducer;