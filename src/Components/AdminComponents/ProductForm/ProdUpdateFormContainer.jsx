import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ProductFormUI } from "./ProductFormUI";
import { validateProduct } from "../../../utils/validateProduct";
import { uploadImage } from "../../../services/uploadImage";
import { updateProduct } from "../../../services/productService";
import { Helmet } from 'react-helmet-async';
import { SearchBar } from "../../SearchBar/SearchBar";
import "./ProductFormContainer.css";

export const ProdUpdateFormContainer = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [file, setFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState("");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [product, setProduct] = useState({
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
            description: selectedProduct.description ?? "",
        });
        setPreviewUrl(selectedProduct.image ?? selectedProduct.imageUrl ?? "");
        setFile(null);
        setErrors({});
    }, [selectedProduct]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const chosenFile = e.target.files?.[0] || null;
        if (!chosenFile) return;

        setFile(chosenFile);
        setPreviewUrl(URL.createObjectURL(chosenFile));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedProduct) return;

        setErrors({});
        setLoading(true);
        const newErrors = validateProduct(
                {
                    ...product,
                    file,
                    previewUrl,
                    image: selectedProduct.image ?? selectedProduct.imageUrl ?? "",
                    ignoreEmptyImage: true,
                },
                { isUpdate: true }
            );
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setLoading(false);
            return;
        }

        try {
            let imageUrl = selectedProduct.image ?? selectedProduct.imageUrl ?? "";
            if (file) {
                imageUrl = await uploadImage(file);
            }

            const productData = {
                ...product,
                price: Number(product.price),
                image: imageUrl,
            };

            await updateProduct(selectedProduct.id, productData);
            setFile(null);
            navigate(`/admin/products/success/${selectedProduct.id}`, { replace: true , state:{ action: "updated",},});
        } catch (error) {
            setErrors({ general: error.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="admin-update-container">
            <Helmet>
                <title>Editar Producto | Admin Oniric</title>
                <meta name="description" content="Modificar datos de una prenda existente en Oniric." />
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            <div className="search-wrapper">
                <SearchBar onSelectProduct={setSelectedProduct}/>
            </div>

            {selectedProduct && (
                <ProductFormUI
                    product={product}
                    previewUrl={previewUrl}
                    errors={errors}
                    loading={loading}
                    onChange={handleChange}
                    onFileChange={handleFileChange}
                    onSubmit={handleSubmit}
                />
            )}
        </section>
    );
};