import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { deleteProduct } from "../../../services/productService";
import { SearchBar } from "../../SearchBar/SearchBar";
import { Helmet } from 'react-helmet-async';
import "./ProductFormContainer.css";

export const ProdDeleteFormContainer = () => {
    const navigate = useNavigate();
    const [deleting, setDeleting] = useState(false);
    const [errors, setErrors] = useState({});
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [previewUrl, setPreviewUrl] = useState("");
    const [file, setFile] = useState(null);
    const [product, setProduct] =  useState({
        name: "",
        price: "",
        category: "",
        description: "",
    });
       

    useEffect(() => {
        if (!selectedProduct) return;

        setProduct({
            name: selectedProduct.name,
            price: selectedProduct.price,
            category: selectedProduct.category,
            description: selectedProduct.description,
        });
        setPreviewUrl(selectedProduct.image ?? selectedProduct.imageUrl ?? "");
        setFile(null);
        setErrors({});
    }, [selectedProduct]);

    const handleSelect = (item) => {
        setSelectedProduct(item);
        setErrors("");
    };

    const handleDelete = async () => {
        if (!selectedProduct?.id || deleting) return;

        setDeleting(true);
        setErrors("");

        try {
            await deleteProduct(selectedProduct.id);
            setSelectedProduct(null);
             navigate(`/admin/products/success/${selectedProduct.id}`, { replace: true  , state:{ action: "deleted",},});
        } catch(error) {
            console.error("Error al eliminar producto: ", error)
        } finally {
            setDeleting(false)
        }
    }
    return (
        <section className="admin-delete-container">
            <Helmet>
                <title>Eliminar Producto | Admin Oniric</title>
                <meta name="description" content="Eliminar una prenda del catálogo de Oniric." />
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            <div className="search-wrapper">
                <SearchBar onSelectProduct={handleSelect} />
            </div>

            {selectedProduct && (
                <div className="delete-confirmation-card">
                    <h3>Confirmar eliminación</h3>
                    <p>
                        Vas a eliminar <strong>{selectedProduct.name}</strong> (
                        {selectedProduct.category} — ${selectedProduct.price}).
                    </p>

                    {(selectedProduct.image || selectedProduct.imageUrl) && (
                        <img
                            src={selectedProduct.image ?? selectedProduct.imageUrl}
                            alt={selectedProduct.name}
                            className="delete-preview-img"
                        />
                    )}

                    {errors.general && <p className="error">{errors.general}</p>}

                    <div className="delete-actions">
                        <button
                            type="button"
                            onClick={() => setSelectedProduct(null)}
                            disabled={deleting}
                        >
                            Cancelar
                        </button>
                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={deleting}
                        >
                            {deleting ? "Eliminando..." : "Eliminar producto"}
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};