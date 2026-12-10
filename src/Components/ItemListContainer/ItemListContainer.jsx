import { useEffect, useState } from "react";
import { ItemList } from "../ItemList/ItemList";
import { Helmet } from 'react-helmet-async';
import { getProducts } from "../../services/productService" 

export const ItemListContainer = () => {
  const [products, setProducts] = useState([]);
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((error) => setErrors(error.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Cargando...</p>;
  if (errors) return <p>{errors}</p>;

  return (
          
    <section>
      <Helmet>
            <title>Oniric | Tienda de Ropa y Catálogo</title>
            <meta
              name="description"
              content="Explora el catálogo de Oniric. Prendas únicas diseñadas para combinar estilo, comodidad y calidad."
            />
      </Helmet>
      <h1>Productos</h1>
      <ItemList products={products} />
    </section>
  );
};
