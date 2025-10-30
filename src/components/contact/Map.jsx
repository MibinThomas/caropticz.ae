//src/components/contact/map.jsx
import React from "react";

function Map() {
  return (
    <section className="">
      <div className="w-full h-[600px]">
        <iframe
          className="w-full h-full"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d225.80033322125027!2d55.222609504669165!3d25.108450220016113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6b00a40bc823%3A0x893ff0551fcf5e25!2sCAROPTICZ%20AUTO%20ACCESSORIES%20TRADING%20L.L.C!5e0!3m2!1sen!2sin!4v1746434400583!5m2!1sen!2sin"
          width="600"
          height="450"
          style={{ border: "0" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  );
}

export default Map;
