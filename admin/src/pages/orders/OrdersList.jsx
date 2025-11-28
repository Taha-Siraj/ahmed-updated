import React from 'react'
import { Box, Typography, Alert } from '@mui/material'

function OrdersList() {
  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Orders
      </Typography>
      <Alert severity="info" sx={{ mt: 2 }}>
        Orders list page - To be implemented.
      </Alert>
    </Box>
  )
}

export default OrdersList

