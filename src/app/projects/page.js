import { Box, Divider} from "@mui/material";
import Grid from '@mui/material/Grid2';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import ProjectCard from "./ProjectCard";

const Projects = () => {
    const projects = ["Project1", "Project2", "Project3",
        "Project4", "Project5", "Project6"
    ]

    const Item = styled(Paper)(({ theme }) => ({
        backgroundColor: '#fff',
        ...theme.typography.body2,
        padding: theme.spacing(1),
        textAlign: 'center',
        color: theme.palette.text.secondary,
        ...theme.applyStyles('dark', {
          backgroundColor: '#1A2027',
        }),
      }));

    return(
        <section id="projects">
            <h1 style={{paddingTop:"50px", fontSize:"3.5rem", marginBottom:"5px"}}>Projects</h1>
            <Divider></Divider>
            <Box sx={{marginTop:"30px"}}>
                <Grid container rowSpacing={2} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
                    <Grid size={6}>
                      {/* <Item>1</Item> */}
                      <ProjectCard/>
                    </Grid>
                    <Grid size={6}>
                      {/* <Item>2</Item> */}
                      <ProjectCard/>
                    </Grid>
                    <Grid size={6}>
                      {/* <Item>3</Item> */}
                      <ProjectCard/>
                    </Grid>
                    <Grid size={6}>
                      {/* <Item>4</Item> */}
                      <ProjectCard/>
                    </Grid>
                </Grid>
            </Box>
            
        </section>
    );
}

export default Projects;