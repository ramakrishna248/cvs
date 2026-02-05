import { useState, useEffect } from "react";
import axios from "axios";
import ProductItems from "./ProductItems";

const ProductsBoard = ({category}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const url = category
      ? `https://dummyjson.com/products/category/${category}`
      : "https://dummyjson.com/products";
    setLoading(true);
    async function fetchData() {
      const response = await axios.get(url);
      console.log(response.data.products);
      setProducts(response.data.products);
      setLoading(false);
    }
    fetchData();
  }, [category]);
  
  return (
    <>
      <div className="flex items-center justify-center mt-20 mb-4">
        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="mt-4 flex items-center justify-center flex-wrap gap-4">
            {products.map((eachProduct) => {
              return(
                <ProductItems 
                id={eachProduct.id}
                key={eachProduct.id}
                rating={eachProduct.rating}
                title={eachProduct.title}
                description={eachProduct.description}
                thumbnail={eachProduct.thumbnail}
              />
              )
            })}
          </div>
        )}
      </div>
    </>
  );
};
export default ProductsBoard;
