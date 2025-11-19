"use client";

import { createTheme, ThemeProvider } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#9333EA",
    },
    secondary: {
      main: "#081422",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: "funnelDisplay",
          textTransform: "none",
          borderRadius: "12px",
          //   "&:hover": {
          //     backgroundColor: "rgba(8, 20, 34, 0.8)", // hover effect
          //   },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          fontFamily: "Metropolis, sans-serif",
          borderRadius: "12px",
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#9333EA",
          },
        },
      },
    },
  },
});

export function ThemeRegistry({ children }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
