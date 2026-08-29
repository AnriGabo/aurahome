import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary:   { main: '#B0613C' },
    secondary: { main: '#4F5E3F' },
    background: { default: '#F4EFE7', paper: '#ECE5D9' },
    text:       { primary: '#2A2520', secondary: '#6F6357' },
  },
  typography: {
    // Mirrors --f-sans in globals.css — Manrope carries Cyrillic (DM Sans has
    // none), Noto Sans Georgian carries Georgian.
    fontFamily: "'DM Sans', 'Manrope', 'Noto Sans Georgian', system-ui, -apple-system, sans-serif",
    allVariants: {
      fontFamily: "'DM Sans', 'Manrope', 'Noto Sans Georgian', system-ui, -apple-system, sans-serif",
    },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true, disableRipple: true },
      styleOverrides: {
        root: {
          textTransform: 'uppercase',
          fontWeight: 500,
          letterSpacing: '0.08em',
          fontSize: '0.82rem',
          minHeight: 44,
          borderRadius: 8,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: '#F4EFE7',
          borderRadius: 14,
          maxWidth: 520,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#F4EFE7',
          borderRadius: 8,
          fontSize: '0.9rem',
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#B0613C',
            borderWidth: 1,
            boxShadow: '0 0 0 3px rgba(138,115,85,0.12)',
          },
        },
        notchedOutline: { borderColor: '#D8CFC2' },
      },
    },
    MuiCssBaseline: { styleOverrides: '' },
  },
});

export default theme;
