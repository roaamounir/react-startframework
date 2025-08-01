import React, { useEffect } from "react";

export default function Contact() {
  useEffect(() => {
    document.title = "Contact";
  }, []);

  return (
    <section className="contact-section" id="contact">
      <div className="container text-center">
        <h2 className="section-title">CONATCT SECTION</h2>
        <div className="section-underline">
          <span></span>
          <i className="fa-solid fa-star mx-2"></i>
          <span></span>
        </div>

        <form className="contact-form mt-5 text-start">
          <input
            type="text"
            placeholder="userName"
            className="form-control mb-4"
          />
          <input
            type="number"
            placeholder="userAge"
            className="form-control mb-4"
          />
          <input
            type="email"
            placeholder="userEmail"
            className="form-control mb-4"
          />
          <input
            type="password"
            placeholder="userPassword"
            className="form-control mb-4"
          />
          <button type="submit" className="btn btn-success">
            send Message
          </button>
        </form>
      </div>
    </section>
  );
}
