import type { ThemeColors } from './calculate-metadata/theme';

export type SlideContent = {
  content: string;
  frontmatter: { [key: string]: any };
  title?: string;
};

export type SlideWithTiming = SlideContent & {
  durationInFrames: number;
  transitionDurationInFrames?: number;
};

export type WidthProp = { type: 'auto' } | { type: 'fixed'; value: number };

// Full props type the Composition will use and calculateMetadata will enrich.
export type MyVideoProps = {
  // User inputs (from schema / defaultProps)
  theme: string;
  markdown: string;
  width?: WidthProp;

  // Derived by calculateMetadata
  slides?: SlideWithTiming[];
  themeColors?: ThemeColors;
  codeWidth?: number | null;
};
