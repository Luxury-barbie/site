import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./ProductDetails.css";
import { AppContext } from "../utils/AppContext";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const {addToCart} = useContext(AppContext)

  useEffect(() => {
    const getOneProduct = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(res.data);
      } catch (error) {
        setError(error.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    getOneProduct();
  }, [id]);

  if (loading) {
    return <p className="loading">Loading product...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <div className="product-details">
      <div className="product-details-img">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-details-info">
        <h1 className="details-title">{product.title}</h1>
        <p className="details-category">{product.category}</p>
        <p className="details-description">{product.description}</p>
        <p className="details-price">${product.price}</p>
        <button className="details-btn" onClick={()=> addToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductDetails;
