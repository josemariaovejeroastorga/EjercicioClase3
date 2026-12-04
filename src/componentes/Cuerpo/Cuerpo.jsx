import styles from './Cuerpo.module.css'
function Cuerpo () {
    return (
        <div className={styles.descripcion}>
            <p>Entorno de gestión inteligente SBO.egi es un dashboard de control de gestión de obras amigable con los futuros usuarios.
            Con el uso vas a ir identificando caminos críticos, inconsistencias y contradicciones conceptuales que suceden enlos procesos de análisis.
            Como también vas a poder mirar los estados de stock variables, los análisis de precios, los parámetros KSI-KPI y otros parámetros descriptivos
            cuyas bases tienen parametrización confidencial versus indicadores de tiempo real y una serie de instrucciones y especificaciones tendientes 
            a eliminar las alertas.
            En definitiva, la ventaja de usar estos productos es evitar que ocurran pérdidas de dinero por malas decisiones u omisiones diarias en la obra
            </p>
        </div>
    )
}
export default Cuerpo;