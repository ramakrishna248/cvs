
import { Routes,Route } from "react-router-dom";
import { useState } from "react";
import LandingPage from "./Components/LandingPage";
import SingleProduct from "./Components/SingleProduct";
import Cart from './Components/Cart'
import Navbar from "./Components/Navbar";

const App = () => {
  
  return (
    <div>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/product/:id' element={<SingleProduct />}/>
        <Route path='/cart' element={<Cart />} />
      </Routes>
    </div>
  );
};

export default App;
