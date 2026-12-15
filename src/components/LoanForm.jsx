import InputField from './InputField.jsx';

function LoanForm({ values, errors, onChange, onBlur, onReset }) {
  return (
    <section className="form-panel" aria-label="Loan details">
      <div className="section-heading">
        <h2>Loan details</h2>
        <button className="reset-button" type="button" onClick={onReset}>
          Reset
        </button>
      </div>

      <InputField
        id="amount"
        label="Loan amount"
        value={values.amount}
        onChange={(value) => onChange('amount', value)}
        onBlur={() => onBlur('amount')}
        min="1"
        max="1000000000"
        step="1000"
        prefix="₹"
        placeholder="Enter loan amount"
        hint="Loan amount must be greater than ₹0. Negative values are not allowed."
        error={errors.amount}
      />

      <InputField
        id="rate"
        label="Annual interest rate"
        value={values.rate}
        onChange={(value) => onChange('rate', value)}
        onBlur={() => onBlur('rate')}
        min="0"
        max="100"
        step="0.01"
        suffix="%"
        placeholder="Enter interest rate"
        hint="Enter annual interest rate in percentage (e.g. 8.5%)"
        error={errors.rate}
      />

      <InputField
        id="tenure"
        label="Loan tenure"
        value={values.tenure}
        onChange={(value) => onChange('tenure', value)}
        onBlur={() => onBlur('tenure')}
        min="1"
        max="50"
        step="1"
        suffix="Years"
        placeholder="Enter tenure in years"
        hint="Enter loan duration in years (1–50)"
        error={errors.tenure}
      />

      <p className="form-note">
        Your estimate updates automatically when the details are valid.
      </p>
    </section>
  );
}

export default LoanForm;