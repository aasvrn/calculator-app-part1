/**
 * Subtraction module for calculator application
 * Provides subtraction functionality with proper error handling and edge case management
 */

/**
 * Performs subtraction of two numbers (num1 - num2)
 * @param {number} num1 - First number (minuend)
 * @param {number} num2 - Second number (subtrahend)
 * @returns {number} Difference of num1 and num2
 * @throws {Error} If inputs are not valid numbers
 */
const subtraction = (num1, num2) => {
  // Input validation
  if (typeof num1 !== 'number' || typeof num2 !== 'number') {
    throw new Error('Both arguments must be numbers');
  }
  
  // Check for NaN values
  if (isNaN(num1) || isNaN(num2)) {
    throw new Error('Arguments cannot be NaN');
  }
  
  // Check for infinity values
  if (!isFinite(num1) || !isFinite(num2)) {
    throw new Error('Arguments must be finite numbers');
  }
  
  // Perform subtraction
  const result = num1 - num2;
  
  // Check for overflow/underflow
  if (!isFinite(result)) {
    throw new Error('Result overflow: numbers too large');
  }
  
  return result;
};

module.exports = subtraction;