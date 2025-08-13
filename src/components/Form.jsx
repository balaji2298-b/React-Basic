import React from "react";

const About = () => {
  return (
    <div>
      <div className="container" autocomplete="off">
        <h1>Register Page</h1>
        <br />
        <div className="form">
          <label>Name:</label>
          <input type="text" id="name" required />
        </div>

        <br />

        <div className="form">
          <label>Phone Number:</label>
          <input type="tel" id="phonenumber" maxlength="10" required />
        </div>

        <br />

        <div className="form">
          <label>City:</label>
          <input type="text" id="city" required />
        </div>

        <button id="insert">Login</button>
      </div>
    </div>
  );
}

export default About;
