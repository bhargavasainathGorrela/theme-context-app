import React, {useContext} from "react";
import { ThemeContext } from "./ThemeContext";


function Content(){

    const {theme} =useContext(ThemeContext);

    return(
       <div className={`content ${theme}`}>
      <h2>{theme === "light" ? "☀️ Light Mode" : "🌙 Dark Mode"}</h2>
      <p>
        This is an example of using Context API for theme management in a React app.
      </p>
    </div>  
    )
}

export default Content;