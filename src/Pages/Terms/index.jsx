import React from 'react';
import './AboutUs.css';
import { ReactComponent as Curve } from "../../assets/images/undercurve.svg";
// import { convert } from 'html-to-text';
const Terms = () => {
  return (
    <>
      <div className="terms-container">
        <div className="terms-heading-box">
          <div className="page-heading">
            <h1>Terms and Conditions</h1>
            <Curve style={{maxWidth: '100%'}}/>
          </div>
        </div>

        <div className="terms-bottom-box">
          <p style={{textAlign: "center"}}>
            By agreeing to our terms and conditions, you acknowledge that any false or misleading information (e.g. having a teaching qualification) provided will result in your profile being suspended.
          </p>
        </div>
      </div>
    </>
  );
};

export default Terms;
