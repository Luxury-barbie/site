import { Routes, Route } from "react-router-dom"
import Homepage from '../pages/Homepage'
import ProductDetails from "../pages/ProductDetails"
import About from "../pages/About"
import Cart from "../pages/Cart"
import Product from "../components/Product"
import Layout from "./Layout"

const Router = () => {
  return (
    <Routes>
        <Route path="/" element={<Layout/>}>
            <Route index  element={<Homepage/>}/>
            <Route path="/product/:id" element={<ProductDetails/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/cart" element={<Cart/>}/>
            <Route path="/product" element={<Product/>}/>
        </Route>
       
    </Routes>
  )
}

export default Router
