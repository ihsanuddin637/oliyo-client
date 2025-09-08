import React, { useEffect, useState } from "react";
import Hero from "../../Components/Hero/Hero";
import ProductCategories from "../../Components/ProductCategories/ProductCategories";
import Services from "../../Components/Services/Services";
import GallerySection from "../../Components/GallerySection/GallerySection";
// import TrendingNow from "../../Components/TrendingNow/TrendingNow";

export default function Home() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Always show modal when page reloads
    setShowModal(true);
  }, []);

  return (
    <div>
      <Hero />
      <ProductCategories />
      <GallerySection />
      {/* <TrendingNow /> */}
      <Services />
      {showModal && (
        <dialog open className="modal">
          <div className="modal-box relative p-0">
            {/* Banner Image */}
            <img
              src="/promo.jpg"
              alt="Promo"
              className="w-full h-72 object-cover"
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 flex items-center justify-center bg-white">
              <div className="text-center text-black p-4">
                <h2 className="text-3xl font-bold">🎉 Enjoy 10% OFF</h2>
                <p className="mt-2">On your first order at Oliyo</p>
                <button
                  className="btn btn-primary mt-4"
                  onClick={() => setShowModal(false)}
                >
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}
