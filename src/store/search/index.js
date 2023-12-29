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
    postcode: '',
    loadSize: 1,
    exam: -1
  },
  loading: false,
  resultCount: 100,
  results: [
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
  ],
}

export const fetchTutors = createAsyncThunk('search/fetchTutors', async (params) => {
  const response = await searchAPI.fetchTutors(params)
  return response.data
})

export const fetchMoreTutors = createAsyncThunk('search/fetchMoreTutors', async (params) => {
  const response = await searchAPI.fetchMoreTutors(params)
  return response.data
})

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      const newFilters = { ...state.filters, ...action.payload }
      fetchTutors(newFilters);
      return { ...state, filters: newFilters };
    },
    setLevel: (state, action) => ({ ...state, filters: { ...state.filters, level: action.payload } }),
    setExam: (state, action) => ({ ...state, filters: { ...state.filters, exam: action.payload } }),
    setLocation: (state, action) => ({ ...state, filters: { ...state.filters, location: action.payload } }),
    setRange: (state, action) => ({ ...state, filters: { ...state.filters, range: action.payload } }),
    setOnline: (state, action) => ({ ...state, filters: { ...state.filters, online: action.payload } }),
    setPostcode: (state, action) => ({ ...state, filters: { ...state.filters, postcode: action.payload } }),
    setFaceToFace: (state, action) => ({ ...state, filters: { ...state.filters, faceToFace: action.payload } }),
    setGender: (state, action) => ({ ...state, filters: { ...state.filters, gender: action.payload } }),
    setPage: (state, action) => ({ ...state, page: action.payload }),
    setDistance: (state, action) => ({ ...state, filters: { ...state.filters, distance: action.payload } }),
    loadMore: (state) => {
      const newFilters = { ...state.filters, loadSize: state.filters.loadSize + 1, loading: true }
      fetchMoreTutors(newFilters)
      return { ...state, filters: newFilters }
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTutors.fulfilled, (state, action) => {
      return { ...state, results: action.payload, loading: false }
    }).addCase(fetchTutors.rejected, (state, action) => {
      SweetAlert.fire(
        {
          imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
          imageHeight: '100px',
          title: 'Oops...',
          text: action.message ?? 'Failed fetching tutors.',
          confirmButtonColor: '#0099FF'
        }
      )
      return { ...state, loading: false }
    }).addCase(fetchMoreTutors.fulfilled, (state, action) => {
      return { ...state, results: [...state.results, ...action.payload], loading: false }
    }).addCase(fetchMoreTutors.rejected, (state, action) => {
      SweetAlert.fire(
        {
          imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
          imageHeight: '100px',
          title: 'Oops...',
          text: action.message ?? 'Failed fetching tutors.',
          confirmButtonColor: '#0099FF'
        }
      )
      return { ...state, loading: false }
    })
  }
});

export const { setLevel, setLocation, setRange, setFaceToFace, setOnline, setGender, setPage, setFilters, setDistance, setPostcode, loadMore, setExam } = searchSlice.actions;

export default searchSlice.reducer;
