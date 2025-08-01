import React, { useEffect, useState } from "react";

import img1 from "../assets/imgs/port1.png";
import img2 from "../assets/imgs/port2.png";
import img3 from "../assets/imgs/port3.png";

function Portfolio() {
  useEffect(() => {
    document.title = "Portfolio";
  }, []);

  const [selectedImage, setSelectedImage] = useState(null);

  const images = [img1, img2, img3, img1, img2, img3];

  return (
    <main className="profile-page text-center">
      <h2>PORTFOLIO COMPONENT</h2>

      <div className="profileStar d-flex justify-content-center align-items-center mb-4">
        <div className="line me-3"></div>
        <i className="fa-solid fa-star"></i>
        <div className="line ms-3"></div>
      </div>

      <div className="container">
        <div className="row g-4">
          {images.map((img, idx) => (
            <div  className="col-sm-12 col-md-6 col-lg-4" key={idx}>
              <div
                className="portfolio-item position-relative"
                onClick={() => setSelectedImage(img)}
              >
                <img src={img} className="w-100 rounded" alt={`img-${idx}`} />
                <div className="overlay">
                  <i className="fa-solid fa-plus fa-3x text-white"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className="layer" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} className="modal-img" alt="enlarged" />
        </div>
      )}
    </main>
  );
}

export default Portfolio;
