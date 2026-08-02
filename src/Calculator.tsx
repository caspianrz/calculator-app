import { useState, useEffect } from "react";

type ButtonAction = {
  label: string;
  span: number;
  action: string;
  value: number | undefined;
};

enum TokenKind {
  Number,
  Add,
  Subtract,
  Multiply,
  Divide,
  Percent,
}

type Token = {
  kind: TokenKind;
  value: number | undefined;
};

enum ExpressionKind {
  Primary,
  Binary
};

type PrimaryExpression = {
  kind: ExpressionKind.Primary;
  value: number;
};

type BinaryExpression = {
  kind: ExpressionKind.Binary;
  left: Expression;
  operator: TokenKind;
  right: Expression;
};

type Expression = PrimaryExpression | BinaryExpression | undefined;

function Calculator() {
  const [display, setDisplay] = useState("0");
  const [error, setError] = useState(false);
  
  let currentPos = 0;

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

  function lex(input: string): Token[] {
    let tokens: Token[] = [];
    for (let i = 0; i < input.length; i++) {
      const char = input[i];
      switch (char) {
        case "+":
          tokens.push({ kind: TokenKind.Add, value: undefined });
          break;
        case "-":
          tokens.push({ kind: TokenKind.Subtract, value: undefined });
          break;
        case "x":
          tokens.push({ kind: TokenKind.Multiply, value: undefined });
          break;
        case "÷":
          tokens.push({ kind: TokenKind.Divide, value: undefined });
          break;
        case "%":
          tokens.push({ kind: TokenKind.Percent, value: undefined });
          break;
        default:
          if (/[0-9]/.test(char)) {
            let numStr = char;
            while (i + 1 < input.length && /[0-9]/.test(input[i + 1])) {
              numStr += input[i + 1];
              i++;
            }
            if (i + 1 < input.length && input[i + 1] === ".") {
              numStr += ".";
              i++;

              while (i + 1 < input.length && /[0-9]/.test(input[i + 1])) {
                numStr += input[i + 1];
                i++;
              }
            }
            tokens.push({ kind: TokenKind.Number, value: parseFloat(numStr) });
          } else {
            if(char !== " " && char !== "\t" && char !== "\n") {
              setDisplay("Invalid character");
              setError(true);
              return [];
            }
          }
      }
    }
    return tokens;
  }

  function term(tokens: Token[]): Expression {
    // Implementation for parsing a term
    if (currentPos >= tokens.length) {
      setDisplay("Unexpected end of input");
      setError(true);
      return undefined;
    }

    let left : Expression = factor(tokens);
    let operator: Token | undefined = tokens[currentPos];
    console.log("Term Operator:", operator);
    if(operator && (operator.kind === TokenKind.Add || operator.kind === TokenKind.Subtract)) {
      currentPos += 1; // Move past the operator
      let right: Expression = term(tokens);
      return {
        kind: ExpressionKind.Binary,
        left: left,
        operator: operator.kind,
        right: right
      };
    }
    return left;
  }

  function factor(tokens: Token[]): Expression {
    // Implementation for parsing a factor
    if (currentPos >= tokens.length) {
      setDisplay("Unexpected end of input");
      setError(true);
      return undefined;
    }

    let left : Expression = primary(tokens);
    let operator: Token | undefined = tokens[currentPos];
    console.log("Factor Operator:", operator);
    if(operator && (operator.kind === TokenKind.Multiply || operator.kind === TokenKind.Divide || operator.kind === TokenKind.Percent)) {
      currentPos += 1; // Move past the operator
      let right: Expression = factor(tokens);
      return {
        kind: ExpressionKind.Binary,
        left: left,
        operator: operator.kind,
        right: right
      };
    }
    return left;
  }

  function primary(tokens: Token[]): Expression {
    if (currentPos >= tokens.length) {
      setDisplay("Unexpected end of input");
      setError(true);
      return undefined;
    }

    const token = tokens[currentPos];
    if (token.kind === TokenKind.Number) {
      currentPos++;
      return {
        kind: ExpressionKind.Primary,
        value: token.value!
      };
    }
    setDisplay("Expected number");
    setError(true);
    return undefined;
  }

  function parse(tokens: Token[]) : Expression {
    return term(tokens);
  }

  function evaluateExpression(expr: Expression): number {
    if (!expr) {
      setDisplay("Invalid expression");
      setError(true);
      return NaN;
    }

    switch (expr.kind) {
      case ExpressionKind.Primary:
        return expr.value;
      case ExpressionKind.Binary:
        const leftValue = evaluateExpression(expr.left);
        const rightValue = evaluateExpression(expr.right);
        switch (expr.operator) {
          case TokenKind.Add:
            return leftValue + rightValue;
          case TokenKind.Subtract:
            return leftValue - rightValue;
          case TokenKind.Multiply:
            return leftValue * rightValue;
          case TokenKind.Divide:
            if (rightValue === 0) {
              setDisplay("Division by zero");
              setError(true);
              return NaN;
            }
            return leftValue / rightValue;
          case TokenKind.Percent:
            console.log(leftValue, rightValue);
            return leftValue * (rightValue / 100);
          default:
            setDisplay("Unknown operator");
            setError(true);
            return NaN;
        }
      default:
        setDisplay("Unknown expression kind");
        setError(true);
        return NaN;
    }
  }

  function evaluateDisplay() {
    currentPos = 0;
    const result = evaluateExpression(parse(lex(display)));
    if(error || isNaN(result)) {
      return;
    }
    setDisplay(result.toString().substring(0, 10)); // Limit display to 10 characters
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
