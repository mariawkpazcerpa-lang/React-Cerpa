import "./Footer.css"
import { Link } from "react-router-dom"; 

export const Footer = () => {
    const anioActual = new Date().getFullYear();
    return (
        <footer>
           <div className="footer">
        <div className="footer-contact">
          <span>WhatsApp: +54 9 11 0000-0000</span>
          <span>Email: onirictienda@gmail.com</span> 
          <span>Instagram: @oniric_clothes</span>
        </div>
        <div className="footer-copy">
            <p>© {anioActual} OniricClothes. Todos los derechos reservados.</p>
        </div>
      </div>
        </footer>
    );
};
   
    
        


