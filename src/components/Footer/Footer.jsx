import React from 'react';
import { Box } from '@mui/material';
import MusicPlayer from '../MusicPlayer/MusicPlayer';

const Footer = () => {
    return (
        <Box
            sx={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                width: '100%',
                zIndex: 1300,
                boxShadow: '0 -2px 10px rgba(0,0,0,0.15)',
            }}
        >
            <MusicPlayer />
        </Box>
    );
};

export default Footer;
