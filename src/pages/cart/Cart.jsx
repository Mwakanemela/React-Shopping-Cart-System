import React, { useContext } from 'react'
import { PRODUCTS } from '../../products'
import CartItem from './CartItem'
import { ShopContext } from '../../context/ShopContextProvider'
import "./cart.css"
import { useNavigate } from 'react-router-dom'

export default function Cart() {
  const {cartItems, totalCartAmount} = useContext(ShopContext)
  const totalAmount = totalCartAmount()

  const navigate = useNavigate()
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
        {totalAmount > 0 ? 
        <div className="checkout">
          
          <p>Total: K{totalAmount}</p>
          <button onClick={()=>navigate("/")}>Continue Shopping</button>
          <button>Checkout</button>
        </div>

        : <h1>Your Cart is Empty</h1> }
      </div>
    </div>
  )
}
