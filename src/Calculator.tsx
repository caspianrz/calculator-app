import { useState } from "react";

type ButtonAction = {
  label: string;
  span: number;
  action: string;
  value: number | undefined;
};

function Calculator() {
  const [display, setDisplay] = useState("0");

  const buttons: ButtonAction[] = [
    { label: "C", span: 1, action: "clear", value: undefined },
    { label: "±", span: 1, action: "toggleSign", value: undefined },
    { label: "%", span: 1, action: "percentage", value: undefined },
    { label: "÷", span: 1, action: "divide", value: undefined },
    { label: "7", span: 1, action: "number", value: 7 },
    { label: "8", span: 1, action: "number", value: 8 },
    { label: "9", span: 1, action: "number", value: 9 },
    { label: "x", span: 1, action: "multiply", value: undefined },
    { label: "4", span: 1, action: "number", value: 4 },
    { label: "5", span: 1, action: "number", value: 5 },
    { label: "6", span: 1, action: "number", value: 6 },
    { label: "-", span: 1, action: "subtract", value: undefined },
    { label: "1", span: 1, action: "number", value: 1 },
    { label: "2", span: 1, action: "number", value: 2 },
    { label: "3", span: 1, action: "number", value: 3 },
    { label: "+", span: 1, action: "add", value: undefined },
    { label: "0", span: 2, action: "number", value: 0 },
    { label: ".", span: 1, action: "decimal", value: undefined },
    { label: "=", span: 1, action: "equals", value: undefined },
  ];

  function handleButtonAction(value: ButtonAction) {
    switch (value.action) {
      case "clear":
        setDisplay("0");
        break;
      case "equals":
        console.log("= operator");
        break;
      default:
        break;
    }
  }

  return (
    <div id="calculator">
      <input className="display" type="text" value={display} readOnly />
      <div id="calculator-buttons">
        {buttons.map((button) => (
          <button
            className={button.span === 2 ? "span2" : ""}
            key={button.label}
            onClick={() => handleButtonAction(button)}
          >
            {button.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Calculator;
