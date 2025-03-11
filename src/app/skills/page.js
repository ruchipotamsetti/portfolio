import { Box, Divider, Typography } from "@mui/material";
import "./skills.css";
import Grid from '@mui/material/Grid2';
import MasonryImageList from "./MasonaryImageList";

export default function Skills() {
    const frontend = [
        {
            img:"html.png",
            title:"HTML"
        },
        {
            img:"css.png",
            title:"CSS"
        },
        {
            img:"mui.png",
            title:"Material UI"
        },
        {
            img:"typescript2.png",
            title:"Typescript"
        },
        {
            img:"nextjs2.jpg",
            title:"Next.js"
        },
        {
            img:"react.png",
            title:"React"
        },
    ];

    const backend = [
        {
            img:"cpp.png",
            title:"C++"
        },
        {
          img:"python.png",
          title:"Python"
        },
        {
            img:"java.png",
            title:"Java"
        },
        
        {
            img:"postgres.png",
            title:"PostgreSQL"
        },
        {
            img:"mongodb.png",
            title:"MongoDB"
        },
    ];

    const cloud = [
      {
          img:"git.png",
          title:"Git++"
      },
  ];

  const tools = [
    {
        img:"vscode.jpeg",
        title:"VS Code"
    },
    {
      img:"vercel3.png",
      title:"Vercel"
    },
    {
      img:"vite.png",
      title:"Vite"
    },
  ];

    return(
        <section id='skills' >
            <h1 style={{paddingTop:"50px", fontSize:"3.5rem", marginBottom:"5px"}}>Skills</h1>
            <Divider></Divider>
            <Box sx={{marginTop:"15px"}}>
                <Box sx={{marginTop:"15px"}}>
                    <Typography variant="h5">Frontend Development</Typography>
                    <MasonryImageList itemData={frontend}/>
                </Box>
                <Box sx={{marginTop:"15px"}}>
                    <Typography variant="h5">Backend Development</Typography>
                    <MasonryImageList itemData={backend}/>
                </Box>
                <Box sx={{marginTop:"15px"}}>
                    <Typography variant="h5">Cloud and DevOps</Typography>
                    <MasonryImageList itemData={cloud}/>
                </Box>
                <Box sx={{marginTop:"15px"}}>
                    <Typography variant="h5">Tools and Technologies</Typography>
                    <MasonryImageList itemData={tools}/>
                </Box>
            </Box>
        </section>
    );
}