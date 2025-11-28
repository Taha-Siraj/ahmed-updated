import React from 'react'
import { Box, Typography, Alert } from '@mui/material'

function AuditLogs() {
  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Audit Logs
      </Typography>
      <Alert severity="info" sx={{ mt: 2 }}>
        Audit logs page - To be implemented.
      </Alert>
    </Box>
  )
}

export default AuditLogs

