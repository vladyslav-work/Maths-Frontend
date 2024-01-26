import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import parse from 'autosuggest-highlight/parse';
import { debounce } from '@mui/material/utils';
import './PlaceSelect.css'

// This key was created specifically for the demo in mui.com.
// You need to create a new one for your application.
const GOOGLE_MAPS_API_KEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

function loadScript(src, position, id) {
  if (!position) {
    return;
  }

  const script = document.createElement('script'), div = document.createElement('div');
  script.setAttribute('async', '');
  script.setAttribute('id', id);
  script.src = src;
  position.appendChild(script);

  div.setAttribute('id', 'map')
  let bodyComponent = document.querySelector('body')
  bodyComponent.appendChild(div)
}

const autocompleteService = { current: null };
const placesService = { current: null };

export default function PlaceSelect(props) {
  const { value: propsValue, onChange } = props;
  const [value, setValue] = React.useState(null);
  const [inputValue, setInputValue] = React.useState('');
  const [options, setOptions] = React.useState([]);
  const [loadedPropsValue, setLoadedPropsValue] = React.useState(false)
  const loaded = React.useRef(false);

  React.useEffect(() => {
    if (propsValue && propsValue !== '') {
      setInputValue(propsValue)
    } else {
      setLoadedPropsValue(true)
    }
  }, [propsValue])

  if (typeof window !== 'undefined' && !loaded.current) {
    window.initMap = () => {
      const sydney = new window.google.maps.LatLng(-33.867, 151.195);
      
      let map = new window.google.maps.Map(document.getElementById('map'), {
          center: sydney,
          zoom: 15
      });
    
      placesService.current = new window.google.maps.places.PlacesService(map);
    }

    if (!document.querySelector('#google-maps')) {
      loadScript(
        `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places&loading=async&callback=initMap`,
        document.querySelector('head'),
        'google-maps',
      );
    }
    loaded.current = true;
  }

  const fetch = React.useMemo(
    () =>
      debounce((request, callback) => {
        autocompleteService.current.getPlacePredictions(request, callback);
      }, 400),
    [],
  );

  React.useEffect(() => {
    let active = true;

    if (!autocompleteService.current && window.google) {
      autocompleteService.current =
        new window.google.maps.places.AutocompleteService();
    }
    if (!autocompleteService.current) {
      return undefined;
    }

    if (inputValue === '') {
      setOptions(value ? [value] : []);
      return undefined;
    }

    fetch({ input: inputValue }, (results) => {
      console.log('results', results);
      if (active) {
        let newOptions = [];

        if (value) {
          newOptions = [value];
        }

        if (results) {
          newOptions = [...newOptions, ...results];
        }

        setOptions(newOptions);
        setLoadedPropsValue(true);
      }
    });

    return () => {
      active = false;
    };
  }, [value, inputValue, fetch]);

  const getLocation = (newValue) => {
    if (!placesService.current) {
      return undefined;
    }

    if (!newValue?.place_id) {
      return undefined
    }

    placesService.current.getDetails({
      placeId: newValue.place_id,
      fields: ['name', 'geometry', 'formatted_address']
    }, (place, status) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK) {
        const location = place.geometry.location;
        console.log('place', {
          placeId: newValue.place_id,
          address: place.formatted_address,
          latitude: location.lat(),
          longitude: location.lng()
        });
        onChange({
          target: {
            value: {
              placeId: newValue.place_id,
              address: place.formatted_address,
              latitude: location.lat(),
              longitude: location.lng()
            }
          }
        })
        // Use the location for whatever you need
      } else {
        console.error('Place details request failed due to ', status);
        return undefined
      }
    });
  }

  return (
    <Autocomplete
      id="google-map-demo"
      className='postcode-select'
      getOptionLabel={(option) =>
        typeof option === 'string' ? option : option.description
      }
      filterOptions={(x) => x}
      options={options}
      autoComplete
      includeInputInList
      filterSelectedOptions
      value={value}
      noOptionsText="No locations"
      onChange={(event, newValue) => {
        setOptions(newValue ? [newValue, ...options] : options);
        setValue(newValue);
        getLocation(newValue);
        console.log(newValue);
      }}
      onInputChange={(event, newInputValue) => {
        if (loadedPropsValue) setInputValue(newInputValue);
      }}
      renderInput={(params) => (
        <TextField {...params} fullWidth />
      )}
      renderOption={(props, option) => {
        const matches =
          option.structured_formatting.main_text_matched_substrings || [];

        const parts = parse(
          option.structured_formatting.main_text,
          matches.map((match) => [match.offset, match.offset + match.length]),
        );

        return (
          <li {...props}>
            <Grid container alignItems="center">
              <Grid item sx={{ display: 'flex', width: 44 }}>
                <LocationOnIcon sx={{ color: 'text.secondary' }} />
              </Grid>
              <Grid item sx={{ width: 'calc(100% - 44px)', wordWrap: 'break-word' }}>
                {parts.map((part, index) => (
                  <Box
                    key={index}
                    component="span"
                    sx={{ fontWeight: part.highlight ? 'bold' : 'regular' }}
                  >
                    {part.text}
                  </Box>
                ))}
                <Typography variant="body2" color="text.secondary">
                  {option.structured_formatting.secondary_text}
                </Typography>
              </Grid>
            </Grid>
          </li>
        );
      }}
    />
  );
}
