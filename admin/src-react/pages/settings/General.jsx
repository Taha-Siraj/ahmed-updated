import React from 'react'
import { Box, Typography, Alert } from '@mui/material'

function General() {
  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Settings
      </Typography>
      <Alert severity="info" sx={{ mt: 2 }}>
        General settings page - To be implemented.
      </Alert>
    </Box>
  )
}

export default General

