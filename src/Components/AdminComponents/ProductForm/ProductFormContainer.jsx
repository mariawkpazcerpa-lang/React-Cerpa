import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProductFormUI } from "./ProductFormUI";
import { validateProduct } from "../../../utils/validateProduct";
import { uploadImage } from "../../../services/uploadImage";
import { createProduct } from "../../../services/productService";
import { Helmet } from 'react-helmet-async';

import "./ProductFormContainer.css"

export const ProductFormContainer = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [file, setFile] = useState(null);
    const [product, setProduct] = useState({
        name: "",
        price: "",
        category: "",
        description: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct({ ...product, [name]: value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0] || null;
        setFile(file)
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setLoading(true);

        const newErrors = validateProduct({ ...product, file });
        if(Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setLoading(false);
            return;
        }
        try {
            console.log("1. Subiendo imagen...", file);
            const imageUrl = await uploadImage(file);
            console.log("2. Imagen subida:", imageUrl);

            const productData ={
                ...product,
                price: Number(product.price),
                image: imageUrl,
            };
            console.log("3. Guardando producto...", productData);
            const id = await createProduct(productData);
            console.log("4. Producto creado con ID:", id);
            setFile(null);

            navigate(`/admin/products/success/${id}`, {replace:true  , state:{ action: "created",},})
        } catch (error) {
            console.error("5. Error en handleSubmit:", error);
            setErrors({ general: error.message });
        } finally {
            setLoading(false);
        }
    }; 
    return (
        <section>
        <Helmet>
            <title>Crear Producto | Admin Oniric</title>
            <meta name="description" content="Agregar una nueva prenda al catálogo de Oniric." />
            <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <ProductFormUI
        product={product}
        errors={errors}
        loading={loading}
        onChange={handleChange}
        onFileChange={handleFileChange}
        onSubmit={handleSubmit}
        />
        </section>
    );
};

