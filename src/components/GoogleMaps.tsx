import React from "react";

interface GoogleMapsProps {
  height?: string;
}

const GoogleMaps: React.FC<GoogleMapsProps> = ({ height = "400px" }) => {
  return (
    <div style={{ width: "100%", height }}>
      <iframe
        title="World Cup Transport - Washington Office Location"
        width="100%"
        height="100%"
        style={{ border: 0, borderRadius: "8px" }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d388.1446246014884!2d-77.001431!3d38.897525!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7b8237ea55555%3A0xf063a59838018989!2s316%20F%20St%20NE%20%23107%2C%20Washington%2C%20DC%2020002%2C%20USA!5e0!3m2!1sen!2sae!4v1772268703349!5m2!1sen!2sae"
      ></iframe>
    </div>
  );
};

export default GoogleMaps;


