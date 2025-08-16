import React, { useState } from 'react';
import { FaStar, FaPlus } from 'react-icons/fa';

import hut from '../images/hut.png';
import cake from '../images/cake.png';
import carnival from '../images/carnival.png';

export default function PortfolioPage() {
  const images = [hut, cake, carnival, hut, cake, carnival];
  const [selectedImage, setSelectedImage] = useState(null);

  const closeModal = () => setSelectedImage(null);

  return (
    <>

      <section className="py-40 text-secondary">
        <div className="max-w-screen-lg mx-auto flex flex-col items-center px-6">

  
          <h1 className="uppercase font-bold text-[40px] mb-6">
            Portfolio Component
          </h1>

          <div className="flex items-center gap-5 mb-12">
            <div className="bg-secondary h-[4px] w-[80px]"></div>
            <FaStar className="text-secondary" size={20} />
            <div className="bg-secondary h-[4px] w-[80px]"></div>
          </div>

          
          <div className="grid grid-cols-3 sm:grid-cols-1 md:grid-cols-3 gap-8 ">
            {images.map((src, index) => (
              <div key={index} className="relative group cursor-pointer ">
                <img
                  className="h-auto w-full rounded-lg"
                  src={src}
                  alt={`portfolio-${index}`}
                />
      
                <div
                  className="absolute inset-0 bg-main  bg-opacity-100 opacity-0 group-hover:opacity-80 transition flex items-center justify-center rounded-lg "
                  onClick={() => setSelectedImage(src)}
                >
                  <FaPlus className="text-white text-4xl" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {selectedImage && (
        <div
          className="fixed inset-0 bg-[rgba(204,225,255,0.57)] bg-opacity-100 flex items-center justify-center"
          onClick={closeModal}
        >
          <div
            className=" p-1 rounded-lg max-w-lg w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Zoomed portfolio"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      )}
    </>
  );
}
