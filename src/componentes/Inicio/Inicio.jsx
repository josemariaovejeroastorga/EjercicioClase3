import DiagramaFlujoDeObra from '../DiagramaFlujoDeObra/DiagramaFlujoDeObra';
import styles from './Inicio.module.css'
function Inicio () {
    return (
        <div className={styles.encuadre}>
        <h1>Desarrollos para gestión de obra</h1>
            <p>Knowledge y expertise vinculados en procesos eficientes
            </p>
            <DiagramaFlujoDeObra/>
        </div>
    )
}


export default Inicio;