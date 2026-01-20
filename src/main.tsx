// src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import "./index.css";
import App from "./App";

const theme = createTheme({
	palette: {
		primary: {
			main: "#3B82F6",
			light: "#60A5FA",
			dark: "#2563EB",
		},
		secondary: {
			main: "#10B981",
			light: "#34D399",
			dark: "#059669",
		},
		background: {
			default: "linear-gradient(135deg, #F0F9FF 0%, #ECFDF5 100%)",
			paper: "rgba(255, 255, 255, 0.95)",
		},
	},
});

const rootElement = document.getElementById("root");
if (!rootElement) {
	throw new Error("Failed to find the root element");
}

createRoot(rootElement).render(
	<StrictMode>
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<App />
		</ThemeProvider>
	</StrictMode>
);
