import React from "react";

const Calculation = () => {
  const add = (a: number, b: number): number => a + b;
  const subtract = (a: number, b: number): number => a - b;
  const multiply = (a: number, b: number): number => a * b;
  const divide = (a: number, b: number): number => (b !== 0 ? a / b : NaN);

  const num1 = 10;
  const num2 = 5;

  return (
    <div>
      <h2>Danh sách kết quả</h2>
      <p>
        {num1} + {num2} = {add(num1, num2)}
      </p>
      <p>
        {num1} - {num2} = {subtract(num1, num2)}
      </p>
      <p>
        {num1} × {num2} = {multiply(num1, num2)}
      </p>
      <p>
        {num1} ÷ {num2} = {divide(num1, num2)}
      </p>
    </div>
  );
};

export default Calculation;
