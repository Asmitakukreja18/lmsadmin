// src/theme.js
import { createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#5C6AC4",       
    },
    secondary: {
      main: "#1E88E5",       
    },
    background: {
      default: "#F4F6FA",    
      paper: "#FFFFFF",     
    },
    text: {
      primary: "#2E3A59",    
      secondary: "#667085",  
    },
    divider: "#E0E3E8",
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
    h6: { fontWeight: 600 },
    body1: { fontSize: "1rem", color: "#2E3A59" },
    body2: { fontSize: "0.875rem", color: "#667085" },
    button: { textTransform: "none", fontWeight: 500 },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        },
      },
    },
  },
});

export default theme;
