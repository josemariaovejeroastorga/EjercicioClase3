import styles from './TarjetaDeProductos.module.css'
import Favorito from '../Favorito/Favorito';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../Context/CartContext';

function TarjetaDeProductos({ producto }) {

  const { addToCart, getCantidadActual } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleIncrease = () => {
    if (producto.stock && quantity >= producto.stock) return;
    setQuantity((prev) => prev + 1);
  };

  const handleDecrease = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };
  const handleAddToCart = () => {
    addToCart(producto, quantity);
    alert(`Agregaste ${quantity} de ${producto.nombre} al carrito!!`);
  };
  return (
    <div className={styles.card}>
      <Favorito />
      <img
        src={producto.imagen}
        alt={producto.nombre}
        className={styles.image}
      />
      <h3 className={styles.name}>{producto.nombre}</h3>
      <h3 className={styles.name}>stock: {producto.stock}</h3>
      <p className={styles.price}>precio: usd {producto.precio}</p>
      <div className="card-producto">

        <div style={{
          display: 'flex', alignItems: 'center', justifyContent:
            'center', margin: '10px 0'
        }}>
          <button onClick={handleDecrease} disabled={quantity <= 1}>-</button>
          <p style={{
            margin: '0 15px', fontWeight: 'bold'
          }}>{quantity}</p>
          <button onClick={handleIncrease} disabled={quantity >= producto.stock}>+</button>
        </div>
        <button
          className={styles.button}
          onClick={handleAddToCart}
          disabled={producto.stock === 0}
        >
          Agregar al carrito
        </button>
        <Link
          to={`/componentes/DetallesItems/${producto.id}`}
          className={styles.button}
        >
          Mas Info
        </Link>
      </div>
      </div>
      );
  }
      export default TarjetaDeProductos;