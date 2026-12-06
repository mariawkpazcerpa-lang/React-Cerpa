import CartWidget from "/src/assets/cart.png";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Nav.css";



export const Nav = () => {

    const { getTotalItems } = useCart();
    const totalItems = getTotalItems();

    return (
        <nav className="nav">
            <ul className="nav">
                <li>
                    <Link to="/">Inicio</Link>
                </li>
                <li>
                    <Link to="/About">
                        Nosotros
                    </Link >
                </li>
                <li>
                    <Link to="/Cart">
                        <img src={CartWidget} alt="Carrito"/>
                        {totalItems > 0 && <span className="incart">{getTotalItems}</span>}
                    </Link>
                </li>
            </ul>
        </nav>
    );
}
export default Nav;