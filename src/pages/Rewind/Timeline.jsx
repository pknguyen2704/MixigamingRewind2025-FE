import React from 'react';
import { Chrono } from 'react-chrono';
import { StyleSheetManager } from 'styled-components';
import isPropValid from '@emotion/is-prop-valid';
import { Box } from '@mui/material';

const Timeline = () => {

    const items = [
        {
            title: 'January 2024',
            cardTitle: 'Product Launch',
            cardDetailedText: 'Released version 3.0 with new features',
            media: {
                type: 'IMAGE',
                source: { url: 'https://example.com/launch.jpg' },
                name: 'Product launch event'
            }
        },
                {
            title: 'January 2024',
            cardTitle: 'Product Launch',
            cardDetailedText: 'Released version 3.0 with new features',
            media: {
                type: 'IMAGE',
                source: { url: 'https://example.com/launch.jpg' },
                name: 'Product launch event'
            }
        },
                {
            title: 'January 2024',
            cardTitle: 'Product Launch',
            cardDetailedText: 'Released version 3.0 with new features',
            media: {
                type: 'IMAGE',
                source: { url: 'https://example.com/launch.jpg' },
                name: 'Product launch event'
            }
        },
                {
            title: 'January 2024',
            cardTitle: 'Product Launch',
            cardDetailedText: 'Released version 3.0 with new features',
            media: {
                type: 'IMAGE',
                source: { url: 'https://example.com/launch.jpg' },
                name: 'Product launch event'
            }
        },
                {
            title: 'January 2024',
            cardTitle: 'Product Launch',
            cardDetailedText: 'Released version 3.0 with new features',
            media: {
                type: 'IMAGE',
                source: { url: 'https://example.com/launch.jpg' },
                name: 'Product launch event'
            }
        },

    ];  

    return (
        <StyleSheetManager shouldForwardProp={prop => isPropValid(prop)}>
            <Box>
                <Chrono 
                    items={items} 
                    mode="VERTICAL_ALTERNATING" 
                    disableToolbar={true}
                    slideShow={true}
                    slideShowType="slide_from_sides"
                />
            </Box>
        </StyleSheetManager>
    );
};

export default Timeline;
