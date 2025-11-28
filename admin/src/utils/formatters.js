import { format, formatDistanceToNow, parseISO } from 'date-fns'

export const formatters = {
  currency(value, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(value)
  },

  date(value, formatStr = 'MMM dd, yyyy') {
    const date = typeof value === 'string' ? parseISO(value) : value
    return format(date, formatStr)
  },

  dateTime(value) {
    return this.date(value, 'MMM dd, yyyy HH:mm')
  },

  relativeTime(value) {
    const date = typeof value === 'string' ? parseISO(value) : value
    return formatDistanceToNow(date, { addSuffix: true })
  },

  phone(value) {
    // Format phone number: +1234567890 -> +1 (234) 567-890
    const cleaned = value.replace(/\D/g, '')
    if (cleaned.length === 11 && cleaned.startsWith('1')) {
      return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`
    }
    return value
  },

  truncate(text, length = 50) {
    if (text.length <= length) return text
    return text.slice(0, length) + '...'
  },
}

