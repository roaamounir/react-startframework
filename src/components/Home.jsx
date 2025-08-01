import React, { useEffect } from "react";

function Home() {
  useEffect(() => {
    document.title = "Home ";
  }, []);

  return (
    <section className="hero-section">
      <div>
        <img
          src="https://routeegy.github.io/startFramework/assets/images/avataaars.svg"
          alt="Hero"
          className="hero-img"
        />
        <h1>START FRAMEWORK</h1>
        <div className="d-flex align-items-center justify-content-center mb-3">
          <div className="line me-3"></div>
          <i className="fa-solid fa-star"></i>
          <div className="line ms-3"></div>
        </div>

        <p>Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </section>
  );
}

export default Home;
