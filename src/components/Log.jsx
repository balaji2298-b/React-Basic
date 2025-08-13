import React from "react";
import "../Auth.css";
import Friend from "./Friend"

const Log = ({name}) => {

    const [availability, setavailability] = React.useState('yes')
  return (
    <>
      
      <div className="App">{name}</div>
      <Friend availability={availability} setavailability={setavailability}/>
    </>
  );
};

export default Log;