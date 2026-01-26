'use client'
import { Box, Button, IconButton } from "@mui/material";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import { useTheme } from '@mui/material/styles';
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';
import { useState } from "react";

const Home = () => {
  const theme = useTheme();

  const buttonStyle = {
    color: '#fff',
    backgroundColor: "#121212",
    '&:hover': {
      boxShadow: theme.shadows[3],
      backgroundColor: "#21293b",
    },
  };

  const darkButtonStyle = {
    color: 'black',
    backgroundColor: "white",
    '&:hover': {
      backgroundColor: "#e6e8e8",
    },
  };

  const socialButtonStyle = {
    color: "#121212",
  };

  const darkSocialButtonStyle = {
    color: "white",
  };

  const [numPages, setNumPages] = useState(null);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  return (
    <section id="home" style={{ marginTop: "100px", textAlign: "center", padding: "0 20px" }}>
      <img 
        src="/portfolio_pic.jpg" 
        alt="Ruchita Potamsetti" 
        style={{ 
          width: "250px", 
          height: "250px",
          maxWidth: "80vw",
          maxHeight: "80vw",
          borderRadius: "50%", 
          objectFit: "cover",
          marginTop: "50px",
          display: "block",
          marginLeft: "auto",
          marginRight: "auto"
        }} 
      />
      <h1 style={{ fontSize: "clamp(2rem, 8vw, 3.5rem)", marginBottom: "10px", marginTop: "10px"}}>Ruchita Potamsetti</h1>
      <p style={{fontWeight:"bold"}}>"Building intelligent systems that make technology more human"</p>
      <p>Graduate Student at the University of Florida</p>
      <Button variant="contained"
        sx={theme.palette.mode === 'dark' ? darkButtonStyle : buttonStyle}
        href="Ruchita_Potamsetti_Resume.pdf"
        download="Ruchita_Potamsetti_Resume.pdf"
      >Download CV</Button>
      <Box sx={{ marginTop: "10px" }}>
        <IconButton sx={theme.palette.mode === 'dark' ? darkSocialButtonStyle : socialButtonStyle} href="https://github.com/ruchipotamsetti" target="_blank">
          <GitHubIcon />
        </IconButton>
        <IconButton sx={theme.palette.mode === 'dark' ? darkSocialButtonStyle : socialButtonStyle} href="https://www.linkedin.com/in/ruchita-potamsetti/" target="_blank">
          <LinkedInIcon />
        </IconButton>
        <IconButton sx={theme.palette.mode === 'dark' ? darkSocialButtonStyle : socialButtonStyle} href="mailto:ruchita.potamsetti@outlook.com" target="_blank">
          <EmailIcon />
        </IconButton>
      </Box>
    </section>
  );
};

export default Home;
