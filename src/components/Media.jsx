import React from "react";
import naamaChennai from "../media/naamaChennai.mp4";
import newyorknagaram from "../media/newyorknagaram.mp3";


const Media = () =>{
	return(
		<div>
			 <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
				<iframe width="560" height="315" src="https://www.youtube.com/embed/2qCpY38ompo?si=_cGusrPduaz_mAge" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
			 </div>
			 <br/>
			 
			 <div style={{ textAlign: "center", marginTop: "20px" }}>
			      <video width="600" controls>
			        <source src={naamaChennai} type="video/mp4" />

			      </video>
			      <p>Naama Chennai Chancey illa (In Folder)</p>
		      </div>
		      <br/>
		      <div style={{ textAlign: "center", marginTop: "20px" }}>
			      <audio controls>
			        <source src={newyorknagaram} type="audio/mp3" /> 
			      </audio>
			      <p>New York Nagaram Song (In Folder) </p>
			  </div>
		</div>
	);
}   
export default Media