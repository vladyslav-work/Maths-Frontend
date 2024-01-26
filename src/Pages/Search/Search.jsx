import React, { useEffect } from 'react';
import './Search.css';
import FilterBox from './Components/FilterBox';
import ResultBox from './Components/ResultBox';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTutors } from '../../store/search';

const Search = (props) => {
  const dispatch = useDispatch()
const {filters} = useSelector(state => state.search)
  useEffect(() => {
    dispatch(fetchTutors(filters))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])
  return (
    <div className='search-container'>
      <FilterBox />
      <ResultBox />
    </div>
  );
};

export default Search;
