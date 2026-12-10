import { Item } from "../Item/Item";
import { useCart } from "../../context/CartContext";
import "./ItemDetail.css";
import { Helmet } from 'react-helmet-async';


export const ItemDetail = ({ item }) => {
  const { addItem } = useCart();
  return (
    <div className="detail-wrapper">
        <Helmet>
            <title>{item?.nombre ? `${item.nombre} | Oniric` : 'Detalle de prenda | Oniric'}</title>
            <meta
              name="description"
              content={item?.descripcion || 'Descubre los detalles de esta prenda exclusiva de Oniric.'}
            />
      </Helmet>
      <Item {...item}>
        <button
          className="btn bg-primary primary"
          onClick={() => addItem(item)}
        >
          Agregar al carrito
        </button>
      </Item>
    </div>
  );
};
