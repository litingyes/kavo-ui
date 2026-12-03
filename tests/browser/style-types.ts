/** Computed-style checks used by the visual delivery contract. */

export type StyleProperty =
  | 'background-color'
  | 'block-size'
  | 'border-radius'
  | 'color'
  | 'font-family'
  | 'font-size'
  | 'font-weight'
  | 'height'
  | 'width';

export interface StyleCheck {
  selector: string;
  property: StyleProperty;
  /** Token name resolved with a probe element, e.g. "--kavo-control-height-md". */
  token?: string;
  /** Literal expected value. */
  value?: string;
}

export interface StyleCase {
  component: string;
  id: string;
  root: string;
  checks?: StyleCheck[];
}

export interface NativeInputCase {
  id: string;
  input: string;
}

export interface FocusRingCase {
  id: string;
  /** Selector of the element that receives keyboard focus. */
  target: string;
  /** Selector of the element that paints the ring. */
  ring: string;
  /** WebKit needs Option+Tab for buttons and composite widgets. */
  buttonLike: boolean;
}

export interface ThemeSurfaceCase {
  id: string;
  selector: string;
}
