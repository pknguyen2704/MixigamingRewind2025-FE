import * as React from 'react';
import {
    AppBar,
    Box,
    Toolbar,
    Container,
} from '@mui/material';
import { alpha } from '@mui/material/styles';

import MixigamingLogo from '~/assets/Mixigaming_logo2.png';
import AboutUs from './Menu/AboutUs';
import Rewind from './Menu/Rewind';

import ReactAudioPlayer from 'react-audio-player';
const AppBarCustom = () => {

    return (
        <AppBar
            position="fixed"
            enableColorOnDark
            sx={{
                boxShadow: 0,
                bgcolor: 'transparent',
                backgroundImage: 'none',
                mt: 2,
            }}
        >
            <Container>
                <Toolbar
                    disableGutters
                    sx={(theme) => ({
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderRadius: '16px',
                        backdropFilter: 'blur(24px)',
                        border: '1px solid',
                        borderColor: theme.palette.divider,
                        backgroundColor: alpha(theme.palette.background.default, 0.4),
                        boxShadow: theme.shadows[1],
                        px: 2,
                        py: 1,
                    })}
                >
                {/* LEFT: Logo + Menu */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                        component="img"
                        src={MixigamingLogo}
                        alt="Mixigaming Logo"
                        sx={{
                            height: 36,
                            cursor: 'pointer',
                            transition: 'transform 0.3s ease',
                            '&:hover': {
                            transform: 'scale(1.05)',
                            },
                        }}
                    />

                    {/* Desktop menu */}
                    <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
                        <AboutUs/>
                        <Rewind/>

                    </Box>
                </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default AppBarCustom;
