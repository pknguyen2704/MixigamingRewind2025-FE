import { createTheme } from '@mui/material/styles';

const APP_BAR_HEIGHT = '64px';
const APP_FOOTER_HEIGHT = '96px';
const theme = createTheme({
    cssVariables: true,

    mixigamingRewind2025: {
        appBarHeight: APP_BAR_HEIGHT,
        appFooterHeight: APP_FOOTER_HEIGHT,
    },

    palette: {
        mode: 'dark',
        primary: {
            main: '#D10000', // Ferrari red (slightly darker)
            light: '#FF4C4C', // A lighter red
            dark: '#9B0000', // Dark red (same as before)
            contrastText: '#FFFFFF', // White text for contrast
        },

        background: {
            default: '#0A0A0D', // Dark background with a hint of grey
            paper: '#121218', // Slightly lighter background for cards
        },

        text: {
            primary: '#FFFFFF', // White for text
            secondary: '#B3B3B3', // Lighter grey for secondary text
            disabled: '#6E6E6E', // Grey for disabled text
        },

        grey: {
            100: '#F5F5F5',
            300: '#C2C2C2',
            500: '#8A8A8A',
            700: '#3A3A3A',
            800: '#1E1E24',
            900: '#111114',
        },

        error: {
            main: '#D32F2F', // Red for errors
        },
        warning: {
            main: '#FF9800', // Orange for warnings
        },
        success: {
            main: '#2E7D32', // Green for success
        },
        info: {
            main: '#0288D1', // Blue for informational messages
        },
    },
});

export default theme;
