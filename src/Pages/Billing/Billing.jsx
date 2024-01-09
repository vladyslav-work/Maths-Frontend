import React from "react";
import "./Billing.css"
import CircleSvg from '../../assets/images/circle-container.svg'

const Billing = () => {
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
        
      </div>
    </div>
  </div>
}

export default Billing;