import React, {useContext} from "react";
import { ThemeContext } from "./ThemeContext";

function NavBar(){
    const {theme, toggleTheme} = useContext(ThemeContext);

    return(
        <nav className ={`navbar ${theme}`}>
            <h1>Theme switcher</h1>
            <button onClick={toggleTheme}>
                Switch to {theme==="light" ? "Dark" : "Light"} mode
            </button>
        </nav>
    )
}

export default NavBar;