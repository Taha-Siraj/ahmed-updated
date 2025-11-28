import React from 'react'
import { Box, Typography, Alert, Button } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

function UserDetail() {
  const navigate = useNavigate()
  const { id } = useParams()

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/users')}
        sx={{ mb: 2 }}
      >
        Back
      </Button>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        User Details
      </Typography>
      <Alert severity="info" sx={{ mt: 2 }}>
        User detail page for user ID: {id} - To be implemented.
      </Alert>
    </Box>
  )
}

export default UserDetail

