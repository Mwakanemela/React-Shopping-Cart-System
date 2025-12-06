import React, { useContext } from 'react'
import { ShopContext } from '../../context/ShopContextProvider'

const CartItem = (props) => {

    const {id, productName, price, productImage} = props.data
    const {cartItems, addToCart, removeFromCart, updateCartItemCount} = useContext(ShopContext)

  return (
    <div className='cart-item'>
      <div className='cart-item-image-container'>
        <img src={productImage} alt="" />
      </div>
      <div className="description">
        <p><b>{productName}</b></p>
        <p className='price'>K{price}</p>
        <div className="countHandler">
            <button className='add' onClick={()=> removeFromCart(id)}>-</button>
            <input min={0} onChange={(e)=> updateCartItemCount(e.target.value, id)}  type="number" value={cartItems[id]} />
            <button className='sub' onClick={()=> addToCart(id)}>+</button>
        </div>
      </div>
    </div>
  )
}

export default CartItem
