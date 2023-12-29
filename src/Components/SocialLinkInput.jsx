import React from "react";
import { IconButton, TextField } from "@mui/material";
import { Delete } from "@mui/icons-material"
import { useDispatch } from "react-redux";
import { setLinks } from "../store/setProfile";

const SocialLinkInput = (props) => {
  const { linkName, linkValue} = props;
  const dispatch = useDispatch()
  return (<div style={{width:'100%', display:'flex', alignItems:'center'}}>
    <TextField id="outlined-basic" variant="outlined" hiddenLabel style={{ flex: '3' }} value={linkName} disabled/>
    <TextField id="outlined-basic" variant="outlined" hiddenLabel style={{ flex: '7' }} value={linkValue}/>
    <IconButton aria-label="delete" style={{ flex: '0' }} onClick={e => dispatch(setLinks({[linkName]:null}))}>
      <Delete />
    </IconButton></div>)
}

export default SocialLinkInput;