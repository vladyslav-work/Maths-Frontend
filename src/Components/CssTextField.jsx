import React from "react";
import { styled } from '@mui/material/styles';
import TextField from '@mui/material/TextField';

const CssTextField = styled(TextField)(({ theme }) => ({
    '& label.Mui-focused': {
        color: '#0099FF',
    },
    '& .MuiInput-underline:after': {
        borderBottomColor: '#0099FF',
    },
    '& .MuiOutlinedInput-root': {
        '& fieldset': {
            borderColor: '#0099FF',
        },
        '&.Mui-focused fieldset': {
            borderColor: '#0099FF',
        },
    },
    '& .MuiOutlinedInput-root:hover': {
        '& fieldset': {
            borderColor: '#FAECF5',
        },
        '&.Mui-focused fieldset': {
            borderColor: '#FAECF5',
        },
    },
}));

export default CssTextField;