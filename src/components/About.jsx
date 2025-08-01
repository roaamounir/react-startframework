import React, { useEffect } from "react";

function About() {
  useEffect(() => {
    document.title = "About";
  }, []);

  return (
    <main className="about-main text-white text-center ">
      <h1>ABOUT COMPONENT</h1>

      <div className="d-flex justify-content-center mb-3">
        <div className="line me-3"></div>
        <i className="fa-solid fa-star"></i>
        <div className="line ms-3"></div>
      </div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <p>
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </p>
          </div>
          <div className="col-md-5">
            <p>
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default About;
