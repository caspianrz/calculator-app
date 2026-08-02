import { TokenKind } from "./token";
import { Expression, ExpressionKind } from "./ast";

export default function evaluate(expr: Expression): number | Error {
  if (!expr) {
    return new Error("Invalid expression");
  }

  switch (expr.kind) {
    case ExpressionKind.Primary:
      return expr.value;
    case ExpressionKind.Binary:
      const leftValue = evaluate(expr.left);
      if(leftValue instanceof Error) {
        return leftValue;
      }
      const rightValue = evaluate(expr.right);
      if(rightValue instanceof Error) {
        return rightValue;
      }
      switch (expr.operator) {
        case TokenKind.Add:
          return leftValue + rightValue;
        case TokenKind.Subtract:
          return leftValue - rightValue;
        case TokenKind.Multiply:
          return leftValue * rightValue;
        case TokenKind.Divide:
          if (rightValue === 0) {
            return new Error("Division by zero");
          }
          return leftValue / rightValue;
        case TokenKind.Percent:
          return leftValue * (rightValue / 100);
        default:
          return new Error("Unknown operator");
      }
    default:
      return new Error("Unknown expression kind");
  }
}
