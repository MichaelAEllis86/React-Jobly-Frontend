import { createTheme } from "@mui/material/styles";

const joblyTheme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#1f2933",   // dark slate (headers, nav)
      contrastText: "#ffffff",
    },

    secondary: {
      main: "#2563eb",   // calm blue (buttons, links)
    },

    background: {
      default: "#f9fafb", // soft gray background
      paper: "#ffffff",
    },

    text: {
      primary: "#111827",
      secondary: "#4b5563",
    },

    error: {
      main: "#dc2626",
    },
  },

  typography: {
    fontFamily: `"Inter", "Roboto", "Helvetica", "Arial", sans-serif`,

    h1: { fontWeight: 600 },
    h2: { fontWeight: 600 },
    h3: { fontWeight: 600 },

    button: {
      textTransform: "none", // 👈 important: no ALL CAPS
      fontWeight: 500,
    },
  },

  shape: {
    borderRadius: 8,
  },

  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 8,
          paddingLeft: 16,
          paddingRight: 16,
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow:
            "0px 2px 8px rgba(0, 0, 0, 0.05)",
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        size: "small",
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#1f2933",
        },
      },
    },
  },
});

export default joblyTheme;
