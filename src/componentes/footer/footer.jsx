import styles from './footer.module.css'
function Footer () {
    return (
        <footer className={styles.footer}>
            <p>@2026 SBO - Entorno de gestión inteligente para obras - <a href='https://www.sboconstructora.com.ar'
                className={styles.enlace}>sboconstructora.com.ar</a> -
                <img src={`${import.meta.env.BASE_URL}instagram.png`} alt="logo instagram" className={styles.icono}/>sbo.constructora <br></br>
    Todos los derechos reservados 2026.</p>
        </footer>
        )
}
export default Footer;