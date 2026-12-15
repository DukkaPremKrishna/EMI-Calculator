import { useState } from 'react';
import LoanForm from './components/LoanForm.jsx';
import EMIResult from './components/EMIResult.jsx';
import { useEMI } from './hooks/useEMI.js';

const INITIAL_VALUES = {
  amount: '',
  rate: '',
  tenure: '',
};

function validateLoan(values) {
  const amount = Number(values.amount);
  const rate = Number(values.rate);
  const tenure = Number(values.tenure);

  return {
    amount:
      values.amount.trim() === '' || !Number.isFinite(amount) || amount <= 0
        ? 'Enter a loan amount greater than ₹0.'
        : amount > 1_000_000_000
          ? 'Loan amount must be ₹1,00,00,00,000 or less.'
          : '',
    rate:
      values.rate.trim() === '' || !Number.isFinite(rate) || rate < 0
        ? 'Enter an interest rate of 0% or higher.'
        : rate > 100
          ? 'Interest rate must be 100% or less.'
          : '',
    tenure:
      values.tenure.trim() === '' || !Number.isInteger(tenure) || tenure <= 0
        ? 'Enter tenure as a whole number of years.'
        : tenure > 50
          ? 'Tenure must be 50 years or less.'
          : '',
  };
}

function App() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});

  const validation = validateLoan(values);
  const visibleErrors = Object.fromEntries(
    Object.entries(validation).map(([field, message]) => [
      field,
      touched[field] ? message : '',
    ])
  );

  const result = useEMI(values);
  const hasErrors = Object.values(validation).some(Boolean);

  function handleChange(field, value) {
    setValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }));
  }

  function handleBlur(field) {
    setTouched((currentTouched) => ({
      ...currentTouched,
      [field]: true,
    }));
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setTouched({});
  }

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" aria-hidden="true">₹</div>
      <div className="ambient ambient-two" aria-hidden="true">₹</div>
      <div className="ambient ambient-three" aria-hidden="true">✦</div>
      <div className="ambient ambient-four" aria-hidden="true">₹</div>
      <div className="ambient ambient-five" aria-hidden="true">◉</div>
      <div className="ambient ambient-six" aria-hidden="true">₹</div>

      <div className="calculator">
        <header className="header">
          <div className="brand-mark" aria-hidden="true">
            <span>₹</span>
            <i />
          </div>
          <div className="header-copy">
            <p className="eyebrow">SMART MONEY PLANNING</p>
            <h1>Loan EMI Calculator</h1>
            <p className="subtitle">Make your next financial move with confidence.</p>
          </div>
          <div className="header-chip">
            <span className="chip-dot" />
            INSTANT ESTIMATE
          </div>
        </header>

        <div className="content-grid">
          <LoanForm
            values={values}
            errors={visibleErrors}
            onChange={handleChange}
            onBlur={handleBlur}
            onReset={handleReset}
          />
          <EMIResult
            result={hasErrors ? null : result}
            principal={Number(values.amount)}
          />
        </div>

        <footer className="footer">
          <span><strong>₹</strong> Plan today. Pay smarter tomorrow.</span>
          <span>Estimate only · Actual terms depend on your lender</span>
        </footer>
      </div>
      <div className="background-caption" aria-hidden="true">
        <span>YOUR MONEY</span>
        <span>YOUR PLAN</span>
        <span>YOUR FUTURE</span>
      </div>
    </main>
  );
}

export default App;
