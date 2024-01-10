import React, { useState } from "react";
import "./Billing.css"
import CircleSvg from '../../assets/images/circle-container.svg'
import { TextField, InputAdornment, Checkbox } from "@mui/material";
import { CreditCard } from "@mui/icons-material";
import { IMaskInput } from 'react-imask';
import CountrySelect from "../../Components/CountrySelect";
import { LoadingButton } from '@mui/lab'

const TextMaskCustom0 = React.forwardRef(function TextMaskCustom(props, ref) {
  const { onChange, ...other } = props;
  return (
    <IMaskInput
      {...other}
      mask="#### #### #### #### ####"
      definitions={{
        '#': /[0-9]/,
      }}
      inputRef={ref}
      onAccept={(value) => onChange({ target: { value } })}
      overwrite
    />
  );
});

const TextMaskCustom = React.forwardRef(function TextMaskCustom(props, ref) {
  const { onChange, ...other } = props;
  return (
    <IMaskInput
      {...other}
      mask="##/##"
      definitions={{
        '#': /[0-9]/,
      }}
      inputRef={ref}
      onAccept={(value) => onChange({ target: { value } })}
      overwrite
    />
  );
});

const TextMaskCustom1 = React.forwardRef(function TextMaskCustom(props, ref) {
  const { onChange, ...other } = props;
  return (
    <IMaskInput
      {...other}
      mask="###"
      definitions={{
        '#': /[0-9]/,
      }}
      inputRef={ref}
      onAccept={(value) => onChange({ target: { value } })}
      overwrite
    />
  );
});


const Billing = () => {
  const [error, setError] = useState({})
  const [name, setName] = useState('')
  const [card, setCard] = useState('')
  const [MM_YY, setMM_YY] = useState('')
  const [CVC, setCVC] = useState('')
  const [country, setCountry] = useState('GB')
  const [accept, setAccept] = useState(false)

  const handleClick = () => {

  }

  return <div className="billing-container">
    <div className="page-title">
      Manage subscriptions
    </div>
    <div className="main-box">
      <div className="billing-description">
        <div className="description-main">
          <div className="description-head">
            Your Subscription Plan
          </div>
          <div className="description-body">
            <img src={CircleSvg} alt="circle-container" className="circle-container" />
            <div className="description-center">
              <div>
                <p>For teacher</p>
                <p className="dollar-28">$28</p>
                <p className="per-year">per year</p></div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ flex: 6 }} >
        <div className="form">
          <div className="form-control">
            <div className="label">Card holder name</div>
            <TextField variant="outlined" hiddenLabel style={{ margin: '0' }} onChange={(e) => setName(e.target.value)} placeholder='First and last name' error={error['name']} value={name} fullWidth id="billing-name" />
          </div>
          <div className="form-control">
            <div className="label">Card details</div>
            <TextField variant="outlined" hiddenLabel style={{ margin: '0' }} onChange={(e) => setCard(e.target.value)} placeholder='Card number' error={error['name']} value={card} fullWidth id="billing-card" InputProps={{
              startAdornment: <InputAdornment position="start"><CreditCard /></InputAdornment>,
              inputComponent: TextMaskCustom0,
            }} />
            <div style={{
              display: "flex",
              justifyContent: 'center', width: '100%', gap: '1rem'
            }}>
              <TextField variant="outlined" hiddenLabel style={{ margin: '0', flex: 1 }} onChange={(e) => setMM_YY(e.target.value)} placeholder='MM/YY' error={error['name']} value={MM_YY} id="billing-card" InputProps={{
                inputComponent: TextMaskCustom,
              }} />
              <TextField variant="outlined" hiddenLabel style={{ margin: '0', flex: 1 }} onChange={(e) => setCVC(e.target.value)} placeholder='CVC' error={error['name']} value={CVC} id="billing-card" InputProps={{
                inputComponent: TextMaskCustom1,
              }} />
            </div>
          </div>
          <div className="form-control">
            <div className="label">Country</div>
            <CountrySelect value={country} onChange={e => setCountry(e.target.value)} style={{ width: '100%' }} />
          </div>
          <div className="form-control plan">
            <p className="per-year">28 per year</p>
            <p className="tutor-plan">Tutor Plan</p>
          </div>
          <div className="form-control">
            <div style={{ display: 'flex', alignItems: "center", flexDirection: 'row' }}>
              <Checkbox onChange={(e) => setAccept(e.target.checked)} value={accept} />
              <span className="accept">
                I accept the&nbsp;
                <span className="term">terms and conditions</span>
              </span>
            </div>
          </div>
          <div className="form-control">
            <LoadingButton
              onClick={handleClick}
              loading={false}
              variant="contained"
              disabled={!accept}
              size="large"
            >
              <span>Subscribe</span>
            </LoadingButton>
          </div>
        </div>
      </div>
    </div>
  </div>
}

export default Billing;