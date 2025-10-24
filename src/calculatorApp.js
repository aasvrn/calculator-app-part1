// Import modular math operations
const additionModule = require('../calculator/math/addition');
const subtractionModule = require('../calculator/math/subtraction');

/**
 * Calculator App - Main Module
 * Provides basic arithmetic operations with comprehensive error handling
 */

/**
 * Addition function wrapper
 * @param {number} num1 - First number
 * @param {number} num2 - Second number
 * @returns {number} Sum of the two numbers
 */
const addition = (num1, num2) => {
  return additionModule(num1, num2);
};

/**
 * Subtraction function wrapper
 * @param {number} num1 - First number (minuend)
 * @param {number} num2 - Second number (subtrahend)
 * @returns {number} Difference of the two numbers
 */
const subtraction = (num1, num2) => {
  return subtractionModule(num1, num2);
};

// Export the functions for testing and external use
module.exports = { addition, subtraction };

// Main execution for npm start
if (require.main === module) {
  console.log('Calculator App Started');
  console.log('Addition Example: 5 + 3 =', addition(5, 3));
  console.log('Subtraction Example: 10 - 4 =', subtraction(10, 4));
  console.log('Calculator App Ready for use!');
}
