import { TokenKind, Token } from "./token";

export default function lex(input: string): Token[] | Error {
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
          if (char !== " " && char !== "\t" && char !== "\n") {
            return new Error(`Unexpected character: ${char}`);
          }
        }
    }
  }
  return tokens;
}
