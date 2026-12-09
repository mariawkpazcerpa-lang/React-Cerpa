export const validateProduct = (product,{ isUpdate = false } = {}) => {
    const errors = {};

    if(!product.name?.trim()) {
        errors.name = " El nombre del producto es obligatorio";
    };

    if(!product.price || Number(product.price) <= 0) {
        errors.price = "El precio del procucto debe ser mayor a 0";
    };

    if(!product.description?.trim()) {
        errors.description = "La descripción del producto es obligatoria";
    }
    if(!product.category?.trim()) {
        errors.category = "La categoría del producto es obligatoria";
    }
    const shouldSkipImageCheck = Boolean(
        product.ignoreEmptyImage ||
        product.skipFileRequired ||
        (isUpdate && (product.previewUrl || product.image || product.imageUrl))
    );

    if (!product.file && !shouldSkipImageCheck) {
        errors.file = "Debe seleccionar una imagen para el producto";
    }

    return errors;
};