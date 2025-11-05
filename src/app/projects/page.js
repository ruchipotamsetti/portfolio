import { Box, Divider} from "@mui/material";
import Grid from '@mui/material/Grid2';
import ProjectCard from "./ProjectCard";

export default function Projects() {
    const projects = [
    {
        title: "MediConnect",
        description: "An AI triage platform with Eva, a conversational agent that mimics real nurse assessments using voice input and Gemini API. Features a Smart Queue for real-time doctor-patient matching.",
        tools: ["React", "Gemini API", "Speech Recognition"],
        image: "/mediconnect.jpg",
        github: "https://github.com/ruchipotamsetti/MediConnect",
        // live: "" // Add live URL if available
    },
    {
        title: "Expensio",
        description: "A web-based expense tracker that allows users to add, update, and delete expenses with automatic total calculation. Uses Entity Framework Core with in-memory database for lightweight data storage.",
        tools: ["ASP.NET MVC", "C#", "Entity Framework Core", "Bootstrap"],
        image: "/expensio.png",
        github: "https://github.com/ruchipotamsetti/Expensio",
        // live: "" // Add live URL if available
    },
    {
        title: "Todo App",
        description: "A Todo App created using React + Chakra + Golang. Using MongoDB as the database. Hosted using Railways.",
        tools: ["React", "Chakra", "Golang", "MongoDB", "Tanstack Query"],
        image: "/todo2.png",
        github: "https://github.com/ruchipotamsetti/Todo",
        // live: "https://todo-production-7a52.up.railway.app"
    },
    {
        title: "Portfolio",
        description: "A single page application that shows my skills and projects.",
        tools: ["Next.js", "Material UI", "Vercel"],
        image: "/portfolio.png",
        github: "https://github.com/ruchipotamsetti/portfolio",
        live: "https://ruchitapotamsetti.vercel.app/"
    },
    {
        title: "Multi-Tool Research Agent",
        description: "An intelligent agent that processes uploaded research papers to extract content, classify domain, summarize findings, retrieve related works, and suggest novel research directions.",
        tools: ["Python", "Spacy", "Groq", "PyMuPDF", "Streamlit"],
        image: "/multi-tool-ra.png",
        github: "https://github.com/ruchipotamsetti/multi-tool-ra",
        live: "https://multi-tool-ra.streamlit.app/"
    },
    ];

    return(
        <section id="projects">
            <h1 style={{paddingTop:"50px", fontSize:"3.5rem", marginBottom:"5px"}}>Projects</h1>
            <Divider></Divider>
            <Box sx={{marginTop:"30px"}}>
                <Grid container rowSpacing={2} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
                    {projects.map((project, index) => (
                        <Grid size={{ xs: 12, md: 6 }} key={index}>
                            <ProjectCard project={project}/>
                        </Grid>
                    ))}
                </Grid>
            </Box>
            
        </section>
    );
}