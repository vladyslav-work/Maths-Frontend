import React from "react";
import { IconButton, TextField } from "@mui/material";
import { Delete } from "@mui/icons-material"

const SocialLinkInput = (props) => {
  const { linkName, linkValue} = props;
  return (<div>
    <TextField id="outlined-basic" variant="outlined" hiddenLabel style={{ flex: '3' }} value={linkName} disabled/>
    <TextField id="outlined-basic" variant="outlined" hiddenLabel style={{ flex: '7' }} value={linkValue}/>
    <IconButton aria-label="delete" style={{ flex: '0' }}>
      <Delete />
    </IconButton></div>)
}

export default SocialLinkInput;