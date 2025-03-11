"use client"
import { Button, useColorScheme } from "@mui/material";
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const header = () => {

    const {mode, setMode} = useColorScheme();
    const [currentMode, setCurrentMode] = useState();
    const [anchorEl, setAnchorEl] = useState(null);
    const [menuAnchor, setMenuAnchor] = useState(null);
    const [modeAnchor, setModeAnchor] = useState(null);
    const open = Boolean(anchorEl);
    const openMenu = Boolean(menuAnchor);
    const openMode = Boolean(modeAnchor);
    const [systemMode, setSystemMode] = useState();
    const navigate = useRouter();


    useEffect(()=>{
        const systemDarkMode = window.matchMedia("(prefers-color-scheme: dark)");
        setSystemMode(systemDarkMode.matches ? "dark" : "light");
    },[])

    useEffect(() => {
        if (mode === "system") {
          setCurrentMode(systemMode);
        } else {
          setCurrentMode(mode);
        }
      }, [mode, systemMode]);      

    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
      setAnchorEl(null);
    };

    const handleMode = (selectedMode) => {
        setMode(selectedMode);
        if(selectedMode == "system"){
            setCurrentMode(systemMode);
        }
        else{
            setCurrentMode(selectedMode);
        }
    }

    const handleMenuClick = (event) => {
        setMenuAnchor(event.currentTarget);
    }

    const handleMenu = () => {
        handleMenuClose();
    }

    const handleMenuClose = () => {
        setMenuAnchor(null);
    }

    const handleModeClick = (event) => {
        setModeAnchor(event.currentTarget);
    }

    const handleModeClose = () => {
        setModeAnchor(null);
    }

    const handleScroll = (id) => {
        // navigate.push(`#${id}`, undefined, { shallow: true });
        // const element = document.getElementById(id);
        // if (element) {
        //   element.scrollIntoView({ behavior: "smooth", block:"start"});
        // }
        navigate.replace(`#${id}`);
        setTimeout(() => {
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }, 100); // Delay ensures the element is available
    };
      
    if (!mode) {
        return null;
    }

    const headerBackgroundColor =
    mode === "dark" || (mode === "system" && systemMode === "dark")
      ? "#121212" // Dark theme background
      : "white"; // Light theme background

    return(
        <div className="header">
            <div className="header-content" style={{backgroundColor: headerBackgroundColor}}>
                <p onClick={()=>{handleScroll("home")}}>Home</p>
                <p onClick={()=>{handleScroll("experience")}}>Experience</p>
                <p onClick={()=>{handleScroll("projects")}} scroll={false}>Projects</p>
                {/* <a href="#projects">Test</a> */}
                <p onClick={()=>{handleScroll("skills")}}>Skills</p>
                <p onClick={()=>{handleScroll("contact")}}>Contact Me</p>
                {currentMode == "light"  &&
                    <button className="modeButton" style={{color:"black"}} onClick={handleClick} >
                        <LightModeOutlinedIcon fontSize="small"/>
                    </button>
                }
                {currentMode == "dark" &&
                    <button className="modeButton" style={{color:"white"}} onClick={handleClick} >
                        <DarkModeOutlinedIcon fontSize="small"/>
                    </button>
                }
                <Menu
                    id="mode-menu"
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    MenuListProps={{
                      'aria-labelledby': 'basic-button',
                    }}
                >
                    <MenuItem onClick={() => {handleMode("system"); handleClose();}}>System</MenuItem>
                    <MenuItem onClick={() => {handleMode("light"); handleClose();}}>Light</MenuItem>
                    <MenuItem onClick={() => {handleMode("dark"); handleClose();}}>Dark</MenuItem>
                </Menu>
            </div>
            <div className="header-small" style={{backgroundColor: headerBackgroundColor}}>
                <div>
                    <button className="modeButton" style={{color: currentMode == "light" ? "black" : "white", marginLeft: "10px"}} onClick={handleMenuClick} >
                        <MenuIcon fontSize="small"/>
                    </button>
                    <Menu
                        id="small-menu"
                        anchorEl={menuAnchor}
                        open={openMenu}
                        onClose={handleMenuClose}
                        MenuListProps={{
                          'aria-labelledby': 'basic-button',
                        }}
                        style={{marginTop:"4px"}}
                    >
                        <MenuItem onClick={()=>{handleScroll("home")}}>Home</MenuItem>
                        <MenuItem onClick={()=>{handleScroll("experience")}}>Experience</MenuItem>
                        <MenuItem onClick={()=>{handleScroll("projects")}}>Projects</MenuItem>
                        <MenuItem onClick={()=>{handleScroll("skills")}}>Skills</MenuItem>
                        <MenuItem onClick={()=>{handleScroll("contact")}}>Contact Me</MenuItem>
                    </Menu>
                </div>
                <div>
                    {currentMode == "light"  &&
                        <button className="modeButton" style={{color:"black", marginRight: "10px"}} onClick={handleModeClick} >
                            <LightModeOutlinedIcon fontSize="small"/>
                        </button>
                    }
                    {currentMode == "dark" &&
                        <button className="modeButton" style={{color:"white", marginRight: "10px"}} onClick={handleModeClick} >
                            <DarkModeOutlinedIcon fontSize="small"/>
                        </button>
                    }
                    <Menu
                        id="small-mode-menu"
                        anchorEl={modeAnchor}
                        open={openMode}
                        onClose={handleModeClose}
                        MenuListProps={{
                          'aria-labelledby': 'basic-button',
                        }}
                        style={{marginTop:"4px"}}
                    >
                        <MenuItem onClick={() => {handleMode("system"); handleModeClose();}}>System</MenuItem>
                        <MenuItem onClick={() => {handleMode("light"); handleModeClose();}}>Light</MenuItem>
                        <MenuItem onClick={() => {handleMode("dark"); handleModeClose();}}>Dark</MenuItem>
                    </Menu>
                </div>
            </div>
        </div>

    );
}

export default header;