import React from 'react'
import { Box, Typography, Alert } from '@mui/material'

function Analytics() {
  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Analytics
      </Typography>
      <Alert severity="info" sx={{ mt: 2 }}>
        Analytics dashboard coming soon. This will include detailed charts and insights.
      </Alert>
    </Box>
  )
}

export default Analytics

