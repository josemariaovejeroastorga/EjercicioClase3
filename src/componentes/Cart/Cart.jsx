import { useCart } from "../Context/CartContext";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Discount } from "../Discount/Discount";
import styles from './Cart.module.css'

const Cart = () => {
    const { cart, clearCart, getCartTotal, discountAmount, coupon, total, subtotal } = useCart();
    const navigate=useNavigate();
    const [showDiscount, setShowDiscount] = useState(false);
    const toggleDiscount = () => {
        setShowDiscount((prev) => !prev);
    };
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
             <div>
            <button type="button" className={styles.button} onClick={toggleDiscount}>
            {coupon ? `Cupón (${coupon.code})` : 'Descuento'}
            </button>
            </div>
            {(showDiscount || coupon) && (
            <Discount onClose={() => setShowDiscount(false)} />
            )}
            <div className="cart-summary">
            {coupon ? (
                <>
                    <p>Subtotal: ${subtotal.toFixed(2)}</p>
                    <p>Descuento ({coupon.code}): -${discountAmount.toFixed(2)}</p>
                    <h3>Total con descuento: ${total.toFixed(2)}</h3>
                </>
                ) : (
                <h3>Total: ${subtotal}</h3>
            )}
            
            </div>
            
            <button onClick={clearCart} className={styles.Link}>Vaciar Carrito</button>
            <button onClick={handleCheckOut} className={styles.Link}>
            Finalizar compra
            </button>
        
        </div>
    );
};
export default Cart;