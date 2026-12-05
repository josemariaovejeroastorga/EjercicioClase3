import { useState } from "react";
import { useCart } from "../Context/CartContext";
import styles from "./Discount.module.css"

export const Discount = ({ onClose }) => {
  const { coupon, isApplyingCoupon, applyCoupon, removeCoupon } = useCart();
  const [code, setCode] = useState('');
  const [feedback, setFeedback] = useState(null);

  const handleApply = async (e) => {
    e.preventDefault();
    const result = await applyCoupon(code);
    setFeedback(result);

    if (result.success) {
      setCode('');
    }
  };

  const handleRemove = () => {
    removeCoupon();
    setFeedback(null);
  };

  return (
    <div className="discount-box">
      {!coupon ? (
        <form onSubmit={handleApply}>
          <input
            type="text"
            placeholder="Ingresa tu código de cupón"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            disabled={isApplyingCoupon}
          />
          <button type="submit" className={styles.button} disabled={isApplyingCoupon}>
            {isApplyingCoupon ? 'Validando...' : 'Aplicar'}
          </button>
          {onClose && (
            <button type="button" className={styles.button} onClick={onClose}>
              Cancelar
            </button>
          )}
        </form>
      ) : (
        <div className="discount-active">
          <span>
            Cupón <strong>{coupon.code}</strong> ({coupon.value}
            {coupon.type === 'percentage' ? '%' : ''})
          </span>
          <button type="button" className={styles.button} onClick={handleRemove}>
            Quitar
          </button>
        </div>
      )}

      {feedback && <p>{feedback.message}</p>}
    </div>
  );
};