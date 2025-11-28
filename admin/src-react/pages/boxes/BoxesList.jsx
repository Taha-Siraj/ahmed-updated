import React from 'react'
import { Box, Typography, Alert } from '@mui/material'

function BoxesList() {
  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Boxes
      </Typography>
      <Alert severity="info" sx={{ mt: 2 }}>
        Boxes list page - To be implemented.
      </Alert>
    </Box>
  )
}

export default BoxesList

