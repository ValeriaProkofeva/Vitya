import styles from './Nav.module.css'

function Nav() {

    return (
        <>
            <div className={styles.Navig}>
                <div className={styles.Logo}>
                    <img src="/img/Logo.webp" loading='lazy' alt="" />
                </div>
                <div className={styles.Navs}>
                    <ul>
                        <li>CREDIT</li>
                        <li>DEBIT</li>
                        <li>APP</li>
                        <li>LEARN</li>
                    </ul>
                </div>
                <div className={styles.Butns}>
                    <button className={styles.Butens}>PROFILE</button>
                </div>
            </div>
        </>
    )
}

export default Nav
