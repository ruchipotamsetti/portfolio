import { Box, Divider } from "@mui/material";
export default function Experience() {
    return(
        <section id="experience" sx={{marginTop:"20px"}}>
            <h1 style={{paddingTop:"50px", fontSize:"3.5rem", marginBottom:"5px"}}>Experience</h1>
            <Divider></Divider>
            <Box sx={{marginTop:"20px", maxWidth:"100rem"}}>
                <Box component={"h3"} sx={{marginBottom:"0px"}}>Software Engineer | Ness Digital Engineering Pvt.Ltd.</Box>
                <p style={{fontSize:"0.87rem", marginTop:"2px"}}>February 2023- August 2024</p>
                <ul style={{paddingLeft:"28px"}}>
                    <li>Worked in a scrum team to develop major components towards the migration of Pearson Test Prep, by learning
                    new frameworks- Material UI, and Next.js.</li>
                    <li>Modularized exam navigation and progress-tracking system, reducing codebase by 300 lines and enhancing code
                    reuse by 20%.</li>
                    <li>Conducted code reviews and resolved an average of 20 critical issues weekly, significantly improving product
                    performance and ensuring timely delivery of stable software releases.</li>
                    <li>Received 3 spot awards for demonstrating exceptional proficiency and collaboration with cross-functional
                    teams.</li>
                </ul>
                <Box component={"h3"} sx={{marginBottom:"0px", marginTop:"38px"}}>Web Development Intern | Kids Galaxy Pvt. Ltd.</Box>
                <p style={{fontSize:"0.87rem", marginTop:"2px"}}> November 2020- January 2021</p>
                <ul>
                    <li>Offered key insights into the conceptualization and design of the Learning Management System (LMS).</li>
                    <li>Defined distinct components and their corresponding functionalities within the LMS architecture.</li>
                    <li>Collaborated on integrating LMS front-end and back-end functionalities using the Django REST framework.</li>
                </ul>
            </Box>
        </section>
    );
}
