# Loan EMI Calculator

A small responsive loan EMI calculator built with React and Vite. The project is organized into reusable components and a custom hook to keep UI, validation, and calculation logic easy to understand.

## Features

- Loan amount, annual interest rate, and tenure inputs
- Live monthly EMI, total interest, and total repayment
- Validation for blank, negative, non-numeric, and out-of-range values
- Supports 0% interest
- INR formatting (Indian numbering system)
- Responsive layout, accessible labels, reset action

## Component structure

```text
src/
  components/
    EMIResult.jsx
    InputField.jsx
    LoanForm.jsx
    SummaryCard.jsx
  hooks/
    useEMI.js
  utils/
    emiCalculator.js
  App.jsx
  main.jsx
  styles.css
```

- `App.jsx` owns form state and coordinates the components.
- `LoanForm` renders the loan input section.
- `InputField` is a reusable labelled input with hint and error support.
- `EMIResult` displays the calculated result.
- `SummaryCard` is reused for each result row.
- `useEMI` is a custom hook that memoizes valid calculation results.
- `emiCalculator.js` contains the pure EMI formula.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## EMI formula

For monthly interest rate `r` greater than zero:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where `P` is principal, `r` is annual interest rate divided by 12 and 100, and `n` is tenure in years multiplied by 12. At 0% interest, EMI is `P / n`.

## Assumptions

This estimate uses a fixed annual reducing-balance interest rate converted to a monthly rate. Fees, insurance, taxes, rate changes, and lender-specific rounding are excluded. It is an illustration, not a loan offer.
