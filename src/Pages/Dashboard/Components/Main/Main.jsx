import React, { useEffect, useState } from "react";
import "./Main.css";
import { useSelector } from "react-redux";

const Main = (props) => {
  const { _id, status } = useSelector((state) => state.profile.user);
  const { messages } = useSelector((state) => state.profile);
  const {
    createdAt,
    billedAt,
    status: accountStatus,
  } = useSelector((state) => state.main);
  const [unreadCount, setUnreadCount] = useState(
    "There is no unread messages."
  );
  useEffect(() => {
    const count = messages.filter((message) => !message.read).length;
    if (count > 1) setUnreadCount(`There are ${count} unread messages.`);
    if (count === 1) setUnreadCount(`There is ${count} unread message.`);
  }, [messages, unreadCount]);

  let profileStatus = "";
  if (_id) {
    switch (status) {
      case 0:
        profileStatus = "Profile draft";
        break;
      case 1:
        if (accountStatus === 1) {
          profileStatus = "Profile live";
        } else {
          profileStatus = "Pending approval";
        }
        break;
      case 2:
        profileStatus = "Profile disabled";
        break;
      default:
        profileStatus = "Profile not created";
        break;
    }
  } else {
    profileStatus = "Profile not created";
  }

  const subscriptionStrings = {
    TrialEnded:
      "Your trial period is ended. Please subscribe to make your account active",
    Trial: "Your account is in trial period until ",
    Expired:
      "Your account is expired. Please subscribe to make your account active",
    Paid: "Your account is active until ",
  };

  let subscription = "",
    date = "";

  if (billedAt) {
    // Convert the billedAt value into a Date object (assuming billedAt is in a valid date format)
    const billedAtDate = new Date(billedAt);
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    // Check if billedAt is before one year ago
    const isExpired = billedAtDate < oneYearAgo;
    subscription = subscriptionStrings[isExpired ? "Expired" : "Paid"];

    if (!isExpired) {
      // Calculate when the data will expire, which is one year after billedAt
      const expirationDate = new Date(billedAtDate);
      expirationDate.setFullYear(expirationDate.getFullYear() + 1);
      const options = { day: "numeric", month: "long", year: "numeric" };
      date = expirationDate.toLocaleDateString("en-GB", options); // Format the date as YYYY-MM-DD
    }
  } else {
    // Convert the createdAt value into a Date object (assuming createdAt is in a valid date format)
    const createdAtDate = new Date(createdAt);
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);

    // Check if createdAt is before three months ago
    const isExpired = createdAtDate < threeMonthsAgo;
    subscription = subscriptionStrings[isExpired ? "TrialEnded" : "Trial"];

    if (!isExpired) {
      // Calculate when the trial will expire, which is three months after createdAt
      const expirationDate = new Date(createdAtDate);
      expirationDate.setMonth(expirationDate.getMonth() + 3);
      const options = { day: "numeric", month: "long", year: "numeric" };
      date = expirationDate.toLocaleDateString("en-GB", options);
    }
  }

  return (
    <div className="main-dashboard-container">
      <div className="main-dashboard bd-grey">
        <h3>Unread Messages</h3>
        <div className="message">
          <p style={{ padding: "0 1rem" }}>{unreadCount}</p>
        </div>
      </div>
      <div className="main-dashboard bd-grey">
        <h3>Profile Status</h3>
        <div className="message">
          <p style={{ padding: "0 1rem" }}>{profileStatus}</p>
        </div>
      </div>
      <div className="main-dashboard bd-grey">
        <h3>Subscription</h3>
        <div className="message">
          <p style={{ padding: "0 1rem" }}>
            {subscription}
            {date.length > 0 && date}.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
