import { useState, useEffect } from "react";
import { Item } from "../Item/Item";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/productService";
import "./SearchBar.css"



export function SearchBar({onSelectProduct}) {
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
    const handleSelect = (item) => {
        if (typeof onSelectProduct === "function"){
        onSelectProduct(item);
        setQuery("")
        }
    };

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
          {filtered.map((item) => (
            <li key={item.id}>
              {typeof onSelectProduct === "function" ? (
                <button
                type="button"
                className="search-result-btn"
                onClick={() => handleSelect(item)}
                >
                  {item.name}
                </button>
            ) : (
              <Link to={`/product/${item.id}`}>
                    {item.name}
              </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
