export const validators = {
  required(value) {
    if (value === null || value === undefined || value === '') {
      return 'This field is required'
    }
    return true
  },

  phone(value) {
    const phoneRegex = /^\+?[1-9]\d{1,14}$/
    if (!phoneRegex.test(value)) {
      return 'Please enter a valid phone number'
    }
    return true
  },

  email(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      return 'Please enter a valid email address'
    }
    return true
  },

  minLength(value, min) {
    if (value.length < min) {
      return `Must be at least ${min} characters`
    }
    return true
  },

  maxLength(value, max) {
    if (value.length > max) {
      return `Must be no more than ${max} characters`
    }
    return true
  },

  number(value) {
    const num = typeof value === 'string' ? parseFloat(value) : value
    if (isNaN(num)) {
      return 'Must be a valid number'
    }
    return true
  },

  min(value, min) {
    const num = typeof value === 'string' ? parseFloat(value) : value
    if (isNaN(num) || num < min) {
      return `Must be at least ${min}`
    }
    return true
  },

  max(value, max) {
    const num = typeof value === 'string' ? parseFloat(value) : value
    if (isNaN(num) || num > max) {
      return `Must be no more than ${max}`
    }
    return true
  },

  url(value) {
    try {
      new URL(value)
      return true
    } catch {
      return 'Please enter a valid URL'
    }
  },
}

