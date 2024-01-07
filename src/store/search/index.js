import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import searchAPI from './searchAPI'
import SweetAlert from 'sweetalert2';

// const initialState = {
//   filters: {
//     level: -1,
//     distance: 30,
//     gender: -1,
//     isOnline: false,
//     price: [0, 100],
//     postcode: '',
//     loadSize: 1,
//     exam: -1
//   },
//   loading: false,
//   resultCount: 100,
//   results: [
//     {
//       firstName: 'Ali',
//       lastName: 'Lei',
//       title: 'Maths Teacher',
//       about: 'about soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo',
//       isOnline: true,
//       location: 'London, UK',
//       price: [30, 50],
//       qualifications: { 'Degree': 1, 'QualifiedTeacher': 1, 'Enhanced Teacher': 1, 'Examiner': 1, 'A-level Student': 1 },
//       avatar: null,
//       email: 'user@gmail.com',
//       phone: '12345678',
//       level: 5,
//       gender: 'male',
//       socialLinks: {
//         'facebook': '/',
//         'website': '/',
//         'linkedin': '/',
//         'instagram': '/',
//         'twitter': '/',
//       },
//       exam: { 'AQA': true, 'OCR': true, 'Edexcel': true, 'WJEC': true, 'CCEA': true, 'Other': true }
//     },
//     {
//       firstName: 'Ali',
//       lastName: 'Lei',
//       title: 'Maths Teacher',
//       about: 'about soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo',
//       isOnline: true,
//       location: 'London, UK',
//       price: [30, 50],
//       qualifications: { 'Degree': 1, 'QualifiedTeacher': 1, 'Enhanced Teacher': 1, 'Examiner': 1, 'A-level Student': 1 },
//       avatar: null,
//       email: 'user@gmail.com',
//       phone: '12345678',
//       level: 2,
//       gender: 'male',
//       socialLinks: {
//         'facebook': '/',
//         'website': '/',
//         'linkedin': '/',
//         'instagram': '/',
//         'twitter': '/',
//       },
//       exam: { 'AQA': true, 'OCR': true, 'Edexcel': true, 'WJEC': true, 'CCEA': true, 'Other': true }
//     },
//     {
//       firstName: 'Ali',
//       lastName: 'Lei',
//       title: 'Maths Teacher',
//       about: 'about soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo',
//       isOnline: true,
//       location: 'London, UK',
//       price: [30, 50],
//       qualifications: { 'Degree': 1, 'QualifiedTeacher': 1, 'Enhanced Teacher': 1, 'Examiner': 1, 'A-level Student': 1 },
//       avatar: null,
//       email: 'user@gmail.com',
//       phone: '12345678',
//       level: 2,
//       gender: 'male',
//       socialLinks: {
//         'facebook': '/',
//         'website': '/',
//         'linkedin': '/',
//         'instagram': '/',
//         'twitter': '/',
//       },
//       exam: { 'AQA': true, 'OCR': true, 'Edexcel': true, 'WJEC': true, 'CCEA': true, 'Other': true }
//     },
//     {
//       firstName: 'Ali',
//       lastName: 'Lei',
//       title: 'Maths Teacher',
//       about: 'about soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo\nabout soiehfwop wop jweioc jwoefhwpefweo',
//       isOnline: true,
//       location: 'London, UK',
//       price: [30, 50],
//       qualifications: { 'Degree': 1, 'QualifiedTeacher': 1, 'Enhanced Teacher': 1, 'Examiner': 1, 'A-level Student': 1 },
//       avatar: null,
//       email: 'user@gmail.com',
//       phone: '12345678',
//       level: 3,
//       gender: 'male',
//       socialLinks: {
//         'facebook': '/',
//         'website': '/',
//         'linkedin': '/',
//         'instagram': '/',
//         'twitter': '/',
//       },
//       exam: { 'AQA': true, 'OCR': true, 'Edexcel': true, 'WJEC': true, 'CCEA': true, 'Other': true },
//       latitude: -1,
//       longitude: -1
//     }
//   ],
// }

const initialState = {
  filters: {
    level: -1,
    distance: 30,
    gender: -1,
    isOnline: -1,
    price: [0, 100],
    postcode: '',
    loadSize: 1,
    latitude: -1,
    longitude: -1,
    exam: '',
  },
  loading: false,
  resultCount: 0,
  results: []
}

export const fetchTutors = createAsyncThunk('search/fetchTutors', async (params, { rejectWithValue }) => {
  try {
    const response = await searchAPI.fetchTutors(params)
    return response.data
  } catch (error) {
    console.log(error);
    rejectWithValue(error.response?.data)
  }

})

export const fetchMoreTutors = createAsyncThunk('search/fetchMoreTutors', async (params, { rejectWithValue }) => {
  try {
    const response = await searchAPI.fetchMoreTutors(params)
    return response.data
  } catch (error) {
    console.log(error);
    rejectWithValue(error.response?.data)
  }
})

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      const newFilters = { ...state.filters, ...action.payload }
      return { ...state, filters: newFilters , loading: true};
    },
    setLevel: (state, action) => ({ ...state, filters: { ...state.filters, level: action.payload } }),
    setExam: (state, action) => ({ ...state, filters: { ...state.filters, exam: action.payload } }),
    setLocation: (state, action) => ({ ...state, filters: { ...state.filters, location: action.payload } }),
    setPrice: (state, action) => ({ ...state, filters: { ...state.filters, price: action.payload } }),
    setIsOnline: (state, action) => ({ ...state, filters: { ...state.filters, isOnline: action.payload } }),
    setPostcode: (state, action) => ({ ...state, filters: { ...state.filters, postcode: action.payload } }),
    setGender: (state, action) => ({ ...state, filters: { ...state.filters, gender: action.payload } }),
    setDistance: (state, action) => ({ ...state, filters: { ...state.filters, distance: action.payload } }),
    loadMore: (state) => {
      const newFilters = { ...state.filters, loadSize: state.filters.loadSize + 1 }
      fetchMoreTutors({filters: newFilters, tutor_ids: state.results.map(tutor => tutor._id)})
      return { ...state, filters: newFilters, loading: true }
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTutors.fulfilled, (state, action) => {
      return { ...state, results: action.payload?.teachers || [], resultCount: action.payload?.count || 0, loading: false }
    }).addCase(fetchTutors.rejected, (state, action) => {
      SweetAlert.fire(
        {
          imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
          imageHeight: '100px',
          title: 'Oops...',
          text: action.payload?.message || 'Failed fetching tutors.',
          confirmButtonColor: '#0099FF'
        }
      )
      return { ...state, loading: false }
    }).addCase(fetchMoreTutors.fulfilled, (state, action) => {
      return { ...state, results: [...state.results, ...action.payload.teachers], resultCount: action.payload.count, loading: false }
    }).addCase(fetchMoreTutors.rejected, (state, action) => {
      SweetAlert.fire(
        {
          imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
          imageHeight: '100px',
          title: 'Oops...',
          text: action.payload?.message || 'Failed fetching tutors.',
          confirmButtonColor: '#0099FF'
        }
      )
      return { ...state, loading: false }
    })
  }
});

export const { setLevel, setLocation, setPrice, setFaceToFace, setIsOnline, setGender, setPage, setFilters, setDistance, setPostcode, loadMore, setExam } = searchSlice.actions;

export default searchSlice.reducer;
