import React from "react";

import francescoungaro from '../images/francescoungaro.jpg';

const Image = () =>{
	return(
		<div>
		    <h1>Image Infolder & Online</h1>
		    <p>First Image Infolder</p>
			<div style={{ display: "flex", justifyContent: "center" }}>
			  <img src={francescoungaro} alt="francescoungaro" 
			    style={{ 
			      width: "450px", 
			      height: "350px"
			    }} 
			  />
			</div>
			<br/>
			<br/>
			<br/>
			<p>Online Link Image</p>
			<div style={{ display: "flex", justifyContent: "center" }}>
	        	<img src="https://res.cloudinary.com/icelandtours/g_auto,f_auto,c_fill,w_1080,q_auto:good/northern_lights_above_glacier_lagoon_v2osk_unsplash_7d39ca647f.jpg" alt="Placeholder" style={{ width: "450px", height: "350px" }}/>
	        </div>
		</div>
	);
}
export default Image