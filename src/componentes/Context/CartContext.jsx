import { createContext } from "react";
import { useContext } from "react";
import { useState, useMemo } from "react";
import { readCupones } from "../CuponesServices/CuponesServices";
//contexto
export const CartContext = createContext()
//consumer

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error(
            'useCart debe usarse dentro de un Provider'
        );
    }
    return context;
}
export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState([]);
    const [coupon, setCoupon] = useState(null);
    const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

    const addToCart = (product, quantity) => {
        const itemInCart = cart.find(item => item.id === product.id);
        if (itemInCart) {
            const updatedCart = cart.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            );
            setCart(updatedCart);
        }
        else {
            setCart(prevCart => [...prevCart, { ...product, quantity }]);
        }
        return
    };
    const clearCart = () => {
        setCart([]);
    };
    const getCartQuantity = () => {
        return cart.reduce((acc, item) => acc + item.quantity, 0);
    };
    const getCartTotal = () => {
        return cart.reduce((acc, item) => acc + item.precio * item.quantity,
            0);
    }

    const applyCoupon = async (inputCode) => {
        const cleanCode = inputCode.trim();
        if (!cleanCode) {
            return { success: false, message: 'Ingresa un código de cupón' };
        }

        setIsApplyingCoupon(true);
        try {
            const cupones = await readCupones();

            const matched = cupones.find(
                (c) =>
                    c.code?.toLowerCase() === cleanCode.toLowerCase() ||
                    c.id?.toLowerCase() === cleanCode.toLowerCase()
            );

            if (!matched) {
                return { success: false, message: 'Cupón no encontrado o inválido' };
            }

            const normalizedType = matched.type?.toLowerCase();
            const numericValue = Number(matched.value);

            if (!normalizedType || Number.isNaN(numericValue) || numericValue <= 0) {
                return { success: false, message: 'Configuración de cupón inválida' };
            }

            setCoupon({
                id: matched.id,
                code: matched.code || matched.id,
                type: normalizedType, // 'percentage' o 'fixed'
                value: numericValue,
            });

            return { success: true, message: '¡Cupón aplicado!' };
        } catch (error) {
            console.error('Error al validar cupón:', error);
            return { success: false, message: 'Error al consultar los cupones' };
        } finally {
            setIsApplyingCoupon(false);
        }
    };

    const removeCoupon = () => {
        setCoupon(null);
    };

    const subtotal = useMemo(() => {
        return cart.reduce((acc, item) => acc + item.precio * item.quantity, 0);
    }, [cart]);

    const discountAmount = useMemo(() => {
        if (!coupon) return 0;

        if (coupon.type === 'percentage') {
            return (subtotal * coupon.value) / 100;
        }

        if (coupon.type === 'fixed') {
            return Math.min(subtotal-coupon.value, subtotal);
        }

        return 0;
    }, [subtotal, coupon]);

    const total = Math.max(0, subtotal - discountAmount);
return (
    <CartContext.Provider
        value={{
            cart,
            addToCart,
            clearCart,
            getCartQuantity,
            getCartTotal,
            coupon,
            isApplyingCoupon,
            applyCoupon,
            removeCoupon,
            subtotal,
            discountAmount,
            total,
        }
        }>
        {children}
    </CartContext.Provider>
);
}