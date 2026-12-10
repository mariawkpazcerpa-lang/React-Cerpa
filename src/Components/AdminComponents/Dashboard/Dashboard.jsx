import { Link, useNavigate } from "react-router-dom";
import { BsUpload } from "react-icons/bs";
import { Helmet } from 'react-helmet-async';
import { BsTrash3 } from "react-icons/bs";
import { BsPencilSquare } from "react-icons/bs";
import { Container, Row, Col } from 'react-bootstrap';
import "./Dashboard.css";
import { useAuth } from "../../../context/AuthContext";


export const Dashboard = () => {
    const { logout } = useAuth();

    return (
        <div className="dashboard">
            <Helmet>
                <title>Panel de Administración | Oniric</title>
                <meta name="description" content="Gestión de catálogo y productos de Oniric." />
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            <header className="dashboard-header">
                <Container>
                    <Row className="align-items-center g-2 flex-nowrap flex-md-wrap">
                        <Col xs={12} md={6}>
                            <h2 className="mb-0">Panel de Administración</h2>
                        </Col>
                        
                        <Col xs={12} md={6} >
                        <div className="d-flex  g-2 flex-nowrap flex-md-wrap">
                            <Link className="btn btn-secondary w-100 text-truncate" to="/">
                                Volver a la tienda.
                            </Link>
                        
                            <button className="btn bg-delete primary w-100 text-truncate" onClick={logout}>
                                Cerrar Sesión.
                            </button>
                        </div>
                        </Col>
                        
                    </Row>
                </Container>
            </header>
            <section className="dashboard-actions">
                <h3>Acciones Rápidas</h3>
                <div className="actions-grid">
                    <div className="action">
                    <Link to="/admin/products/new" className="action-card">
                        <BsPencilSquare/> Cargar.
                    </Link>
                    </div>
                    <div className="action">
                    <Link to="/admin/products/update" className="action-card">
                        <BsUpload/> Modificar.
                    </Link>
                    </div>
                    <div className="action">
                    <Link to="/admin/products/delete" className="action-card">
                        <BsTrash3/> Eliminar.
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