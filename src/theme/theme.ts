import { createTheme, MantineColorsTuple } from '@mantine/core';

const accent: MantineColorsTuple = [
  '#EEF4F9',
  '#D3E3EF',
  '#AEC9DF',
  '#87AFCE',
  '#6699BE',
  '#4C89B4',
  '#3E7CB1',
  '#316A99',
  '#295A82',
  '#1E4463',
];

export const theme = createTheme({
  primaryColor: 'accent',
  primaryShade: 6,
  colors: {
    accent,
  },
  fontFamily: '"Instrument Sans", -apple-system, BlinkMacSystemFont, sans-serif',
  fontFamilyMonospace: '"Geist Mono", "SFMono-Regular", Consolas, monospace',
  headings: {
    fontFamily: '"Geist Mono", "SFMono-Regular", Consolas, monospace',
    fontWeight: '500',
  },
  radius: {
    xs: '0',
    sm: '0',
    md: '0',
    lg: '0',
    xl: '10px',
  },
  defaultRadius: 'sm',
  other: {
    ink: '#10131a',
    surface: '#181c26',
    surfaceRaised: '#222836',
    line: '#343b4a',
    lineStrong: '#5b6478',
    text: '#e8eaf0',
    textDim: '#a0a8b8',
  },
  components: {
    Button: {
      classNames: {
        root: 'site-button',
      },
    },
    Card: {
      defaultProps: {
        radius: 'md',
        padding: 'xl',
      },
    },
    // Icons sit beside the first line of an item, not the middle of a wrapped one.
    List: {
      styles: {
        itemWrapper: { alignItems: 'flex-start' },
        itemIcon: { display: 'flex', marginTop: 2 },
      },
    },
    Badge: {
      defaultProps: {
        radius: 'xs',
      },
    },
  },
});
