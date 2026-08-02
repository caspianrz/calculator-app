import { useState, useEffect } from "react";
import lex from "./evaluation/lexer";
import parse from "./evaluation/parser";
import evaluate from "./evaluation/eval";

type ButtonAction = {
  label: string;
  span: number;
  action: string;
  value: number | undefined;
};

function Calculator() {
  const [display, setDisplay] = useState("0");
  const [error, setError] = useState(false);

  const buttons: ButtonAction[] = [
    { label: "C", span: 1, action: "clear", value: undefined },
    { label: "←", span: 1, action: "removelast", value: undefined },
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

  useEffect(() => {
    function handleButtonClick(value: string) {
      return buttons.find((button) => button.label === value);
    }

    function handleKeyboard(event: KeyboardEvent) {
      const key = event.key;
      let button: ButtonAction | undefined;
      if ("0123456789".includes(key)) {
        button = handleButtonClick(key);
        handleButtonAction(button!);
        return;
      }

      switch (key) {
        case "+":
          button = handleButtonClick("+");
          break;

        case "-":
          button = handleButtonClick("-");
          break;

        case "*":
          button = handleButtonClick("x");
          break;

        case "/":
          event.preventDefault();
          button = handleButtonClick("÷");
          break;

        case ".":
          button = handleButtonClick(".");
          break;

        case "Enter":
          button = handleButtonClick("=");
          break;

        case "Backspace":
          button = handleButtonClick("←");
          break;

        case "Escape":
          button = handleButtonClick("C");
          break;
        default:
          return;
      }

      if (button) handleButtonAction(button);
    }

    window.addEventListener("keydown", handleKeyboard);

    return () => {
      window.removeEventListener("keydown", handleKeyboard);
    };
  }, [display]);

  function handleButtonAction(value: ButtonAction) {
    if (error && value.action !== "clear") {
      return;
    }
    switch (value.action) {
      case "clear":
        setError(false);
        setDisplay("0");
        break;
      case "equals":
        evaluateDisplay();
        break;
      case "add":
        setDisplay((prevDisplay) => prevDisplay + "+");
        break;
      case "subtract":
        setDisplay((prevDisplay) => prevDisplay + "-");
        break;
      case "multiply":
        setDisplay((prevDisplay) => prevDisplay + "x");
        break;
      case "divide":
        setDisplay((prevDisplay) => prevDisplay + "÷");
        break;
      case "percentage":
        setDisplay((prevDisplay) => prevDisplay + "%");
        break;
      case "removelast":
        setDisplay((prevDisplay) => {
          if (prevDisplay.length === 1) {
            return "0";
          }
          return prevDisplay.slice(0, -1);
        });
        break;
      case "decimal":
        setDisplay((prevDisplay) => {
          if (!prevDisplay.includes(".")) {
            return prevDisplay + ".";
          }
          return prevDisplay;
        });
        break;
      case "number":
        setDisplay((prevDisplay) => {
          if (prevDisplay === "0") {
            return value.value!.toString();
          }
          return prevDisplay + value.value!.toString();
        });
      default:
        break;
    }
  }

  function evaluateDisplay() {
    // Tokenize the input string
    const tokensOrError = lex(display);
    if (tokensOrError instanceof Error) {
      setDisplay(tokensOrError.message);
      setError(true);
      return;
    }

    // Parse the tokens into an expression
    const expressionOrError = parse(tokensOrError);
    if (expressionOrError instanceof Error) {
      setDisplay(expressionOrError.message);
      setError(true);
      return;
    }

    // Evaluate the expression
    const result = evaluate(expressionOrError);
    if (result instanceof Error) {
      setDisplay(result.message || "Invalid result");
      setError(true);
      return;
    }

    // Show the result on the display, limiting to 10 characters
    setDisplay(result.toString().substring(0, 10));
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
