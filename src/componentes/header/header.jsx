import styles from './header.module.css';
import {Link} from 'react-router-dom';
import { useCart } from '../Context/CartContext';
import { useAuth } from '../Context/AuthContext';

function Header() {
    const {getCartQuantity} = useCart();
    const totalItems = getCartQuantity();
    const { user, logout } = useAuth();
    return(
        <header className={styles.header}>
            <h1>SBO - SUMANDO BUENAS OBRAS</h1>
            <h2>Entorno de gestión inteligente para obras</h2>
            <nav className={styles.nav}>
                <ul className={styles.navList}>
                    <li><Link to="/componentes/Inicio" className={styles.navLink}>Inicio</Link></li>
                    <li><Link to="/componentes/Productos" className={styles.navLink}>Productos</Link></li>
                    <li><Link to="/componentes/Directorio" className={styles.navLink}>Contacto</Link></li>
                    <ul>{ user ? (
                        <>{/* Mostrar Gestion SOLO si el usuario es admin */}
                        {user.rol === 'admin' && (
                        <li><Link to="/Gestion" style={{ color: 'black'}}>Gestion</Link></li>)}
                        <span>¡Hola, {user.email}!</span>
                        <button onClick={logout}>Cerrar Sesión</button>
                        </>
                        ) : (
                        <li><Link to="/Login">Login</Link></li>
                        )}
                    </ul>
                    <li><Link to="/componentes/Cart" className={styles.navLink}>Carrito 🛒{totalItems > 0 && <span className={styles.cartBadge}>{totalItems}</span> }</Link></li>
                </ul>
            </nav>
        </header>
    )
}
export default Header;