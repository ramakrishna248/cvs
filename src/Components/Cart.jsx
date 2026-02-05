/*import { useSelector } from "react-redux";

const Cart = () => {
  const { items } = useSelector((state) => state.cart);
  return (
    <div className="flex items-center justify-center mt-6">
      <h1 className="font-semibold text-4xl">Your cart is empty</h1>
      <h1>{items.title}</h1>
    </div>
  );
};
export default Cart;*/

/*import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { items } = useSelector(state => state.cart); // get items from redux
  const navigate = useNavigate();

  return (
    <div className="mt-20 p-4">
      <button
        onClick={() => navigate(-1)} // go back to previous page
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        Go Back
      </button>

      <h1 className="text-2xl font-bold mb-4">My Cart</h1>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map(item => (
            <div
              key={item.id}
              className="flex items-center gap-4 border p-4 rounded-md shadow-sm"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-20 h-20 object-contain bg-gray-100 p-2"
              />
              <div>
                <h2 className="font-medium text-lg">{item.title}</h2>
                <p className="text-gray-700">{item.description}</p>
                <p className="font-semibold mt-1">Rs. {item.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart; 
*/


import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { removeFromCart,} from './Store/CartSlice'; // make sure path is correct

const Cart = () => {
  const { items } = useSelector(state => state.cart); // get items from redux
  const dispatch = useDispatch();
  const navigate = useNavigate();
  

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  return ( 
    <div className="mt-20 p-4">
      {/* Go Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        Go Back
      </button>

      <h1 className="text-2xl font-bold mb-4">My Cart</h1>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map(item => (
            <div
              key={item.id}
              className="flex items-center gap-4 border p-4 rounded-md shadow-sm"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-20 h-20 object-contain bg-gray-100 p-2"
              />
              <div className="flex-1">
                <h2 className="font-medium text-lg">{item.title}</h2>
                <p className="text-gray-700 line-clamp-1">{item.description}</p>
                <p className="font-semibold mt-1">Rs. {item.price}</p>
              </div>
              
              
              {/* Remove Button */}
              <button
                onClick={() => handleRemove(item.id)}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;



