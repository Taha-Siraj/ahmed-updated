import React from 'react'
import { Box, Typography, Alert } from '@mui/material'

function Transactions() {
  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Transactions
      </Typography>
      <Alert severity="info" sx={{ mt: 2 }}>
        Transactions page - To be implemented.
      </Alert>
    </Box>
  )
}

export default Transactions

