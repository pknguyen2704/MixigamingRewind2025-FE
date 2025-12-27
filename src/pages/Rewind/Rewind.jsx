import { Container } from '@mui/material';
import React from 'react';
import AppBar from '~/components/AppBar/AppBar';
import Timeline from './Timeline';
import Dashboard from './Dashboard';
import Footer from '~/components/Footer/Footer';
import Box from '@mui/material/Box';

const Rewind = () => {
    return (
        <Container disableGutters maxWidth={false} sx={{height: '100vh'}}>
            <AppBar/>
            <Box sx={{
                mt: '100px',
                bgcolor: (theme) => theme.palette.background.default,
                height: 'calc(100vh - 100px)',
                overflow: 'auto',
                display: 'flex',
                flexDirection: 'column',
            }}>
                <Dashboard/>
            </Box>
        </Container>
    );
}

export default Rewind;
