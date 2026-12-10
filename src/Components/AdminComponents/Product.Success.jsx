import { Col, Row, Container } from "react-bootstrap"
import { useLocation, Link, useParams } from "react-router-dom";

import "./ProductSuccess.css";

export const ProductSuccess = () => {
    const {id} =  useParams();
    const { state } = useLocation();

    const action = state?.action || "";
    const productName = state?.productName || `producto #${id}`;

    const messages = {
        created: `El producto "${productName}" se creó con éxito.`,
        updated: `El producto "${productName}" se modificó con éxito.`,
        deleted: `El producto "${productName}" se eliminó con éxito.`,
    };

    return(
        <section className="success-page">

            <h2>{messages[action] || defaultMessage}</h2>
            <p>ID del producto: {id}</p>
            <p>Puede cargar otro producto haciendo clic en el boton.</p>

            <div className="success-actions mt-3">
                <div className="d-flex flex-column flex-md-row gap-2 justify-content-center">
                        <Link className="btn bg-success primary " to="/admin">
                            Cargar otro producto
                        </Link>
                    
                        <Link className="btn bg-success primary " to="/admin/dashboard">
                            Menú Principal.
                        </Link>
                </div>  
            </div>
        </section>
    )
};