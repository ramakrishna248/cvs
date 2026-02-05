/*import React from 'react'
import {useNavigate} from 'react-router-dom'
import { useSelector } from 'react-redux'

const Navbar = ({setCategory}) => {
  const {items} = useSelector((state) => state.cart)
  const itemsCount = items.length;
  const navigate = useNavigate()
  return (
    <div className='fixed top-0 w-full bg-stone-200 p-4 flex items-center justify-between'>
      <h1 onClick={() =>{setCategory(''); navigate('/');}}>My Shop</h1>
      <div className='flex items-center gap-6'>
        <h1 onClick={() => setCategory('beauty')}>Beauty</h1>
        <h1 onClick={() => setCategory('groceries')}>Groceries</h1>
        <h1 onClick={() => setCategory('fragrances')}>Fragrances</h1>
        <h1 onClick={() => setCategory('furniture')}>Furniture</h1>
      </div>
      <h1 onClick={() => navigate('/cart')}>Cart: {itemsCount}</h1>
    </div>
  )
}

export default Navbar

*/

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Navbar = ({ setCategory }) => {
  const { items } = useSelector((state) => state.cart);
  const itemsCount = items.length;
  const navigate = useNavigate();

  return (
    <div className='fixed top-0 w-full bg-stone-200 p-4 flex items-center justify-between z-50'>
      <h1
        onClick={() => {
          if (setCategory) setCategory('');
          navigate('/');
        }}
        className="cursor-pointer"
      >
        My Shop
      </h1>
      <div className='flex items-center gap-6'>
        <h1 onClick={() => setCategory && setCategory('beauty')} className="cursor-pointer">Beauty</h1>
        <h1 onClick={() => setCategory && setCategory('groceries')} className="cursor-pointer">Groceries</h1>
        <h1 onClick={() => setCategory && setCategory('fragrances')} className="cursor-pointer">Fragrances</h1>
        <h1 onClick={() => setCategory && setCategory('furniture')} className="cursor-pointer">Furniture</h1>
      </div>
      <h1 onClick={() => navigate('/cart')} className="cursor-pointer"><button className="btn btn-primary">
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-cart" viewBox="0 0 16 16">
  <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l1.313 7h8.17l1.313-7zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"/>
</svg>
</button>
{itemsCount}</h1>
    </div>
  );
};

export default Navbar;
