import React, { useMemo } from "react";
import "./ExpensiveCalculation.css";
import { expensiveCalculation } from "../../utils/expensiveFunction";

interface Props {
  value: number;
}

function ExpensiveCalculation({ value }: Props) {
  console.log("ExpensiveCalculation Render");

  const result = useMemo(() => {
    console.log("Running expensive calculation...");
    return expensiveCalculation(value);
  }, [value]);

  return (
    <div className="card">
      <h2>Expensive Calculation</h2>

      <p>{result.toFixed(2)}</p>
    </div>
  );
}

export default React.memo(ExpensiveCalculation);
