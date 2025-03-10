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

export default function Home() {

  return (
    <main style={{margin: "0px 200px"}}>
      <HomePage></HomePage>
      <Experience></Experience>
      <Projects></Projects>
      <Skills></Skills>
      {/* <Contact></Contact> */}
    </main>
  );
}
