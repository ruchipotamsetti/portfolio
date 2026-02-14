"use client";
import { useEffect } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./header/page";
import { ThemeProvider, createTheme } from "@mui/material";
import CssBaseline from '@mui/material/CssBaseline';
import Footer from "./footer/page";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

const theme = createTheme({
  colorSchemes: {
    dark: true,
  },
  typography: {
    fontFamily: "Space Grotesk, sans-serif",  // ✅ Apply font globally
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform:"none",
          "&:hover": {
            backgroundColor: "transparent", // No hover effect globally
          },
          padding:"5px 5px",
        },
      },
    },
  },
});

export default function RootLayout({ children }) {
  useEffect(() => {
    const root = document.documentElement;
    let rafId = null;

    const handlePointerMove = (event) => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }

      rafId = requestAnimationFrame(() => {
        const x = Math.round((event.clientX / window.innerWidth) * 100);
        const y = Math.round((event.clientY / window.innerHeight) * 100);
        root.style.setProperty("--pointer-x", `${x}%`);
        root.style.setProperty("--pointer-y", `${y}%`);
      });
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true"/>
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap" rel="stylesheet"/>
        <title>Portfolio | Ruchita Potamsetti</title>
        {/* <link rel='icon' href='/favicon.ico' /> */}
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body style={{fontFamily:"Space Grotesk, san-serif"}}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
            <Header></Header>
            {children}
            <Footer></Footer>
          </ThemeProvider>
      </body>
    </html>
  );
}
