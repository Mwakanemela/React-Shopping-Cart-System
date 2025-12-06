import React, { createContext, useState } from 'react'
import {PRODUCTS} from "../products"

export const ShopContext = createContext(null)

//set default cart to 0
const setDefaultCart = () => {
  let cart = {}
  for (var i = 1; i < PRODUCTS.length + 1; i++) {
      cart[i] = 0
  }

  return cart
}

const ShopContextProvider = (props) => {

  const [cartItems, setCartItems] = useState(setDefaultCart())
  const addToCart = (itemId) => {
    setCartItems((previousItem) => ({...previousItem, [itemId]: previousItem[itemId] + 1}))
  }
  const removeFromCart = (itemId) => {
    setCartItems((previousItem) => ({...previousItem, [itemId]: previousItem[itemId] - 1}))
  }

  const updateCartItemCount = (newAmount, itemId) => {
    setCartItems((previousItem) => ({...previousItem, [itemId]:newAmount}))
  }

  const totalCartAmount = () => {
    let totalAmount = 0
    for(const item in cartItems) {
      if(cartItems[item] > 0) {
        let itemInfo = PRODUCTS.find((product) => product.id === Number(item))
        totalAmount += cartItems[item] * itemInfo.price
      }
    }
    return totalAmount
  }
  const contextValue = {cartItems, addToCart, removeFromCart, updateCartItemCount, totalCartAmount}
  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  )
}

export default ShopContextProvider
