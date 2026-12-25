
import React, { useState } from "react";

function ImageCarousel() {
  const images = [
    "https://picsum.photos/id/1018/600/300",
    "https://picsum.photos/id/1015/600/300",
    "https://picsum.photos/id/1019/600/300",
    "https://picsum.photos/id/1020/600/300"
  ];

  const [index, setIndex] = useState(0);

  const next = () =>
    setIndex(prev => (prev + 1) % images.length);

  const previous = () =>
    setIndex(prev =>
      (prev - 1 + images.length) % images.length
    );

  return (
    <div>
      <h2>Image Carousel</h2>

      <img
        src={images[index]}
        alt={`Slide ${index + 1}`}
        style={{
          width: "100%",
          maxWidth: 500,
          height: 250,
          objectFit: "cover"
        }}
      />

      <div>
        <button onClick={previous}>Previous</button>
        <button onClick={next}>Next</button>
      </div>

      <p>Image {index + 1} of {images.length}</p>
    </div>
  );
}

export default ImageCarousel;
