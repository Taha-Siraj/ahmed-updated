const { parsePhoneNumber, isValidPhoneNumber } = require('libphonenumber-js');

/**
 * Normalize phone number to E.164 format
 * @param {string} phone - Phone number to normalize
 * @returns {string} - Normalized phone number in E.164 format
 */
const normalizePhone = (phone) => {
  try {
    // Remove all non-digit characters except +
    const cleaned = phone.trim();
    
    // If it already starts with +, try to parse it
    if (cleaned.startsWith('+')) {
      if (isValidPhoneNumber(cleaned)) {
        const parsed = parsePhoneNumber(cleaned);
        return parsed.format('E.164');
      }
    }
    
    // Try to parse with default country (if needed)
    // For now, assume international format if starts with +
    if (cleaned.startsWith('+')) {
      if (isValidPhoneNumber(cleaned)) {
        const parsed = parsePhoneNumber(cleaned);
        return parsed.format('E.164');
      }
    }
    
    // If no +, try adding common country codes or return as is
    // For Pakistan, add +92 if it starts with 0
    if (cleaned.startsWith('0')) {
      const withCountry = '+92' + cleaned.substring(1);
      if (isValidPhoneNumber(withCountry)) {
        const parsed = parsePhoneNumber(withCountry);
        return parsed.format('E.164');
      }
    }
    
    // If it's a 10-12 digit number without +, assume it needs country code
    // This is a fallback - in production, you might want to require E.164 format
    if (/^\d{10,12}$/.test(cleaned)) {
      // Try with +1 (US) or +92 (Pakistan) - adjust based on your primary market
      const withCountry = '+92' + cleaned;
      if (isValidPhoneNumber(withCountry)) {
        const parsed = parsePhoneNumber(withCountry);
        return parsed.format('E.164');
      }
    }
    
    // If all else fails, return cleaned version (validation will catch invalid)
    return cleaned;
  } catch (error) {
    // Return original if parsing fails (validation will catch it)
    return phone.trim();
  }
};

module.exports = { normalizePhone };

