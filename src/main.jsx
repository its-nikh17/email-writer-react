import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import "./index.css";
import App from "./App";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#7C5CFC",
    },
    secondary: {
      main: "#38BDF8",
    },
    background: {
      default: "#09090B",
      paper: "rgba(17,24,39,0.75)",
    },
    text: {
      primary: "#F8FAFC",
      secondary: "#94A3B8",
    },
  },

  typography: {
    fontFamily: "'Inter', 'Poppins', 'Segoe UI', 'Roboto', sans-serif",

    h3: {
      fontWeight: 800,
      letterSpacing: "-0.03em",
    },

    h4: {
      fontWeight: 700,
    },

    h5: {
      fontWeight: 700,
    },

    h6: {
      fontWeight: 600,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
      fontSize: "1rem",
    },
  },

  shape: {
    borderRadius: 18,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          padding: "12px 20px",
          fontWeight: 700,
          boxShadow: "none",
          transition: "0.3s",

          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 12px 30px rgba(124,92,252,.35)",
          },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 22,
          backdropFilter: "blur(16px)",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 14,

          "& fieldset": {
            borderColor: "#334155",
          },

          "&:hover fieldset": {
            borderColor: "#7C5CFC",
          },

          "&.Mui-focused fieldset": {
            borderColor: "#7C5CFC",
            borderWidth: "2px",
          },
        },
      },
    },

    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 14,
        },
      },
    },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
);
