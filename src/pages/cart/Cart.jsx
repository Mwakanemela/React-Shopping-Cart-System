import React, { useContext } from 'react'
import { PRODUCTS } from '../../products'
import CartItem from './CartItem'
import { ShopContext } from '../../context/ShopContextProvider'
import "./cart.css"

export default function Cart() {
  const {cartItems} = useContext(ShopContext)
  return (
    <div className='cart'>
      <div>
        <h1>Your Cart Items</h1>
        <div className="cart-items">
          {PRODUCTS.map((product) => {
            if(cartItems[product.id] !== 0) {
              return <CartItem data={product}/>
            }
          })}
        </div>
      </div>
    </div>
  )
}
