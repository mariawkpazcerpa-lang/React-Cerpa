import "./Footer.css"
import Instagram from "../../assets/001-instagram.png"
import Whatsapp from "../../assets/002-whatsapp.png"
import Email from "../../assets/003-correo.png"
import { Link } from "react-router-dom"; 

export const Footer = () => {
    const anioActual = new Date().getFullYear();
    return (
        <footer>
           <div className="footer">
        <div className="footer-contact">
          <span><img src={Whatsapp} className="icon" alt="WhatsApp:" />       +54 9 11 0000-0000</span>
          <span><img src={Email} className="icon" alt="Email:" />     onirictienda@gmail.com</span> 
          <span><img src={Instagram} className="icon" alt="Instagram:" />     @oniric_clothes</span>
        </div>
        <div className="footer-copy">
            <p>© {anioActual} OniricClothes. Todos los derechos reservados.</p>
        </div>
      </div>
        </footer>
    );
};
   
    
        


