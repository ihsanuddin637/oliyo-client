// src/context/useCart.js
import { useContext } from "react";
import { CartContext } from "../Provider/CartProvider";

export const useCart = () => useContext(CartContext);