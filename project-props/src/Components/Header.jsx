import styles from './Header.module.css'
function Header(props)
{
    return(
        <>
        <h2>🅨OUTUBE</h2>
        <header className={styles.hm} >
            
            <button>{props.button}</button>
            
        </header>
        </>
    );
}
export default Header