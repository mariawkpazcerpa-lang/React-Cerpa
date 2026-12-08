import { useState, useEffect } from "react";
import { Item } from "../Item/Item";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/productService";
import "./SearchBar.css"



export function SearchBar(product) {
    const [query, setQuery] = useState("");
    const [allProducts, setAllProducts] = useState([]);
    
    useEffect(() => {
        getProducts().then((data) => setAllProducts(data));
    }, []);

    
    const filtered = query.trim() === "" 
        ? [] 
        : allProducts.filter((prod) =>
            prod.name.toLowerCase().includes(query.toLowerCase())
        );

    return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Buscar producto..."
        value={query} 
        onChange={(e) =>setQuery(e.target.value)} 
      />
      {filtered.length > 0 && (
        <ul className="search-results">
          {filtered.map((product) => (
            <Link to={`/product/${product.id}`} key={product.id}>
                  <li>{product.name}</li>
            </Link>
          ))}
        </ul>
      )}
    </div>
  );
}
