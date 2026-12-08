import { useState } from "react";
import CartWidget from "/src/assets/cart.png";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { SearchBar } from "../SearchBar/SearchBar";
import "./Nav.css";



export const Nav = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const { getTotalItems } = useCart();
    const totalItems = getTotalItems();

    const toggleMenu = () => setMenuOpen((prev) => !prev);
    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="nav">
            <button 
            className="menu-hamburguesa" 
            type="button"
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            onClick={toggleMenu}>☰</button> 
            <div className={`nav-menu ${menuOpen ? "is-open" : ""}`} id="navbarNav">
                <ul className="nav-1">
                    <li>
                        <Link to="/" onClick={closeMenu}>
                            Inicio
                        </Link>
                    </li>
                    <li>
                        <Link to="/About" onClick={closeMenu}>
                            Nosotros
                        </Link >
                    </li>
                    <li>
                        <SearchBar />
                    </li>
                </ul>
            </div>
            <div className="cart">
                <ul className="nav-2">
                    <li>
                        <Link to="/Cart">
                            <img src={CartWidget} alt="Carrito"/>
                            {totalItems > 0 && <span className="incart">{getTotalItems}</span>}
                        </Link>
                    </li>  
                </ul>
            </div>
        </nav>
    );
}
export default Nav;