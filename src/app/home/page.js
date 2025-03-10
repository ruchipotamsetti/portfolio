import { Box, Button, IconButton } from "@mui/material";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';

const buttonStyle = [
    (theme) => ({
      color: '#fff',
    //   backgroundColor: "hsl(222.2 47.4% 11.2%)",
    backgroundColor:"#121212",
      '&:hover': {
        boxShadow: theme.shadows[3],
        backgroundColor: "#21293b",
      },
    }),
    (theme) =>
      theme.applyStyles('dark', {
        color: 'black',
        backgroundColor: "white",
        '&:hover': {
          backgroundColor: "#e6e8e8",
        },
      }),
]

const socialButtonStyle = [(theme) => ({color: "#121212",}), (theme) => theme.applyStyles('dark',{color:"white"})]
const Home = () => {

    return(
        <section id="home" style={{marginTop:"100px", textAlign:"center"}}>
            <h1 style={{paddingTop:"100px", fontSize:"3.5rem", marginBottom:"10px"}}>Ruchita Potamsetti</h1>
            <p>I am a Graduate Student at the University of Florida</p>
            <p>An aspiring Software Engineer!</p>
            <Button variant="contained" 
            sx={buttonStyle}
            href="https://drive.google.com/file/d/1-2hr9-6f-_RvumOsB5DNhbAD7KE4w2vo/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer" // Security best practice
            >Download CV</Button>
            <Box sx={{marginTop:"10px"}}>
                <IconButton sx={socialButtonStyle} href="https://github.com/ruchipotamsetti" target="_blank">
                    <GitHubIcon/>
                </IconButton>
                <IconButton sx={socialButtonStyle} href="https://www.linkedin.com/in/ruchita-potamsetti/" target="_blank">
                    <LinkedInIcon/>
                </IconButton>
                <IconButton sx={socialButtonStyle} href="mailto:potamsettiruchita@gmail.com" target="_blank">
                    <EmailIcon/>
                </IconButton>
            </Box>
        </section>
    );
}

export default Home; 