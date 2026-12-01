import TarjetaDeProductos from '../TarjetaDeProductos/TarjetaDeProductos';
import styles from './Productos.module.css';
import { useState, useEffect } from 'react';
import { readProductos } from '../../services/ProductosServices';

function Productos({ Mensaje }) {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);
  useEffect(() => {
    readProductos()
    .then((datos)=>{
      setProductos(datos);
    })
.catch ((error) => {
      setError(error.message);
    })
    .finally(() => {
      setCargando(false);
    });
}, []);
if (cargando) {
  return <p>Cargando productos, por favor espere...</p>;
  }
if (error) {
  return <p>Error: {error}</p>;
}
return (
  
  <div className={styles.contenedor}>

    <h1 className={styles.titulo}>
      {Mensaje}
    </h1>

    <div className={styles.grid}>
      {productos.map(p => (
        <TarjetaDeProductos
          key={p.id}
          producto={p}
        />
      ))}
    </div>

  </div>
);
}

export default Productos;