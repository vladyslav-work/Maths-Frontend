import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import searchAPI from './searchAPI'
import SweetAlert from 'sweetalert2';


const initialState = {
  filters: {
    level: -1,
    distance: 30,
    gender: -1,
    online: false,
    faceToFace: false,
    range: [0, 100],
  },
  page: 1,
  resultCount: 100,
  results: [
    {
      firstName: 'Ali',
      lastName: 'Lei',
      title: 'Maths Teacher',
      about: 'about soiehfwop wop jweioc jwoefhwpefweo',
      online: true,
      faceToFace: true,
      location: 'London, UK',
      range: [30, 50],
      qualifications: {
        degree: 'degree',
        teaching: 'teaching',
        enhanced: 'enhanced DBS',
        examiner: 'examiner',
        student: 'student',
        studyingLevel: 'A-level'
      },
      avatar: null
    },
    {
      firstName: 'Ali',
      lastName: 'Lei',
      title: 'Maths Teacher',
      about: 'about soiehfwop wop jweioc jwoefhwpefweo',
      online: true,
      faceToFace: true,
      location: 'London, UK',
      range: [30, 50],
      qualifications: {
        degree: 'degree',
        teaching: 'teaching',
        enhanced: 'enhanced DBS',
        examiner: 'examiner',
        student: 'student',
        studyingLevel: 'A-level'
      },
      avatar: null
    },
    {
      firstName: 'Ali',
      lastName: 'Lei',
      title: 'Maths Teacher',
      about: 'about soiehfwop wop jweioc jwoefhwpefweo',
      online: true,
      faceToFace: true,
      location: 'London, UK',
      range: [30, 50],
      qualifications: {
        degree: 'degree',
        teaching: 'teaching',
        enhanced: 'enhanced DBS',
        examiner: 'examiner',
        student: 'student',
        studyingLevel: 'A-level'
      },
      avatar: null
    },
    {
      firstName: 'Ali',
      lastName: 'Lei',
      title: 'Maths Teacher',
      about: 'about soiehfwop wop jweioc jwoefhwpefweo',
      online: true,
      faceToFace: true,
      location: 'London, UK',
      range: [30, 50],
      qualifications: {
        degree: 'degree',
        teaching: 'teaching',
        enhanced: 'enhanced DBS',
        examiner: 'examiner',
        student: 'student',
        studyingLevel: 'A-level'
      },
      avatar: null
    }
  ],
  all_results: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
}

export const uploadAvatar = createAsyncThunk('search/uploadAvatar', async (avatarFile) => {
  const response = await searchAPI.uploadAvatar(avatarFile)
  return response.data
})

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setLevel: (state, action) => ({ ...state, filters: { ...state.filters, level: action.payload } }),
    setLocation: (state, action) => ({ ...state, filters: { ...state.filters, location: action.payload } }),
    setRange: (state, action) => ({ ...state, filters: { ...state.filters, range: action.payload } }),
    setOnline: (state, action) => ({ ...state, filters: { ...state.filters, online: action.payload } }),
    setTitle: (state, action) => ({ ...state, filters: { ...state.filters, title: action.payload } }),
    setFaceToFace: (state, action) => ({ ...state, filters: { ...state.filters, faceToFace: action.payload } }),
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

export const { setLevel, setLocation, setRange, setFaceToFace, setOnline, setGender, setPage } = searchSlice.actions;

export default searchSlice.reducer;