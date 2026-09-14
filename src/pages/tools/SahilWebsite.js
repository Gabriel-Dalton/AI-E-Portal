import React from 'react';
import { Box } from '@mui/material';

export function SahilWebsite() {
    return (
        <Box
            component="iframe"
            src="https://helloworld-c0hmaca4e9ebbhe3.canadaeast-01.azurewebsites.net"
            title="Sahil's Website"
            sx={{
                width: '100%',
                height: '100vh',
                border: 0
            }}
        />
    );
}

export default SahilWebsite;