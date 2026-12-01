import { useEffect, useState } from "react";
import { actualizarProducto, readProductos } from "../../services/ProductosServices";
import { crearProducto } from "../../services/ProductosServices";
import styles from "./Gestion.module.css";
import FormularioProducto from "../FormulariosProductos/FormularioProductos";
import ListadoProductos from "../../ListadoProductos/ListadoProductos";

const estadoInicialForm = {
  id: "",
  nombre: "",
  precio: "",
  stock: "",
  imagen: "",
  detalles: "",
  oferta: false,
};

function Gestion() {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [datosForm, setDatosForm] = useState(estadoInicialForm);
    const [productoAEditar, setProductoAEditar] = useState(null);

    useEffect(() => {
    if (productoAEditar) {
        setDatosForm({
            id: productoAEditar.id,
            nombre: productoAEditar.nombre ?? "",
            precio: String(productoAEditar.precio ?? ""),
            stock: String(productoAEditar.stock ?? ""),
            imagen: productoAEditar.imagen ?? "",
            detalles: productoAEditar.detalles ?? "",
            oferta: productoAEditar.oferta ?? false
        });
    } else {
        setDatosForm(estadoInicialForm);
    }
}, [productoAEditar]);

    const handleChange = (evento) => {
        const {name, value, type, checked} = event.target;
        setDatosForm((prev) => ({
            ...prev, [name]:type === 'checkbox' ? checked:value
        }));
    };
    const manejarEditar = (producto) => {
    setProductoAEditar({ ...producto });
};

    const cancelarEdicion = () => {
    setProductoAEditar(null);
};

    const editionMode = Boolean (productoAEditar);

    useEffect(() => {
        const cargarProductos = async () => {
            try {
                const datos = await readProductos();
                setProductos(datos);
            } catch (error) {
                setError(error.message);
            } finally {
                setCargando(false);
            }
        };

        cargarProductos();
    }, []);

    const handleChangeOutput = async (evento) => {
        evento.preventDefault();

        const producto = {
            id: datosForm.id.trim(),
            nombre: datosForm.nombre.trim(),
            precio: Number(datosForm.precio),
            stock: Number(datosForm.stock),
            imagen: datosForm.imagen.trim(),
            detalles: datosForm.detalles.trim(),
            oferta: datosForm.oferta,
        };

        if (
            !producto.id ||
            !producto.nombre ||
            datosForm.precio.trim() === "" ||
            !Number.isFinite(producto.precio) ||
            producto.precio <= 0 ||
            datosForm.stock.trim() === "" ||
            !Number.isFinite(producto.stock) ||
            !Number.isInteger(producto.stock) ||
            producto.stock < 0
        ) {
            alert("Verifique los datos ingresados.");
            return;
        }

        try {
            if (productoAEditar) {

                                        const actualizado = await actualizarProducto(producto);

                                        setProductos((prev)=>
                                        prev.map((prod) => prod.id === actualizado.id ? actualizado : prod)
                                        );
                
                                        setProductoAEditar(null);

                                        alert("Producto actualizado correctamente");
                                    }else
                                    {

                                        const creado = await crearProducto(producto);
                                        if(!creado) {
                                        alert('Ya existe un producto con ese Id')
                                    }

                                 return;
                                 }

            setProductos((prev) => [...prev, creado]);
            setDatosForm(estadoInicialForm);
            alert("Producto creado correctamente.");
        } catch (error) {
            console.error(error);
            alert("No se pudo guardar el producto.");
        }
    };

    if (cargando) {
        return <p>Cargando productos...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    
    return (
        //<FormularioProducto
        //    datosForm={datosForm}
          //  handleChange={handleChange}
            //handleChangeOutput={handleChangeOutput}
            //editionMode={editionMode}
            //onCancelar={cancelarEdicion}
        ///>
        <ListadoProductos
            productos={productos}
            onEditar={manejarEditar}
            />
    );
}

export default Gestion;