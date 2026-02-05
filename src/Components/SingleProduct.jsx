import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { addToCart } from "./Store/CartSlice";
import Navbar from "./Navbar";

const SingleProduct = () => {
  const [product, setProduct] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const { id } = useParams();
  const dispatch = useDispatch();
  const url = `https://dummyjson.com/products/${id}`;
  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      const response = await axios.get(url);
      console.log("Single Product Details :", response.data);
      setProduct(response.data);
      setIsLoading(false);
    }
    fetchData();
  }, [id]);
  const handleAddToCart = () => {
    dispatch(addToCart(product))
  }
  return (
    <>
      <Navbar />
      <div className="flex items-center justify-center m-10">
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <div className="flex items-center justify-center border border-gray-200 w-[750px] mt-12">
            {
              <div className="flex items-center gap-2 p-4">
                <img
                  className="h-[250px] w-[250px] object-cover"
                  src={product.thumbnail}
                />
                <div>
                  <h1 className="font-medium mb-2">{product.title}</h1>
                  <p className="text-neutral-700 mb-2">{product.description}</p>
                  <p className="text-neutral-700">
                    <span className="font-medium">Rs.</span>
                    {Math.floor(product.price) * 10} /-
                  </p>
                  <p>
                    <span className="font-medium">Brand: </span>
                    {product.brand}
                  </p>
                  <p>
                    <span className="font-medium">Stock Availble: </span>
                    {product.stock}
                  </p>
                  <p>
                    <span className="font-medium">Shipping: </span>
                    {product.shippingInformation}
                  </p>
                  <button
                    onClick={handleAddToCart}
                    className="bg-yellow-500 px-4 py-2 rounded-md mt-2"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            }
          </div>
        )}
      </div>
    </>
  );
};

export default SingleProduct;


// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import axios from "axios";
// import { addToCart } from "./Store/CartSlice";
// import Navbar from "./Navbar";

// const SingleProduct = () => {
//   const [product, setProduct] = useState({});
//   const [isLoading, setIsLoading] = useState(false);
//   const [quantity, setQuantity] = useState(1); // for increment/decrement
//   const { id } = useParams();
//   const dispatch = useDispatch();

//   const url = `https://dummyjson.com/products/${id}`;

//   useEffect(() => {
//     async function fetchData() {
//       setIsLoading(true);
//       const response = await axios.get(url);
//       setProduct(response.data);
//       setIsLoading(false);
//     }
//     fetchData();
//   }, [id]);

//   const handleAddToCart = () => {
//     dispatch(addToCart({ ...product, quantity }));
//   };

//   const increment = () => setQuantity((prev) => prev + 1);
//   const decrement = () =>
//     setQuantity((prev) => (prev > 1 ? prev - 1 : 1)); // can't go below 1

//   return (
//     <>
//       <Navbar />
//       <div className="flex items-center justify-center mt-20">
//         {isLoading ? (
//           <div>Loading...</div>
//         ) : (
//           <div className="flex items-center border p-4 rounded-md w-[750px] gap-4">
//             <img
//               src={product.thumbnail}
//               alt={product.title}
//               className="w-[250px] h-[250px] object-contain bg-blue-100 p-2"
//             />
//             <div className="flex-1">
//               <h1 className="text-2xl font-medium mb-2">{product.title}</h1>
//               <p className="text-gray-700 mb-2">{product.description}</p>
//               <p className="mb-2 font-semibold">
//                 Price: Rs. {product.price} x {quantity} = Rs. {product.price * quantity}
//               </p>

             

//               <button
//                 onClick={handleAddToCart}
//                 className="bg-yellow-500 text-black px-4 py-2 rounded-md"
//               >
//                 Add To Cart
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default SingleProduct;

