import React from 'react'

const CartItem = (props) => {

    const {id, productName, price, productImage} = props.data
  return (
    <div className='cart-item'>
      <div className='cart-item-image-container'>
        <img src={productImage} alt="" />
      </div>
      <div className="description">
        <p><b>{productName}</b></p>
        <p className='price'>K{price}</p>
      </div>
    </div>
  )
}

export default CartItem
