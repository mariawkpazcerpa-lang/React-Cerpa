import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";
import { useAuth } from "../../../context/AuthContext";

export const Dashboard = () => {
    const { logout } = useAuth();

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h2>Panel de Administración</h2>
                <div className="header-actions">
                    <Link className="btn btn-secondary" to="/">
                        Volver a la tienda.
                    </Link>
                    <button className="btn bg-delete primary" onClick={logout}>
                        Cerrar Sesión.
                    </button>
                </div>
            </header>
            <section className="dashboard-actions">
                <h3>Acciones Rápidas</h3>
                <div className="actions-grid">
                    <div className="action">
                    <Link to="/admin/products/new" className="action-card">
                        ➕ Cargar.
                    </Link>
                    </div>
                    <div className="action">
                    <Link to="/admin/products/update" className="action-card">
                        ✏️ Modificar.
                    </Link>
                    </div>
                    <div className="action">
                    <Link to="/admin/products/delete" className="action-card">
                        🗑️ Eliminar.
                    </Link>
                    </div>
                </div>
            </section>
            <section className="dashboard-help">
                <h3>Ayuda</h3>
                <p>Desde este panel podés gestionar los productos de la tienda.</p>
            </section>
        </div>

    );
};