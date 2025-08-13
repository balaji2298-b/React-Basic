import React from "react";

const Map = () => {
	return(

    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3290.797418195303!2d78.14923697406462!3d8.805200492453997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b03ef9ed95e295d%3A0x6ae87e100f08dd3f!2sSri%20Balakrishna%20Talkies%20Thoothukudi!5e1!3m2!1sen!2sin!4v1753271052115!5m2!1sen!2sin"
        width="600"
        height="450"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Sri Balakrishna Talkies Thoothukudi"
      ></iframe>
    </div>
 

	);
}
export default Map