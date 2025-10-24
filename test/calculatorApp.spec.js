const chai = require('chai');
const expect = chai.expect;
const { addition, subtraction } = require('../src/calculatorApp');

describe('Addition Functionality', () => {
  
  it('Check for addition of two positive numbers and return the sum as positive number', () => {
    const result = addition(5, 3);
    expect(result).to.equal(8);
    expect(result).to.be.above(0);
  });

  it('Check for addition of two negative numbers and return the sum as negative number.', () => {
    const result = addition(-5, -3);
    expect(result).to.equal(-8);
    expect(result).to.be.below(0);
  });

  it('Check if either of number is negative produce subtracted output.', () => {
    const result1 = addition(5, -3);
    expect(result1).to.equal(2);
    
    const result2 = addition(-5, 3);
    expect(result2).to.equal(-2);
  });

  // Additional comprehensive test cases
  it('Should handle zero values correctly', () => {
    expect(addition(0, 0)).to.equal(0);
    expect(addition(5, 0)).to.equal(5);
    expect(addition(0, -3)).to.equal(-3);
  });

  it('Should handle decimal numbers correctly', () => {
    expect(addition(2.5, 3.7)).to.be.closeTo(6.2, 0.001);
    expect(addition(-1.5, 2.8)).to.be.closeTo(1.3, 0.001);
  });

  it('Should throw error for non-number inputs', () => {
    expect(() => addition('5', 3)).to.throw('Both arguments must be numbers');
    expect(() => addition(5, '3')).to.throw('Both arguments must be numbers');
    expect(() => addition('hello', 'world')).to.throw('Both arguments must be numbers');
  });

  it('Should throw error for NaN inputs', () => {
    expect(() => addition(NaN, 5)).to.throw('Arguments cannot be NaN');
    expect(() => addition(5, NaN)).to.throw('Arguments cannot be NaN');
  });

  it('Should throw error for infinite inputs', () => {
    expect(() => addition(Infinity, 5)).to.throw('Arguments must be finite numbers');
    expect(() => addition(5, -Infinity)).to.throw('Arguments must be finite numbers');
  });

});

describe('Subtraction Functionality', () => {
  it('Check for subtracting two positive number and return positive subtraction', () => {
    const result = subtraction(10, 4);
    expect(result).to.equal(6);
    expect(result).to.be.above(0);
  });
  
  it('Check if either of number is negative produce sum as output', () => {
    const result1 = subtraction(5, -3); // 5 - (-3) = 5 + 3 = 8
    expect(result1).to.equal(8);
    
    const result2 = subtraction(-5, -3); // -5 - (-3) = -5 + 3 = -2
    expect(result2).to.equal(-2);
  });
  
  it('Subtracting zero will produce zero as subtraction.', () => {
    const result = subtraction(0, 0);
    expect(result).to.equal(0);
  });

  // Additional comprehensive test cases
  it('Should handle subtracting zero from any number', () => {
    expect(subtraction(5, 0)).to.equal(5);
    expect(subtraction(-3, 0)).to.equal(-3);
  });

  it('Should handle subtracting from zero', () => {
    expect(subtraction(0, 5)).to.equal(-5);
    expect(subtraction(0, -3)).to.equal(3);
  });

  it('Should handle decimal numbers correctly', () => {
    expect(subtraction(5.7, 2.3)).to.be.closeTo(3.4, 0.001);
    expect(subtraction(-1.5, 2.8)).to.be.closeTo(-4.3, 0.001);
  });

  it('Should handle negative results correctly', () => {
    const result = subtraction(3, 8);
    expect(result).to.equal(-5);
    expect(result).to.be.below(0);
  });

  it('Should throw error for non-number inputs', () => {
    expect(() => subtraction('10', 4)).to.throw('Both arguments must be numbers');
    expect(() => subtraction(10, '4')).to.throw('Both arguments must be numbers');
    expect(() => subtraction(null, undefined)).to.throw('Both arguments must be numbers');
  });

  it('Should throw error for NaN inputs', () => {
    expect(() => subtraction(NaN, 5)).to.throw('Arguments cannot be NaN');
    expect(() => subtraction(5, NaN)).to.throw('Arguments cannot be NaN');
  });

  it('Should throw error for infinite inputs', () => {
    expect(() => subtraction(Infinity, 5)).to.throw('Arguments must be finite numbers');
    expect(() => subtraction(5, -Infinity)).to.throw('Arguments must be finite numbers');
  });

  it('Should handle large numbers correctly', () => {
    const result = subtraction(1000000, 999999);
    expect(result).to.equal(1);
  });
});
