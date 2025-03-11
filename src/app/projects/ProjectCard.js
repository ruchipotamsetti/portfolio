'use client'
import { Card, CardActions, CardContent, CardMedia, IconButton, Typography } from "@mui/material";
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useTheme } from '@mui/material/styles';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function ProjectCard({project}){
    const theme = useTheme();
    const socialButtonStyle = {
        color: "#121212",
    };
    
    const darkSocialButtonStyle = {
        color: "white",
    };
    return(
        <Card sx={{borderRadius:"10px", border: theme.palette.mode === "dark" ? "0.1px solid rgb(83 83 83)" : "0.1px solid #e0e0e0"}}>
            <CardMedia sx={{ height: 250 }} image={project.image} title="todo"></CardMedia>
            <CardContent sx={{height:"110px"}}>
                <Typography variant="h6" component="div">{project.title}</Typography>
                <Typography variant="body2">{project?.description}</Typography>
                {/* <Typography variant="body2" sx={{marginTop:"5px"}}><span style={{fontWeight:"bold"}}>Tools: </span>{project?.tools}</Typography> */}
                <Stack direction="row" spacing={1} sx={{margin:"5px 0px"}}>
                {project.tools.map((tool, index) => (
                    <Chip label={tool} key={index}/>
                ))}
                </Stack>
            </CardContent>
            <CardActions sx={{marginTop:"5px"}}>
                {project?.github && 
                    <IconButton sx={theme.palette.mode === 'dark' ? darkSocialButtonStyle : socialButtonStyle} href={project?.github} target="_blank">
                        <GitHubIcon/>
                    </IconButton>
                }
                {project?.live && 
                    <IconButton sx={theme.palette.mode === 'dark' ? darkSocialButtonStyle : socialButtonStyle} href={project?.live} target="_blank">
                        <OpenInNewIcon/>
                    </IconButton>
                }
            </CardActions>
        </Card>
    );
}