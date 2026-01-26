import { Box, Divider } from "@mui/material";
export default function Experience() {
    return(
        <section id="experience" sx={{marginTop:"20px"}}>
            <h1 style={{paddingTop:"50px", fontSize:"3.5rem", marginBottom:"5px"}}>Experience</h1>
            <Divider></Divider>
            <Box sx={{marginTop:"20px", maxWidth:"100rem"}}>
                <Box component={"h3"} sx={{marginBottom:"0px"}}>Software Development Intern |  SunLab, University of Florida College of Medicine</Box>
                <p style={{fontSize:"0.87rem", marginTop:"2px"}}>January 2026 - Present</p>
                <ul style={{paddingLeft:"28px"}}>
                    <li>Designed and implemented an interactive ROI (Region of Interest) selection module in the SAMI pipeline using Dash, enabling researchers to focus downstream analysis (pathways, biomarkers) on targeted spatial regions instead of full datasets.</li>
                    <li>Improved exploratory analysis efficiency by introducing lasso-based spatial selection with dual visualization modes: Cluster View and Molecule Heatmap View, allowing users to isolate specific clusters or molecular intensity patterns with minimal manual effort.</li>
                </ul>
                <Box component={"h3"} sx={{marginBottom:"0px"}}>Software Developer - Student Assistant |  SunLab, University of Florida College of Medicine</Box>
                <p style={{fontSize:"0.87rem", marginTop:"2px"}}>July 2025 - December 2025</p>
                <ul style={{paddingLeft:"28px"}}>
                    <li><Box sx={{fontWeight:700, display:"inline"}}>SAMI Project:</Box> Prototyped a multi-agent LLM pipeline (Planner–Executor–Evaluator architecture) using GPT-4o and LangChain to autonomously generate, execute, and refine code for multi-step biological data analysis (normalization, clustering, integration, visualization).</li>
                    <li><Box sx={{fontWeight:700, display:"inline"}}>Automated MFA Project:</Box> Validated and adapted an external 13C metabolic flux analysis (MFA) algorithm to UF datasets, running large-scale computations on HiPerGator using SLURM scripts; optimized workflows for sensitivity analysis and experimental data visualization.</li>
                    <li>Gained hands-on experience in agentic AI architectures, large-scale biological data processing, and high-performance computing (HPC) for biomedical applications.</li>
                </ul>
                <Box component={"h3"} sx={{marginBottom:"0px"}}>Software Engineer | Ness Digital Engineering Pvt.Ltd.</Box>
                <p style={{fontSize:"0.87rem", marginTop:"2px"}}>February 2023 - August 2024</p>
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
                <p style={{fontSize:"0.87rem", marginTop:"2px"}}> November 2020 - January 2021</p>
                <ul>
                    <li>Offered key insights into the conceptualization and design of the Learning Management System (LMS).</li>
                    <li>Defined distinct components and their corresponding functionalities within the LMS architecture.</li>
                    <li>Collaborated on integrating LMS front-end and back-end functionalities using the Django REST framework.</li>
                </ul>
            </Box>
        </section>
    );
}
