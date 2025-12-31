import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    principal: '',
    rate: '',
    time: '',
    frequency: '12' // Monthly compounding by default
  });
  
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8080/api/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          principal: parseFloat(formData.principal),
          rate: parseFloat(formData.rate),
          time: parseInt(formData.time),
          frequency: parseInt(formData.frequency)
        })
      });

      if (!response.ok) {
        throw new Error('Failed to calculate');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError('Error calculating compound interest. Make sure the backend server is running on port 8080.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      principal: '',
      rate: '',
      time: '',
      frequency: '12'
    });
    setResult(null);
    setError('');
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Compound Interest Calculator</h1>
        
        <form onSubmit={handleSubmit} className="calculator-form">
          <div className="form-group">
            <label htmlFor="principal">Principal Amount ($)</label>
            <input
              type="number"
              id="principal"
              name="principal"
              value={formData.principal}
              onChange={handleChange}
              placeholder="Enter principal amount"
              required
              min="0.01"
              step="0.01"
            />
          </div>

          <div className="form-group">
            <label htmlFor="rate">Annual Interest Rate (%)</label>
            <input
              type="number"
              id="rate"
              name="rate"
              value={formData.rate}
              onChange={handleChange}
              placeholder="Enter interest rate"
              required
              min="0.01"
              step="0.01"
            />
          </div>

          <div className="form-group">
            <label htmlFor="time">Time Period (Years)</label>
            <input
              type="number"
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              placeholder="Enter time in years"
              required
              min="1"
            />
          </div>

          <div className="form-group">
            <label htmlFor="frequency">Compounding Frequency</label>
            <select
              id="frequency"
              name="frequency"
              value={formData.frequency}
              onChange={handleChange}
              required
            >
              <option value="1">Annually</option>
              <option value="2">Semi-Annually</option>
              <option value="4">Quarterly</option>
              <option value="12">Monthly</option>
              <option value="52">Weekly</option>
              <option value="365">Daily</option>
            </select>
          </div>

          <div className="button-group">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Calculating...' : 'Calculate'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {result && (
          <div className="result-container">
            <h2>Results</h2>
            <div className="result-grid">
              <div className="result-item">
                <span className="result-label">Principal Amount:</span>
                <span className="result-value">${result.principal.toFixed(2)}</span>
              </div>
              <div className="result-item">
                <span className="result-label">Interest Rate:</span>
                <span className="result-value">{result.rate}%</span>
              </div>
              <div className="result-item">
                <span className="result-label">Time Period:</span>
                <span className="result-value">{result.time} years</span>
              </div>
              <div className="result-item">
                <span className="result-label">Compounding:</span>
                <span className="result-value">
                  {result.frequency === 1 ? 'Annually' :
                   result.frequency === 2 ? 'Semi-Annually' :
                   result.frequency === 4 ? 'Quarterly' :
                   result.frequency === 12 ? 'Monthly' :
                   result.frequency === 52 ? 'Weekly' :
                   result.frequency === 365 ? 'Daily' : `${result.frequency} times/year`}
                </span>
              </div>
              <div className="result-item highlight">
                <span className="result-label">Compound Interest:</span>
                <span className="result-value">${result.compoundInterest.toFixed(2)}</span>
              </div>
              <div className="result-item highlight">
                <span className="result-label">Total Amount:</span>
                <span className="result-value">${result.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
