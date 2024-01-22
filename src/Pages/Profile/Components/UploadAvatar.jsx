import React from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setAvatar } from "../../../store/setProfile";
import { API_URL } from "../../../api";
import { AddCircle } from "@mui/icons-material";

export default function UploadAvatar() {
  const { avatar, gender } = useSelector(state => state.profile.information)

  const maleAvatar = '/assets/image/user/male.png'
  const femaleAvatar = '/assets/image/user/female.png'
  const defaultUserAvatar = '/assets/image/user/User-avatar.svg.png'
  const defaultAvatar = gender === 1 ? femaleAvatar : gender === 0 ? maleAvatar : defaultUserAvatar
  const userAvatar = avatar ? `${API_URL}${avatar}` : defaultAvatar

  const dispatch = useDispatch()
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    const formData = new FormData();
    formData.append('file', file);
    formData.append('avatar', avatar)
    axios.post(`${API_URL}/api/teachers/upload`, formData)
      .then(response => {
        dispatch(setAvatar(response.data?.avatar))
      })
      .catch(error => {
        console.error(error);
      });
  };

  return (
    <div>
      <input
        accept="image/*"
        id="contained-button-file"
        type="file"
        style={{ display: 'none' }}
        onChange={handleFileUpload}
      />
      <label htmlFor="contained-button-file">
        <div className='avatar' style={{ backgroundImage: `url("${userAvatar}")` }}>
          <AddCircle className="add-icon" fontSize="large"/>
        </div>
      </label>
    </div>
  );
}