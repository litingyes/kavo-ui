export const TOKEN_LAYERS = ['primitive', 'semantic', 'component'] as const;

export type TokenLayer = (typeof TOKEN_LAYERS)[number];

export interface TokenSources {
  primitive: Record<string, unknown>;
  semantic: Record<string, unknown>;
  dark: Record<string, unknown>;
  component: Record<string, unknown>;
  version?: string;
}

export interface TokenDefinition {
  type: string;
  cssVar: string;
  value: string;
  darkValue?: string;
  layer: TokenLayer;
  description?: string;
  /** Direct alias target in the light theme. */
  reference?: string;
  /** Direct alias target in the dark theme. */
  darkReference?: string;
  /** Tailwind `@theme` variables this token exposes. */
  tailwind?: string[];
}

export type TokenRecord = Record<string, TokenDefinition>;

export interface TokenArtifacts {
  tokenCount: number;
  tokensCss: string;
  lightCss: string;
  darkCss: string;
  tailwindCss: string;
  tokensJson: string;
  indexJs: string;
  indexDts: string;
  records: TokenRecord;
}
