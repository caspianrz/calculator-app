import { TokenKind } from "./token";

export enum ExpressionKind {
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

export type Expression = PrimaryExpression | BinaryExpression | undefined;