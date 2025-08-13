import React from "react";
import "../Auth.css";

const Friend = ({availability, setavailability}) => {
  return (
    <>
      <button onClick={()=>setavailability('No')} className="btn-login">
        Get Status
      </button>
    
      <div className="App">Friend Status {availability}</div>
    </>
  );
};

export default Friend;