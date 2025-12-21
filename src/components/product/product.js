import React from "react";
import "./productstyle.css";

function Product({ name, price, myImage }) {
  return (
    <div className="product-card">
      <img src={myImage} alt={name} className="product-image" />
      <h3 className="productName">{name}</h3>
      <p className="productPrice">Price: ${price}</p>
    </div>
  );
}

export default Product;