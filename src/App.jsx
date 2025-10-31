import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Catalog from "./pages/Catalog.jsx";
import Product from "./pages/Product.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import AddProduct from "./pages/AddProduct.jsx";



export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/catalog" element={<Catalog onAdd={()=>{}}/>}/>
      <Route path="/product/:id" element={<Product onAdd={()=>{}}/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/add" element={<AddProduct/>}/>
    </Routes>
  );
}
