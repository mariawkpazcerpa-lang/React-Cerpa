export const ProductFormUI = ({
    product,
    previewUrl = "",
    isEditing = false,
    errors,
    loading,
    onChange,
    onFileChange,
    onSubmit,
}) => {
    return (
        <section>
            <form className="product-form" onSubmit={onSubmit}>
                <h2>{isEditing ? "Modificar producto." : "Agregar nuevo producto."}</h2>
                <div>
                    <label>Nombre:</label>
                    <input
                        type="text"
                        name="name"
                        value={product.name}
                        onChange={onChange}
                    />
                    {errors.name && <p className="error">{errors.name}</p>}
                </div>
                 <div>
                    <label>Precio:</label>
                    <input
                        type="number"
                        name="price"
                        value={product.price}
                        onChange={onChange}
                    />
                    {errors.price && <p className="error">{errors.price}</p>}
                </div>
                <div>
                    <label>Categoría:</label>
                    <input
                        type="text"
                        name="category"
                        value={product.category}
                        onChange={onChange}
                    />
                    {errors.category && <p className="error">{errors.category}</p>}
                </div>
                <div>
                    <label>Descripción:</label>
                    <input
                        type="text"
                        name="description"
                        value={product.description}
                        onChange={onChange}
                    />
                    {errors.description && <p className="error">{errors.description}</p>}
                </div>
                <div>
                    <label>Imagen:</label>
                    {previewUrl && (
                        <img
                            src={previewUrl}
                            alt={product.name || "Imagen del producto"}
                            className="product-preview"
                        />
                    )}
                    <input
                        type="file"
                        accept="image/*"
                        onChange={onFileChange}
                    />
                    {errors.file && <p className="error">{errors.file}</p>}
                </div>
                <button className="btn bg-primary" type="submit" disabled={loading}>
                    {loading ? "Guardando...": "Guardar"}
                </button>
                {errors.general && <p className="error">{errors.general}</p>}
            </form>
        </section>
    );
};