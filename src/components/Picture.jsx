import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { picture } from '../assets';
import { Link } from 'react-router-dom';
import bg from '../image.jpeg';

const images = [
  picture,
  picture,
  picture,
  picture,
];

function Picture() {
  const [loadedImages, setLoadedImages] = useState(0);

  const handleImageLoad = () => {
    setLoadedImages((prev) => prev + 1);
  };

  const allImagesLoaded = loadedImages === images.length;

  return (
    <div
      className="fixed inset-0"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <Link to="/card">
        <p className="absolute top-8 left-1/2 -translate-x-1/2 text-3xl md:text-4xl font-bold text-customBlue text-center cursor-pointer z-50">
          داری بزرگ میشییی :P
        </p>
      </Link>

      {!allImagesLoaded && (
        <div className="absolute inset-0 flex justify-center items-center z-50">
          <p className="text-xl font-medium text-white">
            Loading images...
          </p>
        </div>
      )}

      {/* Center container */}
      <div className="absolute inset-0 flex items-center justify-center">
        {images.map((image, index) => (
          <motion.div
            key={index}
            className={`absolute w-[85vw] max-w-[320px] h-[70vh] max-h-[450px] ${
              allImagesLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              zIndex: images.length - index,
            }}
            initial={{
              rotate: Math.random() * 20 - 10,
            }}
            whileDrag={{
              scale: 1.05,
            }}
            drag
          >
            <img
              src={image}
              alt={`Stacked image ${index + 1}`}
              className="w-full h-full object-cover rounded-xl shadow-2xl"
              onLoad={handleImageLoad}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Picture;