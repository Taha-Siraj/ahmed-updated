import React from 'react'
import { Box, Typography, Alert } from '@mui/material'

function WalletOverview() {
  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Wallet Overview
      </Typography>
      <Alert severity="info" sx={{ mt: 2 }}>
        Wallet overview page - To be implemented.
      </Alert>
    </Box>
  )
}

export default WalletOverview

