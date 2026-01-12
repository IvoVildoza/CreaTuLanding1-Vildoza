import React from 'react'
import CartWidget from '../CartWidget/CartWidget'
import "./NavBar.css"

const NavBar = () => {
  return (
    <header>
        <h1>Razor Store</h1>
        <nav>
            <ul>
                <li>Modelos</li>
                <li>Contacto</li>
                <li>Ofertas</li>
            </ul>
            </nav>

            <CartWidget/>
    </header>
  )
}

export default NavBar