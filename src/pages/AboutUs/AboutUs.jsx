import { Container, Box } from '@mui/material';
import React from 'react';
import AppBar from '~/components/AppBar/AppBar';
import Footer from '~/components/Footer/Footer'
const AboutUs = () => {
    return (
        <Container disableGutters maxWidth={false} sx={{height: '100vh'}}>
            <AppBar/>
        </Container>
    );
}

export default AboutUs;
