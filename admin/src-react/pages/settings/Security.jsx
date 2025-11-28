import React from 'react'
import { Box, Typography, Alert } from '@mui/material'

function Security() {
  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Security Settings
      </Typography>
      <Alert severity="info" sx={{ mt: 2 }}>
        Security settings page - To be implemented.
      </Alert>
    </Box>
  )
}

export default Security

