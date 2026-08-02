export enum TokenKind {
  Number,
  Add,
  Subtract,
  Multiply,
  Divide,
  Percent,
};

export type Token = {
  kind: TokenKind;
  value: number | undefined;
};