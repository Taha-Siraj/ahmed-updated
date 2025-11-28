import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
} from '@mui/material'
import { Phone as PhoneIcon, Lock as LockIcon } from '@mui/icons-material'
import { useDispatch, useSelector } from 'react-redux'
import { sendOTP, verifyOTP } from '../../app/features/auth/authSlice'
import { validators } from '../../utils/validators'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()
  const { loading, error } = useSelector((state) => state.auth)

  const [phone, setPhone] = useState('')
  const [otpCode, setOtpCode] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [phoneError, setPhoneError] = useState('')
  const [otpError, setOtpError] = useState('')

  const handleSendOTP = async () => {
    const phoneValidation = validators.phone(phone)
    if (phoneValidation !== true) {
      setPhoneError(phoneValidation)
      return
    }

    setPhoneError('')
    const result = await dispatch(sendOTP(phone))
    if (sendOTP.fulfilled.match(result)) {
      setOtpSent(true)
      // In dev mode, OTP might be in response
      if (result.payload?.otpCode) {
        setOtpCode(result.payload.otpCode)
      }
    }
  }

  const handleVerifyOTP = async () => {
    const otpValidation = validators.required(otpCode)
    if (otpValidation !== true) {
      setOtpError(otpValidation)
      return
    }

    setOtpError('')
    const result = await dispatch(verifyOTP({ phone, otpCode }))
    if (verifyOTP.fulfilled.match(result)) {
      const from = location.state?.from?.pathname || '/'
      navigate(from, { replace: true })
    }
  }

  return (
    <Card elevation={12}>
      <CardContent sx={{ p: 4 }}>
        <Typography variant="h5" align="center" gutterBottom sx={{ mb: 3 }}>
          Admin Login
        </Typography>

        <TextField
          fullWidth
          label="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={!!phoneError}
          helperText={phoneError}
          disabled={otpSent || loading}
          InputProps={{
            startAdornment: <PhoneIcon sx={{ mr: 1, color: 'text.secondary' }} />,
          }}
          sx={{ mb: 3 }}
          onKeyPress={(e) => {
            if (e.key === 'Enter' && !otpSent) {
              handleSendOTP()
            }
          }}
        />

        {otpSent && (
          <TextField
            fullWidth
            label="OTP Code"
            value={otpCode}
            onChange={(e) => setOtpCode(e.target.value)}
            error={!!otpError}
            helperText={otpError}
            disabled={loading}
            InputProps={{
              startAdornment: <LockIcon sx={{ mr: 1, color: 'text.secondary' }} />,
            }}
            sx={{ mb: 3 }}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleVerifyOTP()
              }
            }}
          />
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => {}}>
            {error}
          </Alert>
        )}

        {!otpSent ? (
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleSendOTP}
            disabled={loading}
            sx={{ mb: 2 }}
          >
            {loading ? <CircularProgress size={24} /> : 'Send OTP'}
          </Button>
        ) : (
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleVerifyOTP}
            disabled={loading}
            sx={{ mb: 2 }}
          >
            {loading ? <CircularProgress size={24} /> : 'Verify & Login'}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

export default Login

