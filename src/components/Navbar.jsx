import { ShoppingCart } from 'phosphor-react'
import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div className='navbar'>
      <div className='links'>
        <Link to="/">Online Shop</Link>
        <Link to="/cart">
            <ShoppingCart size={32}/>
        </Link>
      </div>
    </div>
  )
}
