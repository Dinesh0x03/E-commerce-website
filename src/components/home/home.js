import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../header/header.js';
import Footer from '../footer/footer.js';
import "../home/homestyle.css"
import axios from "axios";
import { Link } from 'react-router-dom'
import { useState , useEffect} from "react";
import Product from "../product/product";
import deal from '../assets/images/banner.jpg';





const Home = () => {
    const navigate = useNavigate();
    const [products , setProducts] = useState([]);

   useEffect(() => {
    async function getProducts() {
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
      console.log(products);
    }
    getProducts();
    }, []);

    
    
    return (
        <div className='home'>
            <Header />
            <div className='body'>
                <div className='deals-of-the-day'>
                    <img src={deal} alt="Banner" />
                </div>
                <div className='product-category'>
                    <div className='electronics'>
                        <h1 >Electronics</h1>
                        <div className='productslist'>
                            <div className='product-list'>
                                {products.filter((p)=>p.category==="electronics").map((p)=>(
                                    <Link key={p.id} to={`/category/${p.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                                        <Product key= {p.id} name={p.title} price={p.price} myImage={p.image}/>
                                    </Link>
                                ))}
                            </div> 
                        </div>
                    </div>
                    <div className='cloths'>
                        <h1>Cloths</h1>
                        <div className='productslist'>
                              <div className='product-list'>
                                {products.filter((p)=>p.category==="women's clothing" || p.category==="men's clothing").map((p)=>(
                                    <Link key={p.id} to={`/category/${p.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                                        <Product name={p.title} price={p.price} myImage={p.image}/>
                                    </Link>
                                ))}
                            </div>  
                        </div>
                    </div>
                    <div className='jewelery'>
                        <h1>Jwelery</h1>
                        <div className='productslist'>
                              <div className='product-list'>
                                {products.filter((p)=>p.category==="jewelery").map((p)=>(
                                    <Link key={p.id} to={`/category/${p.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                                        <Product name={p.title} price={p.price} myImage={p.image}/>
                                    </Link>
                                ))}
                            </div>  
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );

};
export default Home;