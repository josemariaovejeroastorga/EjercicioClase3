import { useCart } from "../Context/CartContext";
import { Link, Navigate, useNavigate } from "react-router-dom";
import styles from './Cart.module.css'

const Cart = () => {
    const { cart, clearCart, getCartTotal } = useCart();
    const navigate=useNavigate();
    const handleCheckOut = () => {
    clearCart();
    alert("Gracias por su compra!!!");
    navigate("/")
    };
    if (cart.length === 0) {
        return (
            <div className={styles.Cart}>
                <h1>El carrito está vacío</h1>
                <p>Agrega productos para continuar la compra.</p>
                <Link to="/componentes/Productos" className={styles.button}>
                Ver Productos
                </Link>
            </div>
        );
    }
    return (
        <div className={styles.Cart}>
            <h1>Carrito de Compras</h1>
            {cart.map(item => (
                <div key={item.id} className="cart-item">
                    <h4>{item.nombre}</h4>
                    <p>Cantidad: {item.quantity}</p>
                    <p>Precio unitario: ${item.precio}</p>
                    <p>Subtotal: ${item.precio * item.quantity}</p>
                </div>
            ))}
            <h3>Total a pagar: ${getCartTotal()}</h3>
            <button onClick={clearCart} className={styles.Link}>Vaciar Carrito</button>
            <button onClick={handleCheckOut} className={styles.Link}>
            Finalizar compra
            </button>
        
        </div>
    );
};
export default Cart;