
import './App.css';
// import 'bootstrap/dist/css/bootstrap.min.css';
import{BrowserRouter as Router, Routes, Route, Link,Navigate} from "react-router-dom";

import Home from "./components/Home";
import Form from "./components/Form";
import Table from "./components/Table";
import Image from "./components/Image";
import Map from "./components/Map";
import Media from "./components/Media";
import Validation from "./components/Validation";
import Signuplogin from "./components/Signuplogin";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";


function App() {
  return (
    <>
      <Router>
        <nav className="navbar">
          <div className="nav-logo">MyApp</div>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/form">Form</Link></li>
            <li><Link to="/table">Table</Link></li>
            <li><Link to="/image">Image</Link></li>
            <li><Link to="/map">Map</Link></li>
            <li><Link to="/media">Media</Link></li>
            <li><Link to="/validation">Validation</Link></li>
            <li><Link to="/signuplogin">Signuplogin</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
          </ul>
        </nav>
       
        <Routes>
          <Route exact path="/" element={<Home/>}/>
          <Route  path="/form" element={<Form/>}/>
          <Route  path="/table" element={<Table/>}/>
          <Route  path="/image" element={<Image/>}/>
          <Route  path="/map" element={<Map/>}/>
          <Route  path="/media" element={<Media/>}/>
          <Route  path="/validation" element={<Validation/>}/>
          <Route  path="/signuplogin" element={<Signuplogin/>}/>
          <Route  path="/login" element={<Login/>}/> 
          <Route  path="/dashboard" element={<Dashboard/>}/>
          <Route  path="/" element={<Navigate to="/"/>}/>
        </Routes>
      </Router>
    </>
  );
}

export default App;
