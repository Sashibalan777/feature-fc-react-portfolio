import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0B1B33",
      paper: "#0F2542",
    },
    primary: {
      main: "#F97316", // orange
    },
    text: {
      primary: "#E5EAF2",
      secondary: "#94A3B8",
    },
    divider: "rgba(255,255,255,0.1)",
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 600 },
    h2: { fontWeight: 600 },
  },
  shape: {
    borderRadius: 8,
  },
});

export default theme;
