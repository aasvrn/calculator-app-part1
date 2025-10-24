/**
 * Addition module for calculator application
 * Provides addition functionality with proper error handling and edge case management
 */

/**
 * Performs addition of two numbers
 * @param {number} num1 - First number
 * @param {number} num2 - Second number
 * @returns {number} Sum of num1 and num2
 * @throws {Error} If inputs are not valid numbers
 */
const addition = (num1, num2) => {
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
  
  // Perform addition
  const result = num1 + num2;
  
  // Check for overflow/underflow
  if (!isFinite(result)) {
    throw new Error('Result overflow: numbers too large');
  }
  
  return result;
};

module.exports = addition;