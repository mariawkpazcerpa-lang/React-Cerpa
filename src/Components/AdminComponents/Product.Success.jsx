import {Link, useParams} from "react-router-dom";
import "./ProductSuccess.css";

export const ProductSuccess = () => {
    const {id} =  useParams();

    return(
        <section className="success-page">
            <div clasName="success-icon">✅</div>

            <h2>Producto cargado con éxito</h2>
            <p>ID del producto: {id}</p>
            <p>Puede cargar otro producto haciendo clic en el boton.</p>

            <div className="success-actions">
                <Link className="btn bg-success primary" to="/admin">
                    Cargar otro producto
                </Link>
            </div>
        </section>
    )
};