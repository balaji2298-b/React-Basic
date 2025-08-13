
import React,{ useEffect } from "react";
import "../Auth.css";
import { useNavigate } from "react-router-dom";
import Log from "./Log"

const Dashboard = () => {
  const navigate = useNavigate();
  const [logout, setLogout] = React.useState(false);

 useEffect(() => {
    if (!localStorage.getItem("auth")) {
      navigate("/login");
    }
  }, [logout, navigate]);

  const logoutHandler = (e) => {
    e.preventDefault();
    localStorage.removeItem("auth");
    setLogout(true);
  };

  return (
    <>
      <button onClick={logoutHandler} className="btn-logout
" >Logout</button>
		    

  <div className="App">Dashboard</div>
  <Log name="Balaji" />


    </>
  );
};

export default Dashboard;