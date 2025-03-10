import { Button, Card, CardActions, CardContent, CardMedia, Typography } from "@mui/material";

export default function ProjectCard(){
    return(
        <Card>
            <CardMedia sx={{ height: 140 }} image="vercel.jpg" title="todo"></CardMedia>
            <CardContent>
                <Typography variant="h5" component="div">Todo</Typography>
                <Typography variant="body2">
                    A Todo App created using React + Chakra + Golang. Using MongoDB as the database. 
                    Hosted using Railways.
                </Typography>
                <Typography>Tools: React, Chakra, AIR, Golang</Typography>
            </CardContent>
            <CardActions>
                <Button size="small">Github</Button>
                <Button size="small">Live</Button>
            </CardActions>
        </Card>
    );
}