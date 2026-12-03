import styles from "./FormularioProductos.module.css"
const ajustarAltura = (e) => {
  e.target.style.height = "auto";
  e.target.style.height = `${e.target.scrollHeight}px`;
};
function FormularioProducto ({datosForm, handleChangeInput, handleChangeOutput, handleChangeImage,
    editionMode=false, onCancelar}){
    return(
        //{loading && (<p>Subiendo imagen, por favor esperá ...</p>)}
            <form onSubmit={handleChangeOutput} className={styles.formulario}>
                <h3> { editionMode ? "Editar producto" : "Agregar nuevo producto"}</h3>
                <div className={styles.campo}>
                            <label htmlFor="id">ID:</label>
                            <input 
                                id="id"
                                type="text"
                                name="id"
                                placeholder="Pre"
                                value={datosForm.id}
                                onChange={handleChangeInput}
                                disabled={editionMode}
                                required
                            />
                </div>
                
                <div className={styles.campo}>
                            <label htmlFor="nombre">Nombre:</label>
                            <input
                                id="nombre"
                                type="text"
                                name="nombre"
                                placeholder="Módulo Premium"
                                value={datosForm.nombre}
                                onChange={handleChangeInput}
                                required
                            />
                </div>
                <div className={styles.campo}>
                            <label htmlFor="precio">Precio:</label>
                            <input
                                id="precio"
                                type="number"
                                placeholder="Ej: 205"
                                name="precio"
                                value={datosForm.precio}
                                onChange={handleChangeInput}
                                min='0.01'
                                step='0.01'
                                required
                             />
                </div>
                <div className={styles.campo}>
                            <label htmlFor="stock">Stock:</label>
                            <input  
                                id="stock"
                                type="number"
                                placeholder="Ej: 75"
                                name="stock"
                                value={datosForm.stock}
                                onChange={handleChangeInput}
                                min='0'
                                step='1'
                                required
                            />
                </div>
                <div className={styles.campo}>
                            <label htmlFor="imagen">Imagen:</label>
                            <input  
                                id="imagen"
                                type="file" 
                                placeholder="módulo premium.jpg"
                                name="imagen"
                                onChange={handleChangeImage}
                            />
                </div>
                <div className={styles.campoDetalles}>
                <label htmlFor="detalles">Detalles:</label>
                <textarea
                    id="detalles"
                    name="detalles"
                    value={datosForm.detalles}
                    onChange={handleChangeInput}
                    onInput={ajustarAltura}
                    rows='3'
                    placeholder="Ingresá los detalles del producto"
                />
            </div>

            <div>
                <label htmlFor="oferta">Producto en oferta:</label>
                <input
                    id="oferta"
                    type="checkbox"
                    name="oferta"
                    checked={datosForm.oferta}
                    onChange={handleChangeInput}
                />
            </div>
            
        
                <div className={styles.divbutton}>
                    <button type="submit">
                        {editionMode ? "Actualizar Producto" : "Guardar producto"}
                    </button>
                    {editionMode && (
                        <button type="button" onClick={onCancelar}>Cancelar edición</button>
                    )}
                </div>
        </form>
    )
}
export default FormularioProducto