import React from 'react'
import { Chip } from '@mui/material'
import { STATUS_COLORS } from '../../utils/constants'

function StatusBadge({ status, variant = 'filled' }) {
  const color = STATUS_COLORS[status] || 'default'
  
  const label = status
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return (
    <Chip
      label={label}
      color={color}
      variant={variant}
      size="small"
    />
  )
}

export default StatusBadge

