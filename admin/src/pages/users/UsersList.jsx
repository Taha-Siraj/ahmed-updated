import React from 'react'
import { Box, Typography, Alert } from '@mui/material'

function UsersList() {
  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Users
      </Typography>
      <Alert severity="info" sx={{ mt: 2 }}>
        Users list page - To be implemented. See REACT_MIGRATION_README.md for implementation guide.
      </Alert>
    </Box>
  )
}

export default UsersList

