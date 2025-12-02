import React from 'react'

const Product = (props) => {
  const {id, productName, price, productImage} = props.data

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
          <button className='add-to-cart-btn'>Add To Cart</button>
        </div>
    </div>
  )
}

export default Product
