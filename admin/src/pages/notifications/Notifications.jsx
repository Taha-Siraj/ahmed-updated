import React from 'react'
import { Box, Typography, Alert } from '@mui/material'

function Notifications() {
  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Notifications
      </Typography>
      <Alert severity="info" sx={{ mt: 2 }}>
        Notifications page - To be implemented.
      </Alert>
    </Box>
  )
}

export default Notifications

