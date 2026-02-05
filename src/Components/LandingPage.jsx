import { useState } from "react";
import ProductsBoard from './ProductsBoard'
import Navbar from './Navbar'

const LandingPage = () => {
  const [category, setCategory] = useState('')
  return (
    <div>
      <Navbar setCategory={setCategory}/>
      <ProductsBoard category={category}/>
    </div>
  );
};

export default LandingPage;
