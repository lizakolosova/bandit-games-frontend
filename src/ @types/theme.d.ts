import "@mui/material/styles";

declare module "@mui/material/styles" {
    interface Palette {
        gradient: {
            navbar: string;
        };
    }

    interface PaletteOptions {
        gradient?: {
            navbar?: string;
        };
    }
}
