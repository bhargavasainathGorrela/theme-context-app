// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import React, {useContext} from "react";
import { ThemeContext } from "./ThemeContext";
import NavBar from "./Navbar";
import Content from "./Content";

function App(){
  const {theme} = useContext(ThemeContext);
  
  return(
    <div className={`app ${theme}`}>
      <NavBar/>
      <Content/>
    </div>
  )
}

export default App;
