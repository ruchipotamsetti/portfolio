"use client";
import Image from "next/image";
import styles from "./page.module.css";
import HomePage from "./home/page";
import Experience from "./experience/page";
import { Box } from "@mui/material";
import Projects from "./projects/page";
import Skills from "./skills/page";
import Contact from "./contact/page";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

export default function Home() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isXs = useMediaQuery(theme.breakpoints.down('xs'));
  const isSm = useMediaQuery(theme.breakpoints.down('sm'));
  const isMd = useMediaQuery(theme.breakpoints.down('md'));
  const isLg = useMediaQuery(theme.breakpoints.down('lg'));

  const margin = isXs ? "0px 20px" : 
                 isSm ? "0px 40px" : 
                 isMd ? "0px 100px" : 
                 isLg ? "0px 150px" : 
                 "0px 200px";
  return (
    <main style={{margin}}>
      <HomePage></HomePage>
      <Experience></Experience>
      <Projects></Projects>
      <Skills></Skills>
      {/* <Contact></Contact> */}
    </main>
  );
}
