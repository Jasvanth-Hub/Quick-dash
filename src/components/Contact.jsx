import React from "react";

const Contact = () => {
return (
  <div
    className="d-flex justify-content-center align-items-center"
    style={{ backgroundColor: "pink", height: "92vh", padding: "20px" }}
  >
    <div
      className="d-flex border flex-column align-items-center text-center"
      style={{
        backgroundColor: "white",
        padding: "30px",
        borderRadius: "7px",
      }}
    >
      <img
        src="https://img.magnific.com/premium-vector/contact-icon-vector-template-illustration-logo-design_942802-3310.jpg"
        alt="contact us"
        style={{
          width: "120px",
          height: "120px",
          objectFit: "cover",
          borderRadius: "50%",
          marginBottom: "20px",
        }}
      />
      <h2>Email : bhukyajasvanth@gmail.com</h2>
    </div>
  </div>
);
};

export default Contact;
