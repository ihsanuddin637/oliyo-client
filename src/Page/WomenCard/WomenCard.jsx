import React from "react";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "../../Hooks/useCart";

const WomenCard = ({ collection }) => {
  const { addToCart } = useCart();
  const { title, image, price } = collection;
  return (
    <div>
      <div className="relative">
        <img className="w-[289px] h-[385px]" src={image} alt="" />
        <div className="w-[289px] h-[385px] absolute top-0">
          <h1
            onClick={() => addToCart(collection)}
            className="right-[10px] top-[20px] absolute cursor-pointer"
          >
            <FiShoppingCart />
          </h1>
        </div>
      </div>
      <div>
        <h2>{title}</h2>
        <h5>Tk {price}</h5>
      </div>
    </div>
  );
};

export default WomenCard;
