import { createTheme } from '@mui/material';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#00639b', // M3 Deep Blue
      light: '#d3e4ff', // M3 Surface Blue
      dark: '#001d32',
    },
    secondary: {
      main: '#5d5f5f', // M3 Grey/Neutral
      light: '#e2e2e2',
    },
    background: {
      default: '#f8f9ff', // Very light blue tint
      paper: '#ffffff',
    },
    text: {
      primary: '#1a1c1e',
      secondary: '#43474e',
    },
  },
  shape: {
    borderRadius: 24, // Android 16 style: very round corners
  },
  typography: {
    fontFamily: '"Google Sans", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
      letterSpacing: '-0.5px',
    },
    h6: {
      fontWeight: 500,
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '50px', // Pill shape buttons
          textTransform: 'none', // No ALL CAPS
          fontWeight: 600,
          padding: '10px 24px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: 'none', // Flat style
          backgroundColor: '#f0f4fa', // Surface Container Low
          border: 'none',
        },
      },
    },
    MuiPaper: {
        styleOverrides: {
            root: {
                backgroundImage: 'none', // Remove default gradients
            }
        }
    }
  },
});