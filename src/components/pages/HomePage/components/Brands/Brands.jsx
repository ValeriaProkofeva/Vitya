import styles from './Brands.module.css'
import BrendsLeft from './BrandsLeft/BrendsLeft'
import BrandsRight from './BrandsRight/BrandsRight'

function Brands() {

    return (
        <>
        <div className={styles.BrandsBack}>
       <div className={styles.Brands}>
        <BrendsLeft></BrendsLeft> 
        <BrandsRight></BrandsRight>
       </div>
       </div>
        </>
    )
}

export default Brands