import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import {
  setOnline,
  setFaceToFace,
  setPrice,
  setDistance,
  setPosition,
} from "../../../store/setProfile";
import {
  FormLabel,
  Slider,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormGroup,
  Checkbox,
} from "@mui/material";
import { showErrorMessage } from "../../../utils";
import PlaceSelect from "../../../Components/PlaceSelect/PlaceSelect";

const Step2 = (props) => {
  const { goBack, goNext, save } = props;
  const {
    price,
    online,
    faceToFace,
    distance,
    postcode,
    _id: profileId,
  } = useSelector((state) => state.profile.information);
  const [postcodeError, setPostcodeError] = useState(null);
  const dispatch = useDispatch();
  //----------- price -------------
  const minDistance = 0;
  const priceMarks = [
    {
      value: 0,
      label: "\u00A30",
    },
    {
      value: 100,
      label: "\u00A3100",
    },
  ];

  const setNewPrice = (event, newPrice, activeThumb) => {
    if (!Array.isArray(newPrice)) {
      return;
    }

    if (activeThumb === 0) {
      dispatch(
        setPrice([Math.min(newPrice[0], price[1] - minDistance), price[1]])
      );
    } else {
      dispatch(
        setPrice([price[0], Math.max(newPrice[1], price[0] + minDistance)])
      );
    }
  };

  const valuetext = (value) => `\u00A3${value}`;
  // ----- control ---------
  const next = async () => {
    if (!online && !faceToFace) {
      showErrorMessage("Please select your private tutoring options.");
      return;
    }
    if (faceToFace) {
      if (postcode.trim().length === 0) {
        showErrorMessage("Please input your location.");
        return;
      }
      if(postcodeError) showErrorMessage(postcodeError)
    }
    goNext();
  };
  const back = () => {
    goBack();
  };

  // ----------- distance -----------
  const setNewDistance = (_, value) => {
    dispatch(setDistance(value));
  };

  const handlePlaceSelect = (event) => {
    const place = event.target.value;
    if (!place) return;
    setPostcodeError(place.error);
    dispatch(
      setPosition({
        latitude: place.latitude,
        longitude: place.longitude,
        address: place.address,
        postcode: place.postcode,
      })
    );
  };

  return (
    <Box
      component="form"
      className="box"
      onSubmit={null}
      sx={{
        "& .MuiTextField-root": { m: 1, maxWidth: "100%" },
        "& .captcha": { m: 1, mt: 2 },
        "& .heading": { m: 1, textAlign: "center" },
      }}
      noValidate
      autoComplete="off"
    >
      <div className="form">
        <p className="step-title blue">
          Select your price price and tutoring options
        </p>
        <hr style={{ marginBottom: "2rem" }} />
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ maxWidth: "400px", width: "100%" }}>
            <FormControl className="name-box">
              <FormLabel id="price-price">
                Your pricing price : {valuetext(price[0])} - {price[1]}
              </FormLabel>
              <Slider
                getAriaLabel={() => "Minimum distance"}
                value={price}
                onChange={setNewPrice}
                valueLabelDisplay="auto"
                getAriaValueText={valuetext}
                marks={priceMarks}
                disableSwap
                aria-labelledby="price-price"
              />
            </FormControl>
            <FormControl style={{ marginTop: "1rem" }} className="name-box">
              <FormLabel id="demo-row-radio-buttons-group-label">
                Your private tutoring options
              </FormLabel>
              <FormGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                style={{ justifyContent: "space-between" }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={online}
                      onChange={(e) => dispatch(setOnline(e.target.checked))}
                      size="large"
                    />
                  }
                  label="Online"
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={faceToFace}
                      onChange={(e) =>
                        dispatch(setFaceToFace(e.target.checked))
                      }
                      size="large"
                    />
                  }
                  label="Face to face"
                />
              </FormGroup>
            </FormControl>
            {faceToFace && (
              <>
                <FormControl className="name-box">
                  <FormLabel
                    id="demo-row-radio-buttons-group-label"
                    style={{ marginBottom: "0.5rem" }}
                  >
                    Postcode{" "}
                    {!postcode || postcode === "" ? "" : ` : ${postcode}`}
                  </FormLabel>
                  <PlaceSelect
                    variant="outlined"
                    className="name-box"
                    onChange={handlePlaceSelect}
                  />
                  <FormHelperText error={postcodeError}>
                    {postcodeError ||
                      "Your full address will never be shown. Only area e.g. London, Muswell Hill"}
                  </FormHelperText>
                </FormControl>

                <FormControl className="name-box">
                  <FormLabel id="distance">
                    Distance : Within {distance} Miles
                  </FormLabel>
                  <Slider
                    aria-label="distance"
                    valueLabelDisplay="auto"
                    step={1}
                    marks
                    min={0}
                    max={30}
                    value={distance}
                    onChange={setNewDistance}
                  />
                  <FormHelperText
                    id="distance"
                    style={{ fontSize: "10pt!important" }}
                  >
                    Select how far you are willing to travel.
                  </FormHelperText>
                </FormControl>
              </>
            )}

            <span className="button-box">
              <Button
                type="button"
                variant="outlined"
                size="large"
                className="blue bd-blue"
                onClick={save}
              >
                {profileId ? "Save" : "Draft"}
              </Button>
              <div>
                <Button
                  type="button"
                  variant="contained"
                  size="large"
                  onClick={back}
                  className="bg-blue"
                >
                  Back
                </Button>
                <Button
                  type="button"
                  variant="contained"
                  size="large"
                  onClick={async (e) => await next(e)}
                  className="bg-blue"
                >
                  Next
                </Button>
              </div>
            </span>
          </div>
        </div>
      </div>
    </Box>
  );
};

export default Step2;
