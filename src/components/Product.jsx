import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import "./Product.css";
import { Link, Links } from "react-router-dom";
import { AppContext } from "../utils/AppContext";

const Product = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false); 
  

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        setProducts(res.data);
        console.log(res.data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  if (loading) {
    return <p className="loading">Loading products...</p>;
  }

  if (error) {
    return <p className="error">Error: {error}</p>;
  }

  return (
    <div className="product-container">
      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <img src={product.image} alt={product.title} className="product-img" />
          <h3 className="product-title">{product.title}</h3>
          <p className="product-price">${product.price}</p>
          <Link to={`/product/${product.id}`} ><button className="product-btn" >View Product</button></Link>
        </div>
      ))}
    </div>
  );
};

export default Product;
