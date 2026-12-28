export interface Token {
  type:
    | 'LeftParenthesis'
    | 'RightParenthesis'
    | 'Whitespace'
    | 'LineComment'
    | 'Keyword'
    | 'Parameter'
    | 'CollapsedColumns'
    | 'GenericToken';
  content?: string | Token | Token[];
}
