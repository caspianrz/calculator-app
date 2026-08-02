import { Token, TokenKind } from "./token";
import { Expression, ExpressionKind } from "./ast";

export default function parse(tokens: Token[]): Expression | Error {
  let currentPos: number = 0;

    function term(tokens: Token[]): Expression | Error {
    // Implementation for parsing a term
    if (currentPos >= tokens.length) {
      return new Error("Unexpected end of input");
    }

    let left : Expression | Error = factor(tokens);
    if(left instanceof Error) {
        return left;
    }

    let operator: Token | undefined = tokens[currentPos];
    if(operator && (operator.kind === TokenKind.Add || operator.kind === TokenKind.Subtract)) {
      currentPos += 1; // Move past the operator
      let right: Expression | Error = term(tokens);
      if(right instanceof Error) {
        return right;
      }

      return {
        kind: ExpressionKind.Binary,
        left: left,
        operator: operator.kind,
        right: right
      };
    }
    return left;
  }

    function factor(tokens: Token[]): Expression | Error {
      // Implementation for parsing a factor
      if (currentPos >= tokens.length) {
        return new Error("Unexpected end of input");
      }

      let left: Expression | Error = primary(tokens);
      if(left instanceof Error) {
        return left;
      }

      let operator: Token | undefined = tokens[currentPos];
      if (
        operator &&
        (operator.kind === TokenKind.Multiply ||
          operator.kind === TokenKind.Divide ||
          operator.kind === TokenKind.Percent)
      ) {
        currentPos += 1; // Move past the operator
        let right: Expression | Error = factor(tokens);
        if(right instanceof Error) {
            return right;
        }

        return {
          kind: ExpressionKind.Binary,
          left: left,
          operator: operator.kind,
          right: right,
        };
      }
      return left;
    }

      function primary(tokens: Token[]): Expression | Error {
        if (currentPos >= tokens.length) {
          return new Error("Unexpected end of input");
        }

        const token = tokens[currentPos];
        if (token.kind === TokenKind.Number) {
          currentPos++;
          return {
            kind: ExpressionKind.Primary,
            value: token.value!,
          };
        }
        return new Error("Expected number");
      }

  return term(tokens);
}
