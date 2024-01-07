import React from 'react';
import { CircularProgress, Button } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import TutorBox from './TutorBox/TutorBox';
import { loadMore } from '../../../store/search'

const ResultBox = () => {
  const dispatch = useDispatch()
  const { resultCount, results, loading } = useSelector(state => state.search)
  const loadedAll = resultCount >= results.length

  const resultText = resultCount === 0 ? 'No Tutor' : `${resultCount} Maths Tutor${resultCount === 1 ? '' : 's'}`


  return (
      <div className='result-box'>
        <div className='name-box'>
          <span style={{fontSize:'18pt'}}>{resultText}</span>
        </div>
        <div className='search-box'>
          {results.map((tutor, index) => (<TutorBox key={index} tutor={tutor} />))}
        </div>
        {!loadedAll && <div className='pagination-box'>
           <Button
                type="button"
                variant="contained"
                size='small'
                style={{ borderRadius: '50px', fontSize:'14pt', padding:'0.5rem 2rem' }}
                onClick={() => dispatch(loadMore())}
                className='clear'
              >
                {loading ? <CircularProgress style={{color:'white'}} size="2rem"/> : 'Load more'}
              </Button>
        </div>}
      </div>
  );
};

export default ResultBox;
