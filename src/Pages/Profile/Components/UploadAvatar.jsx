import React from "react";
import { Button, LinearProgress } from "@mui/material";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setAvatar } from "../../../store/setProfile";
import { API_URL } from "../../../api";

export default function UploadAvatar() {
  const {avatar} = useSelector(state => state.profile.information)
  const dispatch = useDispatch()
  const [uploadProgress, setUploadProgress] = React.useState(0);
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    const formData = new FormData();
    formData.append('file', file);
    formData.append('avatar', avatar)
    axios.post(`${API_URL}/api/teachers/upload`, formData, {
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        setUploadProgress(percentCompleted);
      }
    })
      .then(response => {
        dispatch(setAvatar(response.data?.avatar))
      })
      .catch(error => {
        console.error(error);
        // handle error here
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
      <LinearProgress variant="determinate" value={uploadProgress} style={{ display: uploadProgress === 0 || uploadProgress === 100 ? 'none' : 'block' }} />
      <div className="avatar-buttons">
        <label htmlFor="contained-button-file">
          <Button variant="contained" color="primary" component="span">
            Upload
          </Button>
        </label>
        <Button variant="contained" color="primary" component="span">
          Remove
        </Button>
      </div>
    </div>
  );
}