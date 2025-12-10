import React, { useState } from 'react';
import './EMI.css'; // Don't forget to import the CSS file!

const EMICalculator = () => {
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [timePeriod, setTimePeriod] = useState(''); // in years
  const [emi, setEmi] = useState(null);

  const calculateEMI = () => {
    // Basic validation
    if (!loanAmount || !interestRate || !timePeriod) {
      alert('Please enter values for all fields.');
      return;
    }

    const P = parseFloat(loanAmount);
    const R_annual = parseFloat(interestRate);
    const N_years = parseFloat(timePeriod);

    // Convert annual interest rate to monthly rate (r) and years to months (n)
    const r = R_annual / 12 / 100;
    const n = N_years * 12;

    if (r === 0) {
      // Simple case for 0% interest
      setEmi(P / n);
      return;
    }

    // EMI Formula: EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
    const power = Math.pow(1 + r, n);
    const calculatedEmi = P * r * power / (power - 1);

    setEmi(calculatedEmi.toFixed(2));
  };

  // NEW: Reset Function
  const resetFields = () => {
    setLoanAmount('');
    setInterestRate('');
    setTimePeriod('');
    setEmi(null);
  };

  return (
    <div className="emi-container">
      <div className="emi-calculator-frame">
        <h2 className="title">💰EMI Calculator</h2>
        
        <div className="input-group">
          <label>Loan Amount (₹)</label>
          <input 
            type="number"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
            placeholder="e.g., 500000"
          />
        </div>

        <div className="input-group">
          <label>Annual Interest Rate (%)</label>
          <input 
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
            placeholder="e.g., 8.5"
          />
        </div>

        <div className="input-group">
          <label>Loan Tenure (Years)</label>
          <input 
            type="number"
            value={timePeriod}
            required
            onChange={(e) => setTimePeriod(e.target.value)}
            placeholder="e.g., 5"
          />
        </div>

        {/* CALCULATE BUTTON */}
        <button 
          className="calculate-btn"
          onClick={calculateEMI}
        >
          Calculate EMI
        </button><br/><br/>
        
        {/* NEW: RESET BUTTON */}
        <button 
          className="reset-btn"
          onClick={resetFields}
        >
          Reset
        </button>

        <div className="result-display">
          <label>Monthly EMI Payment</label>
          <p className="emi-value">
            {emi !== null ? `₹ ${emi}` : 'Enter details above'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EMICalculator;