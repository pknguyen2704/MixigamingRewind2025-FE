import { Box, Button } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const AboutUs = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/about-us');
    }
    return (
        <Box sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
        }}>
            <Button
                variant="text"
                onClick={handleClick}
                sx={{
                    color: (theme) => theme.palette.text.primary,
                    textTransform: 'none',
                }}
                id="about-us"
                aria-controls={open ? 'basic-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
            >
                About Us
            </Button>
        </Box>
    );
}

export default AboutUs;
