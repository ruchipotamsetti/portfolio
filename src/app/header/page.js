"use client"
import { Button, useColorScheme } from "@mui/material";
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useEffect, useMemo, useState } from "react";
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
                const handlePreferenceChange = (event) => {
                    setSystemMode(event.matches ? "dark" : "light");
                };
                systemDarkMode.addEventListener("change", handlePreferenceChange);
                return () => {
                    systemDarkMode.removeEventListener("change", handlePreferenceChange);
                };
    },[])

    useEffect(() => {
        if (mode === "system") {
          setCurrentMode(systemMode);
        } else {
          setCurrentMode(mode);
        }
      }, [mode, systemMode]);      

        const resolvedMode = useMemo(() => {
            if (mode === "system") {
                return systemMode;
            }
            return mode;
        }, [mode, systemMode]);

        useEffect(() => {
                if (!resolvedMode) {
                    return;
                }
                const root = document.documentElement;
                const themeSwatches = {
                    light: {
                        "--bg-primary": "#ffffff",
                        "--bg-secondary": "#ffffff",
                        "--bg-accent": "rgba(59, 130, 246, 0.32)",
                        "--bg-accent-soft": "rgba(59, 130, 246, 0.2)",
                        "--nav-base-color": "#0f172a",
                        "--nav-hover-color": "#2563eb",
                    },
                    dark: {
                        "--bg-primary": "#020617",
                        "--bg-secondary": "#020617",
                        "--bg-accent": "rgba(59, 130, 246, 0.32)",
                        "--bg-accent-soft": "rgba(59, 130, 246, 0.2)",
                        "--nav-base-color": "#dbeafe",
                        "--nav-hover-color": "#60a5fa",
                    },
                };
                const palette = themeSwatches[resolvedMode] ?? themeSwatches.dark;
                Object.entries(palette).forEach(([token, value]) => {
                    root.style.setProperty(token, value);
                });
        }, [resolvedMode]);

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
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: "smooth", block: "start" });
                    // Update the URL hash without triggering a Next navigation
                    window.history.pushState(null, '', `#${id}`);
                } else {
                    // Fallback to router push if the element isn't found
                    navigate.push(`#${id}`, undefined, { shallow: true });
                }
        };
      
    if (!mode) {
        return null;
    }

    const headerBackgroundColor =
        mode === "dark" || (mode === "system" && systemMode === "dark")
            ? undefined
            : "white"; // Light theme background

    return(
        <div className="header">
                        <div className="header-content" style={headerBackgroundColor ? {backgroundColor: headerBackgroundColor} : undefined}>
                <p onClick={()=>{handleScroll("home")}}>Home</p>
                <p onClick={()=>{handleScroll("experience")}}>Experience</p>
                <p onClick={()=>{handleScroll("projects")}}>Projects</p>
                {/* <a href="#projects">Test</a> */}
                <p onClick={()=>{handleScroll("skills")}}>Skills</p>
                {/* <p onClick={()=>{handleScroll("contact")}}>Contact Me</p> */}
                {currentMode == "light"  &&
                    <button className="modeButton" onClick={handleClick} >
                        <LightModeOutlinedIcon fontSize="small"/>
                    </button>
                }
                {currentMode == "dark" &&
                    <button className="modeButton" onClick={handleClick} >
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
                    <MenuItem className="mui-menu-item" onClick={() => {handleMode("system"); handleClose();}}>System</MenuItem>
                    <MenuItem className="mui-menu-item" onClick={() => {handleMode("light"); handleClose();}}>Light</MenuItem>
                    <MenuItem className="mui-menu-item" onClick={() => {handleMode("dark"); handleClose();}}>Dark</MenuItem>
                </Menu>
            </div>
            <div className="header-small" style={{backgroundColor: headerBackgroundColor}}>
                <div>
                    <button className="modeButton" style={{ marginLeft: "10px" }} onClick={handleMenuClick} >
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
                        <MenuItem className="mui-menu-item" onClick={()=>{handleScroll("home")}}>Home</MenuItem>
                        <MenuItem className="mui-menu-item" onClick={()=>{handleScroll("experience")}}>Experience</MenuItem>
                        <MenuItem className="mui-menu-item" onClick={()=>{handleScroll("projects")}}>Projects</MenuItem>
                        <MenuItem className="mui-menu-item" onClick={()=>{handleScroll("skills")}}>Skills</MenuItem>
                        {/* <MenuItem onClick={()=>{handleScroll("contact")}}>Contact Me</MenuItem> */}
                    </Menu>
                </div>
                <div>
                    {currentMode == "light"  &&
                        <button className="modeButton" style={{ marginRight: "10px" }} onClick={handleModeClick} >
                            <LightModeOutlinedIcon fontSize="small"/>
                        </button>
                    }
                    {currentMode == "dark" &&
                        <button className="modeButton" style={{ marginRight: "10px" }} onClick={handleModeClick} >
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
                        <MenuItem className="mui-menu-item" onClick={() => {handleMode("system"); handleModeClose();}}>System</MenuItem>
                        <MenuItem className="mui-menu-item" onClick={() => {handleMode("light"); handleModeClose();}}>Light</MenuItem>
                        <MenuItem className="mui-menu-item" onClick={() => {handleMode("dark"); handleModeClose();}}>Dark</MenuItem>
                    </Menu>
                </div>
            </div>
        </div>

    );
}

export default header;