import React, { useEffect, useMemo } from 'react';
import './Search.css';
import FilterBox from './Components/FilterBox';
import ResultBox from './Components/ResultBox';
import { useDispatch } from 'react-redux';
import { fetchTutors } from '../../store/search';

const Search = (props) => {
  const dispatch = useDispatch()
  const filters = useMemo(() => {
    let filterParams = {
      isOnline: 1,
      price: '0,100'
    }
    return filterParams
  }, []);
  useEffect(() => {
    dispatch(fetchTutors(filters))
  }, [dispatch, filters])
  return (
    <div className='search-container'>
      <FilterBox />
      <ResultBox />
    </div>
  );
};

export default Search;
