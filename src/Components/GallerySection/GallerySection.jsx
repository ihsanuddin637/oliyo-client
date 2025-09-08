import React from "react";
import gallerySection1 from "/assets/GallerySection/banner-4.jpg";
import gallerySection2 from "/assets/GallerySection/banner-5.jpg";

const GallerySection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      <div className="relative">
        <div className="relative">
          <img src={gallerySection1} alt="" />
        </div>
        <div className="absolute top-[180px] ml-20">
          <h2 className="text-white text-4xl font-bold">The Art of Fashion</h2>
          <h5 className="text-white text-2xl font-normal">From $175.00</h5>
          <button className="btn btn-primary">Shop Now</button>
        </div>
      </div>
      <div className="relative">
        <div className="relative">
          <img src={gallerySection2} alt="" />
        </div>
        <div className="absolute top-[180px] ml-20">
          <h2 className="text-white text-4xl font-bold">The Allure of Luxury</h2>
          <h5 className="text-white text-2xl font-normal">From $225.00</h5>
          <button className="btn btn-primary">Shop Now</button>
        </div>
      </div>
    </div>
  );
};

export default GallerySection;
