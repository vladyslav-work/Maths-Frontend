import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { debounce } from '@mui/material/utils';
import axios from 'axios';
import { API_URL } from '../../api';
import './PostcodeSelect.css'


export default function PostcodeSelect(props) {
  const {value : propsValue, onChange} = props
  const [value, setValue] = React.useState(null);
  const [inputValue, setInputValue] = React.useState('');
  const [options, setOptions] = React.useState([]);
  const loaded = React.useRef(false);

  React.useEffect(() => {
    if(!loaded.current) return
    onChange({target:{value: value? value.postcode : ''}})
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])


  React.useEffect(() => {
    if(loaded.current) return
    if (propsValue === '') {
      loaded.current = true
      setValue(null)
      return
    }
    const initComponent = async () => {
      try {
        if (propsValue.trim() === '') {
          loaded.current = true
          setValue(null)
          return
        }
        const response = await axios.post(`${API_URL}/api/teachers/postcode`, {postcode: propsValue})
        if (!response.data.ok) {
          return
        }
        loaded.current = true
        setOptions([response.data.position, ...options])
        setValue(response.data.position)
      } catch (error) {
        console.log(error)
        loaded.current = true
        setValue(null)
        return
      }
    }
    initComponent()
  }, [options, propsValue])

  const fetch = React.useMemo(
    () =>
      debounce(async (request, callback) => {
        try {
          if (request.input.trim() === '') {
            callback([])
            return
          }
          const response = await axios.get(`${API_URL}/api/teachers/postcodes/${request.input}`)
          if (!response.data.ok) {
            callback([])
            return
          }
          callback(response.data.positions);
        } catch (error) {
          console.log(error)
          callback([])
        }
      }, 400),
    [],
  );

  React.useEffect(() => {
    let active = true;

    if (inputValue === '') {
      // setOptions(value ? [value] : []);
      setOptions([]);
      return undefined;
    }

    fetch({ input: inputValue }, (results) => {
      if (active) {
        let newOptions = [];

        if (value) {
          newOptions = [value];
        }

        if (results) {
          newOptions = [...newOptions, ...results];
        }

        setOptions(newOptions);
      }
    });

    return () => {
      active = false;
    };
  }, [value, inputValue, fetch]);

  return (
    <Autocomplete
      id="google-map-demo"
      className='postcode-select'
      getOptionLabel={(option) =>
        typeof option === 'string' ? option : option.postcode
      }
      filterOptions={(x) => x}
      options={options}
      autoComplete
      includeInputInList
      filterSelectedOptions
      value={value}
      noOptionsText="No Postcode"
      onChange={(event, newValue) => {
        setOptions(newValue ? [newValue, ...options] : options);
        setValue(newValue);
      }}
      onInputChange={(event, newInputValue) => {
        setInputValue(newInputValue);
      }}
      renderInput={(params) => (
        <TextField {...params} fullWidth placeholder='Input a postcode'/>
      )}
      renderOption={(props, option) => {
        return (
          <li {...props}>
            <Grid container alignItems="center">
              <Grid item sx={{ width: '100%', wordWrap: 'break-word' }}>
                <Typography variant="body2" >
                  {option.postcode} ( {option.location} )
                </Typography>
              </Grid>
            </Grid>
          </li>
        );
      }}
    />
  );
}
