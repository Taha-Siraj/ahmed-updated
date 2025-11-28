import React from 'react'
import { Container, Box, Avatar, Typography } from '@mui/material'
import { motion } from 'framer-motion'
import PackageIcon from '@mui/icons-material/Inventory2'

function AuthLayout({ children }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 3,
      }}
    >
      <Container maxWidth="sm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                margin: '0 auto 16px',
                background: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)',
              }}
            >
              <PackageIcon sx={{ fontSize: 40 }} />
            </Avatar>
            <Typography variant="h4" fontWeight="bold" color="white" gutterBottom>
              Ababa Admin
            </Typography>
            <Typography variant="body1" color="rgba(255, 255, 255, 0.8)">
              Sign in to your admin account
            </Typography>
          </Box>
          {children}
        </motion.div>
      </Container>
    </Box>
  )
}

export default AuthLayout

