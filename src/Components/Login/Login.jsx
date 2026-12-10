import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { Helmet } from 'react-helmet-async';
import "./Login.css";


export const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [ formData, setFormData ] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData({ ...formData, [name]: value })
    };
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await login(formData.email, formData.password);
            navigate("/admin", { replace:true });
        } catch(error) {
            alert("Error al iniciar sesión.")
        }
    };
    return(
        <section>
            <Helmet>
                <title>Iniciar Sesión Admin | Oniric</title>
                <meta name="description" content="Acceso exclusivo para administradores de Oniric." />
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>

        <form onSubmit={handleSubmit} className="login-form">

            <h2>Iniciar Sesión</h2>
            <div className="form-group">
                <label>Email</label>
                <input
                type="email"
                name="email"
                placeholder="Correo electronico"
                value={formData.email}
                onChange={handleChange}
                required
                />
            </div>
            <div className="form-group">
                <label>Password</label>
                <input
                type="password"
                name="password"
                placeholder="Contraseña"
                value={formData.password}
                onChange={handleChange}
                required
                />
            </div>
            <button className="btn bg-primary" type="submit">
                Ingresar
            </button>
        </form>
        </section>
    )
};