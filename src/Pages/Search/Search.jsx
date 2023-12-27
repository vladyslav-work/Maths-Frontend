import React from 'react';
import './Search.css';
import FilterBox from './Components/FilterBox';
import ResultBox from './Components/ResultBox';

const Search = (props) => {
  return (
    <div className='search-container'>
      <FilterBox />
      <ResultBox />
    </div>
  );
};

export default Search;
