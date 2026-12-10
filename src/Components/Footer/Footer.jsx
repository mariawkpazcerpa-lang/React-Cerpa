import "./Footer.css"
import { BsInstagram } from "react-icons/bs";
import { BsFillEnvelopeAtFill } from "react-icons/bs";
import { BsWhatsapp } from "react-icons/bs"; 


export const Footer = () => {
    const anioActual = new Date().getFullYear();
    return (
        <footer>
           <div className="footer">
        <div className="footer-contact">
          <span><BsWhatsapp />       +54 9 11 0000-0000</span>
          <span><BsFillEnvelopeAtFill />     onirictienda@gmail.com</span> 
          <span><BsInstagram />        @oniric_clothes</span>
        </div>
        <div className="footer-copy">
            <p>© {anioActual} OniricClothes. Todos los derechos reservados.</p>
        </div>
      </div>
        </footer>
    );
};
   
    
        


