import React from "react";
import { IconButton } from "@mui/material";
import { Delete, Facebook, Web, LinkedIn, Instagram } from "@mui/icons-material"
import { useDispatch } from "react-redux";
import { setLinks } from "../store/setProfile";
import { ReactComponent as Twitter } from '../assets/images/twitter.svg';

const icons = {
  'facebook' : <Facebook style={{ marginRight: '0.75rem' }}/> ,
  'instagram' :<Instagram style={{ marginRight: '0.75rem', color: '#7700ff' }} /> ,
  'website' : <Web style={{ marginRight: '0.75rem', color: '#10ac02' }} />,
  'linkedin' :<LinkedIn style={{ marginRight: '0.75rem', color: '#0d4c94' }} /> ,
  'x' : <Twitter style={{ marginRight: '0.75rem', color: '#000000', width: "24px" }} /> 
}

const SocialLinkInput = (props) => {
  const { linkName, linkValue} = props;
  const dispatch = useDispatch()
  return (<div style={{width:'100%', display:'flex', alignItems:'center'}}>
    {icons[linkName]}<span style={{flex: 1}}>{linkValue}</span>
    <IconButton aria-label="delete" style={{ overflow:"clip" }} onClick={e => dispatch(setLinks({[linkName]:null}))} color="error">
      <Delete />
    </IconButton></div>)
}

export default SocialLinkInput;