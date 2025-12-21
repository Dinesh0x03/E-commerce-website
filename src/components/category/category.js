import React from "react";
import Product from "../product/product";
import "./categorystyle.css";
import Header from '../header/header';
import Footer from '../footer/footer';
import { useNavigate ,useLocation} from 'react-router-dom';
import { useState,useEffect } from 'react';
import { CloudMoonRain } from "lucide-react";
import { useParams } from 'react-router-dom'
import axios from "axios";



function ProductCategory() {

  const {id}  = useParams() 
  const [product , setProduct] = useState({});
  const [buttonState,setButtonstate] = useState("BUY NOW");

  
  useEffect(() => {
    async function getProduct() {
      const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setProduct(res.data)
    }
    getProduct();
  }, [id]);

  console.log(product)
  
  function handleBuyProduct(){
    setButtonstate("Product Added To Cart");
  }

  return (
    
    <div>
      <Header />
          <div className="container">
            <div className="product-display">
              <div className="product-image">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="product-img"
                />
              </div>
              
              <div className="product-details">
                <h1 className="product-name">{product.title}</h1>
                <div className="product-price">${product.price}</div>
                {/* <p>Rating: {product.rating.rate}/5</p> */}
                <p className="product-description">
                  {product.description}
                </p>
                
                
                <button className="buy-button"
                
                  // className={`buy-button ${buttonState.isProcessing ? 'processing' : ''}`}
                  onClick={handleBuyProduct}>{buttonState}</button>
              </div>
            </div>
          </div>
      <Footer />
    </div>
  );
   
};




export default ProductCategory;