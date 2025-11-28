import React from 'react'
import { Box, Typography, Alert } from '@mui/material'

function Requests() {
  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Package Requests
      </Typography>
      <Alert severity="info" sx={{ mt: 2 }}>
        Package requests page - To be implemented.
      </Alert>
    </Box>
  )
}

export default Requests

