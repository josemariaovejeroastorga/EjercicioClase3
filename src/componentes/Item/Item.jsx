import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useState } from 'react';
export function Item({ id, nombre, precio, stock, imagen }) {
const producto = { id, nombre, precio, stock, imagen };
// Traemos la función del contexto
const { addToCart, getCantidadActual } = useCart();
const [cantidad, setCantidad] = useState(0);
// Obtenemos la cantidad YA existente en el carrito desde el contexto
const cantidadActual = getCantidadActual(producto.id);
// Funcion incrementar y decrementar
const handleAddToCart = () => {
addToCart(producto, cantidad);
//alert(`Agregaste ${cantidad} unidades de ${nombre} al carrito.`);
};
const [esFavorito, setEsFavorito] = useState(false);
const marcarComoFavorito = () => {
setEsFavorito(!esFavorito);
};
return (
<div className="card-producto">
{/* --- Modificamos unicamente la parte del contador--- */}
<div style={{ display: 'flex', alignItems: 'center', justifyContent:
'center', margin: '10px 0' }}>
<button onClick={decrementar}>-</button>
{/* --- Acá le pasamos la cantidad Actual que tenemos en el carrito---
*/}

<p style={{ margin: '0 15px', fontWeight: 'bold'
}}>{cantidadActual}</p>
<button onClick={incrementar}>+</button>
</div>
<button onClick={handleAddToCart}>
{/* --- Esto es siempre de a uno --- */}
Agregar {cantidad} al carrito
</button>
</div>
);
}
export default Item;