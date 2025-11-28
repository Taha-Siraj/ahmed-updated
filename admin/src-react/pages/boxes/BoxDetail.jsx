import React from 'react'
import { Box, Typography, Alert, Button } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

function BoxDetail() {
  const navigate = useNavigate()
  const { id } = useParams()

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/boxes')}
        sx={{ mb: 2 }}
      >
        Back
      </Button>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Box Details
      </Typography>
      <Alert severity="info" sx={{ mt: 2 }}>
        Box detail page for box ID: {id} - To be implemented.
      </Alert>
    </Box>
  )
}

export default BoxDetail

