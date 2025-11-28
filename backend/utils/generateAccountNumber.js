/**
 * Generate account number: first letter of firstName + first letter of lastName + 4 random digits
 * Example: "am1234"
 */
const generateAccountNumber = (firstName, lastName) => {
  const firstLetter = firstName.charAt(0).toLowerCase();
  const secondLetter = lastName.charAt(0).toLowerCase();
  const randomDigits = Math.floor(1000 + Math.random() * 9000).toString();
  return `${firstLetter}${secondLetter}${randomDigits}`;
};

module.exports = generateAccountNumber;
