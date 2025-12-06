import React, { useContext } from 'react'
import { ShopContext } from '../../context/ShopContextProvider'

const Product = (props) => {
  const {id, productName, price, productImage} = props.data
  const {addToCart, cartItems} = useContext(ShopContext)

  const cartItemAmount = cartItems[id]
  return (
    <div className='product'>
        
        <div className='product-image-container'>
          <img src={productImage} alt={productName} /> 
        </div>
        <div className='product-details'>
          <h2>{productName}</h2>   
          <p>K{price }</p>
        </div>
        <div className='add-to-cart-btn-container'>
          <button className='add-to-cart-btn' onClick={() => addToCart(id)}>Add To Cart {cartItemAmount > 0 && <>({cartItemAmount})</>}</button>
        </div>
    </div>
  )
}

export default Product
