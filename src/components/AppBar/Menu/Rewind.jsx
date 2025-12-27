import { Box, Button } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Rewind = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/rewind-2025');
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
                Rewind 2025
            </Button>
        </Box>
    );
}

export default Rewind;
