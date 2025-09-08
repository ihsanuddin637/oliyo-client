import React from "react";
import img1 from "/assets/Category_img/category1.png";
import img2 from "/assets/Category_img/category2.png";
import img3 from "/assets/Category_img/category3.png";
import img4 from "/assets/Category_img/category4.png";
import img5 from "/assets/Category_img/category5.png";
import img6 from "/assets/Category_img/category6.png";
import img7 from "/assets/Category_img/category7.png";
import img8 from "/assets/Category_img/category8.png";

const ProductCategories = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
      <div className="bg-base-100 shadow-sm">
        <figure>
          <img src={img1} alt="Shoes" />
        </figure>
        <h2 className="card-title flex justify-center uppercase">Women</h2>
      </div>
      <div className="bg-base-100 shadow-sm">
        <figure>
          <img src={img2} alt="Shoes" />
        </figure>
        <h2 className="card-title flex justify-center uppercase">Men</h2>
      </div>
      <div className="bg-base-100 shadow-sm">
        <figure>
          <img src={img3} alt="Shoes" />
        </figure>
        <h2 className="card-title flex justify-center uppercase">Kids</h2>
      </div>
      <div className="bg-base-100 shadow-sm">
        <figure>
          <img src={img4} alt="Shoes" />
        </figure>
        <h2 className="card-title flex justify-center uppercase">Home Decor</h2>
      </div>
      <div className="bg-base-100 shadow-sm">
        <figure>
          <img src={img5} alt="Shoes" />
        </figure>
        <h2 className="card-title flex justify-center uppercase">Jewellery</h2>
      </div>
      <div className="bg-base-100 shadow-sm">
        <figure>
          <img src={img6} alt="Shoes" />
        </figure>
        <h2 className="card-title flex justify-center uppercase">
          Skin & Hair
        </h2>
      </div>
      <div className="bg-base-100 shadow-sm">
        <figure>
          <img src={img7} alt="Shoes" />
        </figure>
        <h2 className="card-title flex justify-center uppercase">
          Gifts & Crafts
        </h2>
      </div>
      <div className="bg-base-100 shadow-sm">
        <figure>
          <img src={img8} alt="Shoes" />
        </figure>
        <h2 className="card-title flex justify-center uppercase">Weeding</h2>
      </div>
    </div>
  );
};

export default ProductCategories;
