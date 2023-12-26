import React from 'react';

import { useSelector } from 'react-redux';
import TutorBox from './TutorBox/TutorBox';
const ResultBox = () => {
  const { resultCount, results } = useSelector(state => state.search)

  const resultText = resultCount === 0 ? 'No Tutor' : `${resultCount} Tutor${resultCount === 1 ? '' : 's'}`


  return (
      <div className='result-box'>
        <div className='name-box'>
          <span>{resultText}</span>
        </div>
        <div className='search-box'>
          {results.map((tutor, index) => (<TutorBox key={index} tutor={tutor} />))}
        </div>
        <div className='pagination-box'>
          <span>Load more</span>
        </div>
      </div>
  );
};

export default ResultBox;
