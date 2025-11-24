import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "dark",

        primary: {
            main: "#6a1b9a",
            light: "#7b1fa2",
            dark: "#4a148c",
        },

        secondary: {
            main: "#ffd700",
        },

        background: {
            default: "#1a1a1a",
            paper: "#212121",
        },

        text: {
            primary: "#ffffff",
            secondary: "rgba(255, 255, 255, 0.7)",
        },

        gradient: {
            navbar: "linear-gradient(90deg, #6a1b9a 0%, #7b1fa2 50%, #4a148c 100%)",
        },
    },

    typography: {
        fontFamily: "'Poppins', sans-serif",

        h5: {
            fontWeight: 700,
        },

        body1: {
            fontSize: "1rem",
            lineHeight: 1.6,
        },
    },

    shape: {
        borderRadius: 3,
    },

    shadows: [
        "none",
        "0px 2px 8px rgba(0,0,0,0.2)",
        "0px 4px 12px rgba(0,0,0,0.25)",
        "0px 6px 16px rgba(0,0,0,0.3)",

        // 21 more entries:
        "none", "none", "none", "none", "none",
        "none", "none", "none", "none", "none",
        "none", "none", "none", "none", "none",
        "none", "none", "none", "none", "none",
        "none"
    ],

    components: {
        MuiCard: {
            styleOverrides: {
                root: {
                    transition: "all 0.3s ease",
                    borderRadius: 6,
                    "&:hover": {
                        boxShadow: "0px 8px 18px rgba(0,0,0,0.4)",
                        transform: "translateY(-4px)",
                    },
                },
            },
        },

        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: "none",
                    borderRadius: 25,
                    fontWeight: 600,
                },
            },
        },
    },
});

export default theme;
