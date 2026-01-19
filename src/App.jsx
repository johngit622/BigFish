import { useState } from "react";
import "./index.css";

import galleryImage1 from "./assets/Images/BIG-1 .jpeg";
import galleryImage2 from "./assets/Images/BIG-2.jpeg";
import galleryImage3 from "./assets/Images/BIG-3.jpeg";
import galleryImage4 from "./assets/Images/BIG-4.jpeg";
import galleryImage5 from "./assets/Images/BIG-5.jpeg";
import galleryImage6 from "./assets/Images/BIG-6.jpeg";
import galleryImage7 from "./assets/Images/BIG-7.jpeg";
import galleryImage8 from "./assets/Images/BIG-8.jpeg";
import galleryImage9 from "./assets/Images/BIG-9.jpeg";
import galleryImage10 from "./assets/Images/BIG -10.jpeg";
import galleryImage11 from "./assets/Images/BIG-11.jpeg";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <h1 className="gallery-title text-blue-950">True taste,ever fresh</h1>
        <p className="gallery-subtitle text-red-500">Brunch Moments</p>
      </div>

      <div className="gallery-grid">
        <ImageCard img={galleryImage1} />
        <ImageCard img={galleryImage2} />
        <ImageCard img={galleryImage3} />
        <ImageCard img={galleryImage4} />
        <ImageCard img={galleryImage5} />
        <ImageCard img={galleryImage6} />
        <ImageCard img={galleryImage7} />
        <ImageCard img={galleryImage8} />
        <ImageCard img={galleryImage9} />
        <ImageCard img={galleryImage10} />
        <ImageCard img={galleryImage11} />
      </div>
    </div>
  );
}

function ImageCard({ img }) {
  return (
    <div className="image-card">
      <img src={img} alt="Brunch" />
    </div>
  );
}

export default App;
